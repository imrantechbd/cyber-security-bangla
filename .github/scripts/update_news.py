
import json
import re
import os
import html
import difflib
import urllib.request
import xml.etree.ElementTree as ET

from datetime import datetime, timezone
from email.utils import parsedate_to_datetime


FEEDS = [
    (
        "The Hacker News",
        "https://feeds.feedburner.com/TheHackersNews",
        "security"
    ),
    (
        "BleepingComputer",
        "https://www.bleepingcomputer.com/feed/",
        "security"
    ),
    (
        "Bangladesh Cyber News",
        "https://news.google.com/rss/search?q=cybersecurity+Bangladesh&hl=bn-BD&gl=BD&ceid=BD:bn",
        "bangladesh"
    ),
    (
        "Global Cyber News",
        "https://news.google.com/rss/search?q=cybersecurity+data+breach&hl=en-US&gl=US&ceid=US:en",
        "security"
    ),
    (
        "Google Cyber Security",
        "https://news.google.com/rss/search?q=cyber+security+latest&hl=en-US&gl=US&ceid=US:en",
        "security"
    )
]


def clean(value, limit=1500):
    value = html.unescape(value or "")
    value = re.sub(r"<[^>]*>", " ", value)
    value = re.sub(r"\s+", " ", value)
    return value.strip()[:limit]


def get_text(item, tag):
    node = item.find(tag)

    if node is None:
        return ""

    return "".join(node.itertext()).strip()


def detect_category(title, description, feed_category):
    if feed_category == "bangladesh":
        return "bangladesh"

    text = (title + " " + description).lower()

    if re.search(
        r"\bcve-\d{4}-\d+\b|vulnerability|zero.day|"
        r"security patch|software flaw|critical flaw|exploit",
        text
    ):
        return "vulnerability"

    if re.search(
        r"\bbangladesh\b|\bbangladeshi\b|\bdhaka\b",
        text
    ):
        return "bangladesh"

    return "security"


def parse_feed(feed_name, url, feed_category):
    request = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 IMRAN-CYBER-ACADEMY"
        }
    )

    with urllib.request.urlopen(request, timeout=30) as response:
        root = ET.fromstring(response.read())

    channel = root.find("channel")

    if channel is not None:
        entries = channel.findall("item")
    else:
        entries = root.findall(
            "{http://www.w3.org/2005/Atom}entry"
        )

    results = []

    for item in entries:
        title = get_text(item, "title")

        link = get_text(item, "link")

        if not link:
            atom_link = item.find(
                "{http://www.w3.org/2005/Atom}link"
            )

            if atom_link is not None:
                link = atom_link.attrib.get("href", "")

        date = (
            get_text(item, "pubDate")
            or get_text(item, "published")
            or get_text(item, "updated")
        )

        description = (
            get_text(item, "description")
            or get_text(item, "summary")
        )

        publisher = get_text(item, "source")

        # Direct publisher feeds have a known publisher.
        # Google News feed labels are NOT publishers.
        if not publisher and feed_name in (
            "The Hacker News",
            "BleepingComputer"
        ):
            publisher = feed_name

        if (
            title
            and link.startswith("https://")
            and publisher != feed_name
        ):
            source_node = item.find("source")

            if source_node is not None:
                source_url = source_node.attrib.get("url", "")

                if source_url and not source_url.startswith("https://"):
                    publisher = ""

        if title and link.startswith("https://"):
            results.append({
                "title": clean(title, 500),
                "link": link,
                "date": date,
                "description": clean(description, 1500),
                "publisher": clean(publisher, 150),
                "sourceFeed": feed_name,
                "category": detect_category(
                    title,
                    description,
                    feed_category
                )
            })

    return results


def timestamp(item):
    try:
        value = parsedate_to_datetime(item["date"])

        if value.tzinfo is None:
            value = value.replace(tzinfo=timezone.utc)

        return value.timestamp()

    except Exception:
        try:
            value = datetime.fromisoformat(
                item["date"].replace("Z", "+00:00")
            )

            if value.tzinfo is None:
                value = value.replace(tzinfo=timezone.utc)

            return value.timestamp()

        except Exception:
            return 0


def normalize_title(title):
    title = html.unescape(title or "").lower()

    title = re.sub(r"&nbsp;|&#160;", " ", title)

    title = re.sub(r"\s+-\s+[^-]{2,80}$", "", title)

    title = re.sub(r"[^a-z0-9\u0980-\u09ff]+", " ", title)

    return " ".join(title.split())


def is_duplicate(item, existing):
    if item["link"] == existing["link"]:
        return True

    first = normalize_title(item["title"])
    second = normalize_title(existing["title"])

    if len(first) < 25 or len(second) < 25:
        return False

    similarity = difflib.SequenceMatcher(
        None,
        first,
        second
    ).ratio()

    first_words = set(first.split())
    second_words = set(second.split())

    overlap = len(first_words & second_words) / max(
        1,
        len(first_words | second_words)
    )

    return similarity >= 0.90 or overlap >= 0.88


news = []
errors = []

for feed_name, url, feed_category in FEEDS:
    try:
        articles = parse_feed(
            feed_name,
            url,
            feed_category
        )

        news.extend(articles)

        print("Fetched:", feed_name, len(articles))

    except Exception as error:
        errors.append(feed_name + ": " + str(error))

        print("Feed failed:", feed_name, error)


# Sort newest first before removing duplicates.
news.sort(
    key=timestamp,
    reverse=True
)


# Remove duplicate URLs and near-identical headlines.
unique_news = []

for item in news:
    duplicate = any(
        is_duplicate(item, old)
        for old in unique_news
    )

    if not duplicate:
        unique_news.append(item)


news = unique_news[:60]


if not news:
    raise SystemExit(
        "No news fetched. Existing data will be preserved."
    )


os.makedirs("data", exist_ok=True)


payload = {
    "academy": "IMRAN CYBER ACADEMY",
    "updated": datetime.now(timezone.utc).isoformat(),
    "total": len(news),
    "news": news,
    "feed_errors": errors
}


temporary_file = "data/cyber-news.tmp"

with open(temporary_file, "w", encoding="utf-8") as file:
    json.dump(
        payload,
        file,
        ensure_ascii=False,
        indent=2
    )

os.replace(
    temporary_file,
    "data/cyber-news.json"
)


print("Successfully saved", len(news), "unique news articles.")

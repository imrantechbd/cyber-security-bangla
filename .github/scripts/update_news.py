
import json
import re
import os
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


def clean(text, limit=1000):
    text = re.sub(r"<[^>]+>", " ", text or "")
    return re.sub(r"\s+", " ", text).strip()[:limit]


def get_text(item, tag):
    node = item.find(tag)
    return node.text.strip() if node is not None and node.text else ""


def detect_category(title, description, feed_category):
    if feed_category == "bangladesh":
        return "bangladesh"

    text = (title + " " + description).lower()

    if re.search(
        r"\bcve-\d{4}-\d+\b|vulnerability|zero.day|security patch|"
        r"software flaw|critical flaw|exploit",
        text
    ):
        return "vulnerability"

    if re.search(r"\bbangladesh\b|\bdhaka\b", text):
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

        if not link:
            atom_link = item.find(
                "{http://www.w3.org/2005/Atom}link"
            )

            if atom_link is not None:
                link = atom_link.attrib.get("href", "")

        if not publisher:
            publisher = feed_name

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


# Remove duplicate links
unique = {}

for item in news:
    unique[item["link"]] = item

news = sorted(
    unique.values(),
    key=timestamp,
    reverse=True
)[:60]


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


# Write safely
temporary_file = "data/cyber-news.tmp"

with open(temporary_file, "w", encoding="utf-8") as file:
    json.dump(payload, file, ensure_ascii=False, indent=2)

os.replace(temporary_file, "data/cyber-news.json")

print("Successfully saved", len(news), "news articles.")

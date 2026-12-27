import json
import re
import os
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

FEEDS = [
    ("The Hacker News", "https://feeds.feedburner.com/TheHackersNews"),
    ("BleepingComputer", "https://www.bleepingcomputer.com/feed/"),
    ("Bangladesh Cyber News", "https://news.google.com/rss/search?q=cybersecurity+Bangladesh&hl=en-US&gl=US&ceid=US:en"),
    ("Global Cyber News", "https://news.google.com/rss/search?q=cybersecurity+data+breach&hl=en-US&gl=US&ceid=US:en"),
    ("Google Cyber Security", "https://news.google.com/rss/search?q=cyber+security+latest&hl=en-US&gl=US&ceid=US:en")
]

def clean(text):
    text = re.sub(r"<[^>]+>", " ", text or "")
    return re.sub(r"\s+", " ", text).strip()[:500]

def get_text(item, tag):
    node = item.find(tag)
    return node.text.strip() if node is not None and node.text else ""

def parse_feed(source, url):
    request = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 IMRAN-CYBER-ACADEMY"}
    )

    with urllib.request.urlopen(request, timeout=30) as response:
        root = ET.fromstring(response.read())

    channel = root.find("channel")

    if channel is not None:
        entries = channel.findall("item")
    else:
        entries = root.findall("{http://www.w3.org/2005/Atom}entry")

    results = []

    for item in entries:
        title = get_text(item, "title")
        link = get_text(item, "link")
        date = get_text(item, "pubDate") or get_text(item, "published")
        description = get_text(item, "description") or get_text(item, "summary")

        if not link:
            atom_link = item.find("{http://www.w3.org/2005/Atom}link")
            if atom_link is not None:
                link = atom_link.attrib.get("href", "")

        if title and link.startswith("http"):
            results.append({
                "title": clean(title),
                "link": link,
                "date": date,
                "description": clean(description),
                "source": source
            })

    return results

def timestamp(item):
    try:
        return parsedate_to_datetime(item["date"]).timestamp()
    except Exception:
        try:
            return datetime.fromisoformat(
                item["date"].replace("Z", "+00:00")
            ).timestamp()
        except Exception:
            return 0

news = []
errors = []

for source, url in FEEDS:
    try:
        news.extend(parse_feed(source, url))
        print("Fetched:", source)
    except Exception as error:
        errors.append(source + ": " + str(error))
        print("Feed failed:", source, error)

unique = {item["link"]: item for item in news}

news = sorted(
    unique.values(),
    key=timestamp,
    reverse=True
)[:60]

if not news:
    raise SystemExit("No news fetched. Existing data will be preserved.")

os.makedirs("data", exist_ok=True)

payload = {
    "academy": "IMRAN CYBER ACADEMY",
    "updated": datetime.now(timezone.utc).isoformat(),
    "total": len(news),
    "news": news,
    "feed_errors": errors
}

with open("data/cyber-news.json", "w", encoding="utf-8") as file:
    json.dump(payload, file, ensure_ascii=False, indent=2)

print("Successfully saved", len(news), "news articles.")

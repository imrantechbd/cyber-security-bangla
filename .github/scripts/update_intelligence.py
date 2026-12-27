import json
import os
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

SOURCE_URL = (
    "https://www.cisa.gov/sites/default/files/feeds/"
    "known_exploited_vulnerabilities.json"
)

OUTPUT_FILE = Path("data/cyber-intelligence.json")


def fetch_cisa_data():
    request = urllib.request.Request(
        SOURCE_URL,
        headers={
            "User-Agent": "IMRAN-CYBER-ACADEMY/1.0"
        }
    )

    with urllib.request.urlopen(request, timeout=40) as response:
        data = json.loads(response.read().decode("utf-8"))

    if not isinstance(data.get("vulnerabilities"), list):
        raise ValueError("Invalid CISA vulnerability data")

    return data


def build_output(source):
    vulnerabilities = source["vulnerabilities"]

    vulnerabilities.sort(
        key=lambda item: item.get("dateAdded", ""),
        reverse=True
    )

    records = []

    for item in vulnerabilities[:100]:
        records.append({
            "cve": item.get("cveID", ""),
            "vendor": item.get("vendorProject", ""),
            "product": item.get("product", ""),
            "name": item.get("vulnerabilityName", ""),
            "description": item.get("shortDescription", ""),
            "date_added": item.get("dateAdded", ""),
            "due_date": item.get("dueDate", ""),
            "required_action": item.get("requiredAction", ""),
            "ransomware_campaign": item.get(
                "knownRansomwareCampaignUse", "Unknown"
            ),
            "source": "CISA Known Exploited Vulnerabilities Catalog",
            "source_url": SOURCE_URL
        })

    return {
        "academy": "IMRAN CYBER ACADEMY",
        "title": "Cyber Threat Intelligence",
        "source": "CISA KEV Official Catalog",
        "source_url": SOURCE_URL,
        "catalog_version": source.get("catalogVersion", ""),
        "catalog_date": source.get("dateReleased", ""),
        "total": len(records),
        "updated": datetime.now(timezone.utc).isoformat(),
        "note": (
            "CISA KEV lists vulnerabilities known to have been "
            "exploited. It is not a live attack map."
        ),
        "vulnerabilities": records
    }


def save_data(data):
    OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)

    temp_file = OUTPUT_FILE.with_suffix(".tmp")

    with open(temp_file, "w", encoding="utf-8") as file:
        json.dump(data, file, ensure_ascii=False, indent=2)

    os.replace(temp_file, OUTPUT_FILE)


def main():
    print("Fetching official CISA KEV catalog...")

    source = fetch_cisa_data()
    output = build_output(source)

    if not output["vulnerabilities"]:
        raise ValueError("No vulnerability records received")

    save_data(output)

    print("CISA intelligence updated successfully.")
    print("Records saved:", output["total"])
    print("Output:", OUTPUT_FILE)


if __name__ == "__main__":
    main()

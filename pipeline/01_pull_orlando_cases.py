"""Step 1: pull City of Orlando code-enforcement cases from the public Socrata API.

Usage:  python pipeline/01_pull_orlando_cases.py raw/orlando_cases.json [--since 2026-06-01]
"""
import argparse
import json

import requests

API = "https://data.cityoforlando.net/resource/k6e8-nw6w.json"
PAGE = 5000


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("out")
    ap.add_argument("--since", default="2026-06-01")
    a = ap.parse_args()
    rows, offset = [], 0
    while True:
        r = requests.get(
            API,
            params={"$where": f"casedt >= '{a.since}T00:00:00'", "$order": "casedt DESC", "$limit": PAGE, "$offset": offset},
            timeout=60,
        )
        r.raise_for_status()
        batch = r.json()
        rows += batch
        if len(batch) < PAGE:
            break
        offset += PAGE
    with open(a.out, "w") as f:
        json.dump(rows, f)
    print(f"{len(rows)} cases written to {a.out}")


if __name__ == "__main__":
    main()

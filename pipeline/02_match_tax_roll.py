"""Step 2: join code cases to the Florida DOR NAL tax roll by parcel ID.

The city publishes parcel IDs with the first two digit pairs in a different order
from the state roll (section-township-range vs. range-township-section), so they are
re-ordered before the join. Only parcels that appear in the case file are kept.

Usage:  python pipeline/02_match_tax_roll.py raw/orlando_cases.json raw/orange_nal/NAL58F202601.csv raw/orange_nal_matched.json
"""
import csv
import json
import sys


def city_to_state_parcel(p):
    return p[4:6] + p[2:4] + p[0:2] + p[6:] if p and len(p) == 15 else None


def main(cases_path, nal_path, out_path):
    cases = json.load(open(cases_path))
    wanted = {city_to_state_parcel(c.get("parcel_id")) for c in cases} - {None}
    matched = {}
    with open(nal_path, newline="", encoding="latin-1") as f:
        for row in csv.DictReader(f):
            if row["PARCEL_ID"] in wanted:
                matched[row["PARCEL_ID"]] = row
    with open(out_path, "w") as f:
        json.dump(matched, f)
    print(f"{len(wanted)} case parcels, {len(matched)} matched ({len(matched) / max(1, len(wanted)):.1%})")


if __name__ == "__main__":
    main(*sys.argv[1:4])

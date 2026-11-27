# Data pipeline

Turns public records into the JSON files the app reads. Run from the repository root; raw downloads go in `raw/` (git-ignored).

| Step | Script | Output |
|---|---|---|
| 1 | `01_pull_orlando_cases.py raw/orlando_cases.json --since 2026-06-01` | City of Orlando code cases |
| 2 | `02_match_tax_roll.py raw/orlando_cases.json raw/orange_nal/NAL58F202601.csv raw/orange_nal_matched.json` | Case parcels joined to the FL DOR roll |
| 3 | `03_score_leads.py` | `data/leads_fl_orange.json` |
| 4 | `04_build_markets.py raw data/markets.json` | `data/markets.json` |
| 5 | `05_build_demo.py` | `data/demo.json` (fictional) |

Downloads needed in `raw/`:

- Florida DOR NAL file for Orange County (county 58), 2026 Final roll: unzip into `raw/orange_nal/`
- Redfin Data Center: `redfin_property_types_monthly_all_metros.csv`, `redfin_investors_by_metro_all_metros.csv`, `redfin_all_cash_loan_types_all_metros.csv`
- Census Vintage 2025 metro totals, saved as `raw/cbsa_2025.csv`

Every step is deterministic, so a re-run on the same inputs reproduces the committed JSON exactly. See [docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md#2-data-pipeline) for the data flow.

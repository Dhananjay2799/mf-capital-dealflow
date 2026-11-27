# Dealflow · MF Capital Ventures

**An acquisitions workspace for off-market real estate, from first public-record signal to a signed deal.**

Dealflow pulls distressed-property signals from official public sources, joins them to the state tax roll, scores every single-family home with an explainable model, and moves the best opportunities through seller qualification, offer preparation, and dispositions. Compliance checks run before any outreach. It is built for the MF Capital Ventures × BrightPath Home Buyers Florida pilot.

**Live demo → [dhananjay2799.github.io/mf-capital-dealflow](https://dhananjay2799.github.io/mf-capital-dealflow/)**

![Overview](docs/screenshots/overview.png)

---

## At a glance

| | |
|---|---|
| **11,305** | City of Orlando code-enforcement cases pulled (opened since Jun 1, 2026) |
| **98.6%** | of case parcels matched to the 2026 Florida DOR tax roll (4,522 of 4,587) |
| **802** | real single-family homes scored 0–100, each with a factor breakdown |
| **193** | homes above the high-priority cutoff (score ≥ 55), ready for skip tracing |
| **352** | U.S. metros ranked by Market Scout from Redfin and Census data |
| **20** | target states with a live, switchable market shortlist |
| **14** | workflow modules, each with an on/off switch, trigger, and cost meter |

County records are real. Seller contacts, conversations, and buyers are fictional (labelled **Demo seller** in the app) so the later pipeline stages can be shown without contacting anyone.

---

## What's inside

| Page | What it does |
|---|---|
| **Overview** | KPIs, pipeline chart, the next best action, top-ranked properties, workflow health and recent activity. |
| **Properties** | One record per parcel. Search, filter by county and status, sort by score, value or date, page through 800+ records, and export to CSV. Import your own CSV lists; matching addresses merge and their distress lists stack. |
| **Property panel** | Four tabs: **Overview** (score factors, signals, next step, stage, compliance gate per channel), **Qualification** (record answers from a real call), **Offer prep** (MAO calculator and an offer memo for Reed), **Notes & source** (case numbers, record dates, retrieval time, team notes, do-not-contact). |
| **Deal pipeline** | Drag-and-drop kanban (New → Qualified → Appointment → Offer prepared → Closed), cost per qualified appointment by channel, and buyer matching for deals under contract. |
| **Qualification** | A seller-conversation studio. Reply as the homeowner and the assistant extracts owner status, motivation, timeline, condition, occupancy, asking price, and liens, then classifies the seller live. STOP and legal-threat handling are built in. |
| **Market scout** | A three-month median price and days-on-market shortlist for any of the 20 target states, the top 20 U.S. markets on a 100-point score, and the top 5 emerging markets. |
| **Data sources** | Live-source status, the county source registry, retrieval rules, and the daily run log. |
| **Automation** | Module switches, the high-priority cutoff, connections, the buy box, guardrails, an interactive compliance-gate tester, and state-specific settings. |
| **Activity log** | An audit trail of pulls, imports, qualification, offers, and stage moves. |

<table>
<tr>
<td><img src="docs/screenshots/properties.png" alt="Properties"></td>
<td><img src="docs/screenshots/pipeline.png" alt="Deal pipeline"></td>
</tr>
<tr>
<td><img src="docs/screenshots/property-drawer.png" alt="Property panel"></td>
<td><img src="docs/screenshots/qualification.png" alt="Qualification"></td>
</tr>
<tr>
<td><img src="docs/screenshots/market-scout.png" alt="Market scout"></td>
<td><img src="docs/screenshots/automation.png" alt="Automation"></td>
</tr>
</table>

---

## How the decisions are made

### Property score (0–100)

Every factor is visible on the property panel, so a score can always be explained.

| Factor | Max | How it is earned |
|---|---:|---|
| Primary distress signal | 30 | Code lien 30 · code board or city abatement 25 · housing violation 22 · other open case 14 |
| Stacked lists / repeat cases | 25 | 5 points per additional case on the parcel (capped at 15 for code data) |
| Estimated equity | 20 | ≥ 50% → 20 · ≥ 30% → 12 · lower → 3 · unknown → 8 |
| Absentee or vacant | 15 | Non-homestead absentee 10 · out-of-state owner +5 · possible vacant lot +3 |
| Single-family · in buy box | 10 | Just value $120k–$400k → 10 · near the band → 4 |
| Owner type | 10 | Estate / life estate 10 · trust 4 · company 3 |

Equity is a proxy until a data vendor is connected: it is estimated from the last arm's-length sale (80% loan, 6.7% amortization) or, for homesteaded parcels, from the Save Our Homes cap gap. Public institutions are excluded.

### Seller classification

Property distress never establishes motivation by itself. A seller is **Hot** only when:

- the owner or authorized decision-maker is confirmed,
- there is a clear reason to sell, and
- the timeline is **60 days or less**,

with no hard blocker (not the owner, or value far outside the buy box). Anything less is **Warm** or **Cold**. A STOP or any opt-out marks the record **Do not contact** in every channel at once. A separate 100-point seller score ranks sellers inside each class: motivation 25 · timeline 20 · price vs. ARV 25 · condition 15 · decision-maker 15.

### Offer math

```
Maximum allowable offer = ARV × 70% − estimated repairs − assignment fee ($12,500)
```

All inputs are editable. Every offer is saved as a **draft for Reed's approval**. Nothing is sent and no contract is created.

### Compliance gate

Runs per channel before any contact:

- internal opt-out list (blocks every channel)
- National and Florida Do Not Call lists, unless prior written consent is stored
- calling hours 8 AM–8 PM local, and a Florida limit of 3 calls in 24 hours
- texts need stored consent and a mobile number; cold texts to Washington area codes are blocked
- AI voice calls need prior consent
- CAN-SPAM requirements for email
- an Illinois hold until a licensed broker partner is in place

The gate's state settings are research notes. An attorney confirms each one before a state goes live.

### Market Scout

Each month the latest three complete months of Redfin single-family data are reduced to medians. Metros at or below $400k are ranked by days on market, with price as the tie-breaker. The national score weights population growth 25, price fit 25, investor and all-cash activity 20, liquidity 15, distressed supply 10, and regulation 5. States with wholesaling restrictions are flagged.

---

## Data sources

| Source | Used for | Access |
|---|---|---|
| [City of Orlando Open Data: Code Enforcement Cases](https://data.cityoforlando.net/resource/k6e8-nw6w.json) | Distress signals, case history | Public Socrata API |
| [Florida DOR NAL assessment roll, 2026 Final](https://floridarevenue.com/property/Pages/DataPortal_RequestAssessmentRollGISData.aspx) | Use code, value, owner type, mailing state, homestead, last sale | Public bulk download |
| [Redfin Data Center](https://www.redfin.com/news/data-center/) | Metro price, days on market, sales, inventory, investor and all-cash share | Public download |
| [U.S. Census Vintage 2025 CBSA estimates](https://www.census.gov/programs-surveys/popest.html) | Population growth | Public download |

Owner names are used only to classify owner type and never appear in the UI. Clerk sites that bar automated extraction (lis pendens, probate) are planned through a licensed vendor or public-records requests, as listed in the source registry.

---

## Tech stack

- **Front end:** a dependency-free single-page app in vanilla JavaScript (ES2020) with hash routing. The UI uses DM Sans and Manrope, a custom CSS design system, and Lucide icons inlined as SVG. No build step is needed to run it.
- **Data pipeline:** Python 3 with `requests` and `pyproj` (Florida State Plane → WGS84). It outputs versioned JSON that the app reads at startup.
- **Hosting:** static files on GitHub Pages.
- **Persistence:** browser storage through a small storage adapter whose interface is ready for a shared database (see [Architecture](docs/ARCHITECTURE.md)).

## Project structure

```
.
├── index.html              App shell: sidebar, top bar, layer for panels and modals
├── assets/
│   ├── app.js              State, rules engines, router, and all page views
│   └── styles.css          Design system and component styles
├── data/
│   ├── leads_fl_orange.json  802 scored Orlando homes + run log (pipeline output)
│   ├── markets.json          Market Scout and state shortlists (pipeline output)
│   ├── demo.json             Fictional sellers and cash buyers for later stages
│   └── config.json           Source registry, 14 modules, channel costs
├── pipeline/               Reproducible data build (steps 01–05)
└── docs/
    ├── ARCHITECTURE.md     System design, data flow, and production roadmap
    └── screenshots/
```

## Run locally

```bash
git clone https://github.com/Dhananjay2799/mf-capital-dealflow.git
cd mf-capital-dealflow
python3 -m http.server 8000
# open http://localhost:8000
```

The app loads its data with `fetch`, so open it through a local server, not `file://`.

## Refresh the data

```bash
pip install -r pipeline/requirements.txt
mkdir -p raw

python pipeline/01_pull_orlando_cases.py raw/orlando_cases.json --since 2026-06-01
# download the Orange County (58) NAL CSV from Florida DOR into raw/orange_nal/
python pipeline/02_match_tax_roll.py raw/orlando_cases.json raw/orange_nal/NAL58F202601.csv raw/orange_nal_matched.json
python pipeline/03_score_leads.py
# download the Redfin metro CSVs and Census cbsa-est2025-alldata.csv into raw/
python pipeline/04_build_markets.py raw data/markets.json
python pipeline/05_build_demo.py
```

Each step is deterministic: re-running it on the same inputs reproduces the committed JSON byte for byte.

## Roadmap

| Phase | Work |
|---|---|
| **Now (pilot)** | Orlando code cases + tax roll, scoring, qualification studio, offer prep, Market Scout, compliance gate |
| **Next** | Scheduled daily pulls; Duval and St. Lucie tax rolls; a shared Postgres database with sign-in for the admin team; GoHighLevel sync |
| **Then** | A skip-tracing vendor and a DNC scrub service behind the gate; consented SMS and email outreach; live LLM qualification on inbound replies; a comps vendor for ARV |
| **Later** | Pre-foreclosure and probate feeds through a licensed vendor; geo farming, digital ads, agent 5-5-5 outreach; expansion to the next approved state |

## Notes

- Demo sellers, phone numbers (555-01xx), emails, conversations, and buyers are fictional.
- Public records are leads to research. Owner identity, equity, and contact permission stay unverified until skip tracing and the compliance gate.
- Nothing in this prototype sends messages, places calls, or makes offers.

---

Built by [@Dhananjay2799](https://github.com/Dhananjay2799) for MF Capital Ventures × BrightPath Home Buyers. Proprietary, all rights reserved.

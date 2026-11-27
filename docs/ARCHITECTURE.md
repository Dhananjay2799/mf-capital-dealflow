# Architecture

This document describes how Dealflow is built today (the pilot), how data moves through it, and how it grows into the production system described in the MF Capital Ventures automation plan.

- [1. System context](#1-system-context)
- [2. Data pipeline](#2-data-pipeline)
- [3. Front-end application](#3-front-end-application)
- [4. Lead lifecycle](#4-lead-lifecycle)
- [5. Rules engines](#5-rules-engines)
- [6. Module map](#6-module-map)
- [7. Design decisions](#7-design-decisions)
- [8. Production architecture](#8-production-architecture)
- [9. Security, privacy and compliance](#9-security-privacy-and-compliance)

---

## 1. System context

```mermaid
flowchart LR
    subgraph Public["Public data sources"]
        ORL["City of Orlando<br/>code cases API"]
        DOR["Florida DOR<br/>NAL tax roll"]
        RF["Redfin<br/>Data Center"]
        CEN["U.S. Census<br/>CBSA estimates"]
    end

    subgraph Build["Data pipeline (Python)"]
        P1["01 pull cases"]
        P2["02 match tax roll"]
        P3["03 score leads"]
        P4["04 build markets"]
        P5["05 build demo"]
    end

    subgraph Static["Static site (GitHub Pages)"]
        JSON[("data/*.json")]
        APP["index.html + assets/app.js"]
    end

    ADM(["Admin team<br/>(Reed + 3–4 users)"])

    ORL --> P1 --> P2
    DOR --> P2 --> P3 --> JSON
    RF --> P4
    CEN --> P4 --> JSON
    P5 --> JSON
    JSON --> APP
    ADM <--> APP
    APP -. "CSV import" .-> APP
```

The pilot has three parts:

1. **Pipeline:** offline Python scripts that turn public records into compact JSON.
2. **Data:** versioned JSON files committed to the repository, so every number on screen can be traced to a commit.
3. **App:** a static single-page application that loads the JSON, runs every rules engine in the browser, and stores team edits through a storage adapter.

## 2. Data pipeline

```mermaid
flowchart TD
    A["Socrata API<br/>k6e8-nw6w"] -->|"paged, 5,000 rows per call<br/>cases opened since Jun 1"| B["raw/orlando_cases.json<br/>11,305 cases"]
    B --> C{"Parcel ID<br/>re-ordered"}
    D["NAL58F202601.csv<br/>~270 MB, all Orange County parcels"] --> E["02 match tax roll"]
    C --> E
    E -->|"4,522 of 4,587 parcels<br/>98.6% match"| F["raw/orange_nal_matched.json"]
    F --> G["03 score leads"]
    B --> G
    G -->|"DOR use code 001<br/>open relevant case<br/>institutions removed"| H["data/leads_fl_orange.json<br/>802 scored homes + daily run log"]
    I["Redfin metro CSVs"] --> J["04 build markets"]
    K["Census cbsa-est2025"] --> J
    J --> L["data/markets.json<br/>352 metros scored, 20 state shortlists"]
```

| Step | Input | Output | Notes |
|---|---|---|---|
| `01_pull_orlando_cases.py` | Socrata endpoint | `raw/orlando_cases.json` | Paged pull with an `$where` date filter. |
| `02_match_tax_roll.py` | Cases + NAL CSV | `raw/orange_nal_matched.json` | The city's parcel ID orders section-township-range differently from the state roll, so the first two digit pairs are swapped before the join. Parcel ID is the master key. |
| `03_score_leads.py` | Cases + matched roll | `data/leads_fl_orange.json` | Keeps single-family parcels (DOR use code 001) with an open case of a relevant type (Housing, Lot, Abatement, Pool, Zoning, Tree). Classifies owner type, flags absentee and out-of-state owners, estimates equity, converts State Plane coordinates to WGS84, and scores. |
| `04_build_markets.py` | Redfin + Census | `data/markets.json` | Three-month medians, the state shortlists (≤ $400k, ranked by DOM), the national top 20, and the emerging top 5. |
| `05_build_demo.py` | Seeded random | `data/demo.json` | Fictional sellers and buyers for the stages after skip tracing. |

All steps are deterministic. Re-running them on the same raw files reproduces the committed JSON exactly, which makes data changes reviewable in a pull request.

**Failure handling:** if a pull fails, the last good JSON stays in place and the app keeps serving it. The run log in the JSON records cases pulled and relevant matches per day.

## 3. Front-end application

```mermaid
flowchart TB
    subgraph Shell["index.html"]
        SB["Sidebar + top bar"]
        MAIN["Page view container"]
        LAYER["Overlay layer<br/>property panel, import, tour"]
    end

    subgraph Core["assets/app.js"]
        BOOT["Boot: fetch 4 JSON files"]
        STORE["State store<br/>D = data, S = session"]
        ADAPT["Storage adapter<br/>local today, shared DB ready"]
        ROUTER["Hash router<br/>8 routes"]
        VIEWS["Views<br/>vToday vLeads vPipe vQual<br/>vMarkets vSources vModules vActivity"]
        subgraph Engines["Rules engines"]
            SCORE["Scoring + stats"]
            QUAL["Qualification engine"]
            GATE["Compliance gate"]
            OFFER["Offer / MAO"]
            IMP["CSV import + dedupe"]
        end
    end

    BOOT --> STORE
    STORE <--> ADAPT
    ROUTER --> VIEWS
    VIEWS --> MAIN
    VIEWS --> LAYER
    VIEWS <--> Engines
    Engines <--> STORE
```

**Key ideas**

- **Base data + overlay.** The JSON files are read-only. Every team edit (stage, notes, qualification answers, offer inputs, do-not-contact, imports) is stored as a small overlay keyed by lead ID and merged at read time (`rebuild()`). The source records are never mutated, and an import can be undone.
- **One record per property.** Imported rows are normalized (address, ZIP, list names) and matched against existing records. A match merges the record and stacks its distress lists. A miss adds a new record that keeps its original source partner. Non-single-family rows are rejected with a reason.
- **Views are pure functions of state.** Each page is a function that returns markup from the current state, plus a small binder that wires events. Any change re-renders the active view. Re-rendering is deferred while an input has focus, so typing is never interrupted.
- **Storage adapter.** `saveLead`, `saveCfg` and `logEvt` write through one interface. In the public build it is browser storage, so each viewer has their own workspace. The same calls already support a shared document store (`collection().doc().set()` with live snapshots) for the multi-admin version.
- **No dependencies at runtime.** No framework, no bundler, no CDN scripts. Icons are inlined SVG. The whole app is about 140 KB of readable, unminified JavaScript.

**Routing:** `#today`, `#leads`, `#pipeline`, `#qualifier`, `#markets`, `#sources`, `#modules`, `#activity`. Panels and modals render into the `#layer` element and close on Escape or a backdrop click.

## 4. Lead lifecycle

```mermaid
stateDiagram-v2
    [*] --> Below: score below cutoff
    [*] --> Ready: score at or above cutoff
    Ready --> Queued: queue for skip trace
    Queued --> Outreach: contact found and gate passed
    Outreach --> Qualifying: seller replies
    Qualifying --> Hot: owner + reason + timeline ≤ 60 days
    Qualifying --> Warm: reason or timeline, not yet Hot
    Qualifying --> Cold: no motivation
    Warm --> Hot: re-qualified
    Hot --> Offer: draft offer saved (Reed approves)
    Offer --> Contract
    Contract --> Assigned: buyer matched
    Assigned --> Closed
    Outreach --> DNC: STOP / opt-out
    Qualifying --> DNC: STOP / opt-out
    Warm --> DNC: STOP / opt-out
    DNC --> [*]
```

On the board, stages are grouped into five columns: **New** (outreach and cold), **Qualified** (qualifying and warm), **Appointment** (hot), **Offer prepared** (offer and contract), and **Closed** (assigned and closed). Dropping a card on a column moves it to that column's entry stage, and the move is written to the activity log. Do-not-contact records never appear on the board.

## 5. Rules engines

### Property score

Six additive factors (distress 30, stacking 25, equity 20, absentee 15, price fit 10, owner type 10), computed in the pipeline for county records and in the import engine for CSV rows. The same factor names are shown in the property panel. The high-priority cutoff (default 55) is a team setting and changes only the skip-trace queue, never the seller classification.

### Qualification engine

```mermaid
sequenceDiagram
    participant S as Seller
    participant E as Qualification engine
    participant R as Rules
    participant T as Team (Reed)

    S->>E: reply text
    E->>R: STOP / opt-out pattern?
    alt opt-out
        R-->>E: suppress all channels
        E-->>S: confirmation, conversation ends
    else legal threat or upset
        R-->>T: alert Reed, pause assistant
    else normal reply
        E->>E: extract owner, reason, timeline,<br/>condition, occupancy, asking, liens
        E->>R: classify (Hot / Warm / Cold) and seller score
        E-->>S: next unanswered question
        R-->>T: Hot → hand-off summary + offer prep
    end
```

- **Extraction** uses pattern rules: four motivation groups (financial pressure, condition or ownership burden, life change, sale circumstances), timeline phrases ("asap", "few weeks", "next year"), money parsing that separates the asking price from the amount owed, and condition keywords.
- **Question order** follows the call script: owner → reason → timeline → condition → occupancy → asking price → call time. Already-answered questions are skipped.
- **LLM adapter.** `aiTurn()` sends the conversation, the answers so far, and a strict JSON reply shape to a language model when one is configured. Only whitelisted fields are accepted from the reply, and any error falls back to the deterministic engine. The public build runs the deterministic engine only.

### Compliance gate

`gate({channel, state, hour, consent, national, stateDnc, internal, landline, area, callsToday})` returns every check with a pass/fail and a reason, so a block is always explainable. The property panel runs it for email, mail, person calls, texts, and AI voice. The Automation page exposes it as a tester. For demo sellers, DNC hits are simulated deterministically from the record ID. In production, they come from a DNC scrub vendor.

### Offer engine

`mao(arv, repairs, fee = 12500, pct = 70)`. The ARV defaults to the tax-roll just value divided by 0.85 until a comps vendor is connected, and repairs default to a $/sq ft estimate by build year. The memo writer produces a structured offer memo (situation, numbers, wholesale offer with walk-away price, novation option, what Reed must verify).

### Market Scout

The state shortlist uses the median of the last three monthly medians for price and DOM, filters to ≤ $400k, and sorts by DOM, then price. The national score is percentile-based within metros that have at least 150 sales in three months: population growth 25 (1-year and 5-year), price fit 25, investor and all-cash share 20, liquidity 15 (DOM, months of supply, volume), distressed supply 10 (neutral until a foreclosure-rate feed), and regulation 5.

## 6. Module map

| # | Module | Pilot status | Where it lives |
|---|---|---|---|
| 1 | Data extraction | Live (Orlando + DOR roll) | `pipeline/01–02` |
| 2 | Clean, dedupe, match | Live | `pipeline/02`, import engine |
| 3 | Property score | Live | `pipeline/03`, property panel |
| 4 | Skip tracing | Queue built, vendor pending | Ready → Queued stage |
| 5 | Compliance gate | Live (rules); DNC vendor pending | `gate()`, Automation tester |
| 6 | Outreach and nurturing | Scripts and cadence; CRM pending | Pipeline, Automation |
| 7 | Seller qualification | Live (deterministic + LLM adapter) | Qualification page |
| 8 | Underwriting and offer prep | Live (MAO + memo); comps pending | Offer prep tab |
| 9 | Geo farming | Planned | — |
| 10 | Digital ads | Planned | — |
| 11 | Agent outreach (5-5-5) | Planned | — |
| 12 | Dispositions | Demo (buyer matching) | Deal pipeline |
| 13 | Market Scout | Live | `pipeline/04`, Market scout page |
| 14 | KPI tracking | Demo (cost per appointment) | Overview, Deal pipeline |

Every module has an on/off switch, a trigger, and a monthly cost estimate in `data/config.json`, so the team can pause any part of the workflow without a code change.

## 7. Design decisions

| Decision | Why | Trade-off |
|---|---|---|
| Static site + JSON instead of a server | Zero hosting cost, instant load, works anywhere, every data change is a reviewable commit | Edits are per-browser until the shared database is connected |
| Parcel ID as the master key | Addresses vary between sources; parcel IDs do not | Needs the city-to-state ID re-ordering step |
| Explainable additive score instead of a black-box model | The team must trust and adjust it; every point is visible | Less nuanced than a trained model until there is outcome data to train on |
| Property score separate from seller motivation | Distress does not mean a willing seller; it prevents false "Hot" leads | Two numbers to read instead of one |
| Deterministic qualification first, LLM second | Predictable behavior, no cost per message, works offline; the LLM improves extraction when configured | Pattern rules miss unusual phrasing |
| Compliance as a gate, not a report | Blocks the action before it happens and states the reason | More configuration per state |
| Base data + overlay | Source records stay pristine; imports can be undone | A merge step on every change |
| No framework | Small, fast, easy to hand over | Views are hand-written template strings |

## 8. Production architecture

```mermaid
flowchart LR
    subgraph Sched["Scheduler"]
        CRON["Daily 6:00 AM jobs<br/>(GitHub Actions / cron)"]
    end
    subgraph Sources
        S1["County APIs + tax rolls"]
        S2["Licensed vendor<br/>(lis pendens, probate)"]
        S3["Skip trace + DNC scrub"]
        S4["Comps / ARV"]
    end
    subgraph Backend
        ETL["Pipeline workers"]
        DB[("Postgres<br/>leads, events, consent")]
        API["API + auth<br/>(4–5 admins)"]
        LLM["LLM qualification<br/>service"]
    end
    subgraph Channels
        GHL["GoHighLevel CRM"]
        SMS["SMS / email<br/>(consented only)"]
    end
    UI["Dealflow web app"]

    CRON --> ETL
    S1 --> ETL
    S2 --> ETL
    ETL --> DB
    DB --> S3 --> DB
    S4 --> DB
    API <--> DB
    UI <--> API
    API --> LLM
    API -->|"after compliance gate"| SMS
    SMS -->|"replies"| API
    API <--> GHL
```

**Migration path from the pilot**

1. Move `pipeline/` into a scheduled job and write to Postgres instead of JSON. The JSON export stays as a snapshot.
2. Point the storage adapter at the database (the `collection/doc/set/onSnapshot` calls map directly to table rows and realtime subscriptions), and add sign-in for the admin team. No role system is needed for 4–5 admins.
3. Add the skip-trace and DNC vendors behind the existing `gate()`. The gate's inputs become vendor results instead of simulated flags.
4. Turn on the LLM adapter for inbound replies. The deterministic engine stays as the fallback and as the guardrail layer: STOP, legal threats, and Hot rules are always enforced in code.
5. Sync stages and notes with GoHighLevel. Dealflow stays the decision layer, and the CRM stays the communication layer.

## 9. Security, privacy and compliance

- **No owner names in the UI.** Names are used in the pipeline only to classify owner type.
- **No contact data from imports.** Phone and email columns in imported CSVs are ignored. Contact data enters only through skip tracing and the gate.
- **Opt-out is global and immediate.** STOP or any opt-out marks the record do-not-contact for every channel and blocks qualification, appointments, and offers.
- **Human approval.** Offers are drafts. Nothing in the system sends an offer, signs a contract, or places a call.
- **Auditability.** Each record keeps its source, case numbers, record date, and retrieval time. Each team action is written to the activity log.
- **State rules are configuration.** Illinois, Washington, Florida, Nebraska, Iowa, Missouri, Tennessee, Wisconsin, and Kentucky settings live in one table and are confirmed by an attorney before a state goes live.
- **Public build.** The hosted demo contains only public records and fictional contacts. It stores edits in the viewer's own browser.

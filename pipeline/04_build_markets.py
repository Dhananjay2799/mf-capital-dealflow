"""Step 4: build the Market Scout and state shortlist data (writes data/markets.json).

Inputs (raw/): Redfin Data Center metro CSVs (property types monthly, investors, all-cash)
and the Census Vintage 2025 CBSA population estimates.
Usage:  python pipeline/04_build_markets.py raw data/markets.json
"""
import csv, json, statistics as st, re, sys, collections
R = sys.argv[1]  # raw dir
OUT = sys.argv[2]
TARGET = ["FL","GA","AL","WI","IL","CA","KY","IN","MI","AR","DE","ID","IA","NE","MA","WV","NC","MO","TN","WA"]
STATE_RULES = {  # Market Scout state filter (attorney to confirm)
 "IL":("Restricted","Broker license needed for 2+ wholesale deals in 12 months"),
 "OR":("Restricted","Flagged in notes for legal review"),"OK":("Restricted","Flagged in notes for legal review"),
 "SC":("Restricted","Flagged in notes for legal review"),
 "NE":("Restricted","Wholesaling disclosure law"),"IA":("Restricted","Wholesaling disclosure law"),
 "MO":("Restricted","Wholesaling disclosure law"),"TN":("Restricted","Wholesaling disclosure law"),
 "WI":("Restricted","Wholesaling disclosure law"),"KY":("Restricted","License question not verified"),
}
def num(x):
    try: return float(x)
    except: return None
rows = collections.defaultdict(dict)
last_updated = None
with open(f"{R}/redfin_property_types_monthly_all_metros.csv", newline="") as f:
    for r in csv.DictReader(f):
        if r["PROPERTY TYPE"] != "Single Family Residential" or r["IS SEASONALLY ADJUSTED"] != "false": continue
        rows[(r["REGION ID"], r["REGION NAME"])][r["PERIOD BEGIN"]] = r
        last_updated = max(last_updated or "", r["LAST UPDATED"])
periods = sorted({p for v in rows.values() for p in v})
last3 = periods[-3:]; prev12 = [p.replace(p[:4], str(int(p[:4])-1), 1) for p in last3]
print("periods", last3, "last updated", last_updated)
pop = {}
with open(f"{R}/cbsa_2025.csv", newline="", encoding="latin-1") as f:
    for r in csv.DictReader(f):
        if r["LSAD"] == "Metropolitan Statistical Area":
            pop[r["CBSA"]] = (int(r["POPESTIMATE2025"]), int(r["POPESTIMATE2024"]), int(r["POPESTIMATE2020"]))
inv = {}
with open(f"{R}/redfin_investors_by_metro_all_metros.csv", newline="") as f:
    for r in csv.DictReader(f):
        k = r["REGION NAME"]
        if k not in inv or r["PERIOD BEGIN"] > inv[k][0]: inv[k] = (r["PERIOD BEGIN"], num(r["INVESTOR MARKET SHARE (%)"]))
cash = {}
with open(f"{R}/redfin_all_cash_loan_types_all_metros.csv", newline="") as f:
    for r in csv.DictReader(f):
        k = r["REGION NAME"]
        if r["FREQUENCY"] == "Monthly" and (k not in cash or r["PERIOD BEGIN"] > cash[k][0]): cash[k] = (r["PERIOD BEGIN"], num(r["PERCENT ALL CASH (%)"]))
metros = []
for (rid, name), byp in rows.items():
    if not all(p in byp for p in last3): continue
    price = [num(byp[p]["MEDIAN SALE PRICE NSA ($)"]) for p in last3]
    dom = [num(byp[p]["MEDIAN DAYS ON MARKET (DAYS)"]) for p in last3]
    sold = [num(byp[p]["HOMES SOLD"]) for p in last3]
    if None in price or None in dom: continue
    m = re.match(r"(.+), ([A-Z]{2}(?:-[A-Z]{2})*) metro area$", name)
    if not m: continue
    states = m.group(2).split("-")
    sold_prev = [num(byp[p]["HOMES SOLD"]) for p in prev12 if p in byp]
    sold_prev = [s for s in sold_prev if s is not None]
    short = m.group(1)
    invk = next((k for k in inv if k.split(",")[0] == short.split(",")[0] and k.endswith(states[0])), None)
    cashk = next((k for k in cash if k.split(",")[0] == short.split(",")[0] and k.endswith(states[0])), None)
    latest = byp[last3[-1]]
    metros.append(dict(id=rid, name=short, states=states, price=st.median(price), dom=st.median(dom),
        prices=price, doms=dom, sold3=sum(s or 0 for s in sold), sold_yoy=(round((sum(s or 0 for s in sold)/sum(sold_prev)-1)*100,1) if len(sold_prev)==3 and sum(sold_prev) else None),
        mos=num(latest["MONTHS OF SUPPLY"]), stl=num(latest["AVERAGE SALE TO LIST RATIO (%)"]), inventory=num(latest["INVENTORY"]),
        pop=pop.get(rid), investor=inv[invk][1] if invk else None, cash=cash[cashk][1] if cashk else None))
print("metros with 3 months", len(metros))
# --- Redfin tracker: top 5 per target state
tracker = {}
for s in TARGET:
    c = [m for m in metros if s in m["states"] and m["price"] <= 400000 and m["pop"]]
    c.sort(key=lambda m: (m["dom"], m["price"]))
    tracker[s] = [dict(name=m["name"], id=m["id"], price=m["price"], dom=m["dom"], prices=m["prices"], doms=m["doms"], sold3=m["sold3"]) for m in c[:5]]
    tracker[s+"_q"] = len(c)
    tracker[s+"_count"] = len([m for m in metros if s in m["states"] and m["pop"]])
# --- Market Scout score
cand = [m for m in metros if m["sold3"] >= 150 and m["pop"]]
def pct(vals, v, higher=True):
    vals = sorted(x for x in vals if x is not None)
    if v is None or not vals: return None
    r = sum(1 for x in vals if x < v) / max(1, len(vals)-1)
    return min(1, r) if higher else 1 - min(1, r)
g1 = [m["pop"][0]/m["pop"][1]-1 for m in cand]; g5 = [m["pop"][0]/m["pop"][2]-1 for m in cand]
invs = [m["investor"] for m in cand]; cashs = [m["cash"] for m in cand]
doms = [m["dom"] for m in cand]; moss = [m["mos"] for m in cand]; solds = [m["sold3"] for m in cand]
scout = []
for m in cand:
    a = m["pop"][0]/m["pop"][1]-1; b = m["pop"][0]/m["pop"][2]-1
    p_pop = 12.5*pct(g1, a) + 12.5*pct(g5, b)
    pr = m["price"]
    p_price = 25 if 150000 <= pr <= 350000 else (12 if 125000 <= pr < 150000 or 350000 < pr <= 400000 else 0)
    iv = [x for x in (pct(invs, m["investor"]), pct(cashs, m["cash"])) if x is not None]
    p_inv = 20*sum(iv)/len(iv) if iv else 10
    p_liq = 15*(pct(doms, m["dom"], False)*0.4 + (pct(moss, m["mos"], False) if m["mos"] is not None else 0.5)*0.3 + pct(solds, m["sold3"])*0.3)
    p_dist = 5  # neutral until a foreclosure-rate feed (ATTOM) is connected
    rules = [STATE_RULES.get(s, ("Approved", ""))[0] for s in m["states"]]
    status = "Restricted" if "Restricted" in rules else "Approved"
    p_reg = 5 if status == "Approved" else 2
    total = p_pop + p_price + p_inv + p_liq + p_dist + p_reg
    scout.append(dict(name=m["name"], states=m["states"], status=status, score=round(total,1),
        parts=dict(pop=round(p_pop,1), price=p_price, investor=round(p_inv,1), liquidity=round(p_liq,1), distress=p_dist, regulation=p_reg),
        price=pr, dom=m["dom"], g1=round(a*100,2), g5=round(b*100,2), pop=m["pop"][0], investor=m["investor"], cash=m["cash"], mos=m["mos"], sold_yoy=m["sold_yoy"], target=any(s in TARGET for s in m["states"])))
scout.sort(key=lambda x: -x["score"])
top20 = scout[:20]
names = {x["name"] for x in top20}
emerging = sorted([x for x in scout if x["name"] not in names and 150000 <= x["price"] <= 350000 and (x["sold_yoy"] or 0) > 0], key=lambda x: -x["g1"])[:5]
json.dump(dict(source="Redfin Data Center, Housing Market Tracker by Property Type (monthly, metro, single-family); Census Vintage 2025 CBSA estimates; Redfin investor and all-cash data",
    last_updated=last_updated, months=last3, tracker=tracker, target=TARGET, scout_top=top20, scout_emerging=emerging, scout_count=len(scout),
    state_rules={k:v for k,v in STATE_RULES.items()}), open(OUT, "w"))
for s in ["FL","GA","TN"]: print(s, [(m["name"], m["price"], m["dom"]) for m in tracker[s]])
print([(x["name"], x["score"], x["status"]) for x in top20[:10]])
print([(x["name"], x["g1"]) for x in emerging])

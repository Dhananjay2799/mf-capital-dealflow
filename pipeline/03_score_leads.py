"""Step 3: score matched single-family parcels into leads (writes data/leads_fl_orange.json).

Run from the repository root after steps 1 and 2:  python pipeline/03_score_leads.py
Score (0-100) = distress severity (30) + stacked / repeat cases (25 cap 15) + equity estimate (20)
              + absentee / out-of-state / possible vacancy (15) + price fit (10) + owner type (10).
"""
import json, re, math, collections, sys
from datetime import date, datetime
cases = json.load(open("raw/orlando_cases.json"))
nal = json.load(open("raw/orange_nal_matched.json"))
from pyproj import Transformer
tf = Transformer.from_crs("EPSG:2236", "EPSG:4326", always_xy=True)
TODAY = date(2026, 11, 24)
conv = lambda p: p[4:6]+p[2:4]+p[0:2]+p[6:] if p and len(p) == 15 else None
RELEVANT = {"Housing", "Lot", "Abatement", "Pool", "Zoning", "Tree"}
OPEN = {"Open", "Lien", "CEB", "ENF"}
name_counts = collections.Counter((c.get("casename") or "").strip().upper() for c in cases)
def ot(n):
    n = n.upper()
    if re.search(r"LIFE EST|\bEST(ATE)?\b|HEIRS|DECEASED|\bDEC'?D\b|PERS(ONAL)? REP", n): return "estate"
    if re.search(r"\bTR(UST)?\b|TRUSTEE|\bTRS\b|\bTRST\b", n): return "trust"
    if re.search(r"HOUSING AUTH|CITY OF|COUNTY|STATE OF|BANK|MORTGAGE|FEDERAL|SECRETARY|HABITAT", n): return "institution"
    if re.search(r"\bLLC\b|\bINC\b|\bCORP\b|\bLP\b|\bLTD\b|COMPANY|HOLDINGS|PROPERT|INVEST|REALTY|HOMES\b|\bREO\b|FUND", n): return "company"
    return "individual"
def street(s): return re.sub(r"\s+", " ", (s or "").upper().replace(".", "")).strip()
bycase = collections.defaultdict(list)
for c in cases:
    p = conv(c.get("parcel_id"))
    if p: bycase[p].append(c)
def bal_frac(n, rate=0.055, term=30):
    if n >= term: return 0.0
    r = rate/12; N = term*12; k = n*12
    return ((1+r)**N - (1+r)**k) / ((1+r)**N - 1)
leads = []
for pid, cs in bycase.items():
    t = nal.get(pid)
    if not t or t["DOR_UC"] != "001": continue
    rel = [c for c in cs if c.get("case_type") in RELEVANT]
    openrel = [c for c in rel if c.get("caseinfostatus") in OPEN]
    if not openrel: continue
    jv = int(t["JV"] or 0)
    hmstd = int(t["JV_HMSTD"] or 0) > 0
    own_st = t["OWN_STATE_DOM"] or ""
    absentee = street(t["OWN_ADDR1"]) != street(t["PHY_ADDR1"])
    out_state = own_st not in ("", "FL")
    otype = ot(t["OWN_NAME"] + " " + (t.get("FIDU_NAME") or ""))
    if otype == "institution": continue
    # equity proxy
    eq, eq_basis, yrs = None, "unknown", None
    sp, sy = int(t["SALE_PRC1"] or 0), t["SALE_YR1"]
    if sy and sp > 10000:
        n = TODAY.year - int(sy) + (12 - int(t["SALE_MO1"] or 6))/12 - 1
        n = max(0.1, n); yrs = round(n, 1)
        eq = max(0, 1 - 0.8*sp*bal_frac(n, 0.067)/max(jv, 1)); eq_basis = "recent sale (80% loan assumed)"
    elif hmstd:
        av = int(t["AV_SD"] or 0)
        r = av/jv if jv else 1
        if r < 0.95:
            n = math.log(r)/math.log(1.03/1.065); yrs = round(n, 1)
            buy = jv/(1.065**n)
            eq = max(0, 1 - 0.8*buy*bal_frac(n)/jv); eq_basis = "homestead cap gap (tenure proxy)"
    # case summary
    sev = 0; tags = []
    for c in openrel:
        st, ty = c.get("caseinfostatus"), c.get("case_type")
        s = 30 if st == "Lien" else 25 if st in ("CEB", "ENF") else 25 if ty == "Abatement" else 22 if ty == "Housing" else 14
        sev = max(sev, s)
    if any(c.get("caseinfostatus") == "Lien" for c in openrel): tags.append("Code lien")
    if any(c.get("caseinfostatus") in ("CEB", "ENF") for c in openrel): tags.append("Code board")
    if any(c.get("case_type") == "Housing" for c in openrel): tags.append("Housing violation")
    if any(c.get("case_type") == "Abatement" for c in openrel): tags.append("City abatement")
    if any(c.get("case_type") in ("Lot", "Pool") for c in openrel): tags.append("Overgrown / unsafe lot")
    repeat = len(rel) - 1
    p_rep = min(15, 5*repeat)
    if repeat: tags.append(f"Repeat ({len(rel)} cases)")
    p_eq = 8 if eq is None else 20 if eq >= .5 else 12 if eq >= .3 else 3
    p_abs = (10 if (absentee and not hmstd) else 0) + (5 if out_state else 0)
    if not hmstd and any(c.get("case_type") == "Lot" for c in openrel): p_abs += 3; tags.append("Possible vacant")
    p_abs = min(15, p_abs)
    if absentee and not hmstd: tags.append("Absentee owner")
    if out_state: tags.append("Out-of-state owner")
    p_price = 10 if 120000 <= jv <= 400000 else 4 if 400000 < jv <= 500000 or 90000 <= jv < 120000 else 0
    p_own = {"estate": 10, "trust": 4, "company": 3}.get(otype, 0)
    if otype == "estate": tags.append("Estate / life-estate owner")
    score = min(100, sev + p_rep + p_eq + p_abs + p_price + p_own)
    lat = lon = None
    c0 = next((c for c in cs if float(c.get("gpsx") or 0) > 1000), None)
    if c0:
        lon, lat = tf.transform(float(c0["gpsx"]), float(c0["gpsy"])); lon, lat = round(lon, 5), round(lat, 5)
    first = min(c["casedt"][:10] for c in openrel)
    casesout = []
    for c in sorted(rel, key=lambda c: c["casedt"], reverse=True):
        nm = (c.get("casename") or "").strip().upper()
        casesout.append(dict(no=c["apno"], type=c["case_type"], desc=nm.title() if name_counts[nm] >= 3 else "", opened=c["casedt"][:10],
            status=c.get("caseinfostatus"), step=c.get("code"), src=c.get("src")))
    leads.append(dict(id="FL-ORA-" + pid, demo=False, state="FL", county="Orange", city="Orlando", list=["code_violation"],
        address=re.sub(r"\s+", " ", t["PHY_ADDR1"]).title(), zip=t["PHY_ZIPCD"][:5], parcel=pid, nbhd=(openrel[0].get("nbrhd_descript") or "").title(),
        lat=lat, lon=lon, value=jv, yr_built=int(t["ACT_YR_BLT"] or 0) or None, sqft=int(t["TOT_LVG_AREA"] or 0) or None,
        homestead=hmstd, absentee=absentee and not hmstd, out_state=out_state, mail_state=own_st, owner_type=otype,
        last_sale=dict(price=sp, year=int(sy), month=int(t["SALE_MO1"] or 0)) if sy and sp > 10000 else None,
        equity=None if eq is None else round(eq*100), equity_basis=eq_basis, yrs_owned=yrs, first_signal=first, tags=tags, cases=casesout,
        score=score, parts=dict(distress=sev, stacking=p_rep, equity=p_eq, absentee=p_abs, price=p_price, owner=p_own)))
leads.sort(key=lambda l: -l["score"])
print(len(leads), collections.Counter(l["score"]//10*10 for l in leads))
print(collections.Counter(l["owner_type"] for l in leads), sum(l["absentee"] for l in leads), sum(l["equity"] is not None for l in leads))
# daily pull log (last 30 days of Orlando cases)
log = collections.OrderedDict()
for c in cases:
    d = c["casedt"][:10]
    if d < "2026-10-26": continue
    e = log.setdefault(d, dict(date=d, pulled=0, residential_sf=0, relevant=0))
    e["pulled"] += 1
    p = conv(c.get("parcel_id")); t = nal.get(p) if p else None
    if t and t["DOR_UC"] == "001":
        e["residential_sf"] += 1
        if c.get("case_type") in RELEVANT: e["relevant"] += 1
json.dump(dict(pulled_at="2026-11-24T17:40:00-05:00", source="City of Orlando Open Data, Code Enforcement Cases (k6e8-nw6w), cases opened since 2026-06-01; Florida DOR 2026 Final NAL tax roll, Orange County (58)",
    cases_pulled=len(cases), parcels=len(bycase), matched=sum(1 for p in bycase if p in nal), leads=leads, log=sorted(log.values(), key=lambda x: x["date"])), open("data/leads_fl_orange.json", "w"), separators=(",", ":"))

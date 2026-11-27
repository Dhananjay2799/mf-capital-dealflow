"""Step 5: build the fictional demo sellers and cash buyers used for the later pipeline stages
(writes data/demo.json). Everything in this file is made up and clearly labelled in the app.
"""
import json, random
random.seed(7)
# Fictional sellers to show the stages after skip tracing. Names, phones (555-01xx), emails and chats are made up.
FIRST = ["Linda","Marcus","Denise","Ray","Tamika","Gordon","Patrice","Wes","Carla","Hector","June","Dwight","Renee","Calvin","Sonia","Elliot","Bev","Luis","Gloria","Terrence","Nadine","Omar","Peggy","Russell","Yvette","Floyd","Ines","Clyde","Maribel","Stan","Judith","Andre","Rhonda","Victor","Lorna","Darnell","Edith","Marco"]
LAST = ["Carver","Hale","Okafor","Pruitt","Vance","Ellery","Whitfield","Sandoval","Munro","Batiste","Kessler","Odom","Lyle","Rinaldi","Tate","Fenwick","Dorsey","Quintero","Hargrove","Ashby","Coyle","Mercer","Gaines","Pell","Rourke","Bastian","Delacroix","Wynn","Ferrell","Holt","Strand","Cobb","Ivers","Moody","Paget","Royce","Sumner","Teague"]
STREETS = ["Pelican Bend Dr","Cypress Hollow Ln","Marsh Wren Ct","Old Kiln Rd","Saltgrass Way","Heron Point Cir","Live Oak Run","Sandpiper Trl","Coquina Ave","Palmetto Ridge Dr","Tarpon Bay Ln","Magnolia Bluff Ct","Seagrape St","Juniper Fork Rd","Osprey Nest Dr","Sabal Crest Way"]
AREAS = [("Orange","Orlando","328"),("Duval","Jacksonville","322"),("St. Lucie","Port St. Lucie","349"),("Hillsborough","Tampa","336"),("Polk","Lakeland","338")]
LISTS = [["preforeclosure"],["preforeclosure","tax_delinquent"],["tax_delinquent"],["probate"],["code_violation","tax_delinquent"],["eviction"],["probate","code_violation"],["preforeclosure"],["code_violation"],["vacant_absentee"]]
CHANNELS = ["Cold email","VA call","Direct mail","Meta lead form","SMS reply (opted in)","Driving for dollars","Agent 5-5-5"]
plan = (["outreach"]*8 + ["qualifying"]*5 + ["hot"]*5 + ["warm"]*6 + ["cold"]*3 + ["dnc"]*3 + ["offer"]*3 + ["contract"]*2 + ["assigned"]*1 + ["closed"]*2)
def money(a,b,step=500): return random.randrange(a,b,step)
leads = []
for i, stage in enumerate(plan):
    county, city, z3 = AREAS[i % len(AREAS)] if i % 3 else AREAS[0] if i % 2 else AREAS[1]
    lst = LISTS[i % len(LISTS)]
    arv = money(185000, 360000, 2500)
    repairs = money(15000, 70000, 2500)
    fn, ln = FIRST[i], LAST[i]
    ch = CHANNELS[i % len(CHANNELS)]
    if stage in ("hot","offer","contract","assigned","closed") and ch in ("Cold email","Direct mail"): ch = "VA call" if i % 2 else "Meta lead form"
    mot = random.choice(["Financial pressure","Condition or ownership burden","Life change","Sale circumstances"])
    timeline = random.choice([14,21,30,45,60]) if stage in ("hot","offer","contract","assigned","closed") else random.choice([90,120,180,365]) if stage == "warm" else None
    q = None
    if stage not in ("outreach","dnc"):
        asking = int(arv*random.uniform(.62,.85)/1000)*1000
        q = dict(owner=True, reason={"Financial pressure":"Behind on mortgage payments","Condition or ownership burden":"Inherited, needs a new roof","Life change":"Relocating for work","Sale circumstances":"Listed 5 months, no offers"}[mot],
                 group=mot, timeline_days=timeline, condition=random.choice(["Roof near end of life","Needs full kitchen and baths","AC failed, minor water damage","Dated but livable","Foundation cracks reported"]),
                 occupancy=random.choice(["Owner occupied","Vacant","Tenant, month-to-month"]), asking=asking, liens=random.choice(["Mortgage ~$%dk" % (arv*0.35//1000),"Free and clear","Mortgage plus back taxes"]), decision_maker=random.choice([True,True,True,False]) if stage!="hot" else True)
        if stage == "qualifying": q = {k: (v if k in ("owner","reason","group") else None) for k, v in q.items()}
        if stage == "cold": q.update(timeline_days=None, reason="Just curious about value", group=None)
    lead = dict(id=f"DEMO-{i+1:03d}", demo=True, state="FL", county=county, city=city, list=lst,
        address=f"{random.randint(110,9890)} {STREETS[i % len(STREETS)]}", zip=f"{z3}{random.randint(10,99)}",
        owner=f"{fn} {ln}", phone=f"({ {'Orange':407,'Duval':904,'St. Lucie':772,'Hillsborough':813,'Polk':863}[county]}) 555-01{i:02d}",
        phone_type=random.choice(["Mobile","Mobile","Landline"]), email=f"{fn.lower()}.{ln.lower()}@example.com",
        stage=stage, channel=ch, source_partner="Reed" if ch in ("Meta lead form","Agent 5-5-5") else "Chase",
        score=random.randint(58,94) if stage not in ("cold","outreach") else random.randint(55,80), value=int(arv*0.92/100)*100,
        arv=arv, repairs=repairs, qual=q, touches=random.randint(1,9), last_touch=f"2026-11-{random.randint(10,24):02d}",
        sale_date=f"2027-0{random.randint(1,3)}-{random.randint(10,28)}" if "preforeclosure" in lst else None)
    if stage == "dnc": lead.update(dnc_reason=["Replied STOP to email","Wrong number","Washington area code (cold text block)"][i % 3])
    leads.append(lead)
# Qualification scores (25/20/25/15/15) and HOT rule
def qscore(q, arv):
    if not q: return None
    m = 25 if q.get("group") and q.get("reason") and "curious" not in (q.get("reason") or "") else 8 if q.get("reason") else 0
    t = q.get("timeline_days"); tl = 0 if t is None else 20 if t <= 30 else 16 if t <= 60 else 8 if t <= 180 else 3
    a = q.get("asking"); pr = 0 if not a else 25 if a <= arv*.7 else 18 if a <= arv*.8 else 10 if a <= arv*.9 else 3
    c = q.get("condition") or ""; cond = 0 if not c else 15 if any(w in c for w in ("Roof","full","Foundation","failed")) else 8
    dm = 0 if q.get("decision_maker") is None else 15 if q["decision_maker"] else 4
    return dict(motivation=m, timeline=tl, price=pr, condition=cond, decision=dm, total=m+tl+pr+cond+dm)
for l in leads:
    l["qscore"] = qscore(l["qual"], l["arv"])
    q = l["qual"]
    if q and q.get("reason") and q.get("timeline_days") and q["timeline_days"] <= 60 and q.get("decision_maker"): l["temp"] = "HOT"
    elif q and (q.get("reason") or q.get("timeline_days")) and l["stage"] != "cold": l["temp"] = "WARM"
    elif l["stage"] == "dnc": l["temp"] = "DNC"
    elif q: l["temp"] = "COLD"
    else: l["temp"] = None
    if l["stage"] in ("offer","contract","assigned","closed"):
        mao = round(l["arv"]*0.7 - l["repairs"] - 12500, -2)
        l["offer"] = dict(mao=mao, offered=round(mao*0.96, -2), sent="2026-11-%02d" % random.randint(12,22))
    if l["stage"] in ("contract","assigned","closed"):
        l["contract"] = dict(price=l["offer"]["offered"], emd=1000, title="Sunline Title Co. (sample)", close_by="2026-12-%02d" % random.randint(8,30))
    if l["stage"] in ("assigned","closed"):
        fee = random.choice([9500,12000,14500,16000])
        l["assignment"] = dict(buyer="", fee=fee, deposit=5000)
# Hand-written chats for a few
chats = {
 "DEMO-014": [("ai","Thanks for getting back to me! Are you the owner of {addr}?"),("seller","Yes, it's mine. Got your letter."),("ai","Appreciate you replying. What has you thinking about selling?"),("seller","Honestly I'm 4 payments behind and the bank sent papers. I don't want it to go to auction."),("ai","I'm sorry you're dealing with that. If the price worked, how soon would you want to close?"),("seller","As fast as possible. The sale date they gave is in January."),("ai","Understood. How is the condition? Anything major like the roof, AC, or foundation?"),("seller","Roof is old, leaks in the back bedroom. AC works."),("ai","Is anyone living there now?"),("seller","Me and my son."),("ai","Do you have a number in mind?"),("seller","I owe about 120. I'd want to walk away with something, maybe 165?"),("ai","Thank you, that helps a lot. Reed can call you today. What time works best?"),("seller","After 5 works.")],
 "DEMO-015": [("ai","Thanks for getting back to me! Are you the owner of {addr}?"),("seller","My mother was. She passed in August and I'm the personal representative."),("ai","I'm very sorry for your loss. What has you thinking about selling?"),("seller","I live in Atlanta. I can't keep driving down to deal with the yard and the city letters."),("ai","That makes sense. If the price worked, how soon would you want to close?"),("seller","Once probate clears, so maybe 30 days."),("ai","How is the condition? Anything major like the roof, AC, or foundation?"),("seller","It's original 1970s everything. Kitchen and bathrooms need work."),("ai","Is anyone living there now?"),("seller","No, it's empty."),("ai","Do you have a number in mind?"),("seller","Not really. Make me an offer."),("ai","Thank you. Reed can call you today. What time works best?"),("seller","Tomorrow morning.")],
 "DEMO-019": [("ai","Thanks for getting back to me! Are you the owner of {addr}?"),("seller","Yes"),("ai","What has you thinking about selling?"),("seller","Tired of the tenants honestly. But the lease runs to June."),("ai","Got it. If the price worked, how soon would you want to close?"),("seller","After the lease ends, so summer."),("ai","Thanks for being upfront. I'll check back in the spring, and you can reach Reed any time before then.")],
 "DEMO-028": [("ai","Hi, this is Reed with BrightPath Home Buyers. Would you consider a cash offer on {addr}? Reply STOP to opt out."),("seller","STOP"),("ai","Understood, I won't contact you again.")],
 "DEMO-009": [("ai","Thanks for getting back to me! Are you the owner of {addr}?"),("seller","yes. why"),("ai","We buy houses in the area for cash, as-is. What has you thinking about selling?"),("seller","the county says I owe back taxes from 2 years")],
}
for l in leads:
    if l["id"] in chats: l["chat"] = [dict(who=w, text=t.replace("{addr}", l["address"])) for w, t in chats[l["id"]]]
for lid, upd in {"DEMO-014": dict(stage="hot", list=["preforeclosure"], sale_date="2027-01-14", arv=262500, repairs=28000, county="Orange", city="Orlando", zip="32808", phone="(407) 555-0113", temp="HOT", channel="Direct mail" ),
                 "DEMO-015": dict(stage="hot", list=["probate","code_violation"], arv=231000, repairs=52500, county="Duval", city="Jacksonville", zip="32209", phone="(904) 555-0114", temp="HOT", channel="Direct mail")}.items():
    l = next(x for x in leads if x["id"] == lid); l.update(upd)
    l["qual"] = dict(owner=True, reason={"DEMO-014":"Four payments behind; foreclosure sale set for January","DEMO-015":"Inherited from mother; heir lives out of state"}[lid],
        group={"DEMO-014":"Financial pressure","DEMO-015":"Condition or ownership burden"}[lid], timeline_days={"DEMO-014":21,"DEMO-015":30}[lid],
        condition={"DEMO-014":"Roof leaks in back bedroom; AC works","DEMO-015":"Original 1970s kitchen and baths"}[lid], occupancy={"DEMO-014":"Owner occupied","DEMO-015":"Vacant"}[lid],
        asking={"DEMO-014":165000,"DEMO-015":None}[lid], liens={"DEMO-014":"Mortgage ~$120k, in default","DEMO-015":"Free and clear (estate)"}[lid], decision_maker=True)
    l["qscore"] = qscore(l["qual"], l["arv"])
    l["summary"] = {"DEMO-014":"Owner occupant, 4 payments behind, lender sale date Jan 14. Wants to close in about 3 weeks. Old roof with an active leak. Asking $165k against ~$120k owed. Call after 5 PM.",
                    "DEMO-015":"Personal representative for her late mother's estate; lives in Atlanta. Vacant 1970s house with an open code case for the yard. Can close about 30 days after probate clears. No price in mind. Call tomorrow morning."}[lid]
l = next(x for x in leads if x["id"] == "DEMO-028"); l.update(stage="dnc", temp="DNC", dnc_reason="Replied STOP to text")
l = next(x for x in leads if x["id"] == "DEMO-019"); l.update(stage="warm", temp="WARM", summary="Landlord with a problem tenant; lease ends in June. Re-contact in April.")
BUYERS = [("Coastline Rehab Group","Orange, Seminole",280000,"Heavy"),("Northside Rentals LLC","Duval",210000,"Light"),("Treasure Coast Flips","St. Lucie, Martin",300000,"Medium"),("Bay Area Value Homes","Hillsborough, Pasco",320000,"Medium"),
          ("Polk Point Investors","Polk",230000,"Heavy"),("Sunstone Holdings","Orange, Osceola",350000,"Light"),("Riverbend Capital","Duval, Clay",260000,"Heavy"),("Gulf Breeze Landlords","Hillsborough",240000,"Light"),
          ("Lakeside Restorations","Polk, Orange",270000,"Medium"),("Harbor Street Homes","St. Lucie",250000,"Light"),("Pine Hollow Partners","Duval, St. Johns",330000,"Medium"),("Citrus Row Capital","Orange, Polk, Hillsborough",310000,"Heavy")]
buyers = [dict(id=f"B{i+1:02d}", name=n, areas=a, max_price=p, rehab=r, deals=random.randint(0,7), sms_opt_in=random.random()>.3, proof_of_funds=random.random()>.25, last_active=f"2026-11-{random.randint(1,24):02d}") for i,(n,a,p,r) in enumerate(BUYERS)]
for l in leads:
    if l.get("assignment"):
        b = next(b for b in buyers if l["county"] in b["areas"]); l["assignment"]["buyer"] = b["name"]
json.dump(dict(note="Fictional sellers and buyers for the stages after skip tracing. Names, phone numbers (555-01xx), emails and conversations are made up.",
               leads=leads, buyers=buyers), open("data/demo.json","w"), separators=(",",":"))
import collections; print(collections.Counter(l["stage"] for l in leads), collections.Counter(l["temp"] for l in leads))
print([ (l["id"], l["stage"], l["qscore"]) for l in leads if l["stage"]=="hot"])

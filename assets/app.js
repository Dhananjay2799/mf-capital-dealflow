{
  const ICONS = {
    "arrow-down-to-line": '<path d="M12 17V3" /> <path d="m6 11 6 6 6-6" /> <path d="M19 21H5" />',
    "arrow-right": '<path d="M5 12h14" /> <path d="m12 5 7 7-7 7" />',
    "arrow-up-right": '<path d="M7 7h10v10" /> <path d="M7 17 17 7" />',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /> <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />',
    "building-2":
      '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" /> <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" /> <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" /> <path d="M10 6h4" /> <path d="M10 10h4" /> <path d="M10 14h4" /> <path d="M10 18h4" />',
    check: '<path d="M20 6 9 17l-5-5" />',
    "check-check": '<path d="M18 6 7 17l-5-5" /> <path d="m22 10-7.5 7.5L13 16" />',
    "chevron-left": '<path d="m15 18-6-6 6-6" />',
    "chevron-right": '<path d="m9 18 6-6-6-6" />',
    "chevrons-up-down": '<path d="m7 15 5 5 5-5" /> <path d="m7 9 5-5 5 5" />',
    "circle-check": '<circle cx="12" cy="12" r="10" /> <path d="m9 12 2 2 4-4" />',
    "circle-help":
      '<circle cx="12" cy="12" r="10" /> <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /> <path d="M12 17h.01" />',
    "clock-3": '<circle cx="12" cy="12" r="10" /> <polyline points="12 6 12 12 16.5 12" />',
    "cloud-upload":
      '<path d="M12 13v8" /> <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /> <path d="m8 17 4-4 4 4" />',
    database:
      '<ellipse cx="12" cy="5" rx="9" ry="3" /> <path d="M3 5V19A9 3 0 0 0 21 19V5" /> <path d="M3 12A9 3 0 0 0 21 12" />',
    download:
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <polyline points="7 10 12 15 17 10" /> <line x1="12" x2="12" y1="15" y2="3" />',
    earth:
      '<path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" /> <path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" /> <path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" /> <circle cx="12" cy="12" r="10" />',
    ellipsis:
      '<circle cx="12" cy="12" r="1" /> <circle cx="19" cy="12" r="1" /> <circle cx="5" cy="12" r="1" />',
    "external-link":
      '<path d="M15 3h6v6" /> <path d="M10 14 21 3" /> <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />',
    "file-text":
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /> <path d="M14 2v4a2 2 0 0 0 2 2h4" /> <path d="M10 9H8" /> <path d="M16 13H8" /> <path d="M16 17H8" />',
    flame:
      '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />',
    house:
      '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
    "layout-dashboard":
      '<rect width="7" height="9" x="3" y="3" rx="1" /> <rect width="7" height="5" x="14" y="3" rx="1" /> <rect width="7" height="9" x="14" y="12" rx="1" /> <rect width="7" height="5" x="3" y="16" rx="1" />',
    "link-2":
      '<path d="M9 17H7A5 5 0 0 1 7 7h2" /> <path d="M15 7h2a5 5 0 1 1 0 10h-2" /> <line x1="8" x2="16" y1="12" y2="12" />',
    "list-filter": '<path d="M3 6h18" /> <path d="M7 12h10" /> <path d="M10 18h4" />',
    "map-pin":
      '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" />',
    menu: '<line x1="4" x2="20" y1="12" y2="12" /> <line x1="4" x2="20" y1="6" y2="6" /> <line x1="4" x2="20" y1="18" y2="18" />',
    "message-square": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />',
    plus: '<path d="M5 12h14" /> <path d="M12 5v14" />',
    history:
      '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" /> <path d="M12 7v5l4 2" />',
    search: '<circle cx="11" cy="11" r="8" /> <path d="m21 21-4.3-4.3" />',
    send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /> <path d="m21.854 2.147-10.94 10.939" />',
    "settings-2":
      '<path d="M20 7h-9" /> <path d="M14 17H5" /> <circle cx="17" cy="17" r="3" /> <circle cx="7" cy="7" r="3" />',
    "shield-check":
      '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> <path d="m9 12 2 2 4-4" />',
    sparkles:
      '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /> <path d="M20 3v4" /> <path d="M22 5h-4" /> <path d="M4 17v2" /> <path d="M5 18H3" />',
    target:
      '<circle cx="12" cy="12" r="10" /> <circle cx="12" cy="12" r="6" /> <circle cx="12" cy="12" r="2" />',
    workflow:
      '<rect width="8" height="8" x="3" y="3" rx="2" /> <path d="M7 11v4a2 2 0 0 0 2 2h4" /> <rect width="8" height="8" x="13" y="13" rx="2" />',
    x: '<path d="M18 6 6 18" /> <path d="m6 6 12 12" />',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />',
  };
  const IMAP = {
    "rotate-ccw-clock": "history",
    "circle-question-mark": "circle-help",
    building2: "building-2",
    settings2: "settings-2",
    link2: "link-2",
    clock3: "clock-3",
  };
  const L = (n, s = 16) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-${n}" aria-hidden="true">${ICONS[IMAP[n] || n] || ""}</svg>`;
  const $ = (s) => document.querySelector(s);
  const esc = (v) =>
    String(v ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const money = (n) => (n == null || isNaN(n) ? "—" : "$" + Math.round(n).toLocaleString("en-US"));
  const kmoney = (n) =>
    n == null || isNaN(n)
      ? "—"
      : Math.abs(n) >= 1e6
        ? "$" + (n / 1e6).toFixed(2) + "M"
        : "$" + Math.round(n / 1000) + "k";
  const int = (n) => (n == null ? "—" : Math.round(n).toLocaleString("en-US"));
  const pct = (n) => (n == null ? "—" : Math.round(n) + "%");
  const day = (s) => {
    if (!s) return "—";
    const d = new Date(s + "T12:00:00");
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };
  const toast = (t) => {
    const e = $("#toast");
    e.textContent = t;
    e.classList.add("on");
    clearTimeout(e._t);
    e._t = setTimeout(() => e.classList.remove("on"), 2600);
  };
  const TODAY = "2026-11-24";
  const STAGES = {
    below: "Below cutoff",
    ready: "Ready for skip trace",
    queued: "Queued for skip trace",
    outreach: "In outreach",
    qualifying: "AI qualifying",
    hot: "Hot · Reed",
    warm: "Warm · nurture",
    cold: "Cold",
    dnc: "Do not contact",
    offer: "Offer sent",
    contract: "Under contract",
    assigned: "Assigned",
    closed: "Closed",
  };
  const BOARD = ["outreach", "qualifying", "hot", "offer", "contract", "assigned", "closed"];
  const LISTS = {
    code_violation: "Code violation",
    preforeclosure: "Pre-foreclosure",
    tax_delinquent: "Tax delinquent",
    probate: "Probate",
    eviction: "Eviction",
    vacant_absentee: "Vacant / absentee",
    tax_roll: "Tax roll",
  };
  const STATE_NAMES = {
    FL: "Florida",
    GA: "Georgia",
    AL: "Alabama",
    WI: "Wisconsin",
    IL: "Illinois",
    CA: "California",
    KY: "Kentucky",
    IN: "Indiana",
    MI: "Michigan",
    AR: "Arkansas",
    DE: "Delaware",
    ID: "Idaho",
    IA: "Iowa",
    NE: "Nebraska",
    MA: "Massachusetts",
    WV: "West Virginia",
    NC: "North Carolina",
    MO: "Missouri",
    TN: "Tennessee",
    WA: "Washington",
  };
  const WAVE = {
    FL: 1,
    GA: 2,
    AL: 2,
    TN: 2,
    NC: 2,
    KY: 2,
    IN: 2,
    MO: 2,
    AR: 2,
    MI: 3,
    WI: 3,
    IA: 3,
    NE: 3,
    DE: 3,
    WV: 3,
    ID: 3,
    IL: 4,
    CA: 4,
    WA: 4,
    MA: 4,
  };
  const WA_CODES = ["206", "253", "360", "425", "509", "564"];
  const D = {};
  const S = {
    lead: {},
    cfg: { cutoff: 55, cap: 150, buyMin: 120000, buyMax: 400000, eqMin: 30, mods: {} },
    log: [],
    db: null,
    user: null,
    sample: null,
    uid: "",
    canWrite: true,
    mode: "local",
    names: {},
  };
  try {
    const l = JSON.parse(localStorage.getItem("mfcv-v1") || "null");
    if (l) {
      Object.assign(S.lead, l.lead || {});
      Object.assign(S.cfg, l.cfg || {});
      S.log = l.log || [];
    }
  } catch (e) {}
  const persistLocal = () => {
    if (S.mode !== "local") return;
    try {
      localStorage.setItem("mfcv-v1", JSON.stringify({ lead: S.lead, cfg: S.cfg, log: S.log.slice(0, 60) }));
    } catch (e) {}
  };
  const Q = {};
  const queueWrite = (key, fn) => {
    Q[key] = (Q[key] || Promise.resolve()).then(fn).catch(writeErr);
    return Q[key];
  };
  function writeErr(e) {
    if (e && (e.code === "invalid_argument" || e.code === "not_granted" || e.code === "revoked")) {
      S.canWrite = false;
      setMode();
    } else if (e && e.code === "quota_exceeded") {
      toast("The shared database is full. Older notes need clearing.");
    } else {
      toast("Could not save. Try again.");
    }
  }
  function setMode() {
    const m = $("#saveMode");
    if (S.mode === "db" && S.canWrite) m.textContent = "Synced";
    else if (S.mode === "db") m.textContent = "View only";
    else m.textContent = "Local";
  }
  const st = (id) => S.lead[id] || {};
  function stageOf(l) {
    const s = st(l.id).stage;
    if (s) return s;
    if (l.demo) return l.stage;
    return l.score >= S.cfg.cutoff ? "ready" : "below";
  }
  const qualOf = (l) => st(l.id).qual || l.qual || null;
  function saveLead(id, patch, msg) {
    const cur = Object.assign({}, st(id), patch, { at: Date.now(), by: S.uid });
    S.lead[id] = cur;
    if (msg) logEvt(msg);
    if (S.mode === "db" && S.canWrite)
      queueWrite("lead:" + id, () => S.db.collection("leads").doc(id).set(cur));
    else persistLocal();
    refresh();
  }
  function saveCfg(patch) {
    Object.assign(S.cfg, patch);
    if (S.mode === "db" && S.canWrite)
      queueWrite("cfg", () => S.db.doc("config/main").set(Object.assign({}, S.cfg)));
    else persistLocal();
    refresh();
  }
  function logEvt(text) {
    const it = { t: Date.now(), by: S.uid, text: String(text).slice(0, 240) };
    S.log = [it, ...S.log].slice(0, 50);
    if (S.mode === "db" && S.canWrite) queueWrite("log", () => S.db.doc("log/main").set({ items: S.log }));
    else persistLocal();
  }
  const leadById = (id) => D.byId[id];

  /* ---------- scoring helpers ---------- */
  function qscore(q, arv) {
    if (!q) return null;
    const m = q.group && q.reason && !/curious/i.test(q.reason) ? 25 : q.reason ? 8 : 0;
    const t = q.timeline_days;
    const tl = t == null ? 0 : t <= 30 ? 20 : t <= 60 ? 16 : t <= 180 ? 8 : 3;
    const a = q.asking;
    const pr = !a || !arv ? 0 : a <= arv * 0.7 ? 25 : a <= arv * 0.8 ? 18 : a <= arv * 0.9 ? 10 : 3;
    const c = q.condition || "";
    const cond = !c
      ? 0
      : /roof|full|foundation|fail|gut|mold|fire|leak|kitchen|bath|1970|original/i.test(c)
        ? 15
        : 8;
    const dm = q.decision_maker == null ? (q.owner ? 10 : 0) : q.decision_maker ? 15 : 4;
    return {
      motivation: m,
      timeline: tl,
      price: pr,
      condition: cond,
      decision: dm,
      total: m + tl + pr + cond + dm,
    };
  }
  function temp(q, l) {
    if (!q || !Object.keys(q).length) return null;
    if (st(l.id).dnc || stageOf(l) === "dnc") return "DNC";
    const hard =
      q.owner === false || q.decision_maker === false || (l.value && l.value > S.cfg.buyMax * 1.25);
    if (q.reason && q.timeline_days != null && q.timeline_days <= 60 && !hard) return "HOT";
    if (q.reason || q.timeline_days != null) return "WARM";
    return "COLD";
  }
  const scBand = (s) => (s >= 70 ? "b1" : s >= S.cfg.cutoff ? "b2" : "");
  const scHtml = (s) => `<span class="sc ${scBand(s)}">${esc(s)}<small>/100</small></span>`;
  const mao = (arv, rep, fee = 12500, p = 70) => (arv * p) / 100 - rep - fee;

  /* ---------- compliance gate ---------- */
  function hashN(s) {
    let h = 0;
    for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return h;
  }
  function contactFacts(l) {
    const h = hashN(l.id);
    const ac = (l.phone || "").replace(/\D/g, "").slice(0, 3);
    const consent = /Meta lead form|SMS reply/.test(l.channel || "");
    return {
      area: ac,
      national: h % 5 === 1,
      stateDnc: h % 7 === 2,
      internal: stageOf(l) === "dnc" || !!st(l.id).dnc,
      landline: l.phone_type === "Landline",
      consent,
      callsToday: h % 4,
    };
  }
  function gate(o) {
    const c = [];
    const ch = o.channel;
    const voice = ch === "call" || ch === "ai";
    const text = ch === "sms";
    c.push({
      k: "Internal suppression / opt-out list",
      ok: !o.internal,
      note: o.internal ? "Opted out: removed from every channel" : "Not on internal list",
    });
    if (voice || text) {
      c.push({
        k: "National Do Not Call Registry",
        ok: !o.national || o.consent,
        note: o.national
          ? o.consent
            ? "On registry, but prior written consent stored"
            : "On registry: no calls or texts"
          : "Not listed",
      });
      if (o.state === "FL")
        c.push({
          k: "Florida state DNC list",
          ok: !o.stateDnc || o.consent,
          note: o.stateDnc
            ? o.consent
              ? "Listed, consent stored"
              : "Listed: no calls or texts"
            : "Not listed",
        });
      const h = o.hour;
      c.push({
        k: "Calling hours (8 AM to 8 PM local)",
        ok: h >= 8 && h < 20,
        note: `Local time ${String(h).padStart(2, "0")}:00`,
      });
    }
    if (text) {
      c.push({
        k: "Texting consent stored (source, wording, time)",
        ok: o.consent,
        note: o.consent ? "Opted in" : "Skip-traced number is not consent",
      });
      c.push({ k: "Phone can receive texts", ok: !o.landline, note: o.landline ? "Landline" : "Mobile" });
      c.push({
        k: "Washington cold-text block",
        ok: !WA_CODES.includes(o.area) || o.consent,
        note: WA_CODES.includes(o.area) ? "Washington area code " + o.area : "Not a Washington number",
      });
    }
    if (ch === "ai")
      c.push({
        k: "AI voice: prior consent required",
        ok: o.consent,
        note: o.consent ? "Consented callback" : "Cold AI-voice calls not allowed; a person (VA) calls",
      });
    if (ch === "call" && o.state === "FL")
      c.push({
        k: "Florida: no more than 3 calls in 24 hours",
        ok: o.callsToday < 3,
        note: o.callsToday + " calls today",
      });
    if (ch === "email")
      c.push({
        k: "CAN-SPAM: honest sender, address, unsubscribe",
        ok: true,
        note: "Template includes all three",
      });
    if (o.state === "IL")
      c.push({
        k: "Illinois hold (broker license)",
        ok: false,
        note: "Hold until a licensed partner is in place",
      });
    return { checks: c, pass: c.every((x) => x.ok) };
  }
  function nowHourET() {
    try {
      return (
        +new Intl.DateTimeFormat("en-US", {
          hour: "numeric",
          hour12: false,
          timeZone: "America/New_York",
        }).format(new Date()) % 24
      );
    } catch (e) {
      return new Date().getHours();
    }
  }
  function channelsFor(l) {
    const f = contactFacts(l);
    const base = { state: l.state, hour: 11, ...f };
    return ["email", "mail", "call", "sms", "ai"].map((ch) => ({
      ch,
      r: ch === "mail" ? { pass: !f.internal, checks: [] } : gate({ ...base, channel: ch }),
    }));
  }
  const CHN = { email: "Email", mail: "Mail", call: "Call (person)", sms: "Text", ai: "AI voice" };

  /* ---------- derived numbers ---------- */
  function stats() {
    const r = D.real;
    const above = r.filter((l) => l.score >= S.cfg.cutoff);
    const eqLow = r.filter((l) => l.equity != null && l.equity < S.cfg.eqMin);
    const st2 = {};
    for (const l of D.all) {
      const s = stageOf(l);
      st2[s] = (st2[s] || 0) + 1;
    }
    const demo = D.demo;
    const reached = (s) =>
      demo.filter((l) => {
        const x = stageOf(l);
        const order = [
          "outreach",
          "qualifying",
          "warm",
          "cold",
          "dnc",
          "hot",
          "offer",
          "contract",
          "assigned",
          "closed",
        ];
        return order.indexOf(x) >= order.indexOf(s);
      }).length;
    return {
      above: above.length,
      eqLow: eqLow.length,
      stage: st2,
      contacted: demo.length,
      replied: demo.filter((l) => stageOf(l) !== "outreach").length,
      hot: demo.filter((l) => ["hot", "offer", "contract", "assigned", "closed"].includes(stageOf(l))).length,
      contract: demo.filter((l) => ["contract", "assigned", "closed"].includes(stageOf(l))).length,
      closed: demo.filter((l) => stageOf(l) === "closed").length,
      queued: r.filter((l) => stageOf(l) === "queued").length,
      cleared: demo.filter((l) => channelsFor(l).some((c) => c.ch !== "mail" && c.r.pass)).length,
    };
  }
  function kpi() {
    const C = D.cfg.costs;
    const by = {};
    for (const l of D.demo) {
      const c = l.channel;
      const b =
        by[c] ||
        (by[c] = { ch: c, contacted: 0, replied: 0, dnc: 0, appts: 0, contracts: 0, cost: C[c] || 0 });
      b.contacted++;
      const s = stageOf(l);
      if (s !== "outreach") b.replied++;
      if (s === "dnc") b.dnc++;
      if (["hot", "offer", "contract", "assigned", "closed"].includes(s)) b.appts++;
      if (["contract", "assigned", "closed"].includes(s)) b.contracts++;
    }
    const rows = Object.values(by).map((b) => ({ ...b, cpa: b.appts ? b.cost / b.appts : null }));
    const tot = rows.reduce((a, b) => ({ cost: a.cost + b.cost, appts: a.appts + b.appts }), {
      cost: 0,
      appts: 0,
    });
    return { rows, cpa: tot.appts ? tot.cost / tot.appts : null, cost: tot.cost, appts: tot.appts };
  }

  const DECISIONS = [
    [
      "Cold texting",
      'Module 6 and the compliance rules say texts go only to people who opted in, but the outreach section has five cold first-touch texts and says "no cold texts to Washington numbers," which suggests cold texts elsewhere.',
      "No automated text to anyone without stored consent. The five scripts are used only for opted-in contacts and replies.",
    ],
    [
      "What HOT means",
      "One section says HOT is a score of 80 to 100; a later one says HOT means a clear reason to sell plus a sale within 60 days, and that it replaces the earlier wording.",
      "HOT = clear reason + 60 days or less + owner or decision-maker. The 100-point score only ranks leads.",
    ],
    [
      "Score before skip trace",
      "The schedule skip-traces at 6:30 and scores at 7:00, but module 4 sends only records above the score cutoff to skip tracing.",
      "Score first, then skip-trace only records at or above the cutoff, under the daily cap.",
    ],
    [
      "Who calls before month 6",
      "The VA starts in month 6, but the call queue is built in month 3 and a person must call within 5 minutes of a reply.",
      "The call queue is assigned to Reed until the VA starts.",
    ],
    [
      "Price ceiling",
      "The Market Scout screens $150,000 to $350,000; the Redfin tracker allows up to $400,000.",
      "Both are kept exactly as written. Pick one buy box.",
    ],
    [
      "Pre-foreclosure source",
      "The pilot list is pre-foreclosure, but Florida lis pendens are on clerk sites whose terms bar automated extraction.",
      "The pre-foreclosure feed waits on a vendor (PropStream, ATTOM or CaseAccess). Code cases are the live pilot list.",
    ],
  ];

  /* ---------- DATA BUILD + CSV IMPORT ---------- */
  const BASE = {};
  const ABBR = {
    STREET: "ST",
    AVENUE: "AVE",
    DRIVE: "DR",
    ROAD: "RD",
    LANE: "LN",
    COURT: "CT",
    CIRCLE: "CIR",
    BOULEVARD: "BLVD",
    TERRACE: "TER",
    PLACE: "PL",
    PARKWAY: "PKWY",
    HIGHWAY: "HWY",
    TRAIL: "TRL",
    NORTH: "N",
    SOUTH: "S",
    EAST: "E",
    WEST: "W",
    NORTHWEST: "NW",
    NORTHEAST: "NE",
    SOUTHWEST: "SW",
    SOUTHEAST: "SE",
  };
  const akey = (a, z) =>
    String(a || "")
      .toUpperCase()
      .replace(/[.,#]/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ABBR[w] || w)
      .join(" ") +
    "|" +
    String(z || "").slice(0, 5);
  const numv = (v) => {
    if (v == null || v === "") return null;
    const n = parseFloat(String(v).replace(/[$,%\s]/g, ""));
    return isNaN(n) ? null : n;
  };
  const otype = (n) => {
    n = String(n || "").toUpperCase();
    if (!n) return "unknown";
    if (/LIFE EST|\bEST(ATE)?\b|HEIRS|DECEASED/.test(n)) return "estate";
    if (/\bTR(UST)?\b|TRUSTEE/.test(n)) return "trust";
    if (/\bLLC\b|\bINC\b|\bCORP\b|\bLP\b|\bLTD\b|HOLDINGS|PROPERT|INVEST/.test(n)) return "company";
    return "individual";
  };
  const listKey = (v) => {
    v = String(v || "")
      .toLowerCase()
      .trim();
    if (!v) return null;
    if (/fore|lis pendens|\bnod\b|default/.test(v)) return "preforeclosure";
    if (/tax/.test(v)) return "tax_delinquent";
    if (/probate|estate|inherit|deceased/.test(v)) return "probate";
    if (/code|violation/.test(v)) return "code_violation";
    if (/evict/.test(v)) return "eviction";
    if (/vacant|absentee/.test(v)) return "vacant_absentee";
    return null;
  };
  const ALIAS = {
    address: [
      "address",
      "property address",
      "site address",
      "street address",
      "situs address",
      "prop address",
      "property",
      "street",
    ],
    city: ["city", "property city", "site city", "situs city"],
    state: ["state", "st", "property state"],
    zip: ["zip", "zip code", "zipcode", "postal code", "property zip", "site zip"],
    county: ["county"],
    list: [
      "list",
      "list type",
      "lead type",
      "source list",
      "distress",
      "distress type",
      "type",
      "signal",
      "lists",
    ],
    value: ["value", "est value", "estimated value", "market value", "just value", "avm", "est. value"],
    equity: ["equity", "equity %", "equity percent", "est equity", "estimated equity %", "estimated equity"],
    owner: ["owner", "owner name", "owner 1", "name"],
    parcel: ["parcel", "parcel id", "apn", "folio", "parcel number"],
    ptype: ["property type", "use", "land use", "prop type"],
    partner: ["source partner", "partner"],
  };
  function parseCSV(t) {
    const rows = [];
    let row = [],
      f = "",
      q = false;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (q) {
        if (c === '"') {
          if (t[i + 1] === '"') {
            f += '"';
            i++;
          } else q = false;
        } else f += c;
      } else if (c === '"') q = true;
      else if (c === ",") {
        row.push(f);
        f = "";
      } else if (c === "\n" || c === "\r") {
        if (c === "\r" && t[i + 1] === "\n") i++;
        row.push(f);
        rows.push(row);
        row = [];
        f = "";
      } else f += c;
    }
    if (f !== "" || row.length) {
      row.push(f);
      rows.push(row);
    }
    return rows.filter((r) => r.some((x) => String(x).trim()));
  }
  function rebuild() {
    D.real = structuredClone(BASE.real);
    D.demo = structuredClone(BASE.demo);
    D.all = D.real.concat(D.demo);
    D.byId = {};
    D.key = {};
    for (const l of D.all) {
      D.byId[l.id] = l;
      D.key[akey(l.address, l.zip)] = l;
    }
    D.impStats = (S.imports || [])
      .slice()
      .sort((a, c) => a.at - c.at)
      .map(applyBatch);
  }
  function applyBatch(b) {
    let added = 0,
      merged = 0;
    (b.rows || []).forEach((r, i) => {
      const k = akey(r.address, r.zip);
      const ex = D.key[k];
      if (ex) {
        let n = 0;
        for (const x of r.lists || [])
          if (!ex.list.includes(x)) {
            ex.list.push(x);
            n++;
          }
        if (n) {
          ex.tags = (ex.tags || []).concat(["Stacked list"]);
          if (ex.parts) {
            ex.parts.stacking = Math.min(25, (ex.parts.stacking || 0) + 10 * n);
            ex.score = Math.min(
              100,
              Object.values(ex.parts).reduce((a, c) => a + c, 0),
            );
          } else ex.score = Math.min(100, ex.score + 10 * n);
        }
        merged++;
        return;
      }
      const l = impRecord(r, b.id + "-" + i, b);
      D.all.push(l);
      D.byId[l.id] = l;
      D.key[k] = l;
      added++;
    });
    return { id: b.id, name: b.name, at: b.at, read: b.read || 0, skipped: b.skipped || 0, added, merged };
  }
  function impRecord(r, id, b) {
    const dist = {
      preforeclosure: 30,
      tax_delinquent: 25,
      probate: 25,
      code_violation: 22,
      eviction: 20,
      vacant_absentee: 15,
    };
    const lists = r.lists && r.lists.length ? r.lists.slice() : ["vacant_absentee"];
    const d = Math.max(...lists.map((x) => dist[x] || 10));
    const stack = Math.min(25, 10 * (lists.length - 1));
    const eq = r.equity;
    const pe = eq == null ? 8 : eq >= 50 ? 20 : eq >= 30 ? 12 : 3;
    const v = r.value;
    const pp = v == null ? 0 : v >= S.cfg.buyMin && v <= S.cfg.buyMax ? 10 : v <= S.cfg.buyMax * 1.25 ? 4 : 0;
    const ot = otype(r.owner);
    const po = { estate: 10, trust: 4, company: 3 }[ot] || 0;
    const parts = { distress: d, stacking: stack, equity: pe, absentee: 0, price: pp, owner: po };
    return {
      id: "IMP-" + id,
      imported: true,
      demo: false,
      state: r.state || "FL",
      county: r.county || "",
      city: r.city || "",
      list: lists,
      address: r.address,
      zip: r.zip || "",
      parcel: r.parcel || "",
      value: v,
      equity: eq,
      equity_basis: eq != null ? "from imported list" : "",
      owner: r.owner || "",
      owner_type: ot,
      source_partner: r.partner || "",
      tags: ["Imported: " + (b.name || "list")],
      score: Math.min(100, d + stack + pe + pp + po),
      parts,
      first_signal: new Date(b.at).toISOString().slice(0, 10),
    };
  }
  const IMP = { open: false, msg: "" };
  function sampleCSV() {
    const d = BASE.demo.find((l) => l.stage === "outreach") || BASE.demo[0];
    const rows = [
      [
        "address",
        "city",
        "state",
        "zip",
        "county",
        "list",
        "value",
        "equity",
        "property type",
        "source partner",
      ],
      [
        "4412 Bramble Crest Dr",
        "Jacksonville",
        "FL",
        "32210",
        "Duval",
        "Pre-foreclosure",
        "238000",
        "46",
        "Single family",
        "Chase",
      ],
      [
        "1187 Saw Palmetto Way",
        "Port St. Lucie",
        "FL",
        "34953",
        "St. Lucie",
        "Tax delinquent",
        "305000",
        "62",
        "Single family",
        "Chase",
      ],
      [
        "77 Indigo Marsh Ct",
        "Orlando",
        "FL",
        "32811",
        "Orange",
        "Probate",
        "199000",
        "",
        "Single family",
        "Chase",
      ],
      [
        "4412 Bramble Crest Drive",
        "Jacksonville",
        "FL",
        "32210",
        "Duval",
        "Tax delinquent",
        "",
        "",
        "Single family",
        "Chase",
      ],
      [
        "9020 Kestrel Glen Rd",
        "Jacksonville",
        "FL",
        "32244",
        "Duval",
        "Pre-foreclosure; Code violation",
        "214000",
        "38",
        "Single family",
        "Chase",
      ],
      [
        "350 Coral Vine Ln #4",
        "Orlando",
        "FL",
        "32839",
        "Orange",
        "Tax delinquent",
        "142000",
        "",
        "Condo",
        "Chase",
      ],
      ["", "Orlando", "FL", "32808", "Orange", "Eviction", "", "", "Single family", "Chase"],
      [d.address, d.city, "FL", d.zip, d.county, "Tax delinquent", "", "", "Single family", "Chase"],
      [
        "6610 Lantana Bluff Dr",
        "Tampa",
        "FL",
        "33615",
        "Hillsborough",
        "Eviction",
        "265000",
        "55",
        "Single family",
        "Reed",
      ],
      [
        "2385 Wild Olive Ave",
        "Lakeland",
        "FL",
        "33801",
        "Polk",
        "Vacant / absentee",
        "176000",
        "71",
        "Single family",
        "Chase",
      ],
      [
        "1418 Heron Lake Blvd",
        "Port St. Lucie",
        "FL",
        "34983",
        "St. Lucie",
        "Pre-foreclosure",
        "329000",
        "24",
        "Single family",
        "Chase",
      ],
      [
        "518 Sea Oat Pl",
        "Jacksonville",
        "FL",
        "32233",
        "Duval",
        "Probate; Tax delinquent",
        "251000",
        "",
        "Single family",
        "Chase",
      ],
    ];
    return rows
      .map((r) => r.map((v) => (/[",]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v)).join(","))
      .join("\n");
  }
  function saveImports() {
    if (S.mode !== "db") {
      try {
        localStorage.setItem("mfcv-imp", JSON.stringify(S.imports || []));
      } catch (e) {
        toast("Browser storage is full; import kept for this visit only");
      }
    }
  }
  function doImport(text, name) {
    if (S.mode === "db" && !S.canWrite) {
      toast("View only: an admin can import lists");
      return;
    }
    const rows = parseCSV(String(text).replace(/^﻿/, ""));
    if (rows.length < 2) {
      IMP.msg = '<p class="err small">No data rows found. The first row must hold the column names.</p>';
      renderImp();
      return;
    }
    const head = rows[0].map((h) =>
      String(h).trim().toLowerCase().replace(/[_"]/g, " ").replace(/\s+/g, " ").trim(),
    );
    const col = {};
    for (const [k, al] of Object.entries(ALIAS)) {
      const i = head.findIndex((h) => al.includes(h));
      if (i >= 0) col[k] = i;
    }
    if (col.address == null) {
      IMP.msg = '<p class="err small">No address column found. Name one column "address".</p>';
      renderImp();
      return;
    }
    const data = rows.slice(1, 501);
    const out = [];
    const why = {};
    const skip = (r) => {
      why[r] = (why[r] || 0) + 1;
    };
    for (const r of data) {
      const g = (k) => (col[k] != null ? String(r[col[k]] ?? "").trim() : "");
      const addr = g("address");
      if (!addr) {
        skip("no address");
        continue;
      }
      const pt = g("ptype");
      if (
        pt &&
        !/single|sfr|sfh/i.test(pt) &&
        /condo|multi|duplex|triplex|fourplex|commercial|land|lot|mobile|manufactured|apartment|town/i.test(pt)
      ) {
        skip("not single-family");
        continue;
      }
      const lists = [
        ...new Set(
          g("list")
            .split(/[;|\/,]+/)
            .map(listKey)
            .filter(Boolean),
        ),
      ];
      let eq = numv(g("equity"));
      if (eq != null && eq > 0 && eq <= 1) eq *= 100;
      out.push({
        address: addr.replace(/\s+/g, " ").slice(0, 80),
        city: g("city").slice(0, 40),
        state: (g("state") || "FL").toUpperCase().slice(0, 2),
        zip: (g("zip").match(/\d{5}/) || [""])[0],
        county: g("county")
          .replace(/ county$/i, "")
          .slice(0, 30),
        lists,
        value: numv(g("value")),
        equity: eq == null ? null : Math.round(eq),
        owner: g("owner").slice(0, 60),
        parcel: g("parcel").slice(0, 30),
        partner: g("partner").slice(0, 20),
      });
    }
    if (rows.length - 1 > data.length) why["over the 500-row limit"] = rows.length - 1 - data.length;
    const b = {
      id: "b" + Date.now().toString(36),
      name: String(name || "list.csv").slice(0, 60),
      at: Date.now(),
      by: S.uid,
      read: rows.length - 1,
      skipped: Object.values(why).reduce((a, c) => a + c, 0),
      why,
      rows: out,
    };
    if (JSON.stringify(b).length > 240000) {
      IMP.msg =
        '<p class="err small">This file is too large for one import. Split it into smaller files.</p>';
      renderImp();
      return;
    }
    S.imports = [...(S.imports || []), b];
    rebuild();
    const st2 = D.impStats.find((x) => x.id === b.id) || { added: 0, merged: 0 };
    if (S.mode === "db" && S.canWrite)
      queueWrite("imp:" + b.id, () => S.db.collection("imports").doc(b.id).set(b));
    else saveImports();
    logEvt(`Imported ${b.name}: ${st2.added} added, ${st2.merged} merged, ${b.skipped} skipped`);
    IMP.msg = `<p class="small"><b>${esc(b.name)}:</b> read ${b.read} rows · added ${st2.added} new records · merged ${st2.merged} into existing records (lists stacked) · skipped ${b.skipped}${
      b.skipped
        ? " (" +
          esc(
            Object.entries(why)
              .map(([k, v]) => v + " " + k)
              .join(", "),
          ) +
          ")"
        : ""
    }.</p>`;
    if (st2.added) {
      F.tab = "all";
      F.sort = "newest";
      F.page = 0;
    }
    render(cur);
    counts();
    renderImp();
  }
  function undoImport(id) {
    if (S.mode === "db" && !S.canWrite) return;
    const b = (S.imports || []).find((x) => x.id === id);
    S.imports = (S.imports || []).filter((x) => x.id !== id);
    if (S.mode === "db") queueWrite("imp:" + id, () => S.db.collection("imports").doc(id).delete());
    else saveImports();
    rebuild();
    logEvt("Import undone: " + (b ? b.name : id));
    IMP.msg = '<p class="small">Import removed.</p>';
    render(cur);
    counts();
    renderImp();
  }

  /* ---------- AI QUALIFIER ---------- */
  const QS = { lead: "", chat: [], q: {}, loaded: null, busy: false, alert: null };
  const STOPRX =
    /^\s*(stop|stop all|unsubscribe|remove( me)?|quit|cancel|end)\b|wrong number|not interested|don'?t (text|contact|call) me|leave me alone/i;
  const UPSETRX = /\b(lawyer|attorney|sue|lawsuit|harass|police|report you|scam)\b/i;
  const QSTEPS = [
    ["owner", (l) => `Thanks for getting back to me! Are you the owner of ${l.address}?`],
    ["reason", () => "What has you thinking about selling?"],
    ["timeline_days", () => "If the price worked, how soon would you want to close?"],
    ["condition", () => "How is the condition? Anything major like the roof, AC, or foundation?"],
    ["occupancy", () => "Is anyone living there now?"],
    ["asking", () => "Do you have a number in mind?"],
    ["call_time", () => "Great, Reed can call you today. What time works best?"],
  ];
  const GROUPS = [
    ["Financial pressure", /behind|foreclos|bank|tax|lien|afford|payment|debt|owe|bills|money/i],
    [
      "Condition or ownership burden",
      /repair|roof|tenant|vacant|inherit|passed|estate|fix|mold|damage|old house|too much work|empty/i,
    ],
    ["Life change", /divorce|death|died|job|move|moving|relocat|health|retire|downsiz|sick|family/i],
    ["Sale circumstances", /listed|didn'?t sell|no offers|cash|quick|showings|agent|realtor/i],
  ];
  function parseTimeline(t) {
    t = t.toLowerCase();
    if (/asap|as soon|right away|immediately|fast|now|this week/.test(t)) return 14;
    if (/this month|few weeks|couple weeks/.test(t)) return 30;
    if (/next year|no rush|not sure|someday|eventually/.test(t)) return 365;
    const m = t.match(/(\d+(?:\.\d+)?)\s*(day|week|month|year)/);
    if (m) {
      const n = +m[1];
      return Math.round(n * { day: 1, week: 7, month: 30, year: 365 }[m[2]]);
    }
    if (/summer|spring|fall|winter|june|july|after the lease/.test(t)) return 200;
    if (/january|february|march|30 days|next month/.test(t)) return 45;
    return null;
  }
  function parseMoney(t) {
    const m = t.replace(/,/g, "").match(/\$?\s*(\d+(?:\.\d+)?)\s*(k|thousand|m|million)?/i);
    if (!m) return null;
    let n = +m[1];
    const u = (m[2] || "").toLowerCase();
    if (u.startsWith("k") || u === "thousand") n *= 1000;
    else if (u.startsWith("m")) n *= 1e6;
    else if (n < 1000) n *= 1000;
    return n >= 10000 ? n : null;
  }
  const TL_RX =
    /\b(asap|as soon|right away|immediately|now|this week|this month|next month|next year|no rush|someday|eventually|summer|spring|fall|winter|january|february|march|april|june|july|august|september|october|november|december|\d+\s*(?:day|week|month|year)s?)\b/i;
  const COND_RX =
    /\b(roof|a\/c|ac unit|hvac|foundation|plumbing|electrical|kitchen|bath(room)?s?|repairs?|leaks?|leaking|mold|water damage|fire|termites?|gut|fixer|needs work|cosmetic)\b/i;
  const OCC_RX =
    /\b(vacant|empty|nobody|no one|i live|we live|living there|lives there|tenants?|renters?|rented|lease)\b/i;
  const ASK_HOW = /how did you get|where did you get|who gave you|how'?d you get/i;
  const ASK_OFFER =
    /what('?s| is) (your|the) offer|how much (will|would|can|could) you|what would you pay|what can you offer/i;
  function moneyIn(t, loose) {
    const m = t
      .replace(/,/g, "")
      .match(/\$\s?(\d+(?:\.\d+)?)\s*(k|m|thousand|million)?|(\d+(?:\.\d+)?)\s*(k|thousand|m|million)\b/i);
    let n = null,
      u = "";
    if (m) {
      n = +(m[1] || m[3]);
      u = (m[2] || m[4] || "").toLowerCase();
    } else if (loose) {
      const b = t.replace(/,/g, "").match(/\b(\d{2,7})\b/);
      if (b) n = +b[1];
    }
    if (n == null) return null;
    if (u.startsWith("k") || u === "thousand") n *= 1000;
    else if (u.startsWith("m")) n *= 1e6;
    else if (n < 1000) n *= 1000;
    return n >= 10000 && n < 5e7 ? n : null;
  }
  function extract(t, cur) {
    t = t.replace(/(\d),(\d{3})/g, "$1$2");
    const u = {};
    const q = QS.q;
    if (q.owner === undefined) {
      if (/\b(executor|personal rep|representative|heir|power of attorney|poa|trustee)\b/i.test(t)) {
        u.owner = true;
        u.decision_maker = true;
      } else if (cur === "owner" && /\b(tenant|renter|i rent)\b/i.test(t)) {
        u.owner = false;
        u.decision_maker = false;
      } else if (
        /\b(i own|my (house|home|property)|it'?s mine|i'?m the owner)\b/i.test(t) ||
        (cur === "owner" && /^\s*(y|yes|yeah|yep|yup|correct|that'?s me|i am|sure|it is)\b/i.test(t))
      ) {
        u.owner = true;
        u.decision_maker = true;
      } else if (cur === "owner" && /\b(no|nope|not me|not mine|wrong)\b/i.test(t)) {
        u.owner = false;
        u.decision_maker = false;
      }
    }
    if (q.reason === undefined) {
      const g = GROUPS.find((g) => g[1].test(t));
      if (
        g &&
        !(
          cur === "timeline_days" &&
          TL_RX.test(t) &&
          !/behind|foreclos|inherit|passed|divorce|tenant|repair/i.test(t)
        )
      ) {
        u.reason = t.slice(0, 160);
        u.group = g[0];
      } else if (cur === "reason") {
        u.reason = t.slice(0, 160);
        u.group = null;
      }
    }
    if (q.timeline_days === undefined && TL_RX.test(t)) {
      const d = parseTimeline(t);
      if (d != null) u.timeline_days = d;
    }
    if (q.condition === undefined && (COND_RX.test(t) || cur === "condition")) u.condition = t.slice(0, 140);
    if (q.occupancy === undefined) {
      if (OCC_RX.test(t)) {
        u.occupancy = /vacant|empty|nobody|no one/i.test(t)
          ? "Vacant"
          : /tenant|renter|rented|lease/i.test(t)
            ? "Tenant occupied"
            : "Owner occupied";
      } else if (cur === "occupancy") u.occupancy = t.slice(0, 80);
    }
    if (q.liens === undefined) {
      if (/free and clear|paid off|no mortgage|own it outright/i.test(t)) u.liens = "Free and clear";
      else {
        const m = t
          .replace(/,/g, "")
          .match(
            /\bowe[sd]?\s*(?:about|around|roughly|like|maybe)?\s*(\$?\s?\d+(?:\.\d+)?\s*(?:k|thousand)?)/i,
          );
        if (m) {
          const v = moneyIn(m[1], true);
          if (v) u.liens = "Owes about " + money(v);
        } else if (/\b(back taxes|lien|heloc|second mortgage)\b/i.test(t)) u.liens = t.slice(0, 80);
      }
    }
    if (q.asking === undefined) {
      const t2 = t.replace(/\bowe[sd]?[^.,;]*/gi, "");
      if (
        cur === "asking" &&
        /make (me )?an offer|not sure|no idea|don'?t know|whatever|you tell me|no number/i.test(t)
      )
        u.asking = null;
      else {
        const v = moneyIn(t2, cur === "asking");
        if (v && (cur === "asking" || /\b(want|asking|looking for|need|get|number|take)\b/i.test(t2)))
          u.asking = v;
      }
      if (cur === "asking" && u.asking === undefined && u.liens) u.asking = null;
    }
    if (q.call_time === undefined && cur === "call_time") u.call_time = t.slice(0, 60);
    return u;
  }
  function ackFor(u) {
    if (u.group === "Financial pressure") return "I'm sorry you're dealing with that. ";
    if (u.reason && /passed|died|death|estate|inherit|mother|father/i.test(u.reason))
      return "I'm sorry for your loss. ";
    if (u.reason) return "That makes sense. ";
    if (u.condition && /roof|foundation|leak|mold|fire/i.test(u.condition)) return "Thanks, that helps. ";
    return "";
  }
  function scriptedTurn(l, text) {
    const q = QS.q;
    const c0 = QSTEPS.find((s) => q[s[0]] === undefined);
    const cur = c0 ? c0[0] : null;
    const t = String(text).trim();
    let pre = "";
    if (ASK_HOW.test(t))
      pre =
        "Your property came up in public records, and we use a data service to find owner contact information. ";
    else if (ASK_OFFER.test(t) && cur !== "asking")
      pre = "Reed goes over numbers on a short call; it depends on condition and recent sales nearby. ";
    const u = pre ? {} : extract(t, cur);
    if (!pre && cur && u[cur] === undefined) {
      if (cur === "owner") {
        u.owner = true;
        u.decision_maker = null;
      } else if (cur === "asking") u.asking = null;
      else if (cur === "timeline_days") {
        if (!QS.clar) {
          QS.clar = 1;
          Object.assign(q, u);
          return {
            reply: (ackFor(u) + "Roughly how soon would you want to close: days, weeks or months?").trim(),
            done: false,
            updates: u,
          };
        }
        u.timeline_days = 180;
      }
    }
    Object.assign(q, u);
    if (q.owner === false)
      return {
        reply:
          "Thanks for letting me know. Could you share who handles decisions for the property? If not, no problem at all.",
        done: true,
        updates: u,
      };
    if (u.timeline_days != null && u.timeline_days > 120)
      return {
        reply:
          ackFor(u) +
          "Thanks for being upfront. I'll check back closer to then, and you can reach Reed any time before.",
        done: true,
        updates: u,
      };
    const n2 = QSTEPS.find((s) => q[s[0]] === undefined);
    if (!n2)
      return {
        reply: "Thank you. I've passed that to Reed, and he'll call you then.",
        done: true,
        updates: u,
      };
    return { reply: (pre || ackFor(u)) + n2[1](l), done: false, updates: u };
  }
  async function aiTurn(l, text) {
    const prompt = `You are Agent 3, the seller-qualification texting assistant for BrightPath Home Buyers. The named contact is Reed.
Tone: calm, respectful and brief: one or two sentences, under 300 characters. These owners are often under stress; never pressure them.
Ask ONE question at a time, in this order, skipping anything already answered:
1. Are they the owner of the property (or the decision-maker)?
2. What has them thinking about selling?
3. If the price worked, how soon would they want to close?
4. Condition: anything major like the roof, AC, or foundation?
5. Is anyone living there now?
6. Do they have a number in mind?
7. Hand off: "Great, Reed can call you today. What time works best?" When they give a time, thank them and end.
If they say the timeline is more than about 4 months, thank them, say you'll check back closer to then, and end.
Never make or hint at an offer amount, never give legal, tax or financial advice. If asked how we got their number: their property came up in public records and we use a data service to find owner contact information.
Property: ${l.address}, ${l.city}, ${l.state}. Lists: ${l.list.join(", ")}.
Answers captured so far (JSON): ${JSON.stringify(QS.q)}
Conversation so far:
${QS.chat.map((m) => (m.who === "seller" ? "Seller: " : "Agent: ") + m.text).join("\n")}
Return only JSON with this shape: {"reply": string, "updates": {"owner": boolean, "decision_maker": boolean, "reason": string, "group": "Condition or ownership burden"|"Financial pressure"|"Life change"|"Sale circumstances", "timeline_days": number, "condition": string, "occupancy": string, "asking": number, "liens": string, "call_time": string}, "done": boolean}
In "updates" include only fields the seller's latest message answers. timeline_days is a number of days (ASAP = 14). asking is in dollars.`;
    const v = await S.sample.json(prompt, { modelTier: "default" });
    if (!v || typeof v.reply !== "string") throw new Error("bad");
    const u = {};
    const allow = [
      "owner",
      "decision_maker",
      "reason",
      "group",
      "timeline_days",
      "condition",
      "occupancy",
      "asking",
      "liens",
      "call_time",
    ];
    for (const k of allow)
      if (v.updates && v.updates[k] !== undefined && v.updates[k] !== null) u[k] = v.updates[k];
    if (u.timeline_days != null) u.timeline_days = +u.timeline_days || null;
    if (u.asking != null) u.asking = +u.asking || null;
    Object.assign(QS.q, u);
    return { reply: v.reply.slice(0, 400), done: !!v.done, updates: u };
  }
  const TESTLEAD = {
    id: "TEST",
    address: "2219 Example Ave",
    city: "Orlando",
    state: "FL",
    list: ["code_violation"],
    value: 210000,
    arv: 240000,
    demo: true,
  };
  const curQLead = () => (QS.lead === "TEST" ? TESTLEAD : leadById(QS.lead));
  async function sendSeller(text) {
    text = String(text || "").trim();
    if (!text || QS.busy) return;
    $("#qIn").value = "";
    const l = curQLead();
    QS.chat.push({ who: "seller", text: text.slice(0, 500) });
    if (STOPRX.test(text)) {
      QS.chat.push({ who: "ai", text: "Understood, I won't contact you again." });
      QS.chat.push({ who: "sys", text: "Marked do not contact in every channel." });
      QS.q.dnc = true;
      if (QS.lead !== "TEST")
        saveLead(
          l.id,
          { stage: "dnc", dnc: true, chat: QS.chat.slice(-40) },
          `${l.address}: seller opted out (${text.slice(0, 30)})`,
        );
      drawQ();
      return;
    }
    if (UPSETRX.test(text)) {
      QS.chat.push({ who: "sys", text: "Agent stopped. Reed alerted to follow up personally." });
      QS.alert = "Seller is upset or mentioned a lawyer: Reed alerted, AI paused.";
      logEvt(`${l.address}: AI paused, Reed alerted (upset seller)`);
      drawQ();
      return;
    }
    QS.busy = true;
    drawQ();
    let r = null;
    if (S.sample) {
      try {
        r = await aiTurn(l, text);
      } catch (e) {
        if (e && e.code === "not_granted") {
          S.sample = null;
          $("#qMode").textContent = "Smart script";
        }
        r = null;
      }
    }
    if (!r) r = scriptedTurn(l, text);
    QS.busy = false;
    QS.chat.push({ who: "ai", text: r.reply });
    if (r.done) {
      const T = temp(QS.q, l);
      QS.chat.push({
        who: "sys",
        text:
          T === "HOT"
            ? "HOT: hand-off to Reed with summary and offer prep."
            : T === "WARM"
              ? "WARM: moved to long-term nurture, rescore when things change."
              : "Conversation ended.",
      });
    }
    drawQ();
  }

  /* ---------- COMPLIANCE ---------- */
  const CT = {
    phone: "(407) 555-0142",
    state: "FL",
    channel: "sms",
    consent: false,
    national: false,
    stateDnc: false,
    internal: false,
    landline: false,
    hour: nowHourET(),
    callsToday: 0,
  };
  const STATEFLAGS = [
    [
      "Illinois",
      "Wholesaling more than one property in 12 months needs a real estate broker license",
      "Hold Illinois until a licensed partner or broker is in place; cap at one deal per 12 months",
    ],
    [
      "Washington",
      "Commercial texts to Washington residents are barred; a Washington area code is presumed in-state",
      "Block all cold texts to 206, 253, 360, 425, 509, 564; use mail, calls and email",
    ],
    [
      "Florida",
      "Telephone Solicitation Act limits calling hours and number of calls, covers automated texts",
      "Quiet hours 8 AM to 8 PM local; at most 3 calls in 24 hours on one subject; STOP honored at once",
    ],
    [
      "NE, IA, MO, TN, WI",
      "State laws address wholesaling directly (disclosures or licensing)",
      "Attorney supplies each disclosure; the contract generator inserts it",
    ],
    [
      "Kentucky",
      "Some sources report a license is needed to wholesale; not verified",
      "Attorney confirms before launch",
    ],
    [
      "All states",
      "Federal TCPA and the National Do Not Call Registry",
      "Scrub every number before contact; keep consent and opt-out records 4+ years; honor any opt-out by any reasonable means",
    ],
  ];

  /* ---------- shared view helpers ---------- */
  const HPAL = [
    ["#e9ded0", "#c6b092", "#9b8b72"],
    ["#d9e1db", "#aebeb0", "#718d80"],
    ["#e6ddd4", "#bd9a85", "#9b705f"],
    ["#dce1e6", "#a8b7c4", "#73899c"],
  ];
  function house(seed, large) {
    const [bg, lt, dk] = HPAL[hashN(String(seed)) % 4];
    return `<svg class="house-art${large ? " large" : ""}" viewBox="0 0 320 190" role="img" aria-label="Illustrative property elevation"><rect width="320" height="190" fill="${bg}"></rect><path d="M0 149Q70 130 150 148T320 142V190H0Z" fill="${lt}" opacity=".45"></path><circle cx="263" cy="34" r="23" fill="#faf7ef" opacity=".75"></circle><path d="M61 160V88l96-51 102 51v72Z" fill="#fbf7ee"></path><path d="M43 91 156 29 273 91 265 103 156 47 51 103Z" fill="${dk}"></path><path d="M82 93h42v42H82zM192 93h42v42h-42z" fill="${lt}"></path><path d="M103 93v42m-21-21h42m89-21v42m-21-21h42" stroke="#fbf7ee" stroke-width="3"></path><path d="M143 107h31v53h-31z" fill="${dk}"></path><circle cx="166" cy="137" r="2" fill="#fbf7ee"></circle><path d="m150 160-14 30h62l-18-30" fill="#f5efe5" opacity=".7"></path><path d="M34 154V93m-16 29 16-25 15 25m-30 14 15-24 17 24" stroke="${dk}" stroke-width="7" stroke-linecap="round"></path><ellipse cx="267" cy="155" rx="27" ry="12" fill="${dk}" opacity=".8"></ellipse></svg>`;
  }
  const heading = (eb, h1, p, acts = "") =>
    `<div class="page-heading"><div><div class="eyebrow">${eb}</div><h1>${h1}</h1><p>${p}</p></div>${acts ? `<div class="heading-actions">${acts}</div>` : ""}</div>`;
  const sigClass = (k) =>
    ({ preforeclosure: "pre-foreclosure", code_violation: "code-violation", probate: "probate" })[k] ||
    "pre-foreclosure";
  const sigs = (l) => {
    const ls = l.list || [];
    if (!ls.length) return "";
    return `<div class="signal-stack"><span class="signal ${sigClass(ls[0])}">${esc(LISTS[ls[0]] || ls[0])}</span>${ls.length > 1 ? `<span class="extra-signal">+${ls.length - 1}</span>` : ""}</div>`;
  };
  const scoreH = (s) =>
    `<span class="score ${s >= 70 ? "high" : s >= S.cfg.cutoff ? "medium" : "low"}"><span></span>${esc(s)}<small>/100</small></span>`;
  function badgeFor(l) {
    const s = stageOf(l);
    if (s === "dnc")
      return `<span class="badge blocked"><span class="badge-dot"></span>Do not contact</span>`;
    if (["hot", "offer", "contract", "assigned", "closed"].includes(s))
      return `<span class="badge hot">${L("flame", 11)}Hot</span>`;
    if (s === "warm") return `<span class="badge warm"><span class="badge-dot"></span>Warm</span>`;
    if (s === "cold") return `<span class="badge cold"><span class="badge-dot"></span>Cold</span>`;
    if (s === "qualifying")
      return `<span class="badge neutral"><span class="badge-dot"></span>Qualifying</span>`;
    if (s === "queued")
      return `<span class="badge cold"><span class="badge-dot"></span>Skip trace queued</span>`;
    return `<span class="badge neutral"><span class="badge-dot"></span>Unqualified</span>`;
  }
  function partnerH(l) {
    const n = l.source_partner || "Unassigned";
    return `<span class="partner-avatar ${n === "Reed" ? "" : "sage"}">${esc(n[0])}</span><span class="partner-name">${esc(n)}</span>`;
  }
  const propCell = (l) =>
    `<button class="property-cell" data-open="${esc(l.id)}" type="button">${house(l.id)}<span><strong>${esc(l.address)}</strong><small>${esc(l.city)}, ${esc(l.state)} · ${esc(l.county)}</small></span></button>`;
  const leadRow = (l, val) =>
    `<tr data-open="${esc(l.id)}"><td>${propCell(l)}</td><td>${sigs(l)}</td><td>${scoreH(l.score)}</td><td>${badgeFor(l)}</td>${val ? `<td class="numeric">${l.value ? money(l.value) : "Unverified"}</td>` : ""}<td>${partnerH(l)}</td><td><button class="icon-btn" type="button" aria-label="Open">${L("arrow-up-right", 16)}</button></td></tr>`;
  const ownerLabel = (l) =>
    (({
      estate: "Estate / life estate",
      trust: "Trust",
      company: "Company (LLC, Inc.)",
      individual: "Individual",
    })[l.owner_type] || "Unknown") +
    (l.homestead ? ", homestead" : "") +
    (l.absentee ? ", absentee" : "") +
    (l.out_state ? " (" + l.mail_state + ")" : "");
  const srcName = (l) => (l.demo ? "Demo seller" : l.imported ? "Imported list" : "County record");
  const RUN = () =>
    new Date(D.realMeta.pulled_at).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZone: "America/New_York",
    });
  const when = (t) =>
    new Date(t).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  const copy = (t, m) =>
    navigator.clipboard.writeText(t).then(
      () => toast(m),
      () => toast("Copy was blocked by the browser"),
    );
  const two = (n) => String(n).padStart(2, "0");
  const LABEL = {
    today: "Overview",
    leads: "Properties",
    pipeline: "Deal pipeline",
    qualifier: "Qualification",
    markets: "Market scout",
    sources: "Data sources",
    modules: "Automation",
    activity: "Activity log",
  };
  function bindOpen(root) {
    for (const e of document.querySelectorAll(root + " [data-open]"))
      e.addEventListener("click", (ev) => {
        if (ev.target.closest("select,a,input")) return;
        ev.stopPropagation();
        openLead(e.dataset.open);
      });
  }
  function footer() {
    return `<footer class="app-footer"><span>MF CAPITAL VENTURES <span>×</span> BRIGHTPATH HOME BUYERS</span><span>Thoughtful decisions. Better opportunities.</span></footer>`;
  }
  const demoStrip = () =>
    `<div class="demo-strip"><span><span class="green-dot"></span> INTERACTIVE PROTOTYPE</span><p>Real county records. Sample contacts. ${S.mode === "db" && S.canWrite ? "Changes sync for every admin." : S.mode === "db" ? "View only: admins make changes." : "Your changes are saved in this browser."}</p><button type="button" data-go="modules">What’s connected ${L("arrow-up-right", 14)}</button></div>`;

  /* ---------- router ---------- */
  const VIEWS = Object.keys(LABEL);
  let cur = "today";
  function route() {
    const h = (location.hash || "").slice(1);
    cur = VIEWS.includes(h) ? h : "today";
    for (const a of document.querySelectorAll(".nav-item")) a.classList.toggle("active", a.dataset.v === cur);
    $("#crumb").textContent = LABEL[cur];
    document.title = LABEL[cur] + " · MF Capital Ventures";
    $(".sidebar").classList.remove("open");
    $("#scrim").style.display = "none";
    render(cur);
    window.scrollTo(0, 0);
  }
  let dirty = false;
  function refresh() {
    const a = document.activeElement;
    if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && a.closest("main,.modal")) {
      dirty = true;
      return;
    }
    render(cur);
    if (openId) openLead(openId, true);
    counts();
  }
  document.addEventListener("focusout", () => {
    if (dirty) {
      dirty = false;
      setTimeout(refresh, 60);
    }
  });
  function render(v) {
    const m = $("#main");
    try {
      m.innerHTML =
        demoStrip() +
        {
          today: vToday,
          leads: vLeads,
          pipeline: vPipe,
          qualifier: vQual,
          markets: vMarkets,
          sources: vSources,
          modules: vModules,
          activity: vActivity,
        }[v]() +
        footer();
      for (const b of m.querySelectorAll("[data-go]"))
        b.addEventListener("click", () => {
          location.hash = "#" + b.dataset.go;
        });
      (AFTER[v] || (() => {}))();
    } catch (e) {
      console.error(e);
      m.innerHTML =
        demoStrip() +
        `<div class="page-heading"><div><h1>Something went wrong</h1><p>${esc(e.message)}</p></div></div>`;
    }
  }
  const AFTER = {};
  function counts() {
    $("#nLeads").textContent = int(D.all.length);
  }

  /* ---------- OVERVIEW ---------- */
  function vToday() {
    const s = stats();
    const by = {};
    for (const l of D.all) {
      const x = stageOf(l);
      by[x] = (by[x] || 0) + 1;
    }
    const n = (k) => by[k] || 0;
    const hot = D.all.filter((l) => stageOf(l) === "hot");
    const ready = D.real.filter((l) => stageOf(l) === "ready").sort((a, b) => b.score - a.score);
    const pick = hot[0] || ready[0];
    const L7 = D.realMeta.log.slice(-7).map((x) => x.relevant);
    const m7 = Math.max(1, ...L7);
    const buckets = [40, 45, 50, 55, 60, 65, 70].map(
      (b, i, a) => D.real.filter((l) => l.score >= b && (i === a.length - 1 || l.score < a[i + 1])).length,
    );
    const mb = Math.max(1, ...buckets);
    const st = [n("outreach"), n("qualifying"), n("warm"), n("hot"), n("offer"), n("contract"), n("closed")];
    const ms = Math.max(1, ...st);
    const offers = n("offer") + n("contract") + n("assigned") + n("closed");
    const ob = [0, 0, 0, 0, n("offer"), n("contract") + n("assigned"), n("closed")];
    const mo = Math.max(1, ...ob);
    const bars = (v, m, c) =>
      `<div class="mini-bars ${c}" aria-hidden="true">${v.map((x) => `<i style="height: ${Math.max(8, (x / m) * 85).toFixed(2)}%;"></i>`).join("")}</div>`;
    const chart = [
      ["New", n("outreach") + n("cold"), "rgb(239, 112, 67)"],
      ["Qualified", n("qualifying") + n("warm"), "rgb(241, 150, 112)"],
      ["Appointment", n("hot"), "rgb(244, 186, 152)"],
      ["Offer prep", n("offer") + n("contract"), "rgb(143, 169, 154)"],
      ["Closed", n("assigned") + n("closed"), "rgb(46, 92, 73)"],
    ];
    const cm = Math.max(1, ...chart.map((c) => c[1]));
    const top = D.real
      .slice()
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
    return (
      heading(
        "YOUR ACQUISITIONS, AT A GLANCE",
        "See the signal. Find the opportunity.",
        `${int(D.real.length)} real Orlando homes scored from the latest county pull on ${esc(RUN())}.`,
        `<button class="btn secondary " type="button" id="tExp">${L("download", 15)} Export</button><button class="btn primary " type="button" id="tImp">${L("plus", 17)} Import leads</button>`,
      ) +
      `<div class="metrics-grid"><div class="metric-card"><div class="metric-top"><span>Properties in workspace</span>${L("house", 17)}</div><div class="metric-body"><strong>${int(D.all.length)}</strong>${bars(L7, m7, "orange")}</div><div class="metric-detail"><span class="tiny-dot"></span>${int(D.real.length)} from the live county pull</div></div>
<div class="metric-card"><div class="metric-top"><span>High-priority properties</span>${L("target", 17)}</div><div class="metric-body"><strong>${int(s.above)}</strong>${bars(buckets, mb, "green")}</div><div class="metric-detail"><span class="tiny-dot"></span>Property score ≥${S.cfg.cutoff} · ready for skip trace</div></div>
<div class="metric-card"><div class="metric-top"><span>Qualified hot sellers</span>${L("flame", 17)}</div><div class="metric-body"><strong>${two(n("hot"))}</strong>${bars(st, ms, "orange")}</div><div class="metric-detail"><span class="tiny-dot"></span>Motivated · ready within 60 days</div></div>
<div class="metric-card"><div class="metric-top"><span>Offers prepared</span>${L("file-text", 17)}</div><div class="metric-body"><strong>${two(offers)}</strong>${bars(ob, mo, "blue")}</div><div class="metric-detail"><span class="tiny-dot"></span>${n("hot")} appointments in the pipeline</div></div></div>
<div class="overview-middle"><section class="panel pipeline-summary"><div class="panel-heading"><div><h2>From first signal to signed deal</h2><p>Your active acquisition pipeline</p></div><button class="text-button" type="button" data-go="pipeline">View pipeline ${L("arrow-up-right", 14)}</button></div>
<div class="pipeline-chart">${chart.map((c) => `<button class="chart-column" type="button" data-go="pipeline"><div class="chart-column-value">${two(c[1])}</div><div class="chart-track"><div style="height: ${Math.max(12, (c[1] / cm) * 163.636).toFixed(3)}px; background: ${c[2]};"><span></span></div></div><span class="chart-column-label">${c[0]}</span></button>`).join("")}</div>
<div class="chart-footer"><span><span class="green-dot"></span> Live workspace data</span><small>Suppressed sellers excluded</small></div></section>
<section class="focus-card"><div class="focus-top"><span class="focus-icon">${L("sparkles", 20)}</span><span class="badge dark">NEXT BEST ACTION</span></div><h2>A little focus.<br>A better next move.</h2><p>${hot.length ? `${hot.length} hot sellers are waiting for Reed. Start with the strongest signal.` : `${int(ready.length)} properties are ready for skip tracing. Start with a strong signal.`}</p>
${pick ? `<div class="focus-property" data-open="${esc(pick.id)}">${house(pick.id)}<span><strong>${esc(pick.address)}</strong><small>${stageOf(pick) === "hot" ? "Hot seller · ready for Reed" : "Ready for skip trace"}</small></span>${L("arrow-up-right", 14)}</div><button class="btn primary " type="button" data-open="${esc(pick.id)}">${stageOf(pick) === "hot" ? "Open the seller record" : "Open the property"} ${L("arrow-right", 16)}</button>` : ""}<span class="focus-footnote">Human judgment stays at the center.</span></section></div>
<section class="panel"><div class="panel-heading"><div><h2>Properties worth a closer look <span class="count-pill">${int(s.above)}</span></h2><p>Ranked by opportunity. Seller motivation is verified separately.</p></div><button class="text-button" type="button" data-go="leads">View all properties ${L("arrow-up-right", 14)}</button></div><div class="table-scroll"><table class="leads-table"><thead><tr><th>Property</th><th>Distress signals</th><th>Property score</th><th>Seller status</th><th>Source partner</th><th></th></tr></thead><tbody>${top.map((l) => leadRow(l, false)).join("")}</tbody></table></div></section>
<div class="overview-bottom"><section class="panel"><div class="panel-heading"><div><h2>Workflow pulse</h2><p>A clear view of what is running</p></div><span class="green-dot"></span></div><div class="workflow-list">${[
        [
          "database",
          "Property intake",
          "Orlando open-data API + Florida tax roll + CSV import",
          "Live",
          "success",
        ],
        [
          "target",
          "Scoring &amp; deduplication",
          "Parcel match · explainable rules · attribution kept",
          "Active",
          "success",
        ],
        [
          "message-square",
          "Seller qualification",
          S.sample ? "AI model answers test sellers" : "Guided script · live AI model optional",
          S.sample ? "Live" : "Guided",
          S.sample ? "success" : "neutral",
        ],
      ]
        .map(
          (r) =>
            `<div><span class="workflow-icon">${L(r[0], 17)}</span><span><strong>${r[1]}</strong><small>${r[2]}</small></span><span class="badge ${r[4]}">${r[3]}</span></div>`,
        )
        .join("")}</div></section>
<section class="panel"><div class="panel-heading"><div><h2>Latest activity</h2><p>Every important step, accounted for</p></div><button class="text-button" type="button" data-go="activity">View log ${L("arrow-up-right", 14)}</button></div><div class="activity-preview">${S.log
        .slice(0, 3)
        .map(
          (x) =>
            `<div><span class="activity-dot success"></span><span><strong>${esc(x.text)}</strong><small>${esc(when(x.t))}</small></span>${L("circle-check", 15)}</div>`,
        )
        .join("")}</div></section></div>`
    );
  }
  AFTER.today = () => {
    bindOpen("#main");
    $("#tExp").addEventListener("click", () => copyCSV(D.all));
    $("#tImp").addEventListener("click", () => {
      IMP.open = true;
      renderImp();
    });
  };
  function copyCSV(rows) {
    const head = [
      "id",
      "source",
      "address",
      "city",
      "county",
      "state",
      "zip",
      "score",
      "stage",
      "lists",
      "value",
      "equity_est",
      "owner_type",
      "source_partner",
    ];
    copy(
      [head.join(",")]
        .concat(
          rows.map((l) =>
            [
              l.id,
              srcName(l),
              l.address,
              l.city,
              l.county,
              l.state,
              l.zip,
              l.score,
              stageOf(l),
              l.list.join("|"),
              l.value ?? "",
              l.equity ?? "",
              l.owner_type || "",
              l.source_partner || "",
            ]
              .map((v) => '"' + String(v ?? "").replace(/"/g, '""') + '"')
              .join(","),
          ),
        )
        .join("\n"),
      rows.length + " rows copied as CSV",
    );
  }

  /* ---------- PROPERTIES ---------- */
  const F = { q: "", tab: "all", county: "", sort: "score", page: 0 };
  const HOTS = ["hot", "offer", "contract", "assigned", "closed"];
  const TABS = [
    ["all", "All leads", (l) => true],
    ["hot", "Hot", (l) => HOTS.includes(stageOf(l))],
    ["warm", "Warm", (l) => stageOf(l) === "warm"],
    ["unq", "Unqualified", (l) => !HOTS.includes(stageOf(l)) && !["warm", "dnc"].includes(stageOf(l))],
    ["dnc", "Do not contact", (l) => stageOf(l) === "dnc"],
  ];
  function filtered() {
    const q = F.q.trim().toLowerCase();
    const tf = (TABS.find((t) => t[0] === F.tab) || TABS[0])[2];
    return D.all
      .filter(
        (l) =>
          tf(l) &&
          (!F.county || l.county === F.county) &&
          (!q ||
            (
              l.address +
              " " +
              l.zip +
              " " +
              (l.parcel || "") +
              " " +
              l.city +
              " " +
              l.county +
              " " +
              (l.owner || "")
            )
              .toLowerCase()
              .includes(q)),
      )
      .sort(
        {
          score: (a, b) => b.score - a.score,
          newest: (a, b) => String(b.first_signal || "").localeCompare(String(a.first_signal || "")),
          value: (a, b) => (b.value || 0) - (a.value || 0),
        }[F.sort],
      );
  }
  function vLeads() {
    const counties = [...new Set(D.all.map((l) => l.county).filter(Boolean))].sort();
    return (
      heading(
        "YOUR PROPERTY INTELLIGENCE",
        "A strong signal starts here.",
        "One record per property. Every source, signal, and next step in view.",
        `<button class="btn secondary " type="button" id="lExp">${L("download", 15)} Export</button><button class="btn primary " type="button" id="lImp">${L("plus", 17)} Import leads</button>`,
      ) +
      `<div class="property-tabs">${TABS.map((t) => `<button class="${F.tab === t[0] ? "active" : ""}" type="button" data-tab="${t[0]}">${t[1]}<span>${int(D.all.filter(t[2]).length)}</span></button>`).join("")}</div>
<section class="panel"><div class="table-toolbar"><div class="field-search">${L("search", 16)}<input id="fq" placeholder="Search address, owner, parcel…" value="${esc(F.q)}" aria-label="Search properties"></div><div class="filter-controls"><label class="select-wrap">${L("map-pin", 14)}<select id="fco" aria-label="County"><option value="">All counties</option>${counties.map((c) => `<option ${F.county === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label><label class="select-wrap">${L("list-filter", 15)}<select id="fso" aria-label="Sort"><option value="score">Highest score</option><option value="newest">Newest first</option><option value="value">Highest value</option></select></label></div></div>
<div class="table-scroll"><table class="leads-table" id="ltbl"></table></div><div class="pagination"><span id="pgi"></span><div><button class="btn secondary " type="button" id="prev">${L("chevron-left", 14)} Previous</button><span id="pgn">1</span><button class="btn secondary " type="button" id="next">Next ${L("chevron-right", 14)}</button></div></div></section>
<div class="info-line">${L("shield-check", 15)} Property scores identify opportunities. Hot status requires a qualified seller conversation. County records come from City of Orlando code cases (pulled ${esc(RUN())}) matched to the 2026 Florida tax roll; owner names stay off this page.</div>`
    );
  }
  AFTER.leads = () => {
    $("#fso").value = F.sort;
    for (const b of document.querySelectorAll(".property-tabs button"))
      b.addEventListener("click", () => {
        F.tab = b.dataset.tab;
        F.page = 0;
        render("leads");
      });
    $("#fq").addEventListener("input", (e) => {
      F.q = e.target.value;
      F.page = 0;
      lt();
    });
    $("#fco").addEventListener("change", (e) => {
      F.county = e.target.value;
      F.page = 0;
      lt();
    });
    $("#fso").addEventListener("change", (e) => {
      F.sort = e.target.value;
      lt();
    });
    $("#prev").addEventListener("click", () => {
      if (F.page > 0) {
        F.page--;
        lt();
      }
    });
    $("#next").addEventListener("click", () => {
      F.page++;
      lt();
    });
    $("#lExp").addEventListener("click", () => copyCSV(filtered()));
    $("#lImp").addEventListener("click", () => {
      IMP.open = true;
      renderImp();
    });
    lt();
  };
  function lt() {
    const rows = filtered();
    const per = 8;
    const pages = Math.max(1, Math.ceil(rows.length / per));
    F.page = Math.min(F.page, pages - 1);
    const pg = rows.slice(F.page * per, F.page * per + per);
    $("#pgi").textContent = rows.length
      ? `${F.page * per + 1}–${F.page * per + pg.length} of ${int(rows.length)} properties`
      : "0 properties";
    $("#pgn").textContent = F.page + 1;
    $("#prev").disabled = F.page === 0;
    $("#next").disabled = F.page >= pages - 1;
    $("#ltbl").innerHTML =
      `<thead><tr><th>Property</th><th>Distress signals</th><th>Property score</th><th>Seller status</th><th>Est. value</th><th>Source partner</th><th></th></tr></thead><tbody>${pg.map((l) => leadRow(l, true)).join("") || '<tr><td colspan="7"><div class="empty"><h3>No properties match</h3><p>Try another filter.</p></div></td></tr>'}</tbody>`;
    bindOpen("#ltbl");
  }

  /* ---------- PROPERTY DRAWER ---------- */
  let openId = null;
  const MT = { tab: "overview" };
  function layer(html) {
    $("#layer").innerHTML = html;
    const bd = $("#layer .modal-backdrop");
    if (bd)
      bd.addEventListener("click", (e) => {
        if (e.target === bd) closeLayer();
      });
    for (const b of document.querySelectorAll("#layer [data-close]")) b.addEventListener("click", closeLayer);
  }
  function closeLayer() {
    $("#layer").innerHTML = "";
    openId = null;
    IMP.open = false;
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLayer();
  });
  function openLead(id, keep) {
    const l = leadById(id);
    if (!l) return;
    if (!keep && openId !== id) MT.tab = "overview";
    openId = id;
    IMP.open = false;
    const s = stageOf(l);
    const x = st(id);
    const q = Object.assign({}, qualOf(l) || {});
    const has = Object.keys(q).length;
    const qs = has ? qscore(q, l.arv || l.value) : null;
    const arv =
      x.arv ?? l.arv ?? (l.value ? (l.imported ? l.value : Math.round(l.value / 0.85 / 1000) * 1000) : null);
    const rep =
      x.repairs ??
      l.repairs ??
      (l.yr_built && l.sqft
        ? Math.round((l.sqft * (l.yr_built < 1970 ? 35 : l.yr_built < 1990 ? 25 : 15)) / 500) * 500
        : 30000);
    const F6 = [
      ["distress", "Primary distress signal", 30],
      ["stacking", "Stacked lists / repeat cases", 25],
      ["equity", "Estimated equity", 20],
      ["absentee", "Absentee or vacant", 15],
      ["price", "Single-family · in buy box", 10],
      ["owner", "Owner type", 10],
    ];
    const opt = (v, o) =>
      o
        .map(([k, t]) => `<option value="${k}" ${String(v) === String(k) ? "selected" : ""}>${t}</option>`)
        .join("");
    let body = "";
    if (MT.tab === "overview") {
      const ch = l.demo ? channelsFor(l) : null;
      body = `<div class="drawer-property-art">${house(l.id, true)}<span>Illustrative elevation · not a property photo</span></div><div class="property-specs"><span>${L("house", 15)}Single-family</span>${l.yr_built ? `<span>Built ${esc(l.yr_built)}</span>` : ""}${l.sqft ? `<span>${int(l.sqft)} sq ft</span>` : ""}${l.nbhd ? `<span>${esc(l.nbhd)}</span>` : ""}</div>
<div class="detail-metrics"><div><small>Estimated value</small><strong>${l.value ? money(l.value) : "Unverified"}</strong></div><div><small>Estimated equity</small><strong>${l.equity != null ? pct(l.equity) : "Needs vendor data"}</strong></div><div><small>${l.demo ? "Seller" : "Owner"}</small><strong>${esc(l.owner || ownerLabel(l))}</strong></div><div><small>Source Partner</small><strong>${esc(l.source_partner || "Unassigned")}</strong></div></div>
${l.parts ? `<div class="detail-section"><div class="detail-title"><h3>Opportunity score</h3>${scoreH(l.score)}</div><p>Transparent property signals, separate from seller motivation.</p>${F6.map(([k, nm, m]) => `<div class="score-factor"><span>${nm}</span><div><i style="width: ${Math.min(100, ((l.parts[k] || 0) / m) * 100)}%;"></i></div><strong>${l.parts[k] || 0}<small>/${m}</small></strong></div>`).join("")}<div class="signals-detail">${l.list.map((v) => `<span class="badge neutral">${esc(LISTS[v] || v)}</span>`).join("")}${(l.tags || []).map((t) => `<span class="badge ${/Absentee|Out-of-state|vacant/i.test(t) ? "success" : "neutral"}">${esc(t)}</span>`).join("")}</div></div>` : ""}
<div class="detail-section"><div class="detail-title"><h3>Next step</h3>${badgeFor(l)}</div>${l.demo && s !== "dnc" ? `<button class="btn primary " type="button" id="dQual">${L("message-square", 16)} Open qualification studio ${L("arrow-up-right", 13)}</button>` : !l.demo && s === "ready" ? `<button class="btn primary " type="button" id="dSkip">${L("arrow-right", 16)} Queue for skip trace</button>` : ""}
<div class="stage-edit"><label class="form-label">Pipeline stage<select id="dStage">${opt(s, Object.entries(STAGES))}</select></label><button class="btn secondary " type="button" id="dSave">Save stage</button></div></div>
<div class="detail-section"><div class="detail-title"><h3>Compliance gate</h3></div>${
        ch
          ? `<div class="signals-detail">${ch.map((c) => `<span class="badge ${c.r.pass ? "success" : "blocked"}">${c.r.pass ? L("check", 11) : ""}${CHN[c.ch]}${c.r.pass ? "" : " blocked"}</span>`).join("")}</div>${ch
              .filter((c) => !c.r.pass)
              .map(
                (c) =>
                  `<p><b>${CHN[c.ch]}:</b> ${esc(
                    c.r.checks
                      .filter((k) => !k.ok)
                      .map((k) => k.note)
                      .join("; "),
                  )}</p>`,
              )
              .join("")}`
          : `<p>No phone or email yet. The gate runs after skip tracing. ${s === "ready" ? "This record is above the cutoff." : s === "queued" ? "Queued for skip tracing." : "Below the cutoff, so it is not skip traced."}</p>`
      }</div>`;
    } else if (MT.tab === "qual") {
      const T = has ? temp(q, l) : null;
      body = `<div class="callout">${L("flame", 18)}<div><strong>Hot means motivated and ready within 60 days.</strong><p>Owner or decision-maker confirmed, a clear reason to sell, and a timeline of 60 days or less. Property distress alone never establishes motivation.</p></div></div>
<form id="qForm2"><fieldset><div class="form-grid"><label class="form-label">Owner / authorized decision-maker<select id="f_owner">${opt(
        q.owner == null ? "" : q.owner ? "yes" : "no",
        [
          ["", "Not yet asked"],
          ["yes", "Confirmed"],
          ["no", "Not the owner"],
        ],
      )}</select></label><label class="form-label">Motivation group<select id="f_group">${opt(q.group || "", [["", "Not yet known"], ...GROUPS.map((g) => [g[0], g[0]])])}</select></label>
<label class="form-label full">Reason for selling<textarea id="f_reason" rows="3" maxlength="1000" placeholder="Record the seller’s own reason…">${esc(q.reason || "")}</textarea></label><label class="form-label">Timeline to sell (days)<input id="f_tl" type="number" min="0" max="3650" value="${q.timeline_days ?? ""}"></label><label class="form-label">Asking price ($)<input id="f_ask" type="number" min="0" value="${q.asking ?? ""}"><small>Leave blank if not collected.</small></label>
<label class="form-label full">Property condition<textarea id="f_cond" rows="2" maxlength="1000">${esc(q.condition || "")}</textarea></label><label class="form-label full">Occupancy<input id="f_occ" maxlength="200" placeholder="Owner-occupied, rented, vacant…" value="${esc(q.occupancy || "")}"></label><label class="form-label full">Mortgage / liens<textarea id="f_lien" rows="2" maxlength="1000">${esc(q.liens || "")}</textarea></label><label class="form-label full">Preferred call time<input id="f_call" maxlength="200" placeholder="Seller’s preference; not a confirmed booking" value="${esc(q.call_time || "")}"></label></div>
<button class="btn primary " type="submit">${L("check", 16)} Save qualification</button></fieldset></form>
<div class="detail-section"><div class="detail-title"><h3>Current classification</h3>${T === "HOT" ? `<span class="badge hot">${L("flame", 11)}Hot</span>` : T === "WARM" ? '<span class="badge warm"><span class="badge-dot"></span>Warm</span>' : T === "DNC" ? '<span class="badge blocked"><span class="badge-dot"></span>Do not contact</span>' : T === "COLD" ? '<span class="badge cold"><span class="badge-dot"></span>Cold</span>' : '<span class="badge neutral"><span class="badge-dot"></span>Unqualified</span>'}</div><p>${qs ? `Seller score: ${qs.total}/100. Scores rank sellers within each category.` : "No answers recorded yet."}</p>${x.summary || l.summary ? `<p class="summary-text">${esc(x.summary || l.summary)}</p>` : ""}</div>`;
    } else if (MT.tab === "offer") {
      const m = arv ? mao(arv, rep) : null;
      const memo = x.memo || "";
      body = `<div class="offer-intro"><span class="source-icon orange">${L("file-text", 23)}</span><h3>A considered starting point.</h3><p>Build an offer scenario for Reed’s review. Values are editable assumptions; no live comps or appraisal is connected.</p></div>
<form id="oForm"><fieldset><div class="form-grid"><label class="form-label">After-repair value ($)<input id="o_arv" type="number" min="1" value="${arv || ""}"></label><label class="form-label">Estimated repairs ($)<input id="o_rep" type="number" min="0" value="${rep || ""}"></label><label class="form-label">Assignment fee ($)<input id="o_fee" type="number" min="0" value="12500"></label><label class="form-label">ARV multiplier (%)<input id="o_p" type="number" min="1" max="100" value="70"></label></div>
<div class="offer-result"><span>MAXIMUM ALLOWABLE OFFER</span><strong id="o_mao">${money(m)}</strong><p id="o_f">${money(arv)} × 70% − ${money(rep)} repairs − $12,500 fee</p><span class="badge dark">DRAFT · REED APPROVAL REQUIRED</span></div>
<div class="callout">${L("shield-check", 17)}<p>Verify comps, repairs, title, and seller details before making an offer. Saving this scenario does not send an offer or create a contract.</p></div><button class="btn primary " type="submit">${L("file-text", 16)}Save draft offer</button></fieldset></form>
<div class="detail-section"><div class="detail-title"><h3>Offer memo for Reed</h3><button class="text-button" type="button" id="oMemoB">${L("sparkles", 14)} ${S.sample ? "Write with AI" : "Draft memo"}</button></div><p class="summary-text" id="oMemo" style="white-space:pre-wrap">${esc(memo || "Draft a short memo with the situation, the numbers, a wholesale offer and a novation option. Reed approves before anything is sent.")}</p><button class="text-button" type="button" id="oCopy">${L("download", 12)} Copy memo</button></div>`;
    } else {
      const notes = x.notes || [];
      const sum = has
        ? `${l.owner || "Owner"} · ${l.address}, ${l.city}, ${l.state}. ${q.owner ? "Owner/decision-maker confirmed. " : ""}Motivation: ${q.reason || "not yet known"}. Timeline: ${q.timeline_days != null ? q.timeline_days + " days" : "not yet known"}. Condition: ${q.condition || "—"}. Occupancy: ${q.occupancy || "—"}. Asking: ${q.asking ? money(q.asking) : "—"}. Mortgage/liens: ${q.liens || "—"}. Source Partner: ${l.source_partner || "Unassigned"}.`
        : "";
      body = `<div class="detail-section first"><h3>Source &amp; attribution</h3><div class="source-detail-grid"><div><small>Original source</small><strong>${l.demo ? "Florida pilot · demo seller" : l.imported ? esc((l.tags || [])[0] || "Imported list") : "City of Orlando code cases + FL DOR 2026 tax roll"}</strong></div><div><small>Source Partner</small><strong>${esc(l.source_partner || "Unassigned")}</strong></div><div><small>Case / source record</small><strong>${l.cases ? esc(l.cases.map((c) => c.no).join(", ")) : l.parcel ? esc("Parcel " + l.parcel) : "Not provided"}</strong></div><div><small>Record date</small><strong>${esc(day(l.first_signal || l.last_touch || TODAY))}</strong></div><div><small>Retrieved</small><strong>${l.demo ? "Demo record" : esc(RUN())}</strong></div><div><small>Contact status</small><strong>${l.demo ? "Demo contact · not consent" : "Not skip traced"}</strong></div></div></div>
${l.cases ? `<div class="detail-section"><h3>Code cases</h3><div class="table-scroll"><table class="registry-table"><thead><tr><th>Case</th><th>Type</th><th>Opened</th><th>Status</th></tr></thead><tbody>${l.cases.map((c) => `<tr><td>${esc(c.no)}</td><td>${esc(c.type)}${c.desc ? `<small>${esc(c.desc)}</small>` : ""}</td><td>${esc(day(c.opened))}</td><td>${esc(c.status)}<small>${esc(c.step || "")}</small></td></tr>`).join("")}</tbody></table></div></div>` : ""}
${sum ? `<div class="detail-section"><div class="detail-title"><h3>Seller handoff summary</h3><button class="text-button" type="button" id="dSum">${L("download", 12)} Copy</button></div><p class="summary-text">${esc(sum)}</p></div>` : ""}
<div class="detail-section"><h3>Team notes</h3>${
        notes.length
          ? notes
              .slice()
              .reverse()
              .map(
                (nn) =>
                  `<div class="note-item">${L("message-square", 14)}<div><p>${esc(nn.text)}</p><small>${esc(when(nn.t))}</small></div></div>`,
              )
              .join("")
          : "<p>No notes yet. Keep important context with the property.</p>"
      }<form id="nForm"><textarea id="dNote" placeholder="Add context for the next conversation…" maxlength="2000" rows="3"></textarea><button class="btn secondary " type="submit">${L("plus", 14)} Add note</button></form></div>
<div class="suppression-section">${L("shield-check", 18)}<div><h3>Respect the seller’s preference</h3><p>Marking do not contact blocks further qualification, appointments, and offer preparation in every channel.</p><button class="danger-button" type="button" id="dDnc">Mark do not contact</button></div></div>`;
    }
    layer(`<div class="drawer-host"><div class="modal-backdrop"><div class="modal wide" role="dialog" aria-modal="true"><div class="modal-heading"><div><h2>${esc(l.address)}</h2><p>${esc(l.city)}, ${esc(l.state)} ${esc(l.zip)} · ${esc(l.county)} County</p></div><button class="icon-btn" type="button" data-close aria-label="Close">${L("x", 20)}</button></div>
<div class="drawer-badges">${badgeFor(l)}<span class="badge ${l.demo ? "neutral" : "success"}">${srcName(l)}</span><span class="drawer-id">${esc(l.id)}</span></div>
<div class="drawer-tabs">${[
      ["overview", "Overview"],
      ["qual", "Qualification"],
      ["offer", "Offer prep"],
      ["notes", "Notes &amp; source"],
    ]
      .map(
        (t) =>
          `<button type="button" class="${MT.tab === t[0] ? "active" : ""}" data-mt="${t[0]}">${t[1]}</button>`,
      )
      .join("")}</div><div class="drawer-content">${body}</div></div></div></div>`);
    for (const b of document.querySelectorAll("[data-mt]"))
      b.addEventListener("click", () => {
        MT.tab = b.dataset.mt;
        openLead(id, true);
      });
    const on = (sel, ev, fn) => {
      const e = $(sel);
      if (e) e.addEventListener(ev, fn);
    };
    on("#dSave", "click", () => {
      const v = $("#dStage").value;
      if (v === s) return;
      saveLead(
        id,
        v === "dnc" ? { stage: v, dnc: true } : { stage: v },
        `${l.address}: moved to ${STAGES[v]}`,
      );
      toast("Stage saved");
    });
    on("#dSkip", "click", () => {
      saveLead(id, { stage: "queued" }, `${l.address}: queued for skip trace`);
      toast("Queued. It runs when the skip-trace API key is added.");
    });
    on("#dQual", "click", () => {
      QS.lead = id;
      QS.loaded = null;
      closeLayer();
      location.hash = "#qualifier";
      if (cur === "qualifier") render("qualifier");
    });
    on("#dDnc", "click", () => {
      saveLead(id, { stage: "dnc", dnc: true }, `${l.address}: marked do not contact`);
      toast("Removed from every channel");
    });
    on("#nForm", "submit", (e) => {
      e.preventDefault();
      const t = $("#dNote").value.trim();
      if (!t) return;
      saveLead(
        id,
        { notes: [...(x.notes || []), { t: Date.now(), text: t.slice(0, 600) }] },
        `${l.address}: note added`,
      );
      toast("Note added");
    });
    on("#dSum", "click", () => copy($(".summary-text").textContent, "Summary copied"));
    on("#qForm2", "submit", (e) => {
      e.preventDefault();
      const g = (k) => $("#" + k).value.trim();
      const nq = Object.assign({}, q, {
        owner: g("f_owner") === "" ? undefined : g("f_owner") === "yes",
        decision_maker: g("f_owner") === "" ? undefined : g("f_owner") === "yes",
        group: g("f_group") || null,
        reason: g("f_reason") || undefined,
        timeline_days: g("f_tl") === "" ? undefined : +g("f_tl"),
        asking: g("f_ask") === "" ? undefined : +g("f_ask"),
        condition: g("f_cond") || undefined,
        occupancy: g("f_occ") || undefined,
        liens: g("f_lien") || undefined,
        call_time: g("f_call") || undefined,
      });
      for (const k of Object.keys(nq)) if (nq[k] === undefined) delete nq[k];
      const T = temp(nq, l);
      const patch = { qual: nq };
      if (T === "HOT" && !HOTS.includes(s)) patch.stage = "hot";
      else if (T === "WARM" && !HOTS.includes(s)) patch.stage = "warm";
      saveLead(id, patch, `${l.address}: qualification saved (${T || "in progress"})`);
      toast("Qualification saved");
    });
    const oUpd = () => {
      const a = +$("#o_arv").value || 0,
        r = +$("#o_rep").value || 0,
        f = +$("#o_fee").value || 0,
        p = +$("#o_p").value || 0;
      $("#o_mao").textContent = money(mao(a, r, f, p));
      $("#o_f").textContent = `${money(a)} × ${p}% − ${money(r)} repairs − ${money(f)} fee`;
    };
    for (const k of ["#o_arv", "#o_rep", "#o_fee", "#o_p"]) on(k, "input", oUpd);
    on("#oForm", "submit", (e) => {
      e.preventDefault();
      const a = +$("#o_arv").value || 0,
        r = +$("#o_rep").value || 0,
        f = +$("#o_fee").value || 0,
        p = +$("#o_p").value || 0;
      const m = mao(a, r, f, p);
      saveLead(
        id,
        { arv: a, repairs: r, offer_mao: m, stage: ["hot", "qualifying", "warm"].includes(s) ? "offer" : s },
        `${l.address}: draft offer saved (MAO ${money(m)})`,
      );
      toast("Draft offer saved for Reed");
    });
    on("#oMemoB", "click", () =>
      writeMemo(
        l,
        +$("#o_arv").value || 0,
        +$("#o_rep").value || 0,
        +$("#o_fee").value || 0,
        +$("#o_p").value || 70,
      ),
    );
    on("#oCopy", "click", () => copy($("#oMemo").textContent, "Memo copied"));
  }
  async function writeMemo(l, arv, rep, fee, p) {
    const q = qualOf(l) || {};
    const m = mao(arv, rep, fee, p);
    const open = Math.round((m * 0.95) / 500) * 500;
    const nov = Math.round((arv * 0.92 - rep * 0.5 - 20000) / 500) * 500;
    const pre = $("#oMemo");
    const facts = `Property: ${l.address}, ${l.city}, ${l.state}. Lists: ${l.list.join(", ")}. ${l.sale_date ? "Foreclosure sale date: " + l.sale_date + ". " : ""}Seller reason: ${q.reason || "unknown"}. Timeline: ${q.timeline_days ?? "unknown"} days. Condition: ${q.condition || "unknown"}. Occupancy: ${q.occupancy || "unknown"}. Asking: ${q.asking ? money(q.asking) : "none given"}. Liens: ${q.liens || "unknown"}. ARV ${money(arv)}, repairs ${money(rep)}, assignment fee ${money(fee)}, MAO ${money(m)} (ARV x ${p}% - repairs - fee). Suggested opening offer ${money(open)}. Novation net to seller about ${money(nov)}.`;
    const draft = `Offer memo · ${l.address}\n\nSituation: ${q.reason || "—"}; wants to close in ${q.timeline_days ?? "—"} days. ${q.condition || ""}\n\nNumbers: ARV ${money(arv)}, repairs ${money(rep)}, fee ${money(fee)}. Maximum offer ${money(m)}.\n\nWholesale offer: open at ${money(open)}, walk away above ${money(m)}. Cash, as-is, assignable contract disclosed in writing.\n\nNovation option: about ${money(nov)} net to the seller, slower close.\n\nReed to verify: comps, title search, repair walk-through.`;
    if (!S.sample) {
      pre.textContent = draft;
      saveLead(l.id, { memo: draft });
      return;
    }
    pre.textContent = "Writing…";
    try {
      const r = await S.sample(
        `Write a short offer memo (under 170 words) for Reed, who approves every offer at BrightPath Home Buyers. Plain text, no markdown symbols. Sections: Situation, Numbers, Wholesale offer (open and walk-away price, terms: cash, as-is, assignable contract disclosed in writing), Novation option, What Reed must verify (comps, title, repairs). Use only these facts and do not invent any:\n${facts}`,
        {
          modelTier: "default",
          onText: ({ text }) => {
            pre.textContent = text;
          },
        },
      );
      pre.textContent = r.text;
      saveLead(l.id, { memo: r.text });
    } catch (e) {
      pre.textContent = draft;
      if (e && e.code === "not_granted") S.sample = null;
    }
  }

  /* ---------- PIPELINE ---------- */
  const COLS = [
    ["new", "New", ["outreach", "cold"], "outreach"],
    ["qual", "Qualified", ["qualifying", "warm"], "qualifying"],
    ["appt", "Appointment", ["hot"], "hot"],
    ["offer", "Offer prepared", ["offer", "contract"], "offer"],
    ["closed", "Closed", ["assigned", "closed"], "closed"],
  ];
  function amount(l) {
    const s = stageOf(l);
    const q = qualOf(l) || {};
    const x = st(l.id);
    if (["assigned", "closed"].includes(s) && l.assignment)
      return [money(l.assignment.fee), "Assignment fee"];
    if (s === "contract" && l.contract) return [money(l.contract.price), "Contract price"];
    if (s === "offer" && (l.offer || x.offer_mao))
      return [money(l.offer ? l.offer.offered : x.offer_mao), "Draft offer"];
    if (q.asking) return [money(q.asking), "Asking price"];
    if (l.value) return [money(l.value), "Estimated value"];
    return ["Not available", "Estimated value"];
  }
  function vPipe() {
    const ro = S.mode === "db" && !S.canWrite;
    const col = (c) => D.all.filter((l) => c[2].includes(stageOf(l))).sort((a, b) => b.score - a.score);
    const ready = D.real.filter((l) => stageOf(l) === "ready").sort((a, b) => b.score - a.score);
    const card = (l, i) => {
      const a = amount(l);
      const sc = l.qscore && HOTS.includes(stageOf(l)) ? l.qscore.total : l.score;
      return `<button class="deal-card" type="button" data-open="${esc(l.id)}"${ro ? "" : ' draggable="true"'}><div class="deal-card-top">${badgeFor(l)}${L("ellipsis", 16)}</div>${i < 2 ? house(l.id, true) : ""}<h3>${esc(l.address)}</h3><p>${L("map-pin", 12)}${esc(l.city)}, ${esc(l.state)}</p><div class="deal-amount">${a[0]}<small>${a[1]}</small></div><div class="deal-card-bottom"><span>${esc(l.source_partner || "Unassigned")}</span>${scoreH(sc)}</div></button>`;
    };
    const k = kpi(),
      s = stats();
    const by = (c) => D.all.filter((l) => c.includes(stageOf(l))).length;
    const rehab = (r) => (r <= 25000 ? "Light" : r <= 50000 ? "Medium" : "Heavy");
    const deals = D.all.filter((l) => ["contract", "assigned", "offer"].includes(stageOf(l)));
    return (
      heading(
        "YOUR ACQUISITIONS PIPELINE",
        "Give every opportunity a next step.",
        "Open a deal to review it, or drag a card to update its stage.",
        `<button class="btn secondary " type="button" id="pExp">${L("download", 15)} Export pipeline</button>`,
      ) +
      `<div class="pipeline-stats"><span><strong>${by(["outreach", "cold", "qualifying", "warm", "hot", "offer", "contract", "assigned", "closed"])}</strong> active opportunities</span><span><strong>${by(["hot"])}</strong> hot sellers</span><span><strong>${by(["offer"])}</strong> draft offers</span><span class="muted">Do-not-contact records are excluded</span></div>
<div class="kanban">${COLS.map((c, ci) => {
        const cards = col(c);
        return `<section class="kanban-column stage-${ci}" data-drop="${c[3]}"><div class="kanban-heading"><span class="stage-dot"></span><strong>${c[1]}</strong><span class="count-pill">${cards.length + (ci === 0 ? ready.length : 0)}</span></div><div class="kanban-cards">${cards.map(card).join("")}${
          ci === 0
            ? ready
                .slice(0, 4)
                .map((l, i) => card(l, cards.length + i))
                .join("") +
              (ready.length > 4
                ? `<button class="drop-hint" type="button" data-go="leads">+${int(ready.length - 4)} county records ready for skip trace</button>`
                : "")
            : ""
        }${cards.length || ci === 0 ? "" : '<div class="drop-hint">Drop a deal here</div>'}</div></section>`;
      }).join("")}</div>
<div class="automation-grid" style="margin-top:22px"><section class="panel"><div class="panel-heading"><div><h2>Cost per qualified appointment</h2><p>The main metric, by channel · demo month</p></div><span class="badge success">${money(k.cpa)} overall</span></div><div class="table-scroll"><table class="registry-table"><thead><tr><th>Channel</th><th>Contacted</th><th>Replied</th><th>Appts</th><th>Cost / appt</th></tr></thead><tbody>${k.rows
        .slice()
        .sort((a, b) => (a.cpa ?? 1e9) - (b.cpa ?? 1e9))
        .map(
          (r) =>
            `<tr><td><strong>${esc(r.ch)}</strong><small>${money(r.cost)} / month</small></td><td>${r.contacted}</td><td>${pct((r.replied / r.contacted) * 100)}</td><td>${r.appts}</td><td><strong>${r.cpa ? money(r.cpa) : "—"}</strong></td></tr>`,
        )
        .join("")}</tbody></table></div></section>
<section class="panel"><div class="panel-heading"><div><h2>Dispositions</h2><p>Deals under contract matched to cash buyers</p></div><span class="badge neutral">${D.buyers.length} buyers</span></div><div class="table-scroll"><table class="registry-table"><thead><tr><th>Deal</th><th>Price to buyer</th><th>Matched buyers</th></tr></thead><tbody>${deals
        .map((l) => {
          const price =
            ((l.contract && l.contract.price) || (l.offer && l.offer.offered) || st(l.id).offer_mao || 0) +
            12500;
          const okR = (b) =>
            b.rehab === "Heavy" ||
            (b.rehab === "Medium" && rehab(l.repairs) !== "Heavy") ||
            (b.rehab === "Light" && rehab(l.repairs) === "Light");
          const mt = D.buyers.filter((b) => b.areas.includes(l.county) && b.max_price >= price && okR(b));
          return `<tr data-open="${esc(l.id)}" style="cursor:pointer"><td><strong>${esc(l.address)}</strong><small>${esc(l.city)} · ${rehab(l.repairs)} rehab</small></td><td><strong>${money(price)}</strong><small>includes $12,500 fee</small></td><td>${mt.length ? `<strong>${esc(mt.map((b) => b.name).join(", "))}</strong><small>${mt.length} match by county, price and rehab</small>` : "<small>No buyer fits yet</small>"}</td></tr>`;
        })
        .join("")}</tbody></table></div></section></div>
<div class="info-line">${L("shield-check", 15)} Appointment to contract ${pct(s.hot ? (s.contract / s.hot) * 100 : null)} · contract to close ${pct(s.contract ? (s.closed / s.contract) * 100 : null)}. Demo sellers are fictional; county records join the board once skip tracing and outreach are connected.</div>`
    );
  }
  AFTER.pipeline = () => {
    bindOpen("#main");
    $("#pExp").addEventListener("click", () => copyCSV(D.all.filter((l) => BOARD.includes(stageOf(l)))));
    if (S.mode === "db" && !S.canWrite) return;
    for (const c of document.querySelectorAll(".deal-card[draggable]")) {
      c.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", c.dataset.open);
        e.dataTransfer.effectAllowed = "move";
        c.style.opacity = ".4";
      });
      c.addEventListener("dragend", () => {
        c.style.opacity = "";
      });
    }
    for (const z of document.querySelectorAll(".kanban-column")) {
      z.addEventListener("dragover", (e) => {
        e.preventDefault();
        z.style.outline = "2px dashed #e5b58b";
      });
      z.addEventListener("dragleave", (e) => {
        if (!z.contains(e.relatedTarget)) z.style.outline = "";
      });
      z.addEventListener("drop", (e) => {
        e.preventDefault();
        z.style.outline = "";
        moveTo(e.dataTransfer.getData("text/plain"), z.dataset.drop);
      });
    }
  };
  function moveTo(id, stage) {
    const l = leadById(id);
    if (!l || !STAGES[stage] || stageOf(l) === stage) return;
    saveLead(id, { stage }, `${l.address}: moved to ${STAGES[stage]}`);
    toast(`${l.address} moved to ${STAGES[stage]}`);
  }

  /* ---------- QUALIFICATION ---------- */
  function vQual() {
    const opts = D.demo.filter((l) => !["dnc", "closed", "assigned"].includes(stageOf(l)));
    if (!QS.lead) QS.lead = opts[0] ? opts[0].id : "TEST";
    if (QS.loaded !== QS.lead) {
      const l = QS.lead === "TEST" ? TESTLEAD : leadById(QS.lead);
      const x = st(QS.lead);
      QS.chat = (x.chat || l.chat || []).map((m) => ({ ...m }));
      QS.q = Object.assign({}, x.qual || (l.chat && l.qual ? l.qual : {}));
      if (!QS.chat.length)
        QS.chat = [
          {
            who: "ai",
            text: `Hi, I’m the BrightPath qualification assistant. Are you the owner or authorized decision-maker for ${l.address}?`,
          },
        ];
      QS.loaded = QS.lead;
      QS.alert = null;
      QS.clar = 0;
    }
    return (
      heading(
        "MEANINGFUL CONVERSATIONS, QUALIFIED SELLERS",
        "Listen first. Find the right fit.",
        "Play the seller in a test conversation, or record answers from a real discussion.",
        `<span class="badge ${S.sample ? "success" : "neutral"}"><span class="badge-dot"></span>${S.sample ? "AI model connected" : "Guided demo engine"}</span>`,
      ) +
      `<div class="qualification-layout"><section class="panel chat-panel"><div class="chat-header"><span class="assistant-icon">${L("sparkles", 19)}</span><div><strong>BrightPath qualification assistant</strong><small id="qMode">${S.sample ? "Live AI model connected" : "Guided qualification engine · runs in the browser"}</small></div><span class="badge success">Test conversation</span></div>
<div class="chat-property-select"><label for="qLead">PROPERTY</label><select id="qLead"><option value="TEST">2219 Example Ave · Orlando (blank test seller)</option>${opts.map((l) => `<option value="${esc(l.id)}">${esc(l.address)} · ${esc(l.city)}</option>`).join("")}</select><button class="icon-btn" type="button" id="qOpen" aria-label="Open property">${L("arrow-up-right", 16)}</button></div>
<div class="chat-messages" id="qMsgs"></div><div class="chat-composer"><div class="suggested-replies" id="qChips"></div><form id="qForm"><input id="qIn" maxlength="2000" placeholder="Type a reply as the seller…" autocomplete="off" aria-label="Seller reply"><button class="send-button" id="qSend" aria-label="Send">${L("send", 18)}</button></form><small>${L("shield-check", 12)} Test messages stay in this workspace. Nothing is sent to a seller.</small></div></section>
<aside class="qualification-side"><section class="panel qualification-snapshot" id="qSide"></section><div class="qualification-rule">${L("flame", 19)}<div><strong>What makes a seller Hot?</strong><p>A clear motivation and a timeline of 60 days or less, with owner, contact, and buy-box checks passed.</p></div></div><div class="callout" id="qNeed"></div><button class="btn secondary " type="button" id="qSave">${L("download", 15)} Save to property</button></aside></div>`
    );
  }
  AFTER.qualifier = () => {
    $("#qLead").value = QS.lead;
    $("#qLead").addEventListener("change", (e) => {
      QS.lead = e.target.value;
      QS.loaded = null;
      render("qualifier");
    });
    $("#qOpen").addEventListener("click", () => {
      if (QS.lead !== "TEST") openLead(QS.lead);
      else toast("The blank test seller has no property record");
    });
    $("#qForm").addEventListener("submit", (e) => {
      e.preventDefault();
      sendSeller($("#qIn").value);
    });
    $("#qSave").addEventListener("click", () => {
      if (QS.lead === "TEST") {
        toast("Pick a property to save to");
        return;
      }
      const l = curQLead();
      const T = temp(QS.q, l);
      const patch = { qual: Object.assign({}, QS.q), chat: QS.chat.slice(-40) };
      if (T === "HOT") patch.stage = "hot";
      else if (T === "WARM") patch.stage = "warm";
      else if (T === "DNC") patch.stage = "dnc";
      else if (QS.chat.length > 2) patch.stage = "qualifying";
      saveLead(l.id, patch, `${l.address}: qualification saved (${T || "in progress"})`);
      toast("Saved to " + l.address);
    });
    drawQ();
  };
  function drawQ() {
    const l = curQLead();
    const c = $("#qMsgs");
    if (!c) return;
    c.innerHTML =
      '<div class="conversation-label"><span></span>YOUR SAVED TEST CONVERSATION<span></span></div>' +
      QS.chat
        .map((m) =>
          m.who === "sys"
            ? `<div class="chat-thinking">${L("shield-check", 12)}${esc(m.text)}</div>`
            : m.who === "seller"
              ? `<div class="chat-message user"><span class="chat-avatar">S</span><div><p>${esc(m.text)}</p><small>Seller (you)</small></div></div>`
              : `<div class="chat-message assistant"><span class="chat-avatar">${L("sparkles", 14)}</span><div><p>${esc(m.text)}</p><small>BrightPath assistant</small></div></div>`,
        )
        .join("") +
      (QS.busy ? `<div class="chat-thinking">${L("sparkles", 12)} Assistant is typing…</div>` : "");
    c.scrollTop = c.scrollHeight;
    const next = QSTEPS.find((s) => QS.q[s[0]] === undefined);
    const sugg = {
      owner: ["Yes, I own this property", "I’m a tenant"],
      reason: ["Behind on payments and the bank sent papers", "Inherited it, I live out of state"],
      timeline_days: ["Within 30 days", "In about 4 months"],
      condition: ["Roof leaks, AC is old", "Pretty good shape"],
      occupancy: ["It’s vacant", "I live there"],
      asking: ["Around 150k", "I owe about 120k, would want 165k"],
      call_time: ["After 5 works", "Tomorrow morning"],
    };
    $("#qChips").innerHTML = [...((next && sugg[next[0]]) || []), "STOP"]
      .map((t) => `<button type="button">${esc(t)}</button>`)
      .join("");
    for (const b of document.querySelectorAll("#qChips button"))
      b.addEventListener("click", () => sendSeller(b.textContent));
    const qq = QS.q;
    const has = Object.keys(qq).length;
    const qs = has ? qscore(qq, l.arv || l.value) : null;
    const T = has ? temp(qq, l) : null;
    const rows = [
      ["Owner / decision-maker", qq.owner == null ? null : qq.owner ? "Confirmed" : "Not the owner"],
      ["Motivation", qq.reason ? (qq.group ? qq.group + ": " : "") + qq.reason : null],
      ["Selling timeline", qq.timeline_days != null ? qq.timeline_days + " days" : null],
      ["Condition", qq.condition],
      ["Occupancy", qq.occupancy],
      ["Asking price", qq.asking ? money(qq.asking) : "asking" in qq ? "No number given" : null],
      ["Mortgage / liens", qq.liens],
      ["Call preference", qq.call_time],
    ];
    $("#qSide").innerHTML =
      `<div class="panel-heading"><h2>Seller snapshot</h2>${qq.dnc || T === "DNC" ? '<span class="badge blocked"><span class="badge-dot"></span>Do not contact</span>' : T === "HOT" ? `<span class="badge hot">${L("flame", 11)}Hot</span>` : T === "WARM" ? '<span class="badge warm"><span class="badge-dot"></span>Warm</span>' : T === "COLD" ? '<span class="badge cold"><span class="badge-dot"></span>Cold</span>' : '<span class="badge neutral"><span class="badge-dot"></span>Unqualified</span>'}</div>
<div class="snapshot-scores"><div><strong>${esc(l.score ?? "—")}<small>/100</small></strong><span>Property score</span></div><div><strong>${qs ? qs.total : 0}<small>/100</small></strong><span>Seller score</span></div></div>
<div class="qualification-checklist">${rows.map(([k, v]) => `<div><span>${v != null && v !== "" ? L("circle-check", 15) : '<span class="unchecked"></span>'}</span><span><small>${k}</small><strong>${esc(v == null || v === "" ? "Not yet asked" : v)}</strong></span></div>`).join("")}</div>
<button class="btn secondary " type="button" id="qEdit">${L("settings-2", 14)} Review &amp; edit answers</button>`;
    const ed = $("#qEdit");
    if (ed)
      ed.addEventListener("click", () => {
        if (QS.lead === "TEST") {
          toast("Pick a property to edit its answers");
          return;
        }
        MT.tab = "qual";
        openLead(QS.lead, true);
      });
    const need = [];
    if (qq.dnc) need.push("Seller opted out. All outreach is suppressed.");
    else {
      if (qq.owner == null) need.push("Confirm the owner or authorized decision-maker.");
      if (!qq.reason) need.push("Learn the reason for selling.");
      if (qq.timeline_days == null) need.push("Ask how soon they would close.");
      if (QS.alert) need.unshift(QS.alert);
    }
    $("#qNeed").innerHTML =
      `${L("shield-check", 17)}<div><strong>${need.length ? "Checks still needed" : "All checks complete"}</strong><p>${esc(need.length ? need.join(" ") : "Hand off to Reed with the summary and offer prep.")}</p></div>`;
  }

  /* ---------- MARKET SCOUT ---------- */
  const MS = { state: "FL", sort: "dom" };
  function vMarkets() {
    const M = D.markets;
    const mm = M.months.map((m) =>
      new Date(m + "T12:00:00").toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    );
    let t = (M.tracker[MS.state] || []).slice();
    if (MS.sort === "price") t.sort((a, b) => a.price - b.price);
    const fl = M.tracker.FL || [];
    return (
      heading(
        "FIND WHERE THE OPPORTUNITY IS",
        "A better view of your next market.",
        "Compare the markets that fit your buy box, before expanding your footprint.",
        `<span class="badge success">Live Redfin data · updated ${esc(M.last_updated)}</span>`,
      ) +
      `<div class="market-hero"><div><div class="eyebrow">${esc(STATE_NAMES[MS.state].toUpperCase())} · LIVE MARKET SNAPSHOT</div><h2>Start focused.<br>Expand with evidence.</h2><p>A three-month median smooths out unusual months. Affordable single-family markets are ranked by selling speed.</p><div><span class="badge dark">${mm[0]} – ${mm[2]} 2026 · REDFIN</span><span class="badge dark">SINGLE-FAMILY</span></div></div><div class="market-orbit"><span class="orbit one"></span><span class="orbit two"></span><span class="orbit three"></span><div class="orbit-center">${L("earth", 54)}</div>${["one", "two", "three"].map((c, i) => (t[i] ? `<div class="map-label ${c}"><span class="green-dot"></span> ${esc(t[i].name.split(/[-,]/)[0])}</div>` : "")).join("")}</div></div>
<section class="panel"><div class="panel-heading"><div><h2>${esc(STATE_NAMES[MS.state])} market shortlist</h2><p>Real outputs using the project’s ranking rules · ${M.tracker[MS.state + "_q"] ?? t.length} of ${M.tracker[MS.state + "_count"]} metros under $400k</p></div><div class="filter-controls"><label class="select-wrap">${L("map-pin", 14)}<select id="mState" aria-label="State">${M.target.map((s) => `<option value="${s}" ${s === MS.state ? "selected" : ""}>${STATE_NAMES[s]}</option>`).join("")}</select></label><label class="select-wrap">${L("list-filter", 15)}<select id="mSort" aria-label="Sort"><option value="dom">Fastest selling</option><option value="price">Lowest price</option></select></label></div></div>
<div class="table-scroll"><table class="registry-table market-table"><thead><tr><th>Rank</th><th>Metro</th><th>3-month middle price</th><th>3-month middle DOM</th><th>Price screen</th></tr></thead><tbody>${t.map((m, i) => `<tr><td><span class="rank ${i === 0 ? "first" : ""}">${two(i + 1)}</span></td><td><strong>${esc(m.name)}</strong><small>${int(m.sold3)} homes sold in 3 months</small></td><td><strong>${money(m.price)}</strong><small>${m.prices.map(kmoney).join(" / ")}</small></td><td><strong>${m.dom} days</strong><small>${m.doms.join(" / ")} days</small></td><td><span class="badge success">${L("check", 11)} ≤$400k</span></td></tr>`).join("") || '<tr><td colspan="5"><small>No metro in this state is under $400,000.</small></td></tr>'}</tbody></table></div></section>
<section class="panel" style="margin-top:25px"><div class="panel-heading"><div><h2>Market Scout · top 20 U.S. markets</h2><p>Population growth 25 · price screen 25 · investor and cash activity 20 · liquidity 15 · distressed supply 10 · regulation 5</p></div><span class="badge neutral">Agent 1 · monthly</span></div><div class="table-scroll"><table class="registry-table market-table"><thead><tr><th>Rank</th><th>Metro</th><th>Score</th><th>Median price</th><th>Days on market</th><th>Population growth</th><th>State filter</th></tr></thead><tbody>${M.scout_top.map((m, i) => `<tr><td><span class="rank ${i === 0 ? "first" : ""}">${two(i + 1)}</span></td><td><strong>${esc(m.name)}</strong><small>${esc(m.states.join("-"))}${m.target ? " · target state" : ""}</small></td><td><strong>${m.score}</strong><small>of 100</small></td><td><strong>${kmoney(m.price)}</strong></td><td><strong>${m.dom} days</strong></td><td><strong>${m.g1.toFixed(1)}%</strong><small>1 year</small></td><td><span class="badge ${m.status === "Approved" ? "success" : "warm"}">${esc(m.status)}</span></td></tr>`).join("")}</tbody></table></div></section>
<section class="panel" style="margin-top:25px"><div class="panel-heading"><div><h2>Top 5 emerging markets</h2><p>Outside the top 20, inside the price screen, sales rising · ranked by one-year population growth</p></div></div><div class="table-scroll"><table class="registry-table market-table"><thead><tr><th>Rank</th><th>Metro</th><th>Score</th><th>Median price</th><th>Days on market</th><th>Population growth</th><th>State filter</th></tr></thead><tbody>${M.scout_emerging.map((m, i) => `<tr><td><span class="rank">${two(i + 1)}</span></td><td><strong>${esc(m.name)}</strong><small>${esc(m.states.join("-"))}</small></td><td><strong>${m.score}</strong></td><td><strong>${kmoney(m.price)}</strong></td><td><strong>${m.dom} days</strong></td><td><strong>${m.g1.toFixed(1)}%</strong></td><td><span class="badge ${m.status === "Approved" ? "success" : "warm"}">${esc(m.status)}</span></td></tr>`).join("")}</tbody></table></div></section>
<div class="market-rules"><div>${L("clock-3", 20)}<h3>Latest 3 complete months</h3><p>Use the median of each month’s median price and days on market (${mm.join(", ")} 2026).</p></div><div>${L("target", 20)}<h3>Price filter before ranking</h3><p>Include single-family metros at $400,000 or less. Lower days on market ranks first; lower price breaks ties.</p></div><div>${L("database", 20)}<h3>Live data, all 20 states</h3><p>Redfin Data Center monthly tracker plus U.S. Census 2025 metro estimates. Switch states in the shortlist above.</p><a href="https://www.redfin.com/news/data-center/" target="_blank" rel="noreferrer">Redfin Data Center ${L("external-link", 12)}</a></div></div>`
    );
  }
  AFTER.markets = () => {
    $("#mSort").value = MS.sort;
    $("#mState").addEventListener("change", (e) => {
      MS.state = e.target.value;
      render("markets");
    });
    $("#mSort").addEventListener("change", (e) => {
      MS.sort = e.target.value;
      render("markets");
    });
  };

  /* ---------- DATA SOURCES ---------- */
  function vSources() {
    const R = D.realMeta;
    const reg = D.cfg.registry;
    const sd = {
      live: ["success", "Available"],
      ready: ["neutral", "Ready"],
      vendor: ["warm", "Vendor needed"],
      request: ["warm", "Records request"],
    };
    return (
      heading(
        "KNOW WHERE EVERY SIGNAL COMES FROM",
        "Good data. A clear trail.",
        "Import a licensed export or work from official public feeds. Every record keeps its source.",
        `<button class="btn secondary " type="button" id="sTpl">${L("download", 15)} Sample CSV</button><button class="btn primary " type="button" id="sImp">${L("cloud-upload", 16)} Import properties</button>`,
      ) +
      `<div class="source-feature-grid"><section class="panel source-feature"><div class="source-icon green">${L("database", 23)}</div><span class="badge success">LIVE SOURCE CONNECTED</span><h2>Orlando code cases + tax roll</h2><p>${int(R.cases_pulled)} City of Orlando code cases matched by parcel to the 2026 Florida tax roll: ${((R.matched / R.parcels) * 100).toFixed(1)}% matched, ${int(D.real.length)} single-family homes scored.</p><div class="source-facts"><span>Official public API</span><span>Joined to the state tax roll</span><span>Owner names kept off this page</span></div><button class="btn primary " type="button" data-go="leads"><span class="">${L("arrow-down-to-line", 16)}</span>View live records</button><a href="https://data.cityoforlando.net/resource/k6e8-nw6w.json" target="_blank" rel="noreferrer">View official data feed ${L("external-link", 12)}</a></section>
<section class="panel source-feature"><div class="source-icon orange">${L("cloud-upload", 23)}</div><span class="badge neutral">READY TO IMPORT</span><h2>Your property lists, connected</h2><p>Upload a CSV export. Addresses are normalized, duplicates merged, and distress signals stacked automatically.</p><div class="source-facts"><span>Up to 500 rows per batch</span><span>Original source partner preserved</span><span>Non-SFH rows excluded</span></div><button class="btn secondary " type="button" id="sImp2">${L("plus", 17)} Import a CSV</button><button class="text-button" type="button" id="sSample">Try the sample list ${L("download", 12)}</button></section></div>
<section class="panel"><div class="panel-heading"><div><h2>Source registry</h2><p>Connected sources and the Florida county pilot</p></div><span class="badge neutral">${reg.length} registry entries</span></div><div class="table-scroll"><table class="registry-table"><thead><tr><th>County / state</th><th>Record type</th><th>Retrieval</th><th>Source status</th><th>Last successful check</th></tr></thead><tbody>${reg.map((r) => `<tr><td><strong>${esc(r.county)}, ${esc(r.state)}</strong><small>${esc(r.office)}</small></td><td>${esc(LISTS[r.list_type] || r.list_type)}</td><td>${/^https:\/\//.test(r.source_url) ? `<a href="${esc(r.source_url)}" target="_blank" rel="noreferrer">${esc({ api: "Public API", bulk_download: "Bulk download", vendor: "Licensed vendor", records_request: "Records request" }[r.retrieval_method] || r.retrieval_method)} ${L("external-link", 12)}</a>` : esc(r.retrieval_method)}</td><td><span class="badge ${sd[r.status][0]}">${sd[r.status][1]}</span></td><td>${r.status === "live" ? esc(RUN()) : "Not run yet"}</td></tr>`).join("")}</tbody></table></div></section>
<div class="info-line">${L("shield-check", 15)} Public records are leads to research. Owner identity, single-family status, equity, and contact permission remain unverified until skip tracing and the compliance gate.</div>
<section class="panel source-policy"><h3>Retrieval rules</h3><p>Official APIs and the state tax roll come first, then licensed exports. Clerk sites that bar automated extraction are reached through a vendor (PropStream, ATTOM or CaseAccess) or a public-records request. Every pull records the source, case number, record date and retrieval time. The latest pull ran ${esc(RUN())} and read ${int(R.cases_pulled)} cases opened since June 1; a failed pull keeps the last good records.</p><a href="https://data.cityoforlando.net/" target="_blank" rel="noreferrer">City of Orlando open data portal ${L("external-link", 12)}</a></section>
<section class="panel" style="margin-top:24px"><div class="panel-heading"><div><h2>Run log</h2><p>City of Orlando code cases, last 10 days</p></div><span class="badge success">Daily</span></div><div class="table-scroll"><table class="registry-table"><thead><tr><th>Date</th><th>Cases opened</th><th>Single-family, relevant</th></tr></thead><tbody>${R.log
        .slice()
        .reverse()
        .slice(0, 10)
        .map(
          (x) =>
            `<tr><td><strong>${esc(day(x.date))}</strong></td><td>${x.pulled}</td><td>${x.relevant}</td></tr>`,
        )
        .join("")}</tbody></table></div></section>`
    );
  }
  AFTER.sources = () => {
    const op = () => {
      IMP.open = true;
      renderImp();
    };
    $("#sImp").addEventListener("click", op);
    $("#sImp2").addEventListener("click", op);
    $("#sSample").addEventListener("click", () => doImport(sampleCSV(), "Sample list (fictional).csv"));
    $("#sTpl").addEventListener("click", () =>
      copy(
        "address,city,state,zip,county,list,value,equity,owner,parcel,property type,source partner\n123 Example St,Orlando,FL,32805,Orange,Pre-foreclosure; Tax delinquent,215000,40,,,Single family,Chase",
        "CSV template copied",
      ),
    );
  };

  /* ---------- AUTOMATION ---------- */
  const MICON = {
    1: "database",
    2: "target",
    3: "target",
    4: "shield-check",
    5: "shield-check",
    6: "message-square",
    7: "sparkles",
    8: "file-text",
    9: "earth",
    10: "zap",
    11: "message-square",
    12: "house",
    13: "earth",
    14: "database",
  };
  function vModules() {
    const M = D.cfg.modules;
    return (
      heading(
        "BUILT TO WORK TOGETHER",
        "Your workflow, under control.",
        "Pause a module, tune your priorities, and see what is connected.",
      ) +
      `<div class="automation-grid"><section class="panel"><div class="panel-heading"><div><h2>Workflow controls</h2><p>Changes take effect immediately</p></div>${L("settings-2", 19)}</div><div class="settings-list">${[
        [1, "database", "Property intake", "County pulls, CSV imports and public-record matching"],
        [
          7,
          "message-square",
          "Seller qualification",
          "Guided conversations, AI replies, and manual qualification",
        ],
      ]
        .map(([n, ic, nm, sm]) => {
          const on = S.cfg.mods[n] !== false;
          return `<div><span class="workflow-icon">${L(ic, 17)}</span><span><strong>${nm}</strong><small>${sm}</small></span><button class="toggle ${on ? "on" : ""}" type="button" data-mod="${n}" aria-pressed="${on}" aria-label="${nm}"><span></span></button></div>`;
        })
        .join("")}
<div class="threshold-setting"><span><strong>High-priority property cutoff</strong><small>Changes the skip-trace queue; seller classification stays independent.</small></span><label><select id="sCut" aria-label="Cutoff">${[40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90].map((v) => `<option value="${v}" ${S.cfg.cutoff === v ? "selected" : ""}>${v} / 100</option>`).join("")}</select></label></div></div></section>
<section class="panel integrations-panel"><div class="panel-heading"><div><h2>Connections</h2><p>A transparent view of the prototype</p></div>${L("link-2", 18)}</div>${[
        [
          "✳",
          "",
          "AI language model",
          S.sample
            ? "Qualifying sellers and drafting offer memos"
            : "Guided engine active · API key adds the live model",
          S.sample ? "Connected" : "Optional",
          S.sample ? "success" : "neutral",
        ],
        [
          "G",
          "orange",
          "GoHighLevel",
          "CRM export is ready · live sync not connected",
          "Not connected",
          "neutral",
        ],
        [
          L("database", 18),
          "green",
          "County open data + tax roll",
          "Orlando code cases, Florida DOR roll, Redfin markets",
          "Connected",
          "success",
        ],
        [
          L("shield-check", 18),
          "",
          "Skip tracing &amp; DNC provider",
          "Live outreach stays disabled",
          "Not connected",
          "neutral",
        ],
      ]
        .map(
          (r) =>
            `<div class="integration-row"><span class="integration-logo ${r[1]}">${r[0]}</span><span><strong>${r[2]}</strong><small>${r[3]}</small></span><span class="badge ${r[5]}">${r[4]}</span></div>`,
        )
        .join("")}</section>
<section class="panel buybox-panel"><div class="panel-heading"><div><h2>Florida pilot buy box</h2><p>The starting criteria from the project plan</p></div>${L("target", 18)}</div><div class="buybox-values"><div><small>Property type</small><strong>Single-family</strong></div><div><small>Estimated value</small><strong>Up to ${money(S.cfg.buyMax)}</strong></div><div><small>Equity target</small><strong>${S.cfg.eqMin}% or more</strong></div><div><small>Pilot counties</small><strong>Orange · Duval · St. Lucie</strong></div></div><p class="subtle-note">Pre-foreclosure properties below the equity target require manual review. Unknown values never earn equity or price-fit points.</p></section>
<section class="panel guardrail-panel"><div class="panel-heading"><div><h2>Human approval stays in the loop</h2><p>Practical guardrails, built into the workflow</p></div>${L("shield-check", 19)}</div>${["STOP and any opt-out remove the person from every channel at once.", "No automated text without stored consent; cold AI-voice calls are off.", "Owner and contact checks override a Hot classification.", "Offers are drafts for Reed to review. Nothing is sent.", "Mentions of a lawyer pause the assistant and alert Reed.", "Outbound calling, SMS, and email are not connected."].map((t) => `<p>${L("circle-check", 15)}${t}</p>`).join("")}</section>
<section class="panel"><div class="panel-heading"><div><h2>All 14 modules</h2><p>Each has a trigger, rules, logs, tests, an off switch and a cost meter</p></div>${L("zap", 18)}</div><div class="settings-list">${M.map(
        (m) => {
          const on = S.cfg.mods[m.n] !== false;
          return `<div><span class="workflow-icon">${L(MICON[m.n] || "zap", 17)}</span><span><strong>${m.n}. ${esc(m.name)}</strong><small>${esc(m.trigger)} · ${esc(m.note)}${m.cost ? " · " + money(m.cost) + "/mo" : ""}</small></span><button class="toggle ${on ? "on" : ""}" type="button" data-mod="${m.n}" aria-pressed="${on}" aria-label="${esc(m.name)}"><span></span></button></div>`;
        },
      ).join("")}</div></section>
<section class="panel"><div class="panel-heading"><div><h2>Compliance gate</h2><p>Test a message before it is sent</p></div>${L("shield-check", 19)}</div><div style="padding:0 22px 20px"><div class="form-grid"><label class="form-label">Phone<input id="cPhone" value="${esc(CT.phone)}"></label><label class="form-label">Property state<select id="cState">${Object.keys(
        STATE_NAMES,
      )
        .map((s) => `<option ${s === CT.state ? "selected" : ""}>${s}</option>`)
        .join("")}</select></label><label class="form-label">Channel<select id="cCh">${Object.entries({
        sms: "Text message",
        call: "Call by a person",
        ai: "AI voice call",
        email: "Email",
      })
        .map(([k, v]) => `<option value="${k}" ${k === CT.channel ? "selected" : ""}>${v}</option>`)
        .join(
          "",
        )}</select></label><label class="form-label">Local hour (0–23)<input id="cHour" type="number" min="0" max="23" value="${CT.hour}"></label></div>
<div class="settings-list" style="padding:0">${[
        ["consent", "Opt-in consent stored"],
        ["national", "On National DNC"],
        ["stateDnc", "On Florida DNC"],
        ["internal", "On internal opt-out list"],
        ["landline", "Landline"],
      ]
        .map(
          ([k, v]) =>
            `<div><span><strong>${v}</strong></span><button class="toggle ${CT[k] ? "on" : ""}" type="button" data-ct="${k}" aria-pressed="${!!CT[k]}" aria-label="${v}"><span></span></button></div>`,
        )
        .join("")}</div></div><div class="guardrail-panel" id="cOut" style="padding-top:4px"></div></section>
<section class="panel"><div class="panel-heading"><div><h2>State settings the gate enforces</h2><p>Research notes; the attorney confirms each before a state goes live</p></div>${L("target", 18)}</div><div class="table-scroll"><table class="registry-table"><thead><tr><th>State</th><th>System setting</th></tr></thead><tbody>${STATEFLAGS.map((r) => `<tr><td><strong>${esc(r[0])}</strong></td><td style="white-space:normal"><strong>${esc(r[2])}</strong><small>${esc(r[1])}</small></td></tr>`).join("")}</tbody></table></div></section></div>`
    );
  }
  AFTER.modules = () => {
    for (const t of document.querySelectorAll("[data-mod]"))
      t.addEventListener("click", () => {
        const n = t.dataset.mod;
        const on = S.cfg.mods[n] === false;
        saveCfg({ mods: Object.assign({}, S.cfg.mods, { [n]: on }) });
        logEvt(`Module ${n} switched ${on ? "on" : "off"}`);
        toast(`Module ${n} ${on ? "on" : "paused"}`);
      });
    $("#sCut").addEventListener("change", (e) => {
      saveCfg({ cutoff: +e.target.value });
      logEvt("High-priority cutoff set to " + e.target.value);
      toast("Cutoff saved");
    });
    const run = () => {
      const ac = CT.phone.replace(/\D/g, "").replace(/^1/, "").slice(0, 3);
      const r = gate({ ...CT, area: ac });
      $("#cOut").innerHTML =
        `<p style="font-weight:600">${r.pass ? L("circle-check", 15) + " Allowed to send" : L("x", 15) + " Blocked"} · ${r.checks.filter((c) => !c.ok).length} of ${r.checks.length} checks failed</p>` +
        r.checks
          .map(
            (c) =>
              `<p>${c.ok ? L("circle-check", 15) : L("x", 15)}<span><b>${esc(c.k)}</b> · ${esc(c.note)}</span></p>`,
          )
          .join("");
    };
    $("#cPhone").addEventListener("input", (e) => {
      CT.phone = e.target.value;
      run();
    });
    $("#cState").addEventListener("change", (e) => {
      CT.state = e.target.value;
      run();
    });
    $("#cCh").addEventListener("change", (e) => {
      CT.channel = e.target.value;
      run();
    });
    $("#cHour").addEventListener("input", (e) => {
      CT.hour = Math.max(0, Math.min(23, +e.target.value || 0));
      run();
    });
    for (const t of document.querySelectorAll("[data-ct]"))
      t.addEventListener("click", () => {
        CT[t.dataset.ct] = !CT[t.dataset.ct];
        t.classList.toggle("on", CT[t.dataset.ct]);
        run();
      });
    run();
  };

  /* ---------- ACTIVITY ---------- */
  function vActivity() {
    return (
      heading(
        "EVERY STEP HAS A STORY",
        "A clear trail, from start to finish.",
        "Pulls, imports, qualification, offer preparation, and stage moves are recorded here.",
        `<button class="btn secondary " type="button" id="aExp">${L("download", 15)} Export log</button>`,
      ) +
      `<section class="panel activity-panel"><div class="panel-heading"><h2>Workspace activity <span class="count-pill">${S.log.length}</span></h2><span class="badge neutral">Most recent 50 events</span></div>${
        S.log
          .map((x) => {
            const bad = /opt|do not contact|STOP|paused/i.test(x.text);
            return `<article class="activity-event"><div class="event-icon ${bad ? "blocked" : "success"}">${L(bad ? "shield-check" : "check-check", 18)}</div><div><div class="event-title"><h3>${esc(x.text.split(":")[0])}</h3><span class="badge neutral">${bad ? "blocked" : "success"}</span></div><p>${esc(x.text.includes(":") ? x.text.split(":").slice(1).join(":").trim() : x.text)}</p><small>${esc(when(x.t))} · ${esc(x.by === "system" ? "system" : S.names[x.by] || (x.by ? "admin" : "you"))}</small></div></article>`;
          })
          .join("") ||
        '<div class="empty"><h3>No activity yet</h3><p>Stage moves, notes, imports and qualifications show here.</p></div>'
      }</section>`
    );
  }
  AFTER.activity = () => {
    $("#aExp").addEventListener("click", () =>
      copy(S.log.map((x) => `${new Date(x.t).toISOString()}\t${x.text}`).join("\n"), "Log copied"),
    );
    resolveNames();
  };
  async function resolveNames() {
    if (!S.user || !S.user.profiles) return;
    const ids = [...new Set(S.log.map((x) => x.by).filter((x) => x && x !== "system"))].filter(
      (i) => !S.names[i],
    );
    if (!ids.length) return;
    try {
      const ps = await S.user.profiles(ids);
      let ch = false;
      for (const i of ids) {
        const n = ps && ps[i] && ps[i].name;
        if (n) {
          S.names[i] = n;
          ch = true;
        }
      }
      if (ch && cur === "activity") render(cur);
    } catch (e) {}
  }

  /* ---------- import + tour modals ---------- */
  function renderImp() {
    if (!IMP.open) return;
    const ro = S.mode === "db" && !S.canWrite;
    layer(`<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true"><div class="modal-heading"><div><h2>Import properties</h2><p>A CSV export with a header row, up to 500 rows. Columns: address, city, state, zip, county, list, value, equity, owner, parcel, property type, source partner.</p></div><button class="icon-btn" type="button" data-close aria-label="Close">${L("x", 20)}</button></div><div class="import-body">
${ro ? '<p class="error-text">View only: an admin can import lists.</p>' : `<label class="upload-zone" for="impFile"><div class="upload-icon">${L("cloud-upload", 20)}</div><strong>Choose a CSV file</strong><p>Matching addresses are merged and their lists stacked. Non-single-family rows are skipped.</p></label><input type="file" id="impFile" accept=".csv,text/csv" class="sr-only" style="position:absolute;width:1px;height:1px;opacity:0"><div class="or-line"><span></span>OR<span></span></div><div class="modal-actions" style="margin:0;padding:0;border:0;justify-content:flex-start"><button class="btn secondary " type="button" id="impSample">${L("plus", 14)} Try the sample list</button><button class="text-button" type="button" id="impTpl">${L("download", 12)} Copy the template</button></div>`}
<div class="import-note">${L("shield-check", 16)}<div><strong>Anyone who can open this page can see imported rows.</strong><p>Phone and email columns are ignored; contact data enters only after skip tracing and the compliance gate.</p></div></div><div id="impMsg">${IMP.msg}</div>
${
  (D.impStats || []).length
    ? `<div class="table-scroll"><table class="registry-table"><thead><tr><th>File</th><th>Added</th><th>Merged</th><th>Skipped</th><th></th></tr></thead><tbody>${D.impStats
        .slice()
        .reverse()
        .map(
          (x) =>
            `<tr><td><strong>${esc(x.name)}</strong><small>${esc(when(x.at))}</small></td><td>${x.added}</td><td>${x.merged}</td><td>${x.skipped}</td><td>${ro ? "" : `<button class="text-button" type="button" data-undo="${esc(x.id)}">Undo</button>`}</td></tr>`,
        )
        .join("")}</tbody></table></div>`
    : ""
}
<div class="modal-actions"><button class="btn secondary " type="button" data-close>Close</button>${(D.impStats || []).length ? `<button class="btn primary " type="button" id="impView">View imported</button>` : ""}</div></div></div></div>`);
    const f = $("#impFile");
    if (f)
      f.addEventListener("change", async () => {
        const file = f.files && f.files[0];
        if (!file) return;
        if (file.size > 3e6) {
          IMP.msg = '<p class="error-text">That file is over 3 MB. Split it into smaller files.</p>';
          renderImp();
          return;
        }
        try {
          doImport(await file.text(), file.name);
        } catch (e) {
          IMP.msg = '<p class="error-text">Could not read that file.</p>';
          renderImp();
        }
      });
    const sm = $("#impSample");
    if (sm) sm.addEventListener("click", () => doImport(sampleCSV(), "Sample list (fictional).csv"));
    const tp = $("#impTpl");
    if (tp)
      tp.addEventListener("click", () =>
        copy(
          "address,city,state,zip,county,list,value,equity,owner,parcel,property type,source partner\n123 Example St,Orlando,FL,32805,Orange,Pre-foreclosure; Tax delinquent,215000,40,,,Single family,Chase",
          "Template copied",
        ),
      );
    const vi = $("#impView");
    if (vi)
      vi.addEventListener("click", () => {
        closeLayer();
        F.tab = "all";
        F.q = "";
        F.sort = "newest";
        location.hash = "#leads";
        if (cur === "leads") render("leads");
      });
    for (const u of document.querySelectorAll("[data-undo]"))
      u.addEventListener("click", () => undoImport(u.dataset.undo));
  }
  function tour() {
    layer(`<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true"><div class="modal-heading"><div><h2>How this demo works</h2><p>Real county records up front; fictional demo sellers show the later stages.</p></div><button class="icon-btn" type="button" data-close aria-label="Close">${L("x", 20)}</button></div><div class="tour-content"><div class="tour-intro">${L("sparkles", 18)}<p>${int(D.real.length)} Orlando homes come from the live county pull and the 2026 Florida tax roll. Records marked Demo seller are fictional and exist to show qualification, offers and dispositions.</p></div>
<ol>${[
      ["leads", "Open a real property", "Click any row for its score, code cases and offer math."],
      [
        "qualifier",
        "Play a seller",
        "Reply to the assistant as a homeowner. Type STOP to see the guardrails.",
      ],
      ["pipeline", "Move a deal", "Drag a card between stages to update it."],
      ["markets", "See where to expand", "Real Redfin data for all 20 target states."],
    ]
      .map((s, i) => `<li><span>${i + 1}</span><div><strong>${s[1]}</strong><p>${s[2]}</p></div></li>`)
      .join("")}</ol>
<h3 style="margin:6px 0 8px">Decisions for the partners</h3><ol>${DECISIONS.map((d, i) => `<li><span>${i + 1}</span><div><strong>${esc(d[0])}</strong><p>${esc(d[1])} <b>Prototype:</b> ${esc(d[2])}</p></div></li>`).join("")}</ol>
<div class="modal-actions"><button class="btn primary " type="button" data-close>Start exploring ${L("arrow-right", 16)}</button></div></div></div></div>`);
    for (const a of document.querySelectorAll(".tour-content li")) a.style.cursor = "default";
  }

  /* ---------- shell wiring ---------- */
  for (const a of document.querySelectorAll(".nav-item"))
    a.addEventListener("click", () => {
      location.hash = "#" + a.dataset.v;
    });
  $("#brand").addEventListener("click", () => {
    location.hash = "#today";
  });
  $("#explore").addEventListener("click", tour);
  $("#howto").addEventListener("click", tour);
  $("#gsearch").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      F.q = e.target.value.trim();
      F.tab = "all";
      F.page = 0;
      if (cur === "leads") render("leads");
      else location.hash = "#leads";
    }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      $("#gsearch").focus();
    }
  });
  $("#bell").addEventListener("click", () =>
    toast(S.log[0] ? "Latest: " + S.log[0].text : "No new notifications"),
  );
  $("#menuBtn").addEventListener("click", () => {
    $(".sidebar").classList.add("open");
    $("#scrim").style.display = "block";
  });
  $("#scrim").addEventListener("click", () => {
    $(".sidebar").classList.remove("open");
    $("#scrim").style.display = "none";
  });

  /* ---------- boot ---------- */
  function caps() {
    setMode();
  }
  Promise.all(
    ["data/leads_fl_orange.json", "data/demo.json", "data/markets.json", "data/config.json"].map((u) =>
      fetch(u).then((r) => {
        if (!r.ok) throw new Error(u + " " + r.status);
        return r.json();
      }),
    ),
  )
    .then(([real, demo, mk, cfg]) => {
      D.realMeta = real;
      BASE.real = real.leads;
      BASE.demo = demo.leads;
      D.buyers = demo.buyers;
      D.markets = mk;
      D.cfg = cfg;
      try {
        S.imports = JSON.parse(localStorage.getItem("mfcv-imp") || "[]");
      } catch (e) {
        S.imports = [];
      }
      rebuild();
      counts();
      setMode();
      window.addEventListener("hashchange", route);
      route();
      caps();
    })
    .catch((e) => {
      console.error(e);
      $("#main").innerHTML =
        '<div class="page-heading"><div><h1>Could not load the data files</h1><p>' +
        esc(e.message) +
        "</p></div></div>";
    });
}

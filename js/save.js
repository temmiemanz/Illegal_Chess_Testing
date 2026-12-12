(function (root) {
  "use strict";
  const KEY = "ic_save_v2";
  const DAILY = [
    { id: "play2", ev: "play", text: "Play 2 games", goal: 2, reward: 80 },
    { id: "play3", ev: "play", text: "Play 3 games", goal: 3, reward: 110 },
    { id: "play5", ev: "play", text: "Play 5 games", goal: 5, reward: 180 },
    { id: "win1", ev: "win", text: "Win a game", goal: 1, reward: 200 },
    { id: "win2", ev: "win", text: "Win 2 games", goal: 2, reward: 340 },
    { id: "cap6", ev: "cap", text: "Capture 6 pieces", goal: 6, reward: 80 },
    { id: "cap10", ev: "cap", text: "Capture 10 pieces", goal: 10, reward: 120 },
    { id: "cap16", ev: "cap", text: "Capture 16 pieces", goal: 16, reward: 190 },
    { id: "learn1", ev: "learn", text: "Finish a lesson", goal: 1, reward: 160 },
    { id: "learn2", ev: "learn", text: "Finish 2 lessons", goal: 2, reward: 300 }
  ];
  const WEEKLY = [
    { id: "wplay10", ev: "play", text: "Play 10 games", goal: 10, reward: 300 },
    { id: "wplay15", ev: "play", text: "Play 15 games", goal: 15, reward: 420 },
    { id: "wplay25", ev: "play", text: "Play 25 games", goal: 25, reward: 700 },
    { id: "wwin3", ev: "win", text: "Win 3 games", goal: 3, reward: 420 },
    { id: "wwin5", ev: "win", text: "Win 5 games", goal: 5, reward: 650 },
    { id: "wwin8", ev: "win", text: "Win 8 games", goal: 8, reward: 1000 },
    { id: "wcap40", ev: "cap", text: "Capture 40 pieces", goal: 40, reward: 380 },
    { id: "wcap60", ev: "cap", text: "Capture 60 pieces", goal: 60, reward: 520 },
    { id: "wlearn3", ev: "learn", text: "Finish 3 lessons", goal: 3, reward: 420 },
    { id: "wlearn5", ev: "learn", text: "Finish 5 lessons", goal: 5, reward: 650 }
  ];
  const BONUS = { q: { id: "dall", text: "Finish all 3 daily quests", reward: 250 }, w: { id: "wall", text: "Finish all 3 weekly quests", reward: 900 } };
  function pickQuests(defs) {
    const byEv = {};
    defs.forEach(q => { (byEv[q.ev] = byEv[q.ev] || []).push(q.id); });
    const evs = Object.keys(byEv).sort(() => Math.random() - 0.5).slice(0, 3);
    return evs.map(e => byEv[e][Math.floor(Math.random() * byEv[e].length)]);
  }
  const THEMES = [
    { id: "green", name: "Classic Green", price: 0, light: "#eaecd0", dark: "#6f9456" },
    { id: "ocean", name: "Ocean", price: 300, light: "#e3ecf3", dark: "#5f86ad" },
    { id: "slate", name: "Slate", price: 300, light: "#dcdfe3", dark: "#6c7886" },
    { id: "mint", name: "Mint", price: 400, light: "#e4f2ec", dark: "#5fa58a" },
    { id: "rose", name: "Rose", price: 400, light: "#f3e1e6", dark: "#b0647a" },
    { id: "violet", name: "Violet", price: 500, light: "#e6e1f1", dark: "#7d6aa8" },
    { id: "wood", name: "Walnut", price: 600, light: "#ead7bf", dark: "#a2714b" },
    { id: "midnight", name: "Midnight", price: 700, light: "#c3cde0", dark: "#3d4a6b" }
  ];
  const TITLES = [
    { id: "newcomer", name: "Newcomer", ach: "first" },
    { id: "checker", name: "Check Enthusiast", ach: "win1" },
    { id: "gambit", name: "Gambiteer", ach: "win10" },
    { id: "tactician", name: "Tactician", ach: "inter" },
    { id: "strategist", name: "Strategist", ach: "adv" },
    { id: "wizard", name: "Endgame Wizard", ach: "master" },
    { id: "illegal", name: "Illegal Mind", ach: "gm" },
    { id: "tycoon", name: "Tycoon", ach: "rich" },
    { id: "collector", name: "Collector", ach: "shopper" },
    { id: "roll", name: "Hot Streak", ach: "streak3" },
    { id: "pawn", name: "Pawn Pusher", ach: "" }
  ];

  const CONTENT = root.ICContent;
  const BOXES = CONTENT.BOXES;
  const BOTS = CONTENT.BOTS;
  const RARITY = { theme: p => (p <= 300 ? "common" : p <= 500 ? "rare" : "epic"), title: p => (p <= 250 ? "common" : p <= 450 ? "rare" : "epic") };
  const ACH = [
    { id: "first", name: "First move", desc: "Play your first game", ok: d => d.stats.games >= 1 },
    { id: "win1", name: "Sweet victory", desc: "Win a game", ok: d => d.stats.wins >= 1 },
    { id: "win10", name: "Ten wins", desc: "Win 10 games", ok: d => d.stats.wins >= 10 },
    { id: "inter", name: "Stepping up", desc: "Beat the 4th bot", ok: d => d.stats.best >= 3 },
    { id: "adv", name: "Advanced", desc: "Beat the 7th bot", ok: d => d.stats.best >= 6 },
    { id: "master", name: "Master slayer", desc: "Beat the 9th bot", ok: d => d.stats.best >= 8 },
    { id: "gm", name: "Giant killer", desc: "Beat the 10th bot", ok: d => d.stats.best >= BOTS.length - 1 },
    { id: "rich", name: "Coin collector", desc: "Earn 2500 coins in total", ok: d => d.earned >= 2500 },
    { id: "shopper", name: "Shopper", desc: "Buy a board or open a box", ok: d => d.owned.theme.length > 1 || d.owned.pw.length > 0 },
    { id: "streak3", name: "On a roll", desc: "Reach a 3 day streak", ok: d => d.streak.n >= 3 }
  ];
  function dayKey(off) {
    const d = new Date();
    d.setDate(d.getDate() + (off || 0));
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  function weekKey() {
    const d = new Date();
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  function fresh() {
    return {
      coins: 0, earned: 0,
      stats: { games: 0, wins: 0, losses: 0, draws: 0, best: -1, bots: {}, lad: 2 },
      lessons: {},
      q: { day: dayKey(), p: {}, c: {} },
      w: { wk: weekKey(), p: {}, c: {} },
      streak: { last: "", n: 0 },
      ach: {},
      owned: { theme: ["green"], title: [], pw: [] },
      eq: { theme: "green", title: "", pw: root.ICPowers.normLoad({}) },
      fresh: { learn: [], inv: [] },
      elo: { r: 800, n: 0, peak: 800 },
      bx: 0
    };
  }
  let d = fresh();
  const changeSubs = [], doneSubs = [], achSubs = [];
  function roll() {
    if (d.q.day !== dayKey()) d.q = { day: dayKey(), p: {}, c: {} };
    if (d.w.wk !== weekKey()) d.w = { wk: weekKey(), p: {}, c: {} };
    if (!Array.isArray(d.q.pick) || d.q.pick.some(id => !DAILY.some(x => x.id === id))) { d.q.pick = pickQuests(DAILY); d.q.p = {}; d.q.c = {}; }
    if (!Array.isArray(d.w.pick) || d.w.pick.some(id => !WEEKLY.some(x => x.id === id))) { d.w.pick = pickQuests(WEEKLY); d.w.p = {}; d.w.c = {}; }
  }
  function grantTitle(achId) {
    const t = TITLES.find(x => x.ach === achId);
    if (t && d.owned.title.indexOf(t.id) < 0) d.owned.title.push(t.id);
  }
  function checkAch() {
    ACH.forEach(a => {
      if (!d.ach[a.id] && a.ok(d)) { d.ach[a.id] = true; grantTitle(a.id); achSubs.forEach(f => f(a)); }
    });
  }
  function persist() {
    checkAch();
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
    changeSubs.forEach(f => f());
  }
  function load() {
    try {
      const r = JSON.parse(localStorage.getItem(KEY));
      if (r && typeof r === "object") {
        const f = fresh();
        d = Object.assign({}, f, r);
        d.stats = Object.assign({}, f.stats, r.stats || {});
        if (d.stats.lad !== 2) { d.stats.lad = 2; d.stats.bots = {}; d.stats.best = -1; }
        d.q = Object.assign({}, f.q, r.q || {});
        d.w = Object.assign({}, f.w, r.w || {});
        d.streak = Object.assign({}, f.streak, r.streak || {});
        d.owned = Object.assign({}, f.owned, r.owned || {});
        ["theme", "title", "pw"].forEach(k => { if (!Array.isArray(d.owned[k])) d.owned[k] = f.owned[k].slice(); });
        d.eq = Object.assign({}, f.eq, r.eq || {});
        if (Array.isArray(r.owned && r.owned.piece) && r.owned.piece.length && !r.pwmig) d.coins += r.owned.piece.length * 400;
        d.pwmig = true;
        delete d.owned.piece;
        delete d.eq.pcs;
        const PB = root.ICPowers.BYID;
        d.owned.pw = d.owned.pw.filter(k => PB[k]);
        d.eq.pw = root.ICPowers.normLoad(d.eq.pw);
        Object.keys(d.eq.pw).forEach(k => { d.eq.pw[k] = d.eq.pw[k].map(id => (id && d.owned.pw.indexOf(id) >= 0 ? id : null)); });
        d.elo = Object.assign({}, f.elo, r.elo || {});
        d.fresh = Object.assign({}, f.fresh, r.fresh || {});
        ["learn", "inv"].forEach(k => { if (!Array.isArray(d.fresh[k])) d.fresh[k] = []; });
        Object.keys(d.ach || {}).forEach(grantTitle);
      }
    } catch (e) {}
    roll();
  }
  function bump(ev, n) {
    roll();
    [[d.q, DAILY, BONUS.q], [d.w, WEEKLY, BONUS.w]].forEach(g => {
      g[0].pick.forEach(id => {
        const q = g[1].find(x => x.id === id);
        if (!q || q.ev !== ev) return;
        const before = g[0].p[q.id] || 0;
        if (before >= q.goal) return;
        const after = Math.min(q.goal, before + n);
        g[0].p[q.id] = after;
        if (after >= q.goal) doneSubs.forEach(f => f(q));
      });
      if (!g[0].p[g[2].id] && g[0].pick.every(id => (g[0].p[id] || 0) >= g[1].find(x => x.id === id).goal)) {
        g[0].p[g[2].id] = 1;
        doneSubs.forEach(f => f(g[2]));
      }
    });
  }
  function touch() {
    const t = dayKey();
    if (d.streak.last === t) return;
    d.streak.n = d.streak.last === dayKey(-1) ? d.streak.n + 1 : 1;
    d.streak.last = t;
  }
  function earn(n) { d.coins += n; d.earned += n; }
  function list(g, defs, bonus) {
    roll();
    const rows = g.pick.map(id => defs.find(x => x.id === id)).map(q => ({ id: q.id, text: q.text, goal: q.goal, reward: q.reward, p: g.p[q.id] || 0, claimed: !!g.c[q.id] }));
    const n = rows.filter(r => r.p >= r.goal).length;
    rows.push({ id: bonus.id, text: bonus.text, goal: rows.length, reward: bonus.reward, p: n, claimed: !!g.c[bonus.id], bonus: true });
    return rows;
  }
  function has(kind, id) { return d.owned[kind].indexOf(id) >= 0; }
  function kindList(k) { return k === "theme" ? THEMES : k === "title" ? TITLES : root.ICPowers.LIST.map(p => ({ id: p.id, price: 0, rarity: p.rarity, cat: p.cat })); }
  function find(kind, id) { return kindList(kind).find(x => x.id === id); }
  function rarityOf(k, t) { return t.rarity || RARITY[k](t.price); }
  load();
  root.ICSave = {
    data: () => d,
    themes: THEMES, titles: TITLES, boxes: BOXES, achievements: ACH,
    onChange: f => changeSubs.push(f),
    onQuestDone: f => doneSubs.push(f),
    onAchieve: f => achSubs.push(f),
    daily: () => list(d.q, DAILY, BONUS.q),
    weekly: () => list(d.w, WEEKLY, BONUS.w),
    achList: () => ACH.map(a => { const t = TITLES.find(x => x.ach === a.id); return { id: a.id, name: a.name, desc: a.desc, got: !!d.ach[a.id], title: t ? t.name : "" }; }),
    msToReset() {
      const n = new Date();
      return new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1) - n;
    },
    base(idx) { return BOTS[idx].pay; },
    winPay(idx) {
      const b = d.stats.bots[idx];
      const first = !(b && b.w > 0);
      const base = this.base(idx);
      return { first, pay: first ? base : Math.max(5, Math.floor(base * 0.75 / 5) * 5) };
    },
    result(botIdx, res, caps, noPay) {
      const s = d.stats;
      const b = s.bots[botIdx] || (s.bots[botIdx] = { w: 0, l: 0, d: 0 });
      let gain;
      touch();
      s.games++;
      bump("play", 1);
      if (caps) bump("cap", caps);
      if (res === "w") { gain = this.winPay(botIdx).pay; s.wins++; b.w++; if (botIdx > s.best) s.best = botIdx; bump("win", 1); }
      else if (res === "d") { gain = Math.max(5, Math.round(this.base(botIdx) * 0.25 / 5) * 5); s.draws++; b.d++; }
      else { gain = Math.max(5, Math.round(this.base(botIdx) * 0.1 / 5) * 5); s.losses++; b.l++; }
      if (noPay) gain = 0;
      earn(gain);
      persist();
      return gain;
    },
    lessonDone(name) {
      const first = !d.lessons[name];
      d.lessons[name] = true;
      if (first) earn(75);
      touch();
      bump("learn", 1);
      persist();
      return first;
    },
    claim(id) {
      roll();
      const rows = this.daily().concat(this.weekly());
      const row = rows.find(x => x.id === id);
      if (!row) return 0;
      const g = d.q.pick.indexOf(id) >= 0 || id === BONUS.q.id ? d.q : d.w;
      if (g.c[id] || row.p < row.goal) return 0;
      g.c[id] = true;
      earn(row.reward);
      persist();
      return row.reward;
    },

    has,
    buy(kind, id) {
      const it = find(kind, id);
      if (!it || has(kind, id)) return false;
      if (d.coins < it.price) return false;
      d.coins -= it.price;
      d.owned[kind].push(id);
      persist();
      return true;
    },
    boxPrice(boxId) {
      const box = BOXES.find(x => x.id === boxId) || BOXES[0];
      return box.base + box.step * (d.bx || 0);
    },
    boxOdds(boxId) {
      const box = BOXES.find(x => x.id === boxId) || BOXES[0];
      const pool = kindList("pw").filter(t => !has("pw", t.id));
      const per = {};
      pool.forEach(t => { per[t.rarity] = (per[t.rarity] || 0) + 1; });
      const tot = {};
      kindList("pw").forEach(t => { tot[t.rarity] = (tot[t.rarity] || 0) + 1; });
      const live = Object.keys(per);
      const sum = live.reduce((n, r) => n + (box.odds[r] || 1), 0);
      return root.ICPowers.RARITIES.filter(r => tot[r]).map(r => ({ r, left: per[r] || 0, total: tot[r], pct: per[r] ? Math.round((box.odds[r] || 1) / sum * 1000) / 10 : 0 }));
    },
    openBox(boxId) {
      const box = BOXES.find(x => x.id === boxId) || BOXES[0];
      const price = this.boxPrice(box.id);
      const pool = kindList("pw").filter(t => !has("pw", t.id));
      if (!pool.length || d.coins < price) return null;
      d.coins -= price;
      d.bx = (d.bx || 0) + 1;
      const per = {};
      pool.forEach(t => { per[t.rarity] = (per[t.rarity] || 0) + 1; });
      const wt = t => (box.odds[t.rarity] || 1) / per[t.rarity];
      const total = pool.reduce((n, t) => n + wt(t), 0);
      let r = Math.random() * total;
      let hit = pool[pool.length - 1];
      for (const t of pool) { r -= wt(t); if (r <= 0) { hit = t; break; } }
      d.owned.pw.push(hit.id);
      d.fresh.inv.push(hit.id);
      d.fresh.learn.push(hit.id);
      persist();
      return { kind: "pw", id: hit.id, rarity: hit.rarity };
    },
    boxLeft() {
      return kindList("pw").filter(t => !has("pw", t.id)).length;
    },
    devCoins(n) { d.coins = Math.max(0, Math.floor(n) || 0); persist(); },
    devGiveAll() {
      root.ICPowers.LIST.forEach(p => { if (d.owned.pw.indexOf(p.id) < 0) d.owned.pw.push(p.id); });
      persist();
    },
    devRemove(kind, id) {
      const i = d.owned[kind].indexOf(id);
      if (i < 0 || (kind === "theme" && id === "green")) return;
      d.owned[kind].splice(i, 1);
      if (kind === "pw") {
        for (const k in d.eq.pw) d.eq.pw[k] = d.eq.pw[k].map(x => (x === id ? null : x));
        d.fresh.inv = d.fresh.inv.filter(x => x !== id);
      }
      if (d.eq[kind] === id) d.eq[kind] = kind === "theme" ? "green" : "";
      persist();
    },
    equipPower(piece, slot, id) {
      const row = d.eq.pw[piece];
      if (!row || slot < 0 || slot > 1) return;
      if (id) {
        const p = root.ICPowers.BYID[id];
        if (!p || p.piece !== piece || !has("pw", id)) return;
        const o = row.indexOf(id);
        if (o >= 0) row[o] = null;
        row[slot] = id;
      } else row[slot] = null;
      d.fresh.inv = d.fresh.inv.filter(x => x !== id);
      persist();
    },
    loadout() { return d.eq.pw; },
    fresh(k) { return d.fresh[k].slice(); },
    clearFresh(k) { if (d.fresh[k].length) { d.fresh[k] = []; persist(); } },
    equip(kind, id) {
      if (kind === "title" && id === "") d.eq.title = "";
      else if (has(kind, id)) d.eq[kind] = id;
      persist();
    },
    elo() { return { rating: d.elo.r, games: d.elo.n, peak: d.elo.peak, provisional: d.elo.n < 10 }; },
    eloChange(oppRating, res) {
      const e = 1 / (1 + Math.pow(10, (oppRating - d.elo.r) / 400));
      const sc = res === "w" ? 1 : res === "d" ? 0.5 : 0;
      const k = d.elo.n < 10 ? 40 : d.elo.n < 30 ? 24 : 16;
      return Math.round(k * (sc - e));
    },
    onlineResult(oppRating, res) {
      const before = d.elo.r, delta = this.eloChange(oppRating, res);
      d.elo.r = Math.max(100, before + delta);
      d.elo.n++;
      if (d.elo.r > d.elo.peak) d.elo.peak = d.elo.r;
      persist();
      return { before, after: d.elo.r, delta: d.elo.r - before };
    },
    reset() { d = fresh(); persist(); }
  };
})(window);

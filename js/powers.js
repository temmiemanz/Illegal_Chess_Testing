(function (root) {
  "use strict";
  const E = root.ICEngine;
  const OF = E.OF, FILE = E.FILE, RANK = E.RANK, ONB = E.ONB, ABS = E.ABS, FLAG = E.FLAG;

  const RARITIES = ["common", "rare", "epic", "legendary", "mythic"];
  const PIECES = [["p", "Pawn", "Pawns"], ["n", "Knight", "Knights"], ["b", "Bishop", "Bishops"], ["r", "Rook", "Rooks"], ["q", "Queen", "Queens"], ["k", "King", "Kings"]];
  const TYPE = { p: 1, n: 2, b: 3, r: 4, q: 5, k: 6 };
  const CATS = [["basic", "Basic"], ["random", "Random"], ["anime", "Anime"]];

  const LIST = [
    { id: "spearhead", name: "Spearhead", piece: "p", cat: "basic", rarity: "common", kind: "active", uses: 2, cd: 4, aim: "target",
      desc: "Capture the enemy in front of this pawn and move into its square. Not kings or queens.", quote: "Poke the thing in front of you." },
    { id: "advance", name: "Advance", piece: "k", cat: "basic", rarity: "common", kind: "active", uses: 2, cd: 4, aim: "now",
      desc: "All your pawns step forward one square if they can.", quote: "All the pawns move forward. That's it. That's the power." },
    { id: "decree", name: "Royal Decree", piece: "k", cat: "basic", rarity: "common", kind: "active", uses: 2, cd: 4, aim: "target",
      desc: "Push an enemy next to your king one square away. Not kings.", quote: "Because I said so. - The King" },
    { id: "guard", name: "Royal Guard", piece: "r", cat: "basic", rarity: "common", kind: "active", uses: 2, cd: 3, aim: "target",
      desc: "This rook jumps next to your king.", quote: "A guard. Next to the king. Guarding." },
    { id: "ricochet", name: "Ricochet", piece: "b", cat: "basic", rarity: "common", kind: "active", uses: 2, cd: 3, aim: "target",
      desc: "Slide diagonally and bounce off the edge once. You can capture after the bounce.", quote: "The wall is not the end. It is a suggestion to turn." },
    { id: "trample", name: "Trample", piece: "n", cat: "basic", rarity: "common", kind: "active", uses: 1, cd: 0, aim: "target",
      desc: "Jump to an empty square and crush the enemy pawns beside it.", quote: "Sorry about the pawns. (Not sorry.)" },
    { id: "cannon", name: "Cannon", piece: "r", cat: "basic", rarity: "rare", kind: "active", uses: 2, cd: 4, aim: "target",
      desc: "Jump one piece in a line and capture the enemy behind it. Not kings.", quote: "It's a cannon. You know what it does." },
    { id: "airdrop", name: "Airdrop", piece: "b", cat: "basic", rarity: "rare", kind: "active", uses: 1, cd: 0, aim: "two",
      desc: "Mark 2 empty squares. Two moves later, a bishop lands on each.", quote: "Two bishops, delivered. Tipping is optional." },
    { id: "hydra", name: "Hydra", piece: "p", cat: "basic", rarity: "epic", kind: "passive", uses: 3, cd: 0, aim: "",
      desc: "A taken pawn grows back on its starting square, 3 times a game.", quote: "Take a pawn. It grows back. Rude." },
    { id: "vampirism", name: "Vampirism", piece: "q", cat: "basic", rarity: "epic", kind: "passive", uses: 0, cd: 0, aim: "",
      desc: "When your queen takes a knight or bigger, or two pawns, a used charge comes back. Your queen's own powers first, even one-use ones. Other powers need 2 or more uses.", quote: "She takes a bite. You feel better." },
    { id: "hypergamy", name: "Hypergamy", piece: "p", cat: "random", rarity: "common", kind: "active", uses: 2, cd: 4, aim: "target",
      desc: "The enemy in front of this pawn dies. The pawn stays put. Not kings or queens.", quote: "Evil Hypergamy." },
    { id: "guilt", name: "Guilt", piece: "b", cat: "random", rarity: "rare", kind: "passive", uses: 0, cd: 0, aim: "",
      desc: "Whatever takes this bishop cannot move for 2 turns. Not kings.", quote: "Guilt is just a move you can't take back." },
    { id: "purple", name: "Hollow Purple", piece: "q", cat: "anime", rarity: "mythic", kind: "active", uses: 1, cd: 0, aim: "line",
      desc: "Fire a beam 3 squares wide in a straight line to the edge of the board. It erases everything inside it, yours too. Solid things block their lane. If a king is anywhere in the beam, you cannot fire it that way. Your queen is spent and becomes a rook.", quote: "Throughout Heaven and Earth, I alone am the honored one." },
    { id: "timestop", name: "The World", piece: "k", cat: "anime", rarity: "legendary", kind: "active", uses: 1, cd: 0, aim: "now",
      desc: "Time stops. Every piece freezes, even yours, but your king can still move. You get 5 free king moves.", quote: "ZA WARUDO!" },
    { id: "bankai", name: "Bankai", piece: "p", cat: "anime", rarity: "legendary", kind: "active", uses: 2, cd: 0, aim: "target",
      desc: "A pawn that has moved twice is a queen for one move. Reach the last rank to keep it.", quote: "Bankai! Tensa Zangetsu." },
    { id: "thorns", name: "Thorns", piece: "p", cat: "basic", rarity: "rare", kind: "passive", uses: 2, cd: 0, aim: "",
      desc: "When a pawn or knight takes one of your pawns, that piece dies too. 2 times a game.", quote: "Pretty. Sharp. Not for you." },
    { id: "tower", name: "Tower", piece: "r", cat: "basic", rarity: "epic", kind: "active", uses: 1, cd: 0, aim: "target",
      desc: "Your rook becomes one corner of a 2x2 tower. Tap the opposite corner. The tower cannot move or be taken and blocks lines for 5 turns.", quote: "I am a rook. I am also a building now." },
    { id: "confession", name: "Confession", piece: "b", cat: "random", rarity: "rare", kind: "active", uses: 2, cd: 0, aim: "target", free: true, noBot: true,
      desc: "Pick one enemy piece you can capture. For 3 turns, hover it to see its powers. Not its uses. This does not use your turn.", quote: "Bless me. I know what you did." },
    { id: "elephant", name: "Elephant", piece: "n", cat: "random", rarity: "epic", kind: "active", uses: 1, cd: 0, aim: "now",
      desc: "A 2x2 elephant appears at the closest free spot next to this knight. It wanders on its own for 12 moves. It cannot take or be taken, and it blocks lines.", quote: "The elephant in the room. Literally." },
    { id: "mahoraga", name: "Summon Mahoraga", piece: "q", cat: "anime", rarity: "mythic", kind: "active", uses: 1, cd: 0, aim: "now",
      desc: "Your queen is replaced by Mahoraga. It moves like a king, sees twice as far, and hunts the weakest then closest piece of either team. It cannot be taken.", quote: "I'm dying first. Good luck." },
    { id: "snail", name: "Immortal Snail", piece: "q", cat: "random", rarity: "legendary", kind: "active", uses: 1, cd: 0, aim: "target",
      desc: "Put a snail on a free middle square. It crawls like a king after the nearest weakest enemy piece (not a queen or king) and dies when it takes it. It cannot be taken.", quote: "Slow. Patient. Inevitable." },
    { id: "doublehop", name: "Double Hop", piece: "n", cat: "random", rarity: "common", kind: "active", uses: 2, cd: 3, aim: "target",
      desc: "Make two L-jumps in one move. The first jump cannot capture. The second can.", quote: "Hop. Hop. Surprise." },
    { id: "boogie", name: "Boogie Woogie", piece: "n", cat: "anime", rarity: "rare", kind: "active", uses: 2, cd: 3, aim: "target",
      desc: "Clap and swap places with any piece within 2 squares, yours or theirs.", quote: "Clap. Swap. Smile." },
    { id: "thehand", name: "The Hand", piece: "r", cat: "anime", rarity: "rare", kind: "active", uses: 2, cd: 3, aim: "target",
      desc: "Pull any piece in a straight line from this rook to the square right in front of it.", quote: "Nothing in the way. Nothing at all." },
    { id: "ichimonji", name: "Ichimonji", piece: "r", cat: "anime", rarity: "rare", kind: "active", uses: 2, cd: 3, aim: "target",
      desc: "Pick any piece you could capture. It becomes a pawn with no powers and cannot move for 1 turn. Not kings.", quote: "Blank. Small. Quiet." },
    { id: "idletransfig", name: "Idle Transfiguration", piece: "r", cat: "anime", rarity: "epic", kind: "active", uses: 1, cd: 0, aim: "target",
      desc: "Touch an enemy piece in the 8 squares around this rook. It becomes a random pawn, knight, bishop or rook, turns to your side and loses its powers. Not kings.", quote: "A soul has a shape. Shapes can change." },
    { id: "kingcrimson", name: "Epitaph", piece: "k", cat: "anime", rarity: "epic", kind: "active", uses: 1, cd: 0, aim: "now", free: true, noBot: true,
      desc: "For 3 turns, starting now, a speech bubble tells you the best move and marks it in red. Tap Do it for me to play it. It also plans turns with many moves, like The World and Sandevistan, and those count as one turn. This does not use your turn.", quote: "You already know how it ends." },
    { id: "stickyfingers", name: "Sticky Fingers", piece: "b", cat: "anime", rarity: "epic", kind: "active", uses: 1, cd: 0, aim: "two", any: true,
      desc: "Pick any 2 empty tiles. They become a linked zipper for the rest of the game. Land on one and you come out of the other, capturing an enemy standing there. Only one pair at a time.", quote: "Zip. And it is somewhere else." },
    { id: "pplt", name: "Private Pure Love Train", piece: "b", cat: "anime", rarity: "legendary", kind: "active", uses: 1, cd: 0, aim: "now",
      desc: "Spin the slot machine. Miss: nothing. Small win: all used charges of a random piece come back, or this power comes back if nothing is missing. Jackpot: for 3 turns this bishop cannot be taken and moves like a queen.", quote: "Feeling lucky? The reels do not care." },
    { id: "almighty", name: "The Almighty", piece: "k", cat: "anime", rarity: "legendary", kind: "active", uses: 1, cd: 0, aim: "now",
      desc: "Undo the opponent's last action, even a power. It is their turn again, but they cannot repeat that action.", quote: "Not that future. Another one." },
    { id: "heavensdoor", name: "Heaven's Door", piece: "k", cat: "anime", rarity: "legendary", kind: "active", uses: 1, cd: 0, aim: "now",
      desc: "Open the book. On the opponent's next turn, you move their pieces for them.", quote: "Open the book. Write the next page." },
    { id: "sandevistan", name: "Sandevistan", piece: "p", cat: "anime", rarity: "epic", kind: "active", uses: 1, cd: 0, aim: "now",
      desc: "Time stops for everyone but this pawn. It makes up to 4 pawn moves in a row while the other side skips its turns, and no other piece or power can act. If it does not reach the last rank, it dies. It also burns out and loses all its other powers for good.", quote: "Slow the world. Burn bright." },
    { id: "netrunning", name: "Netrunning", piece: "b", cat: "anime", rarity: "epic", kind: "active", uses: 1, cd: 0, aim: "target",
      desc: "Hack an enemy piece this bishop can see (not a king or queen). For 2 turns it is yours and an AI plays it. Then it dies.", quote: "Your piece. My orders." },
    { id: "kyoka", name: "Kyoka Suigetsu", piece: "b", cat: "anime", rarity: "epic", kind: "active", uses: 1, cd: 0, aim: "now",
      desc: "For 3 turns the opponent sees all of your pieces as pawns. Everything still moves the real way.", quote: "You see what I let you see." },
    { id: "kerenzikov", name: "Kerenzikov", piece: "n", cat: "anime", rarity: "rare", kind: "passive", uses: 1, cd: 0, aim: "",
      desc: "The first time a piece would take this knight, it dodges and the attacker dies instead. Not kings.", quote: "Too slow." },
    { id: "mantis", name: "Mantis Blades", piece: "n", cat: "anime", rarity: "epic", kind: "active", uses: 1, cd: 0, aim: "target",
      desc: "Jump like a knight. The blades also cut the enemy pieces on the squares beside where you land. Not kings or queens.", quote: "Two blades. Zero patience." }
  ];
  const BYID = {};
  LIST.forEach(p => { BYID[p.id] = p; });
  const RRANK = { common: 0, rare: 1, epic: 2, legendary: 3, mythic: 4 };
  const RNAME = r => (r ? r[0].toUpperCase() + r.slice(1) : "");

  const DIR8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  const ORTH = DIR8.slice(0, 4), DIAG = DIR8.slice(4);
  const KN = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
  const PASS = 99;
  const LOCK = 3;
  const MID = [27, 28, 35, 36];
  const WEIGHT = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 };
  const SOLID = 7;
  const isSolid = p => ABS(p) >= SOLID;
  const sd = white => (white ? 0 : 1);
  const fwd = white => (white ? 1 : -1);
  const lastRank = white => (white ? 7 : 0);

  function emptyLoad() { return { p: [null, null], n: [null, null], b: [null, null], r: [null, null], q: [null, null], k: [null, null] }; }
  function normLoad(l) {
    const o = emptyLoad();
    for (const k in o) {
      const src = (l && l[k]) || [];
      for (let i = 0; i < 2; i++) {
        const id = src[i];
        const p = id ? BYID[id] : null;
        o[k][i] = p && p.piece === k && o[k].indexOf(id) < 0 ? id : null;
      }
    }
    return o;
  }
  function newState(g, loadW, loadB) {
    const ps = { load: [normLoad(loadW), normLoad(loadB)], uses: [{}, {}], cd: [{}, {}], hydra: [3, 3], fz: [], drops: [], pw: {}, ts: null, sv: null,
      tn: [0, 0], id: {}, nid: 0, tw: [], cr: [], conf: [], np: {}, sticky: null, jp: null, hack: null, kyoka: null, kc: null, ctl: null, ban: null, rs: (Math.random() * 4294967296) | 0 };
    for (let s = 0; s < 64; s++) {
      if (ABS(g.sq[s]) === 1) ps.pw[s] = { m: 0, f: FILE(s) };
      if (g.sq[s] !== 0 && !isSolid(g.sq[s])) ps.id[s] = ++ps.nid;
    }
    return ps;
  }
  function rnd(ps) {
    let t = (ps.rs = (ps.rs + 0x6D2B79F5) | 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function idAt(ps, sq) { if (!ps.id[sq]) ps.id[sq] = ++ps.nid; return ps.id[sq]; }
  function sqOfId(g, ps, id) {
    if (!id) return -1;
    for (const k in ps.id) if (ps.id[k] === id && g.sq[k] !== 0) return +k;
    return -1;
  }
  function mvid(ps, a, b) { if (ps.id[a]) { ps.id[b] = ps.id[a]; delete ps.id[a]; } }
  function cells4(o) { return [o, o + 1, o + 8, o + 9]; }
  function towerCells(rk, c) { return [rk, c, OF(FILE(c), RANK(rk)), OF(FILE(rk), RANK(c))]; }
  function clonePs(ps) {
    const c = JSON.parse(JSON.stringify(ps));
    if (ps.hs) setHs(c, ps.hs);
    return c;
  }
  function setHs(ps, h) { Object.defineProperty(ps, "hs", { value: h, writable: true, configurable: true, enumerable: false }); }
  function packPs(ps) { const o = Object.assign({}, ps); if (ps.hs) o.hsx = ps.hs; return o; }
  function unpackPs(o) { if (o && o.hsx) { setHs(o, o.hsx); delete o.hsx; } return o; }
  function snapHs(g, ps, white, act) {
    const h = { g: { sq: Array.from(g.sq), wtm: g.wtm, WK: g.WK, WQ: g.WQ, BK: g.BK, BQ: g.BQ, ep: g.ep, half: g.half, full: g.full, hasVar: g.hasVar },
      p: JSON.stringify(ps), w: white, act, gain: 0 };
    setHs(ps, h);
  }
  function kRights(g, pc) {
    if (ABS(pc) !== 6) return;
    if (pc > 0) { g.WK = false; g.WQ = false; } else { g.BK = false; g.BQ = false; }
  }
  function npAt(ps, sq) { return !!(ps.np && ps.id[sq] && ps.np[ps.id[sq]]); }
  function portalOf(ps, sq) {
    const s = ps.sticky;
    if (!s) return -1;
    return sq === s.a ? s.b : sq === s.b ? s.a : -1;
  }
  let guardSq = -1;
  const CFG = { hackLevel: 7 };
  function jpSq(g, ps) { return ps.jp ? sqOfId(g, ps, ps.jp.id) : -1; }
  function equippedIds(ps, white) {
    const out = [], l = ps.load[sd(white)];
    PIECES.forEach(p => l[p[0]].forEach(id => { if (id && out.indexOf(id) < 0) out.push(id); }));
    return out;
  }
  function has(ps, white, id) { return equippedIds(ps, white).indexOf(id) >= 0; }
  function anyLoad(ps) { return equippedIds(ps, true).length + equippedIds(ps, false).length > 0; }
  function usesLeft(ps, white, id) { const v = ps.uses[sd(white)][id]; return v === undefined ? BYID[id].uses : v; }
  function cdLeft(ps, white, id) { return ps.cd[sd(white)][id] || 0; }
  function unlocked(ps, white) { return ps.tn[sd(white)] >= LOCK; }
  function tsLock(ps, white) {
    if (!ps.ts) return false;
    return sd(white) !== ps.ts.s || !!(ps.sv && ps.sv.w === white);
  }
  function avail(ps, white, id) {
    const p = BYID[id];
    return !!p && !tsLock(ps, white) && p.kind === "active" && has(ps, white, id) && usesLeft(ps, white, id) > 0 && cdLeft(ps, white, id) === 0 && unlocked(ps, white);
  }
  function whyNot(ps, white, id) {
    if (usesLeft(ps, white, id) <= 0) return "No uses left";
    if (!unlocked(ps, white)) return "Powers unlock on turn " + (LOCK + 1);
    const c = cdLeft(ps, white, id);
    return c > 0 ? "Ready in " + c + (c === 1 ? " turn" : " turns") : "";
  }

  function frozenAt(ps, g, sq) {
    for (const e of ps.fz) if (e.sq === sq && g.sq[sq] === e.pc) return e;
    return null;
  }
  function mahNear(g, white) {
    const k = g.kingSquare(white);
    if (k < 0) return false;
    const f = FILE(k), r = RANK(k);
    for (const d of DIR8) if (ONB(f + d[0], r + d[1]) && ABS(g.sq[OF(f + d[0], r + d[1])]) === 10) return true;
    return false;
  }
  function inCheckPw(g, ps, white) {
    if (mahNear(g, white)) return true;
    if (!ps.fz.length) return E.inCheck(g, white);
    const hid = [];
    for (const e of ps.fz) if (g.sq[e.sq] === e.pc && (e.pc > 0) !== white) { hid.push([e.sq, e.pc]); g.sq[e.sq] = white ? 1 : -1; }
    const r = E.inCheck(g, white);
    for (const h of hid) g.sq[h[0]] = h[1];
    return r;
  }
  function banned(ps, white, m) {
    const b = ps.ban;
    return !!b && b.k === "m" && b.w === white && b.from === m.from && b.to === m.to && b.flag === m.flag && b.promo === m.promo;
  }
  function portalDest(g, ps, m, white) {
    if (!ps.sticky || m.flag === FLAG.CastleKing || m.flag === FLAG.CastleQueen || m.flag === FLAG.EnPassant) return -1;
    const pt = portalOf(ps, m.to);
    if (pt < 0) return -1;
    if (pt === m.from) return -2;
    const o = g.sq[pt];
    if (o !== 0 && ((o > 0) === white || ABS(o) >= 6 || pt === jpSq(g, ps))) return -2;
    if (ABS(g.sq[m.from]) === 1 && RANK(pt) === (white ? 0 : 7)) return -2;
    return pt;
  }
  function legalMoves(g, ps) {
    const white = g.wtm, out = [];
    const jq = jpSq(g, ps);
    for (const m of E.generatePseudo(g)) {
      if (ABS(g.sq[m.to]) >= 6) continue;
      if (g.sq[m.to] !== 0 && (g.sq[m.to] > 0) === white) continue;
      if (m.to === jq && g.sq[m.to] !== 0 && (g.sq[m.to] > 0) !== white) continue;
      if (ps.ban && banned(ps, white, m)) continue;
      if (ps.fz.length) {
        if (frozenAt(ps, g, m.from)) continue;
        if (m.flag === E.FLAG.CastleKing && frozenAt(ps, g, m.from + 3)) continue;
        if (m.flag === E.FLAG.CastleQueen && frozenAt(ps, g, m.from - 4)) continue;
      }
      const pt = ps.sticky ? portalDest(g, ps, m, white) : -1;
      if (pt === -2) continue;
      if (pt >= 0) {
        const g2 = g.clone();
        g2.make(m);
        const pc = g2.sq[m.to];
        g2.sq[m.to] = 0;
        g2.sq[pt] = pc;
        if (!inCheckPw(g2, ps, white)) out.push(m);
        continue;
      }
      g.make(m);
      const bad = inCheckPw(g, ps, white);
      g.unmake();
      if (!bad) out.push(m);
    }
    return out;
  }

  function newInfo(kind, white) { return { kind, white, pw: "", from: -1, to: -1, moved: [], removed: [], added: [], promoted: [], notes: [], thaw: [], fx: [] }; }
  function sqn(s) { return E.sqName(s); }

  function takeAt(g, ps, sq, by, bySq, info) {
    const pc = g.sq[sq];
    if (!pc) return;
    if (ps.jp && sq === jpSq(g, ps)) { if (info && info.fx) info.fx.push({ t: "jpheal", sq }); return; }
    const tr = ps.pw[sq], np = npAt(ps, sq);
    delete ps.pw[sq];
    delete ps.id[sq];
    ps.fz = ps.fz.filter(e => e.sq !== sq);
    g.sq[sq] = 0;
    info.removed.push({ sq, pc, by, bySq, tr, np });
  }
  function shift(g, ps, from, to, info, inc) {
    const pc = g.sq[from];
    g.sq[to] = pc;
    g.sq[from] = 0;
    const tr = ps.pw[from];
    if (tr) { delete ps.pw[from]; ps.pw[to] = { m: tr.m + (inc || 0), f: tr.f }; }
    mvid(ps, from, to);
    for (const e of ps.fz) if (e.sq === from) e.sq = to;
    g._rookRights(from);
    g._rookRights(to);
    info.moved.push({ from, to });
  }
  function promoteIfLast(g, ps, sq, info) {
    const pc = g.sq[sq];
    if (ABS(pc) === 1 && RANK(sq) === lastRank(pc > 0)) {
      g.sq[sq] = pc > 0 ? 5 : -5;
      delete ps.pw[sq];
      info.promoted.push(sq);
    }
  }
  function recharge(ps, white, info) {
    const s = sd(white);
    let best = null, gap = 0;
    const scan = queenOnly => equippedIds(ps, white).forEach(id => {
      const p = BYID[id];
      if (p.kind !== "active") return;
      if (queenOnly ? p.piece !== "q" : p.uses < 2) return;
      const miss = p.uses - usesLeft(ps, white, id);
      if (miss > gap) { gap = miss; best = id; }
    });
    scan(true);
    if (!best) scan(false);
    if (best) {
      ps.uses[s][best] = usesLeft(ps, white, best) + 1;
      info.notes.push({ id: "vampirism", white, text: "Vampirism gave back a charge of " + BYID[best].name });
    } else info.notes.push({ id: "vampirism", white, text: "Vampirism had nothing to refill" });
    info.fx.push({ t: "vamp", id: best || "" });
  }
  function resolve(g, ps, info, start) {
    for (let i = start || 0; i < info.removed.length; i++) {
      const r = info.removed[i];
      const white = r.pc > 0, s = sd(white), t = ABS(r.pc);
      if (t === 1 && r.tr && has(ps, white, "hydra") && ps.hydra[s] > 0) {
        const start = OF(r.tr.f, white ? 1 : 6);
        if (g.sq[start] === 0) {
          g.sq[start] = r.pc;
          if (inCheckPw(g, ps, info.white)) { g.sq[start] = 0; continue; }
          ps.pw[start] = { m: 0, f: r.tr.f };
          ps.id[start] = ++ps.nid;
          ps.hydra[s]--;
          info.added.push({ sq: start, pc: r.pc });
          info.fx.push({ t: "hydra", sq: start });
          info.notes.push({ id: "hydra", white, text: "Hydra grew a pawn back on " + sqn(start) });
        }
      }
      if (r.by && r.bySq >= 0) {
        const bt = ABS(r.by), bw = r.by > 0;
        if (t === 1 && r.tr && (bt === 1 || bt === 2) && has(ps, white, "thorns") && usesLeft(ps, white, "thorns") > 0 && g.sq[r.bySq] === r.by) {
          ps.uses[s].thorns = usesLeft(ps, white, "thorns") - 1;
          takeAt(g, ps, r.bySq, 0, -1, info);
          info.fx.push({ t: "thorns", sq: r.bySq, from: r.sq });
          info.notes.push({ id: "thorns", white, text: "Thorns killed the piece that took the pawn on " + sqn(r.sq) });
          continue;
        }
        if (t === 3 && !r.np && has(ps, white, "guilt") && bt < 6 && g.sq[r.bySq] !== 0 && (g.sq[r.bySq] > 0) === bw) {
          ps.fz = ps.fz.filter(e => e.sq !== r.bySq);
          ps.fz.push({ sq: r.bySq, pc: g.sq[r.bySq], side: sd(bw), t: 2, n: 1 });
          info.fx.push({ t: "guilt", sq: r.bySq });
          info.notes.push({ id: "guilt", white, text: "Guilt froze the piece on " + sqn(r.bySq) + " for 2 turns" });
        }
        if (bt === 5 && has(ps, bw, "vampirism")) {
          if (t >= 2) recharge(ps, bw, info);
          else if (t === 1) {
            const vp = ps.vp || (ps.vp = [0, 0]);
            if (++vp[sd(bw)] >= 2) { vp[sd(bw)] = 0; recharge(ps, bw, info); }
          }
        }
      }
    }
  }
  function expireTower(g, ps, w, info) {
    w.cells.forEach(q => { g.sq[q] = 0; });
    g.sq[w.rk] = w.pc;
    info.fx.push({ t: "towerend", cells: w.cells });
    info.notes.push({ id: "tower", white: w.side === 0, text: "The Tower fell. The rook on " + sqn(w.rk) + " can move again" });
  }
  function svStep(g, ps, white, info) {
    const sv = ps.sv;
    if (sv.n) { sv.n = 0; return; }
    sv.left--;
    const q = sqOfId(g, ps, sv.id), pc = q >= 0 ? g.sq[q] : 0;
    let burn = false;
    if (pc && ABS(pc) === 1) {
      if (sv.left > 0 && sandRoutes(g, ps, white, q, 1).length) return;
      burn = true;
    }
    if (burn) {
      takeAt(g, ps, q, 0, -1, info);
      equippedIds(ps, white).forEach(id => { if (BYID[id].piece === "p" && id !== "sandevistan") ps.uses[sd(white)][id] = 0; });
      info.notes.push({ id: "sandevistan", white, text: "Sandevistan burned out. The pawn died and the other pawn powers are gone" });
    }
    ps.fz = ps.fz.filter(e => {
      if (!e.sv) return true;
      if (g.sq[e.sq] === e.pc) info.thaw.push(e.sq);
      return false;
    });
    ps.sv = null;
  }
  function endTurn(g, ps, white, usedId, info) {
    const s = sd(white), cd = ps.cd[s];
    let cont = false;
    if (ps.ts) {
      if (s === ps.ts.s) {
        if (ps.ts.c) ps.ts.c = 0;
        else { cont = true; if (ps.ts.left) ps.ts.left--; }
      } else { cont = !!ps.ts.p; ps.ts.p = 1; }
    }
    ps.tn[s]++;
    for (const id in cd) if (id !== usedId && cd[id] > 0) cd[id]--;
    if (usedId) cd[usedId] = BYID[usedId].cd;
    const keep = [];
    for (const e of ps.fz) {
      if (e.side === s) { if (e.n) e.n = 0; else e.t--; }
      if (e.t > 0 && g.sq[e.sq] === e.pc) keep.push(e);
      else if (g.sq[e.sq] === e.pc) { info.thaw.push(e.sq); info.notes.push({ id: "", white: e.pc > 0, text: "The piece on " + sqn(e.sq) + " can move again" }); }
    }
    ps.fz = keep;
    if (ps.sv && ps.sv.w === white) svStep(g, ps, white, info);
    if (ps.ts && !ps.fz.length) { ps.ts = null; info.fx.push({ t: "tsend" }); }
    const rest = [];
    for (const d of ps.drops) {
      if (d.side === s) { if (d.n) d.n = 0; else d.t--; }
      if (d.t > 0) { rest.push(d); continue; }
      if (g.sq[d.sq] === 0) {
        const pc = d.side === 0 ? 3 : -3;
        g.sq[d.sq] = pc;
        info.added.push({ sq: d.sq, pc });
        info.fx.push({ t: "drop", sq: d.sq });
        info.notes.push({ id: "airdrop", white: d.side === 0, text: "Airdrop: a bishop landed on " + sqn(d.sq) });
      } else info.notes.push({ id: "airdrop", white: d.side === 0, text: "Airdrop missed. " + sqn(d.sq) + " was taken" });
    }
    ps.drops = rest;
    if (!ps.ts && ps.tw.length) {
      const tk = [];
      for (const w of ps.tw) {
        if (w.n) { w.n = 0; tk.push(w); continue; }
        w.t--;
        if (w.t > 0) tk.push(w); else expireTower(g, ps, w, info);
      }
      ps.tw = tk;
    }
    if (ps.conf.length) {
      ps.conf = ps.conf.filter(c => {
        if (c.side === s) c.t--;
        return c.t > 0 && sqOfId(g, ps, c.id) >= 0;
      });
    }
    if (ps.ban && ps.ban.w === white) ps.ban = null;
    if (ps.ctl && ps.ctl.w !== white) ps.ctl = null;
    if (ps.kc && ps.kc.w === white && !cont && --ps.kc.t <= 0) ps.kc = null;
    if (ps.kyoka && ps.kyoka.w === white) { if (ps.kyoka.n) ps.kyoka.n = 0; else if (--ps.kyoka.t <= 0) ps.kyoka = null; }
    if (ps.jp && ps.jp.w === white) { if (ps.jp.n) ps.jp.n = 0; else if (--ps.jp.t <= 0) expireJp(g, ps, info); }
    hackStep(g, ps, white, info);
    if (!white && !info.noCr) creatures(g, ps, info);
  }
  function expireJp(g, ps, info) {
    const j = ps.jp, sq = jpSq(g, ps);
    ps.jp = null;
    if (!j) return;
    delete ps.np[j.id];
    if (sq >= 0 && ABS(g.sq[sq]) === 5) {
      g.sq[sq] = j.w ? 3 : -3;
      info.fx.push({ t: "jpend", sq });
      info.notes.push({ id: "pplt", white: j.w, text: "The jackpot ended. The bishop on " + sqn(sq) + " is normal again" });
    }
  }
  function mergeInfo(a, b) {
    ["moved", "removed", "added", "promoted", "notes", "thaw", "fx"].forEach(k => { a[k] = a[k].concat(b[k]); });
    if (b.swaps) a.swaps = (a.swaps || []).concat(b.swaps);
  }
  function hackStep(g, ps, white, info) {
    const h = ps.hack;
    if (!h || h.w !== white) return;
    if (h.n) { h.n = 0; return; }
    let sq = sqOfId(g, ps, h.id);
    if (sq < 0) { ps.hack = null; return; }
    const keep = g.wtm;
    g.wtm = white;
    const sub = newInfo("move", white), key = "pnbrqk"[ABS(g.sq[sq]) - 1];
    const gc = g.clone();
    const moves = legalMoves(gc, ps).filter(m => m.from === sq);
    const extras = [];
    equippedIds(ps, h.o).forEach(id => {
      const p = BYID[id];
      if (p.kind !== "active" || p.piece !== key || p.aim === "two" || id === "airdrop" || p.free || p.noBot || !avail(ps, h.o, id)) return;
      guardSq = jpSq(g, ps);
      GEN[id](g, ps, white, sq).filter(a => actionLegal(g, ps, a)).slice(0, 6).forEach(a => {
        const g2 = g.clone(), ps2 = clonePs(ps);
        perform(g2, ps2, a, newInfo("power", white));
        g2.wtm = !white;
        extras.push({ a, g: g2, bonus: bonusFor(a, g) });
      });
    });
    let pick = null;
    if (moves.length || extras.length) pick = new root.ICBot.Bot(CFG.hackLevel).choose(gc, moves, extras);
    if (pick && pick.pw) {
      ps.uses[sd(h.o)][pick.pw] = usesLeft(ps, h.o, pick.pw) - 1;
      perform(g, ps, pick, sub);
      sub.pw = pick.pw;
      g.wtm = keep;
    } else if (pick) {
      execMove(g, ps, pick, sub);
      g.wtm = keep;
    } else g.wtm = keep;
    mergeInfo(info, sub);
    info.hacked = (info.hacked || []).concat([{ id: h.id, from: sq, pw: sub.pw || "" }]);
    info.notes.push({ id: "netrunning", white, text: pick ? "The hacked piece played " + (pick.pw ? BYID[pick.pw].name : sqn(pick.from) + " to " + sqn(pick.to)) : "The hacked piece had no move" });
    h.left--;
    sq = sqOfId(g, ps, h.id);
    if (h.left <= 0 || sq < 0) {
      if (sq >= 0) {
        takeAt(g, ps, sq, 0, -1, info);
        info.fx.push({ t: "hackdie", sq });
        info.notes.push({ id: "netrunning", white, text: "The hacked piece on " + sqn(sq) + " burned out" });
      }
      ps.hack = null;
    }
  }

  function pathNext(g, ps, from, to, o) {
    const dist = new Array(64).fill(1e9), first = new Array(64).fill(-1), done = new Array(64).fill(false), near = new Array(64).fill(false);
    if (o.avoidKing) for (let k = 0; k < 64; k++) if (ABS(g.sq[k]) === 6) around(k).forEach(q => { near[q] = true; });
    dist[from] = 0;
    for (;;) {
      let u = -1, b = 1e9;
      for (let k = 0; k < 64; k++) if (!done[k] && dist[k] < b) { b = dist[k]; u = k; }
      if (u < 0 || u === to) break;
      done[u] = true;
      for (const q of around(u)) {
        if (done[q]) continue;
        const p = g.sq[q];
        if (isSolid(p)) continue;
        let c = 1 + rnd(ps) * 0.3;
        if (p !== 0 && q !== to) {
          if (!o.grab) continue;
          c += ABS(p) === 6 ? 40 : 9;
        }
        if (o.avoidKing && near[q]) c += 12;
        if (dist[u] + c < dist[q]) { dist[q] = dist[u] + c; first[q] = u === from ? q : first[u]; }
      }
    }
    return dist[to] < 1e9 ? first[to] : -1;
  }
  function inSight(a, b) {
    const dx = FILE(a) - FILE(b), dy = RANK(a) - RANK(b);
    return dx * dx + dy * dy <= 5;
  }
  function mahPick(g, ps, c) {
    const out = [];
    for (let q = 0; q < 64; q++) {
      const p = g.sq[q];
      if (p === 0 || isSolid(p) || !inSight(c.sq, q)) continue;
      const dx = FILE(q) - FILE(c.sq), dy = RANK(q) - RANK(c.sq);
      out.push({ q, e: (p > 0) !== (c.side === 0) ? 0 : 1, w: WEIGHT[ABS(p)], d: dx * dx + dy * dy, r: rnd(ps) });
    }
    out.sort((a, b) => a.e - b.e || a.w - b.w || a.d - b.d || a.r - b.r);
    return out.length ? out[0].q : -1;
  }
  function mahStep(g, ps, c, info) {
    let tsq = sqOfId(g, ps, c.tg);
    if (tsq < 0) {
      c.tg = 0;
      const pick = mahPick(g, ps, c);
      if (pick < 0) return true;
      c.tg = idAt(ps, pick);
      tsq = pick;
    }
    const nx = pathNext(g, ps, c.sq, tsq, { grab: true, avoidKing: ABS(g.sq[tsq]) !== 6 });
    if (nx < 0) return true;
    const mine = g.sq[c.sq], hit = nx === tsq && g.sq[nx] !== 0;
    if (g.sq[nx] !== 0) takeAt(g, ps, nx, 0, -1, info);
    g.sq[nx] = mine;
    g.sq[c.sq] = 0;
    info.moved.push({ from: c.sq, to: nx });
    c.sq = nx;
    if (hit) {
      c.tg = 0;
      info.fx.push({ t: "wheel", sq: nx });
      info.notes.push({ id: "mahoraga", white: c.side === 0, text: "Mahoraga took its target on " + sqn(nx) + " and adapted" });
    }
    return true;
  }
  function snailPick(g, ps, side, from) {
    const list = [];
    let others = 0;
    for (let q = 0; q < 64; q++) {
      const p = g.sq[q];
      if (p === 0 || isSolid(p) || (p > 0) === (side === 0)) continue;
      if (ABS(p) !== 6) others++;
    }
    for (let q = 0; q < 64; q++) {
      const p = g.sq[q];
      if (p === 0 || isSolid(p)) continue;
      if ((p > 0) === (side === 0)) continue;
      if (ABS(p) === 6 ? others > 0 : ABS(p) === 5) continue;
      const o = from === undefined ? q : from;
      const dx = FILE(q) - FILE(o), dy = RANK(q) - RANK(o);
      const stuck = from === undefined || from === q ? 0 : pathNext(g, ps, from, q, { grab: false, avoidKing: false }) < 0 ? 1 : 0;
      list.push({ q, s: stuck, w: WEIGHT[ABS(p)], d: dx * dx + dy * dy, r: rnd(ps) });
    }
    list.sort((a, b) => a.s - b.s || a.w - b.w || a.d - b.d || a.r - b.r);
    return list.length ? list[0].q : -1;
  }
  function snailStep(g, ps, c, info) {
    let tsq = sqOfId(g, ps, c.tg);
    if (tsq < 0) {
      const pick = snailPick(g, ps, c.side, c.sq);
      if (pick < 0) {
        g.sq[c.sq] = 0;
        info.fx.push({ t: "snaildie", sq: c.sq });
        info.notes.push({ id: "snail", white: c.side === 0, text: "The snail has nothing left to chase and slipped away" });
        return false;
      }
      c.tg = idAt(ps, pick);
      tsq = pick;
    }
    let nx = pathNext(g, ps, c.sq, tsq, { grab: false, avoidKing: false });
    if (nx < 0) {
      const free = around(c.sq).filter(q => g.sq[q] === 0);
      if (!free.length) return true;
      nx = free[Math.floor(rnd(ps) * free.length)];
      c.tg = 0;
    }
    if (nx === tsq) {
      takeAt(g, ps, nx, 0, -1, info);
      info.moved.push({ from: c.sq, to: nx });
      g.sq[c.sq] = 0;
      info.fx.push({ t: "snaileat", sq: nx });
      info.notes.push({ id: "snail", white: c.side === 0, text: "The snail caught its target on " + sqn(nx) + " and died happy" });
      return false;
    }
    g.sq[nx] = g.sq[c.sq];
    g.sq[c.sq] = 0;
    info.moved.push({ from: c.sq, to: nx });
    c.sq = nx;
    return true;
  }
  function eleStep(g, ps, c, info) {
    c.t--;
    const old = cells4(c.o);
    if (c.t <= 0) {
      old.forEach(q => { g.sq[q] = 0; });
      info.fx.push({ t: "eleend", o: c.o });
      info.notes.push({ id: "elephant", white: true, text: "The elephant wandered off" });
      return false;
    }
    const f0 = FILE(c.o), r0 = RANK(c.o), opts = [];
    for (const d of DIR8) {
      const nf = f0 + d[0], nr = r0 + d[1];
      if (nf < 0 || nr < 0 || nf > 6 || nr > 6) continue;
      const no = OF(nf, nr);
      if (cells4(no).every(q => g.sq[q] === 0 || old.indexOf(q) >= 0)) opts.push(no);
    }
    if (!opts.length) return true;
    const no = opts[Math.floor(rnd(ps) * opts.length)];
    old.forEach(q => { g.sq[q] = 0; });
    cells4(no).forEach(q => { g.sq[q] = 8; });
    info.fx.push({ t: "elemove", from: c.o, to: no });
    c.o = no;
    return true;
  }
  function creatures(g, ps, info) {
    if (ps.ts || !ps.cr.length) return;
    const st = info.removed.length, keep = [];
    for (const c of ps.cr) {
      const live = c.k === "ele" ? eleStep(g, ps, c, info) : c.k === "snl" ? snailStep(g, ps, c, info) : mahStep(g, ps, c, info);
      if (live) keep.push(c);
    }
    ps.cr = keep;
    for (let i = st; i < info.removed.length; i++) info.removed[i].cr = true;
    resolve(g, ps, info, st);
  }

  function tryDodge(g, ps, m, pc, victim, vnp, white, info) {
    if (ABS(victim) !== 2 || ABS(pc) === 6 || m.flag === FLAG.EnPassant) return false;
    const vw = victim > 0;
    if (vnp || !has(ps, vw, "kerenzikov") || usesLeft(ps, vw, "kerenzikov") <= 0) return false;
    const after = g.sq[m.to];
    g.sq[m.to] = victim;
    if (inCheckPw(g, ps, white)) { g.sq[m.to] = after; return false; }
    ps.uses[sd(vw)].kerenzikov = usesLeft(ps, vw, "kerenzikov") - 1;
    const tr = ps.pw[m.from], np = npAt(ps, m.from);
    delete ps.pw[m.from];
    delete ps.id[m.from];
    ps.fz = ps.fz.filter(e => e.sq !== m.from);
    info.removed.push({ sq: m.from, pc, by: victim, bySq: m.to, tr, np });
    info.fx.push({ t: "kerenz", sq: m.to, from: m.from });
    info.notes.push({ id: "kerenzikov", white: vw, text: "Kerenzikov: the knight on " + sqn(m.to) + " dodged and the attacker died" });
    return true;
  }
  function execMove(g, ps, m, info) {
    const white = g.wtm, pc = g.sq[m.from];
    info.from = m.from; info.to = m.to;
    const capSq = m.flag === FLAG.EnPassant ? (white ? m.to - 8 : m.to + 8) : m.to;
    const victim = g.sq[capSq], vtr = ps.pw[capSq], vnp = npAt(ps, capSq);
    g.make(m);
    if (victim && tryDodge(g, ps, m, pc, victim, vnp, white, info)) { resolve(g, ps, info); return; }
    if (victim) { delete ps.pw[capSq]; delete ps.id[capSq]; ps.fz = ps.fz.filter(e => e.sq !== capSq); }
    mvid(ps, m.from, m.to);
    if (ABS(pc) === 1) {
      const tr = ps.pw[m.from];
      delete ps.pw[m.from];
      if (tr && m.flag !== FLAG.Promotion) ps.pw[m.to] = { m: tr.m + 1, f: tr.f };
    }
    info.moved.push({ from: m.from, to: m.to });
    if (m.flag === FLAG.CastleKing) { info.moved.push({ from: m.to + 1, to: m.to - 1 }); mvid(ps, m.to + 1, m.to - 1); }
    else if (m.flag === FLAG.CastleQueen) { info.moved.push({ from: m.to - 2, to: m.to + 1 }); mvid(ps, m.to - 2, m.to + 1); }
    if (victim) info.removed.push({ sq: capSq, pc: victim, by: pc, bySq: m.to, tr: vtr, np: vnp });
    if (ps.sticky && m.flag !== FLAG.CastleKing && m.flag !== FLAG.CastleQueen && m.flag !== FLAG.EnPassant) {
      const pt = portalOf(ps, m.to);
      if (pt >= 0 && pt !== m.from) {
        g.ep = -1;
        if (g.sq[pt] !== 0) takeAt(g, ps, pt, g.sq[m.to], pt, info);
        shift(g, ps, m.to, pt, info, 0);
        promoteIfLast(g, ps, pt, info);
        info.fx.push({ t: "zip", from: m.to, to: pt });
      }
    }
    resolve(g, ps, info);
  }
  function playMove(g, ps, m) {
    const white = g.wtm, info = newInfo("move", white);
    snapHs(g, ps, ps.ctl ? ps.ctl.w : white, { k: "m", w: white, from: m.from, to: m.to, flag: m.flag, promo: m.promo });
    const cs = m.flag === FLAG.EnPassant ? (white ? m.to - 8 : m.to + 8) : m.to;
    ps.hs.gain = g.sq[cs] ? VAL[ABS(g.sq[cs])] || 0 : 0;
    execMove(g, ps, m, info);
    endTurn(g, ps, white, null, info);
    return info;
  }

  function purpleBeam(g, from, dx, dy) {
    const px = dx !== 0 && dy !== 0 ? 1 : Math.abs(dy), py = dx !== 0 && dy !== 0 ? 0 : Math.abs(dx);
    const out = [], seen = {};
    [[0, 0], [px, py], [-px, -py]].forEach(o => {
      let f = FILE(from) + o[0], r = RANK(from) + o[1], on = false;
      for (let k = 0; k < 8; k++) {
        f += dx; r += dy;
        if (!ONB(f, r)) { if (on) break; continue; }
        on = true;
        const s = OF(f, r);
        if (isSolid(g.sq[s])) break;
        if (!seen[s]) { seen[s] = 1; out.push(s); }
      }
    });
    return out;
  }
  function purpleKing(g, from, dx, dy) {
    return purpleBeam(g, from, dx, dy).some(s => ABS(g.sq[s]) === 6);
  }
  function purpleLine(g, from, dx, dy) {
    const out = [];
    let f = FILE(from), r = RANK(from);
    for (let k = 0; k < 8; k++) {
      f += dx; r += dy;
      if (!ONB(f, r)) break;
      const s = OF(f, r);
      if (isSolid(g.sq[s])) break;
      out.push(s);
    }
    return out;
  }
  function ricochetTargets(g, from, white) {
    const seen = {}, out = [];
    const f0 = FILE(from), r0 = RANK(from);
    for (const d of DIAG) {
      let dx = d[0], dy = d[1], f = f0, r = r0, bounced = false;
      for (let step = 0; step < 40; step++) {
        const nf = f + dx, nr = r + dy;
        if (!ONB(nf, nr)) {
          if (bounced) break;
          bounced = true;
          if (nf < 0 || nf > 7) dx = -dx;
          if (nr < 0 || nr > 7) dy = -dy;
          continue;
        }
        const s = OF(nf, nr), p = s === from ? 0 : g.sq[s];
        if (p !== 0) {
          if (bounced && (p > 0) !== white && ABS(p) < 6 && !seen[s]) { seen[s] = 1; out.push(s); }
          break;
        }
        if (bounced && !seen[s]) { seen[s] = 1; out.push(s); }
        f = nf; r = nr;
      }
    }
    return out;
  }
  function enemyAt(g, s, white) { const p = g.sq[s]; return s !== guardSq && p !== 0 && !isSolid(p) && (p > 0) !== white; }
  function around(sq) {
    const out = [], f = FILE(sq), r = RANK(sq);
    for (const d of DIR8) if (ONB(f + d[0], r + d[1])) out.push(OF(f + d[0], r + d[1]));
    return out;
  }
  function queenSlides(g, from, white) {
    const out = [], f0 = FILE(from), r0 = RANK(from);
    for (const d of DIR8) {
      let f = f0 + d[0], r = r0 + d[1];
      while (ONB(f, r)) {
        const s = OF(f, r), p = g.sq[s];
        if (p === 0) out.push(s);
        else { if ((p > 0) !== white && ABS(p) < 6) out.push(s); break; }
        f += d[0]; r += d[1];
      }
    }
    return out;
  }

  function froms(g, ps, white, id, from) {
    const t = TYPE[BYID[id].piece] * (white ? 1 : -1);
    if (from >= 0) return g.sq[from] === t && !npAt(ps, from) ? [from] : [];
    const out = [];
    for (let s = 0; s < 64; s++) if (g.sq[s] === t && !npAt(ps, s)) out.push(s);
    return out;
  }
  const MOVES_PIECE = { tower: 1, spearhead: 1, guard: 1, ricochet: 1, trample: 1, cannon: 1, bankai: 1, purple: 1, hypergamy: 1, decree: 1, advance: 1, timestop: 1,
    doublehop: 1, boogie: 1, mantis: 1, sandevistan: 1, thehand: 1 };
  const backRank = (pc, sq) => ABS(pc) === 1 && (RANK(sq) === 0 || RANK(sq) === 7);
  function lineOfSight(g, from, fn) {
    const f0 = FILE(from), r0 = RANK(from);
    for (const d of DIR8) {
      let f = f0 + d[0], r = r0 + d[1];
      while (ONB(f, r)) {
        const q = OF(f, r);
        if (g.sq[q] !== 0) { fn(q, d, Math.max(Math.abs(f - f0), Math.abs(r - r0))); break; }
        f += d[0]; r += d[1];
      }
    }
  }
  function sandRoutes(g, ps, white, s, max) {
    max = max || 4;
    const best = {}, dir = fwd(white), startRank = white ? 1 : 6, last = lastRank(white);
    const walk = (cur, path, caps, n) => {
      if (path.length) {
        const q = path[path.length - 1], old = best[q];
        if (!old || caps > old.caps || (caps === old.caps && path.length < old.path.length)) best[q] = { path: path.slice(), caps };
      }
      if (n === max || RANK(cur) === last) return;
      const f = FILE(cur), r = RANK(cur), nr = r + dir;
      if (!ONB(f, nr)) return;
      const one = OF(f, nr);
      if (g.sq[one] === 0 && path.indexOf(one) < 0) {
        path.push(one); walk(one, path, caps, n + 1); path.pop();
        if (r === startRank && path.length === 0) {
          const two = OF(f, nr + dir);
          if (g.sq[two] === 0) { path.push(two); walk(two, path, caps, n + 1); path.pop(); }
        }
      }
      for (const df of [-1, 1]) {
        if (!ONB(f + df, nr)) continue;
        const c = OF(f + df, nr), p = g.sq[c];
        if (p !== 0 && !isSolid(p) && (p > 0) !== white && ABS(p) < 6 && c !== guardSq && path.indexOf(c) < 0) { path.push(c); walk(c, path, caps + 1, n + 1); path.pop(); }
      }
    };
    walk(s, [], 0, 0);
    return Object.keys(best).map(k => ({ q: +k, path: best[k].path, caps: best[k].caps }));
  }

  const GEN = {
    spearhead(g, ps, white, s) {
      const t = s + 8 * fwd(white);
      if (t < 0 || t > 63 || !enemyAt(g, t, white) || ABS(g.sq[t]) >= 5) return [];
      return [{ pw: "spearhead", from: s, to: t }];
    },
    hypergamy(g, ps, white, s) {
      const t = s + 8 * fwd(white);
      if (t < 0 || t > 63 || !enemyAt(g, t, white) || ABS(g.sq[t]) >= 5) return [];
      return [{ pw: "hypergamy", from: s, to: t }];
    },
    advance(g, ps, white, s) {
      const d = 8 * fwd(white);
      for (let q = 0; q < 64; q++) {
        if (g.sq[q] !== (white ? 1 : -1) || frozenAt(ps, g, q)) continue;
        const t = q + d;
        if (t >= 0 && t < 64 && g.sq[t] === 0) return [{ pw: "advance", from: s, to: s }];
      }
      return [];
    },
    decree(g, ps, white, s) {
      const out = [], f = FILE(s), r = RANK(s);
      for (const d of DIR8) {
        const nf = f + d[0], nr = r + d[1], tf = nf + d[0], tr = nr + d[1];
        if (!ONB(nf, nr) || !ONB(tf, tr)) continue;
        const n = OF(nf, nr), t = OF(tf, tr);
        if (!enemyAt(g, n, white) || ABS(g.sq[n]) >= 6 || g.sq[t] !== 0) continue;
        if (ABS(g.sq[n]) === 1 && (tr === 0 || tr === 7)) continue;
        out.push({ pw: "decree", from: s, to: n, to2: t });
      }
      return out;
    },
    guard(g, ps, white, s) {
      const k = g.kingSquare(white);
      if (k < 0) return [];
      return around(k).filter(q => g.sq[q] === 0).map(q => ({ pw: "guard", from: s, to: q }));
    },
    ricochet(g, ps, white, s) { return ricochetTargets(g, s, white).map(q => ({ pw: "ricochet", from: s, to: q })); },
    trample(g, ps, white, s) {
      const out = [], f = FILE(s), r = RANK(s);
      for (const d of KN) if (ONB(f + d[0], r + d[1]) && g.sq[OF(f + d[0], r + d[1])] === 0) out.push({ pw: "trample", from: s, to: OF(f + d[0], r + d[1]) });
      return out;
    },
    cannon(g, ps, white, s) {
      const out = [], f0 = FILE(s), r0 = RANK(s);
      for (const d of ORTH) {
        let f = f0 + d[0], r = r0 + d[1], screen = false;
        while (ONB(f, r)) {
          const q = OF(f, r), p = g.sq[q];
          if (p !== 0) {
            if (!screen) screen = true;
            else { if ((p > 0) !== white && ABS(p) < 6) out.push({ pw: "cannon", from: s, to: q }); break; }
          }
          f += d[0]; r += d[1];
        }
      }
      return out;
    },
    airdrop(g, ps, white, s) { return []; },
    purple(g, ps, white, s) {
      const out = [];
      for (const d of DIR8) {
        const line = purpleLine(g, s, d[0], d[1]);
        if (line.length && !purpleKing(g, s, d[0], d[1])) out.push({ pw: "purple", from: s, to: line[line.length - 1], dx: d[0], dy: d[1] });
      }
      return out;
    },
    timestop(g, ps, white, s) {
      for (let q = 0; q < 64; q++) if (enemyAt(g, q, white) && !frozenAt(ps, g, q)) return [{ pw: "timestop", from: s, to: s }];
      return [];
    },
    tower(g, ps, white, s) {
      const out = [], f = FILE(s), r = RANK(s);
      for (const d of DIAG) {
        const cf = f + d[0], cr = r + d[1];
        if (!ONB(cf, cr)) continue;
        if ([OF(cf, r), OF(f, cr), OF(cf, cr)].every(q => g.sq[q] === 0)) out.push({ pw: "tower", from: s, to: OF(cf, cr) });
      }
      return out;
    },
    elephant(g, ps, white, s) {
      const kf = FILE(s), kr = RANK(s);
      let best = -1, bd = 1e9;
      for (let c = 0; c <= 6; c++) for (let r = 0; r <= 6; r++) {
        const o = OF(c, r), cs = cells4(o);
        if (!cs.every(q => g.sq[q] === 0)) continue;
        if (!cs.some(q => Math.max(Math.abs(FILE(q) - kf), Math.abs(RANK(q) - kr)) === 1)) continue;
        const d = Math.hypot(c + 0.5 - kf, r + 0.5 - kr);
        if (d < bd - 1e-9) { bd = d; best = o; }
      }
      return best < 0 ? [] : [{ pw: "elephant", from: s, to: best }];
    },
    mahoraga(g, ps, white, s) { return [{ pw: "mahoraga", from: s, to: s }]; },
    snail(g, ps, white, s) {
      if (snailPick(g, ps, sd(white)) < 0) return [];
      return MID.filter(q => g.sq[q] === 0).map(q => ({ pw: "snail", from: s, to: q }));
    },
    confession(g, ps, white, s) {
      const out = [], seen = {};
      for (const m of legalMoves(g, ps)) {
        const v = g.sq[m.to];
        if (v === 0 || seen[m.to] || isSolid(v) || ABS(v) === 6) continue;
        seen[m.to] = 1;
        out.push({ pw: "confession", from: s, to: m.to });
      }
      return out;
    },
    bankai(g, ps, white, s) {
      const tr = ps.pw[s];
      if (!tr || tr.m < 2) return [];
      return queenSlides(g, s, white).filter(q => RANK(q) !== (white ? 0 : 7)).map(q => ({ pw: "bankai", from: s, to: q }));
    },
    doublehop(g, ps, white, s) {
      const out = [], seen = {}, f0 = FILE(s), r0 = RANK(s);
      for (const d of KN) {
        const af = f0 + d[0], ar = r0 + d[1];
        if (!ONB(af, ar) || g.sq[OF(af, ar)] !== 0) continue;
        for (const e of KN) {
          const bf = af + e[0], br = ar + e[1];
          if (!ONB(bf, br)) continue;
          const b = OF(bf, br);
          if (b === s || seen[b]) continue;
          const p = g.sq[b];
          if (p === 0 || (enemyAt(g, b, white) && ABS(p) < 6)) { seen[b] = 1; out.push({ pw: "doublehop", from: s, to: b, via: OF(af, ar) }); }
        }
      }
      return out;
    },
    mantis(g, ps, white, s) {
      const out = [], f0 = FILE(s), r0 = RANK(s);
      for (const d of KN) {
        if (!ONB(f0 + d[0], r0 + d[1])) continue;
        const b = OF(f0 + d[0], r0 + d[1]), p = g.sq[b];
        if (p === 0 || (enemyAt(g, b, white) && ABS(p) < 6)) out.push({ pw: "mantis", from: s, to: b });
      }
      return out;
    },
    boogie(g, ps, white, s) {
      const out = [], f0 = FILE(s), r0 = RANK(s), me = g.sq[s];
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        if ((!dx && !dy) || dx * dx + dy * dy > 5 || !ONB(f0 + dx, r0 + dy)) continue;
        const q = OF(f0 + dx, r0 + dy), p = g.sq[q];
        if (p === 0 || isSolid(p) || q === guardSq) continue;
        if (backRank(p, s) || backRank(me, q)) continue;
        out.push({ pw: "boogie", from: s, to: q });
      }
      return out;
    },
    thehand(g, ps, white, s) {
      const out = [];
      lineOfSight(g, s, (q, d, dist) => {
        if (d[0] && d[1] || dist < 2 || isSolid(g.sq[q]) || q === guardSq) return;
        const front = OF(FILE(s) + d[0], RANK(s) + d[1]);
        if (backRank(g.sq[q], front)) return;
        out.push({ pw: "thehand", from: s, to: q, to2: front });
      });
      return out;
    },
    ichimonji(g, ps, white, s) {
      const out = [], seen = {};
      for (const m of legalMoves(g, ps)) {
        const q = m.flag === FLAG.EnPassant ? (white ? m.to - 8 : m.to + 8) : m.to, p = g.sq[q];
        if (p === 0 || seen[q] || isSolid(p) || ABS(p) === 6 || backRank(1 * (p > 0 ? 1 : -1), q)) continue;
        seen[q] = 1;
        out.push({ pw: "ichimonji", from: s, to: q });
      }
      return out;
    },
    idletransfig(g, ps, white, s) {
      return around(s).filter(q => enemyAt(g, q, white) && ABS(g.sq[q]) < 6).map(q => ({ pw: "idletransfig", from: s, to: q }));
    },
    kingcrimson(g, ps, white, s) { return ps.kc ? [] : [{ pw: "kingcrimson", from: s, to: s }]; },
    pplt(g, ps, white, s) { return [{ pw: "pplt", from: s, to: s }]; },
    kyoka(g, ps, white, s) { return ps.kyoka && ps.kyoka.w === white ? [] : [{ pw: "kyoka", from: s, to: s }]; },
    almighty(g, ps, white, s) { return ps.hs && ps.hs.w === !white ? [{ pw: "almighty", from: s, to: s }] : []; },
    heavensdoor(g, ps, white, s) {
      const g2 = g.clone();
      g2.wtm = !white;
      return legalMoves(g2, ps).length ? [{ pw: "heavensdoor", from: s, to: s }] : [];
    },
    sandevistan(g, ps, white, s) {
      const rs = sandRoutes(g, ps, white, s);
      if (!rs.length) return [];
      return [{ pw: "sandevistan", from: s, to: s, last: rs.some(r => RANK(r.q) === lastRank(white)) }];
    },
    netrunning(g, ps, white, s) {
      const out = [];
      lineOfSight(g, s, q => {
        const p = g.sq[q];
        if (enemyAt(g, q, white) && ABS(p) < 5) out.push({ pw: "netrunning", from: s, to: q });
      });
      return out;
    }
  };

  const FX = {
    spearhead(g, ps, a, info, white) {
      const pawn = g.sq[a.from];
      takeAt(g, ps, a.to, pawn, a.to, info);
      shift(g, ps, a.from, a.to, info, 1);
      promoteIfLast(g, ps, a.to, info);
    },
    hypergamy(g, ps, a, info) { takeAt(g, ps, a.to, 0, -1, info); },
    advance(g, ps, a, info, white) {
      const d = 8 * fwd(white), pawn = white ? 1 : -1, list = [];
      for (let q = 0; q < 64; q++) if (g.sq[q] === pawn) list.push(q);
      if (white) list.reverse();
      for (const q of list) {
        if (frozenAt(ps, g, q)) continue;
        const t = q + d;
        if (t < 0 || t > 63 || g.sq[t] !== 0) continue;
        shift(g, ps, q, t, info, 1);
        promoteIfLast(g, ps, t, info);
      }
    },
    decree(g, ps, a, info) { shift(g, ps, a.to, a.to2, info, 0); },
    guard(g, ps, a, info) { shift(g, ps, a.from, a.to, info, 0); },
    ricochet(g, ps, a, info) {
      const by = g.sq[a.from];
      if (g.sq[a.to]) takeAt(g, ps, a.to, by, a.to, info);
      shift(g, ps, a.from, a.to, info, 0);
    },
    trample(g, ps, a, info, white) {
      const by = g.sq[a.from];
      shift(g, ps, a.from, a.to, info, 0);
      around(a.to).forEach(q => { if (enemyAt(g, q, white) && ABS(g.sq[q]) === 1) takeAt(g, ps, q, by, a.to, info); });
    },
    cannon(g, ps, a, info) {
      const by = g.sq[a.from];
      takeAt(g, ps, a.to, by, a.to, info);
      shift(g, ps, a.from, a.to, info, 0);
    },
    airdrop(g, ps, a, info, white) {
      ps.drops.push({ sq: a.to, side: sd(white), t: 2, n: 1 });
      ps.drops.push({ sq: a.to2, side: sd(white), t: 2, n: 1 });
      info.marks = [a.to, a.to2];
    },
    purple(g, ps, a, info, white) {
      purpleBeam(g, a.from, a.dx, a.dy).forEach(s => takeAt(g, ps, s, 0, -1, info));
      ps.fz = ps.fz.filter(e => e.sq !== a.from);
      delete ps.pw[a.from];
      g.sq[a.from] = white ? 4 : -4;
      g._rookRights(a.from);
      info.fx.push({ t: "transfig", sq: a.from });
      info.notes.push({ id: "purple", white, text: "Hollow Purple spent the queen. She is a rook now" });
    },
    timestop(g, ps, a, info, white) {
      ps.ts = { s: sd(white), left: 5, c: 1 };
      for (let q = 0; q < 64; q++) {
        const pc = g.sq[q];
        if (!pc) continue;
        const mine = (pc > 0) === white;
        if (isSolid(pc)) continue;
        if (mine && ABS(pc) === 6) continue;
        ps.fz = ps.fz.filter(e => e.sq !== q);
        ps.fz.push(mine ? { sq: q, pc, side: sd(white), t: 5, n: 1 } : { sq: q, pc, side: sd(!white), t: 5 });
        info.frozen = (info.frozen || []).concat(q);
      }
    },
    bankai(g, ps, a, info) {
      const by = g.sq[a.from];
      if (g.sq[a.to]) takeAt(g, ps, a.to, by, a.to, info);
      shift(g, ps, a.from, a.to, info, 1);
      promoteIfLast(g, ps, a.to, info);
    },
    tower(g, ps, a, info, white) {
      const rk = a.from, cs = towerCells(rk, a.to), sg = white ? 1 : -1;
      ps.tw.push({ cells: cs, rk, pc: g.sq[rk], side: sd(white), t: 5, n: 1 });
      cs.forEach(q => { g.sq[q] = SOLID * sg; });
      g.hasVar = true;
      info.fx.push({ t: "tower", cells: cs });
    },
    elephant(g, ps, a, info) {
      cells4(a.to).forEach(q => { g.sq[q] = 8; });
      g.hasVar = true;
      ps.cr.push({ k: "ele", o: a.to, t: 12 });
      info.fx.push({ t: "ele", o: a.to });
    },
    mahoraga(g, ps, a, info, white) {
      takeAt(g, ps, a.from, 0, -1, info);
      g.sq[a.from] = white ? 10 : -10;
      g.hasVar = true;
      ps.cr.push({ k: "mah", sq: a.from, side: sd(white), tg: 0 });
      info.fx.push({ t: "mahsummon", sq: a.from });
    },
    snail(g, ps, a, info, white) {
      g.sq[a.to] = white ? 9 : -9;
      g.hasVar = true;
      const c = { k: "snl", sq: a.to, side: sd(white), tg: 0 };
      const pick = snailPick(g, ps, c.side, c.sq);
      if (pick >= 0) c.tg = idAt(ps, pick);
      ps.cr.push(c);
      info.fx.push({ t: "snailspawn", sq: a.to });
    },
    confession(g, ps, a, info, white) {
      ps.conf = ps.conf.filter(c => c.side !== sd(white));
      ps.conf.push({ side: sd(white), id: idAt(ps, a.to), t: 3 });
    },
    doublehop(g, ps, a, info) {
      const by = g.sq[a.from];
      if (g.sq[a.to]) takeAt(g, ps, a.to, by, a.to, info);
      shift(g, ps, a.from, a.to, info, 0);
    },
    mantis(g, ps, a, info, white) {
      const by = g.sq[a.from];
      if (g.sq[a.to]) takeAt(g, ps, a.to, by, a.to, info);
      shift(g, ps, a.from, a.to, info, 0);
      const r = RANK(a.to);
      [-1, 1].forEach(d => {
        const f = FILE(a.to) + d;
        if (!ONB(f, r)) return;
        const q = OF(f, r);
        if (enemyAt(g, q, white) && ABS(g.sq[q]) < 5) takeAt(g, ps, q, by, a.to, info);
      });
      info.fx.push({ t: "mantis", sq: a.to });
    },
    boogie(g, ps, a, info) { swapSq(g, ps, a.from, a.to, info); },
    thehand(g, ps, a, info) {
      shift(g, ps, a.to, a.to2, info, 0);
      kRights(g, g.sq[a.to2]);
      info.fx.push({ t: "hand", from: a.to, to: a.to2 });
    },
    ichimonji(g, ps, a, info) {
      const pc = g.sq[a.to], w = pc > 0;
      ps.fz = ps.fz.filter(e => e.sq !== a.to);
      delete ps.pw[a.to];
      g.sq[a.to] = w ? 1 : -1;
      ps.np[idAt(ps, a.to)] = 1;
      ps.fz.push({ sq: a.to, pc: g.sq[a.to], side: sd(w), t: 1 });
      g._rookRights(a.to);
      info.fx.push({ t: "ichi", sq: a.to });
    },
    idletransfig(g, ps, a, info, white) {
      const t = ABS(g.sq[a.to]), r = RANK(a.to);
      const opts = [1, 2, 3, 4].filter(x => x !== t && !(x === 1 && (r === 0 || r === 7)));
      const nt = opts[Math.floor(rnd(ps) * opts.length) % opts.length];
      ps.fz = ps.fz.filter(e => e.sq !== a.to);
      delete ps.pw[a.to];
      g.sq[a.to] = white ? nt : -nt;
      ps.np[idAt(ps, a.to)] = 1;
      g._rookRights(a.to);
      info.fx.push({ t: "transfig", sq: a.to });
      info.notes.push({ id: "idletransfig", white, text: "Idle Transfiguration turned the piece on " + sqn(a.to) + " into a " + "pnbrq"[nt - 1] });
    },
    kingcrimson(g, ps, a, info, white) { ps.kc = { w: white, t: 3 }; },
    pplt(g, ps, a, info, white) {
      const r = rnd(ps);
      if (r < 0.5) {
        info.notes.push({ id: "pplt", white, text: "Private Pure Love Train missed" });
        info.fx.push({ t: "ppltmiss", sq: a.from });
      } else if (r < 0.88) {
        const need = [];
        PIECES.forEach((p, i) => {
          const ids = ps.load[sd(white)][p[0]].filter((id, j, arr) => id && arr.indexOf(id) === j && id !== "pplt" && BYID[id].kind === "active" && usesLeft(ps, white, id) < BYID[id].uses);
          if (ids.length) need.push({ n: i + 1, name: p[2], ids });
        });
        if (need.length) {
          const t = need[Math.floor(rnd(ps) * need.length) % need.length];
          const tg = [];
          for (let q = 0; q < 64; q++) if (g.sq[q] === (white ? t.n : -t.n)) tg.push(q);
          info.refillIds = t.ids;
          info.notes.push({ id: "pplt", white, text: "Private Pure Love Train: small win. Your " + t.name + " are fully charged again" });
          info.fx.push({ t: "ppltwin", sq: a.from, tg });
        } else {
          info.refund = "pplt";
          info.notes.push({ id: "pplt", white, text: "Private Pure Love Train: small win. Nothing to refill, so the Love Train came back" });
          info.fx.push({ t: "ppltwin", sq: a.from, tg: [a.from] });
        }
      } else {
        const id = idAt(ps, a.from);
        ps.np[id] = 1;
        ps.jp = { id, w: white, t: 3, n: 1 };
        g.sq[a.from] = white ? 5 : -5;
        g._rookRights(a.from);
        info.notes.push({ id: "pplt", white, text: "Private Pure Love Train: JACKPOT. The bishop on " + sqn(a.from) + " moves like a queen and cannot be taken for 3 turns" });
        info.fx.push({ t: "jackpot", sq: a.from });
      }
    },
    kyoka(g, ps, a, info, white) {
      ps.kyoka = { w: white, t: 3, n: 1 };
      info.fx.push({ t: "kyoka" });
    },
    stickyfingers(g, ps, a, info) {
      ps.sticky = { a: a.to, b: a.to2 };
      info.marks = [a.to, a.to2];
      info.fx.push({ t: "sticky", a: a.to, b: a.to2 });
    },
    almighty(g, ps, a, info, white) {
      const h = ps.hs, src = JSON.parse(h.p), hg = h.g;
      Object.keys(ps).forEach(k => { delete ps[k]; });
      Object.assign(ps, src);
      setHs(ps, null);
      g.sq.set(hg.sq);
      g.wtm = hg.wtm; g.WK = hg.WK; g.WQ = hg.WQ; g.BK = hg.BK; g.BQ = hg.BQ; g.ep = hg.ep; g.half = hg.half; g.full = hg.full; g.hasVar = hg.hasVar;
      ps.ban = Object.assign({}, h.act);
      info.noCr = true;
      info.restored = true;
      info.fx.push({ t: "rewind" });
      info.notes.push({ id: "almighty", white, text: "The Almighty undid the last action" });
    },
    heavensdoor(g, ps, a, info, white) {
      ps.ctl = { w: white };
      info.fx.push({ t: "hdoor" });
    },
    sandevistan(g, ps, a, info, white) {
      const s = sd(white);
      ps.ts = { s, c: 1 };
      ps.sv = { w: white, id: idAt(ps, a.from), left: 4, n: 1 };
      for (let q = 0; q < 64; q++) {
        const pc = g.sq[q];
        if (!pc || q === a.from || isSolid(pc)) continue;
        const mine = (pc > 0) === white;
        ps.fz = ps.fz.filter(e => e.sq !== q);
        ps.fz.push(mine ? { sq: q, pc, side: s, t: 4, n: 1, sv: 1 } : { sq: q, pc, side: sd(!white), t: 4, sv: 1 });
        info.frozen = (info.frozen || []).concat(q);
      }
      info.fx.push({ t: "sande", sq: a.from });
    },
    netrunning(g, ps, a, info, white) {
      const id = idAt(ps, a.to);
      g.sq[a.to] = -g.sq[a.to];
      ps.fz = ps.fz.filter(e => e.sq !== a.to);
      ps.np[id] = 1;
      ps.hack = { id, w: white, o: !white, left: 2 };
      g._rookRights(a.to);
      info.fx.push({ t: "hack", sq: a.to });
    }
  };

  function swapSq(g, ps, x, y, info) {
    const px = g.sq[x], py = g.sq[y];
    g.sq[x] = py; g.sq[y] = px;
    const tx = ps.pw[x], ty = ps.pw[y];
    delete ps.pw[x]; delete ps.pw[y];
    if (tx) ps.pw[y] = tx;
    if (ty) ps.pw[x] = ty;
    const ix = ps.id[x], iy = ps.id[y];
    delete ps.id[x]; delete ps.id[y];
    if (ix) ps.id[y] = ix;
    if (iy) ps.id[x] = iy;
    for (const e of ps.fz) { if (e.sq === x) e.sq = y; else if (e.sq === y) e.sq = x; }
    g._rookRights(x); g._rookRights(y);
    kRights(g, px); kRights(g, py);
    (info.swaps || (info.swaps = [])).push({ a: x, b: y });
    info.fx.push({ t: "swap", a: x, b: y });
  }

  function perform(g, ps, a, info) {
    if (BYID[a.pw].free) { FX[a.pw](g, ps, a, info, g.wtm); return; }
    FX[a.pw](g, ps, a, info, g.wtm);
    g.ep = -1;
    g.half = 0;
    resolve(g, ps, info);
  }
  function actionLegal(g, ps, a) {
    const white = g.wtm, g2 = g.clone(), ps2 = clonePs(ps);
    perform(g2, ps2, a, newInfo("power", white));
    if (inCheckPw(g2, ps2, white)) return false;
    if (a.pw === "timestop" || a.pw === "sandevistan") return stopOk(g, ps, a, white);
    if (a.pw === "almighty" && !almDepth) return leavesMove(g2, ps2);
    return true;
  }
  let almDepth = 0;
  function stopOk(g, ps, a, white) {
    const g2 = g.clone(), ps2 = clonePs(ps);
    applyAction(g2, ps2, a);
    settle(g2, ps2);
    return g2.wtm === white && !!ps2.ts && legalMoves(g2, ps2).length > 0;
  }
  function leavesMove(g, ps) {
    if (legalMoves(g, ps).length > 0) return true;
    almDepth++;
    try { return anyAction(g, ps, g.wtm); } finally { almDepth--; }
  }
  function notBanned(ps, white, a) {
    const b = ps.ban;
    return !(b && b.k === "pw" && b.w === white && b.pw === a.pw && b.from === a.from && b.to === a.to && b.to2 === a.to2 && b.dx === a.dx && b.dy === a.dy);
  }
  function generate(g, ps, white, id, from) {
    const out = [];
    if (id === "airdrop" || BYID[id].aim === "two") return out;
    guardSq = jpSq(g, ps);
    for (const s of froms(g, ps, white, id, from)) {
      if (MOVES_PIECE[id] && frozenAt(ps, g, s)) continue;
      for (const a of GEN[id](g, ps, white, s)) if (notBanned(ps, white, a)) out.push(a);
    }
    return out;
  }
  function actionsFor(g, ps, id, from) {
    const white = g.wtm;
    if (!avail(ps, white, id)) return [];
    return generate(g, ps, white, id, from).filter(a => actionLegal(g, ps, a));
  }
  function twoOk(g, ps, a) {
    const white = g.wtm;
    if (!a || !BYID[a.pw] || (a.pw !== "airdrop" && BYID[a.pw].aim !== "two")) return false;
    if (!avail(ps, white, a.pw)) return false;
    if (!(a.to >= 0 && a.to < 64 && a.to2 >= 0 && a.to2 < 64) || a.to === a.to2) return false;
    if (froms(g, ps, white, a.pw, a.from).length === 0) return false;
    if (a.pw === "airdrop" || a.pw === "stickyfingers") {
      if (g.sq[a.to] !== 0 || g.sq[a.to2] !== 0) return false;
    } else if (isSolid(g.sq[a.to]) || isSolid(g.sq[a.to2])) return false;
    return actionLegal(g, ps, a);
  }
  const airdropOk = twoOk;
  function lineGain(g, ps, white) {
    let best = 0;
    const g2 = g.clone();
    g2.wtm = white;
    for (const m of legalMoves(g2, ps)) {
      const pt = portalDest(g2, ps, m, white);
      if (pt >= 0 && g2.sq[pt] !== 0) best = Math.max(best, VAL[ABS(g2.sq[pt])] || 0);
    }
    return best;
  }
  function stickyPicks(g, ps, white) {
    if (!avail(ps, white, "stickyfingers")) return [];
    const bs = froms(g, ps, white, "stickyfingers", -1);
    if (!bs.length) return [];
    const tgt = [], dst = [], ek = g.kingSquare(!white);
    for (let q = 0; q < 64; q++) {
      if (g.sq[q] === 0) tgt.push([q, Math.max(Math.abs(FILE(q) - FILE(ek)), Math.abs(RANK(q) - RANK(ek)))]);
    }
    tgt.sort((x, y) => x[1] - y[1]);
    for (const m of E.generatePseudo(g)) {
      if (g.sq[m.to] === 0 && m.flag !== FLAG.EnPassant && dst.indexOf(m.to) < 0) dst.push(m.to);
    }
    const out = [];
    for (const t of tgt.slice(0, 4)) for (const d of dst.slice(0, 40)) {
      if (out.length >= 24) break;
      const a = { pw: "stickyfingers", from: bs[0], to: d, to2: t[0] };
      if (twoOk(g, ps, a)) out.push(a);
    }
    return out;
  }
  function allActions(g, ps, white) {
    const out = [];
    equippedIds(ps, white).forEach(id => {
      if (id === "airdrop" || BYID[id].aim === "two" || BYID[id].noBot || !avail(ps, white, id)) return;
      generate(g, ps, white, id, -1).forEach(a => { if (actionLegal(g, ps, a)) out.push(a); });
    });
    return out;
  }
  function airdropPicks(g, ps, white) {
    if (!avail(ps, white, "airdrop")) return [];
    const bs = froms(g, ps, white, "airdrop", -1);
    if (!bs.length) return [];
    const r = white ? 3 : 4, pairs = [[2, 5], [3, 4], [1, 6], [2, 4], [3, 5]], out = [];
    pairs.forEach(p => {
      const a = { pw: "airdrop", from: bs[0], to: OF(p[0], r), to2: OF(p[1], r) };
      if (g.sq[a.to] === 0 && g.sq[a.to2] === 0 && actionLegal(g, ps, a)) out.push(a);
    });
    return out;
  }
  function anyAction(g, ps, white) {
    if (allActions(g, ps, white).length) return true;
    return airdropPicks(g, ps, white).length > 0 || stickyPicks(g, ps, white).length > 0;
  }

  function flipAfter(g, white, a) {
    if (a.pw === "almighty") return;
    g.wtm = !white;
    if (!white) g.full++;
  }
  function applyAction(g, ps, a) {
    const white = g.wtm, s = sd(white), info = newInfo("power", white);
    info.pw = a.pw; info.from = a.from; info.to = a.to;
    if (a.pw !== "almighty") snapHs(g, ps, ps.ctl ? ps.ctl.w : white, Object.assign({ k: "pw", w: white }, a));
    perform(g, ps, a, info);
    ps.uses[s][a.pw] = usesLeft(ps, white, a.pw) - 1;
    if (info.refund) ps.uses[s][info.refund] = usesLeft(ps, white, info.refund) + 1;
    if (info.refillIds) info.refillIds.forEach(id => { ps.uses[s][id] = BYID[id].uses; });
    flipAfter(g, white, a);
    endTurn(g, ps, white, a.pw, info);
    return info;
  }
  function applyFree(g, ps, a) {
    const white = g.wtm, s = sd(white), info = newInfo("free", white);
    info.pw = a.pw; info.from = a.from; info.to = a.to;
    FX[a.pw](g, ps, a, info, white);
    ps.uses[s][a.pw] = usesLeft(ps, white, a.pw) - 1;
    return info;
  }
  function seen(g, ps, white, sq) {
    const pc = g.sq[sq];
    if (!pc || isSolid(pc)) return null;
    const c = ps.conf.find(x => x.side === sd(white) && x.id === ps.id[sq]);
    if (!c) return null;
    const row = ps.load[sd(pc > 0)]["pnbrqk"[ABS(pc) - 1]].filter(Boolean);
    return { t: c.t, list: row.map(id => BYID[id]) };
  }
  function doPass(g, ps) {
    const white = g.wtm, info = newInfo("pass", white);
    snapHs(g, ps, white, { k: "pass", w: white });
    g.ep = -1;
    g.half++;
    g.wtm = !white;
    if (!white) g.full++;
    endTurn(g, ps, white, null, info);
    return info;
  }

  function insufficient(g, ps) {
    let minors = 0, others = 0;
    for (let i = 0; i < 64; i++) {
      const t = ABS(g.sq[i]);
      if (t === 0 || t === 6) continue;
      others++;
      if (t === 2 || t === 3) minors++;
    }
    if (anyLoad(ps)) return others === 0;
    return others === minors && minors <= 1;
  }
  function loserWhite(g) {
    if (g.kingSquare(true) < 0) return true;
    if (g.kingSquare(false) < 0) return false;
    return g.wtm;
  }
  function status(g, ps) {
    const white = g.wtm;
    if (g.kingSquare(true) < 0 || g.kingSquare(false) < 0) return E.RESULT.Checkmate;
    const moves = legalMoves(g, ps);
    const chk = inCheckPw(g, ps, white);
    if (moves.length === 0 && !anyAction(g, ps, white)) {
      if (ps.fz.some(e => e.side === sd(white) && g.sq[e.sq] === e.pc)) {
        const ps2 = clonePs(ps);
        ps2.fz = ps2.fz.filter(e => e.side !== sd(white));
        if (legalMoves(g, ps2).length || anyAction(g, ps2, white)) return PASS;
      }
      if (chk) return E.RESULT.Checkmate;
      return E.RESULT.Stalemate;
    }
    if (g.half >= 100) return E.RESULT.DrawFifty;
    if (insufficient(g, ps)) return E.RESULT.DrawMaterial;
    return chk ? E.RESULT.Check : E.RESULT.Ongoing;
  }
  function sig(ps) {
    return JSON.stringify([ps.uses, ps.cd, ps.hydra, ps.fz.map(e => [e.sq, e.t, e.side]), ps.drops.map(d => [d.sq, d.t, d.side]),
      ps.tn.map(x => Math.min(x, LOCK)), ps.tw.map(w => [w.rk, w.t]), ps.cr.map(c => [c.k, c.sq === undefined ? c.o : c.sq, c.t || 0]), ps.conf.map(c => [c.side, c.t]),
      ps.sticky, ps.jp && [ps.jp.w, ps.jp.t], ps.kyoka && [ps.kyoka.w, ps.kyoka.t], ps.hack && [ps.hack.w, ps.hack.left], ps.ctl, ps.ban && [ps.ban.w, ps.ban.from, ps.ban.to, ps.ban.pw], Object.keys(ps.np || {}).length]);
  }

  const VAL = { 1: 100, 2: 320, 3: 330, 4: 500, 5: 900, 6: 0 };
  function bonusFor(a, g, ps) {
    if (a.pw === "airdrop") return 380;
    if (a.pw === "pplt") return 80;
    if (a.pw === "kyoka") return 40;
    if (a.pw === "netrunning") return 150 - (VAL[ABS(g.sq[a.to])] || 0);
    if (a.pw === "sandevistan") {
      if (!a.last) return -100000;
      const q = a.from, w = g.wtm;
      let best = 0;
      sandRoutes(g, ps, w, q).forEach(r => {
        if (RANK(r.q) !== lastRank(w)) return;
        let v = 800;
        r.path.forEach(c => { if (g.sq[c]) v += VAL[ABS(g.sq[c])] || 0; });
        if (v > best) best = v;
      });
      return Math.round(best * 0.8) - 120;
    }
    if (a.pw === "stickyfingers" && ps) {
      const g2 = g.clone(), ps2 = clonePs(ps), white = g.wtm;
      perform(g2, ps2, a, newInfo("power", white));
      return Math.round(lineGain(g2, ps2, white) * 0.6 - lineGain(g2, ps2, !white) * 0.95);
    }
    if (a.pw === "purple") return -150;
    if (a.pw === "mahoraga") return 1000;
    if (a.pw === "snail") return 300;
    if (a.pw === "tower") return 120;
    if (a.pw === "elephant") return 150;
    if (a.pw === "timestop") {
      const best = {}, ks = g.kingSquare(g.wtm);
      for (const m of E.generatePseudo(g)) {
        if (m.from !== ks) continue;
        const v = g.sq[m.to] ? ABS(g.sq[m.to]) : 0;
        if (v && v !== 6) best[m.to] = VAL[v];
      }
      const vals = Object.values(best).sort((x, y) => y - x);
      return Math.round(((vals[0] || 0) + (vals[1] || 0) + (vals[2] || 0)) * 0.8);
    }
    return 0;
  }
  function controlled(ps, g) { return !!(ps.ctl && ps.ctl.w !== g.wtm); }
  function relScore(g, white) {
    const ev = root.ICBot.evaluate(g);
    return g.wtm === white ? ev : -ev;
  }
  function settle(g, ps) {
    let k = 0;
    while (k++ < 8 && status(g, ps) === PASS) doPass(g, ps);
  }
  function planFree(g0, ps0, white, width) {
    const done = [];
    let beam = [{ g: g0, ps: ps0, seq: [], sc: 0 }];
    for (let d = 0; d < 7 && beam.length; d++) {
      const next = [];
      for (const b of beam) {
        const ms = legalMoves(b.g, b.ps);
        if (!ms.length) { done.push(b); continue; }
        for (const m of ms) {
          const g2 = b.g.clone(), p2 = clonePs(b.ps);
          playMove(g2, p2, m);
          settle(g2, p2);
          const seq = b.seq.concat([{ from: m.from, to: m.to, flag: m.flag, promo: m.promo }]);
          const st = status(g2, p2);
          let sc = relScore(g2, white);
          if (st === E.RESULT.Checkmate) sc = g2.wtm === white ? -900000 : 900000;
          const nb = { g: g2, ps: p2, seq, sc };
          if (g2.wtm !== white || st === E.RESULT.Checkmate || st === E.RESULT.Stalemate) done.push(nb);
          else next.push(nb);
        }
      }
      next.sort((x, y) => y.sc - x.sc);
      beam = next.slice(0, width);
    }
    const all = done.length ? done : beam;
    all.sort((x, y) => y.sc - x.sc);
    return all[0] || null;
  }
  function simSeq(g0, ps0, a, white) {
    const g = g0.clone(), ps = clonePs(ps0);
    applyAction(g, ps, a);
    settle(g, ps);
    if (!ps.ts || g.wtm !== white) return { g, ps, seq: [] };
    const r = planFree(g, ps, white, 10);
    return r ? { g: r.g, ps: r.ps, seq: r.seq } : { g, ps, seq: [] };
  }
  function nextFree(g, ps, white, moves) {
    if (!ps.ts || sd(white) !== ps.ts.s) return null;
    const r = planFree(g.clone(), clonePs(ps), white, 10);
    if (!r || !r.seq.length) return null;
    const f = r.seq[0];
    const m = moves.find(x => x.from === f.from && x.to === f.to && x.flag === f.flag && x.promo === f.promo);
    return m ? Object.assign({}, m, { seq: r.seq }) : null;
  }
  function replyScore(g, ps, white, level) {
    const g2 = g.clone(), ps2 = clonePs(ps);
    settle(g2, ps2);
    const st = status(g2, ps2);
    if (st === E.RESULT.Checkmate) return g2.wtm === white ? -900000 : 900000;
    if (g2.wtm !== !white && g2.wtm !== white) return relScore(g2, white);
    const r = botCore(g2, ps2, level);
    if (!r) return relScore(g2, white);
    let g3;
    if (r.pw) {
      if (r.pw === "timestop" || r.pw === "sandevistan") g3 = simSeq(g2, ps2, r, g2.wtm).g;
      else { g3 = g2; applyAction(g3, ps2, r); }
    } else { g3 = g2; playMove(g3, ps2, r); }
    const st3 = status(g3, ps2);
    if (st3 === E.RESULT.Checkmate) return g3.wtm === white ? -900000 : 900000;
    return relScore(g3, white);
  }
  function worstPick(g, ps, moves, level) {
    const white = ps.ctl.w;
    const bot = new root.ICBot.Bot(Math.min(level, 6));
    const ranked = bot.worstRank(g, moves, 3);
    if (ranked.length <= 1) return ranked.length ? ranked[0][0] : null;
    const top = ranked.slice(0, 4);
    let best = top[0][0], bs = -Infinity;
    for (const [m] of top) {
      const g2 = g.clone(), ps2 = clonePs(ps);
      playMove(g2, ps2, m);
      const sc = replyScore(g2, ps2, white, Math.min(level, 4));
      if (sc > bs) { bs = sc; best = m; }
    }
    return best;
  }
  function botTurn(g, ps, level) {
    const kw = ps.kyoka && ps.kyoka.w !== g.wtm ? ps.kyoka.w : undefined;
    root.ICBot.setFool(kw);
    try { return botCore(g, ps, level); } finally { root.ICBot.setFool(); }
  }
  function botCore(g, ps, level) {
    const white = g.wtm;
    const moves = legalMoves(g, ps);
    if (controlled(ps, g)) return moves.length ? worstPick(g, ps, moves, level) : null;
    const fm = nextFree(g, ps, white, moves);
    if (fm) return fm;
    if (ps.sv && ps.sv.w === white) {
      const q = sqOfId(g, ps, ps.sv.id);
      if (q >= 0) {
        const rs = sandRoutes(g, ps, white, q, ps.sv.left).filter(r => RANK(r.q) === lastRank(white));
        rs.sort((x, y) => y.caps - x.caps || x.path.length - y.path.length);
        if (rs.length) {
          const step = rs[0].path[0], cand = moves.filter(m => m.from === q && m.to === step);
          const pick = cand.find(m => m.promo === 5) || cand[0];
          if (pick) return pick;
        }
      }
      return moves.length ? new root.ICBot.Bot(level).choose(g, moves, []) : null;
    }
    let acts = allActions(g, ps, white).concat(airdropPicks(g, ps, white), stickyPicks(g, ps, white))
      .filter(a => a.pw !== "sandevistan" || a.last || !moves.length);
    if (acts.length > 24) {
      acts = acts.map(a => [a, g.sq[a.to] ? VAL[ABS(g.sq[a.to])] || 0 : 0]).sort((x, y) => y[1] - x[1]).slice(0, 24).map(x => x[0]);
    }
    const extras = acts.map(a => {
      if (a.pw === "timestop" || a.pw === "sandevistan") {
        const sim = simSeq(g, ps, a, white);
        const st = status(sim.g, sim.ps);
        const act = Object.assign({}, a, { seq: sim.seq });
        return { a: act, g: sim.g, bonus: st === E.RESULT.Checkmate ? 900000 : 0 };
      }
      const g2 = g.clone(), ps2 = clonePs(ps);
      perform(g2, ps2, a, newInfo("power", white));
      flipAfter(g2, white, a);
      const x = { a, g: g2, bonus: bonusFor(a, g, ps) };
      if (a.pw === "heavensdoor") {
        const vm = legalMoves(g2, ps2);
        if (vm.length) {
          const w = new root.ICBot.Bot(Math.min(level, 4)).worst(g2, vm, 3);
          g2.make(w);
          x.same = true;
        }
      }
      return x;
    });
    const bot = new root.ICBot.Bot(level);
    return bot.choose(g, moves, extras);
  }

  function rollLoad(spec, rng) {
    const out = emptyLoad(), rf = rng || Math.random;
    for (const k in spec) {
      const taken = [];
      (spec[k] || []).forEach((rar, i) => {
        if (!rar || i > 1 || !out[k]) return;
        const all = LIST.filter(p => p.piece === k && !p.noBot && taken.indexOf(p.id) < 0);
        let pool = all.filter(p => p.rarity === rar);
        if (!pool.length && all.length) {
          const best = Math.min.apply(null, all.map(p => Math.abs(RRANK[p.rarity] - RRANK[rar])));
          pool = all.filter(p => Math.abs(RRANK[p.rarity] - RRANK[rar]) === best);
        }
        if (!pool.length) return;
        const pick = pool[Math.floor(rf() * pool.length)];
        out[k][i] = pick.id;
        taken.push(pick.id);
      });
    }
    return out;
  }
  function specRarities(spec) {
    const out = [];
    for (const k in spec || {}) (spec[k] || []).forEach((r, i) => { if (r && i < 2) out.push(r); });
    return out.sort((a, b) => RRANK[a] - RRANK[b]);
  }

  root.ICPowers = {
    LIST, BYID, PIECES, CATS, RARITIES, RRANK, RNAME, TYPE, PASS, LOCK, MID, rollLoad, specRarities, applyFree, seen, loserWhite, unlocked, isSolid, cells4, sqOfId,

    emptyLoad, normLoad, newState, clonePs, equippedIds, has, anyLoad, usesLeft, cdLeft, avail, whyNot,
    frozenAt, inCheckPw, legalMoves, playMove, applyAction, doPass, actionsFor, allActions, airdropOk, airdropPicks,
    status, sig, botTurn, purpleLine, purpleBeam, purpleKing, ricochetTargets, twoOk, packPs, unpackPs, controlled, stickyPicks, portalOf, npAt, jpSq, hackCfg: CFG, simSeq, planFree, worstPick, bonusFor,
    sameAct(a, b) { return !!a && !!b && a.pw === b.pw && a.from === b.from && a.to === b.to && a.to2 === b.to2 && a.dx === b.dx && a.dy === b.dy; }
  };
})(typeof window !== "undefined" ? window : globalThis);

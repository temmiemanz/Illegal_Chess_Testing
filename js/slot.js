window.ICSlot = (function () {
  const GAP = 180, DROP = 380, STAY = 200, FADE = 150, V = "?v=83";
  const FACE = { 1: ["bp", "PAWN"], 2: ["wn", "KNIGHT"], 3: ["bb", "BISHOP"], 4: ["wr", "ROOK"], 5: ["bk", "KING"], 6: ["wq", "QUEEN"], 7: ["bq", "QUEEN"] };
  const BOB = 800;
  const ORD = [0, 2, 1];
  const FILES = ["slotbk", "slotfr", "slotn1", "slotn2", "slotn3", "slotn4", "slotn5", "slotn6", "slotn7"];
  const pre = [];
  FILES.forEach(f => { const i = new Image(); i.src = "assets/" + f + ".png" + V; pre.push(i); });

  function nums(outcome) {
    if (outcome === "jackpot") return [6, 6, 6];
    if (outcome === "win") { const n = 1 + Math.floor(Math.random() * 5); return [n, n, n]; }
    const a = 1 + Math.floor(Math.random() * 7), b = 1 + (a + Math.floor(Math.random() * 6)) % 7;
    return [a, b, Math.random() < 0.5 ? a : b];
  }

  function card(k, art, label) {
    return "<img class='dc-bk' alt='' draggable='false' src='assets/slotbk.png" + V + "'>"
      + "<img class='dc-q' alt='' draggable='false' src='" + art + "'>"
      + "<img class='dc-fr' alt='' draggable='false' src='assets/slotfr.png" + V + "'>"
      + "<img class='dc-n' alt='' draggable='false' src='assets/slotn" + k + ".png" + V + "'>"
      + "<i class='dc-nm'" + (label.length > 5 ? " style='font-size:2cqw'" : "") + ">" + label + "</i>";
  }

  function frames() {
    const total = DROP + BOB, out = [];
    out.push({ offset: 0, opacity: 0, transform: "translateY(-90vh) rotate(0deg)" });
    for (let i = 1; i <= 14; i++) {
      const t = DROP * i / 14, u = t / DROP;
      out.push({ offset: t / total, opacity: 1, transform: "translateY(" + (-90 * (1 - u * u)) + "vh) rotate(0deg)" });
    }
    for (let i = 1; i <= 40; i++) {
      const s = BOB * i / 40 / 1000, kk = Math.exp(-4.2 * s);
      const y = 2.6 * kk * Math.sin(2 * Math.PI * 2.4 * s);
      const r = 2.2 * kk * Math.sin(2 * Math.PI * 1.7 * s);
      out.push({ offset: (DROP + s * 1000) / total, opacity: 1, transform: "translateY(" + y + "cqw) rotate(" + r + "deg)" });
    }
    return out;
  }

  function at(ms, fn) {
    const go = () => { while (performance.now() < ms - 0.5) {} fn(); };
    const d = ms - performance.now() - 6;
    if (d > 0) setTimeout(go, d); else go();
  }

  function shake() {
    const el = document.querySelector(".shell");
    if (!el || !el.animate) return;
    el.animate([
      { transform: "translate(0,0)" }, { transform: "translate(-3px,2px)" }, { transform: "translate(3px,-2px)" },
      { transform: "translate(-2px,1px)" }, { transform: "translate(1px,-1px)" }, { transform: "translate(0,0)" }
    ], { duration: 240, easing: "linear" });
  }

  function play(host, outcome, tile, cb) {
    cb = cb || {};
    const j = outcome === "jackpot";
    const gap = j ? 312.5 : GAP, lead = j ? 1030 - DROP : 0;
    const t0 = performance.now() + 50;
    const land = [0, 1, 2].map(o => t0 + lead + o * gap + DROP);
    const root = document.createElement("div");
    root.className = "dcs";
    document.body.appendChild(root);
    if (ICSlot.onPlan) ICSlot.onPlan({ j, t0, land });
    const n = nums(outcome), fr = frames(), A = ICSlot.art || {};
    n.forEach((k, i) => {
      const c = document.createElement("div");
      c.className = "dcard";
      c.style.left = (i * 34.5) + "cqw";
      c.innerHTML = card(k, A[FACE[k][0]] || "", FACE[k][1]);
      root.appendChild(c);
      c.animate(fr, { duration: DROP + BOB, delay: Math.max(0, t0 + lead + ORD[i] * gap - performance.now()), easing: "linear", fill: "both" });
    });
    at(land[2], () => {
      if (outcome !== "miss") shake();
      if (cb.onLast) cb.onLast();
    });
    const fadeMs = land[2] + STAY, endMs = fadeMs + FADE + 20;
    setTimeout(() => {
      root.style.transition = "opacity " + FADE + "ms ease-in";
      root.style.opacity = "0";
    }, Math.max(0, fadeMs - performance.now()));
    setTimeout(() => {
      root.remove();
      if (cb.onResult) cb.onResult();
      if (cb.onDone) cb.onDone();
    }, Math.max(0, endMs - performance.now()));
    return endMs - performance.now();
  }

  const TAU = Math.PI * 2;
  const rr = (a, b) => a + Math.random() * (b - a);
  const out = u => 1 - Math.pow(1 - u, 3);
  const cl = u => Math.max(0, Math.min(1, u));

  function burst(host, x, y, delay) {
    const go = () => {
      const R = host.getBoundingClientRect(), T = R.width / 8, W = 3 * T, H = 5.2 * T;
      const cx = R.left + (x + 0.5) * T, cy = R.top + (y + 0.5) * T;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const bx = W / 2, by = H * 0.84;
      const cv = document.createElement("canvas");
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.cssText = "position:fixed;pointer-events:none;z-index:9990;left:" + (cx - W / 2) + "px;top:" + (cy + 0.25 * T - by) + "px;width:" + W + "px;height:" + H + "px";
      document.body.appendChild(cv);
      const ctx = cv.getContext("2d");
      const col = document.createElement("canvas");
      col.width = Math.round(W * dpr); col.height = Math.round(H * dpr);
      const cc = col.getContext("2d");
      const motes = [];
      for (let i = 0; i < 12; i++) motes.push({ x: rr(-0.38, 0.38) * T, d: rr(0, 120), v: rr(7, 13) * T, len: rr(0.15, 0.4) * T, life: rr(160, 260), c: i % 3 ? "#7fe8ff" : "#ffffff" });
      const t0 = performance.now(), DUR = 460;
      const HM = 2.5 * T;

      function streak(yb, yt, xo, al) {
        if (yb - yt < 2) return;
        const n = Math.max(3, Math.round((yb - yt) / (0.28 * T)));
        ctx.beginPath();
        for (let i = 0; i <= n; i++) {
          const yy = yb + (yt - yb) * i / n, xx = bx + xo + (i && i < n ? rr(-0.035, 0.035) * T : 0);
          if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy);
        }
        ctx.globalAlpha = al;
        ctx.shadowColor = "#35c7ff"; ctx.shadowBlur = 0.2 * T;
        ctx.strokeStyle = "#7fe8ff"; ctx.lineWidth = 0.05 * T; ctx.stroke();
        ctx.shadowBlur = 0; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 0.018 * T; ctx.stroke();
      }

      function ring(rx, ry, al, oy) {
        ctx.globalAlpha = al;
        ctx.shadowColor = "#35c7ff"; ctx.shadowBlur = 0.16 * T;
        ctx.strokeStyle = "#35c7ff"; ctx.lineWidth = 0.06 * T;
        ctx.beginPath(); ctx.ellipse(bx, by + oy, rx, ry, 0, 0, TAU); ctx.stroke();
        ctx.shadowBlur = 0; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 0.022 * T;
        ctx.beginPath(); ctx.ellipse(bx, by + oy, rx, ry, 0, 0, TAU); ctx.stroke();
      }

      const tick = now => {
        const t = now - t0;
        if (t > DUR) { cv.remove(); return; }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = "lighter";

        const yt = by - (HM * out(cl(t / 95)) + 0.7 * T * cl((t - 95) / 280));
        const yb = by - HM * 0.92 * Math.pow(cl((t - 105) / 250), 1.4);
        const ca = t < 190 ? 1 : Math.max(0, 1 - (t - 190) / 230);

        const ga = t < 30 ? t / 30 : Math.max(0, 1 - (t - 30) / 150);
        if (ga > 0) {
          const r = (0.45 + 0.3 * cl(t / 100)) * T, gy = by - 0.25 * T;
          const g = ctx.createRadialGradient(bx, gy, 0, bx, gy, r);
          g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.4, "rgba(90,215,255,.8)"); g.addColorStop(1, "rgba(30,90,255,0)");
          ctx.globalAlpha = ga; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, gy, r, 0, TAU); ctx.fill();
        }

        if (ca > 0 && yb - yt > 2) {
          const cw = 0.9 * T * (t < 140 ? 1 : 1 - 0.6 * cl((t - 140) / 260));
          cc.setTransform(dpr, 0, 0, dpr, 0, 0);
          cc.globalCompositeOperation = "source-over";
          cc.clearRect(0, 0, W, H);
          const hg = cc.createLinearGradient(bx - cw / 2, 0, bx + cw / 2, 0);
          hg.addColorStop(0, "rgba(20,60,255,.25)"); hg.addColorStop(0.3, "rgba(40,150,255,.85)"); hg.addColorStop(0.5, "rgba(150,238,255,1)"); hg.addColorStop(0.7, "rgba(40,150,255,.85)"); hg.addColorStop(1, "rgba(20,60,255,.25)");
          cc.fillStyle = hg; cc.fillRect(bx - cw / 2, yt, cw, yb - yt);
          cc.globalCompositeOperation = "destination-in";
          const tail = 1 - cl((t - 105) / 110);
          const vg = cc.createLinearGradient(0, yt, 0, yb);
          vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(0.1, "rgba(0,0,0,.9)"); vg.addColorStop(0.55, "rgba(0,0,0,.7)"); vg.addColorStop(1, "rgba(0,0,0," + (0.05 + 0.95 * tail) + ")");
          cc.fillStyle = vg; cc.fillRect(0, 0, W, H);
          ctx.globalAlpha = ca; ctx.drawImage(col, 0, 0, W, H);
          const hr = 0.42 * T, hga = ca * (t < 200 ? 1 : 0.6);
          const hgr = ctx.createRadialGradient(bx, yt + 0.12 * T, 0, bx, yt + 0.12 * T, hr);
          hgr.addColorStop(0, "rgba(255,255,255,1)"); hgr.addColorStop(0.5, "rgba(120,225,255,.6)"); hgr.addColorStop(1, "rgba(30,120,255,0)");
          ctx.globalAlpha = hga; ctx.fillStyle = hgr; ctx.beginPath(); ctx.arc(bx, yt + 0.12 * T, hr, 0, TAU); ctx.fill();
          ctx.lineJoin = "round";
          streak(yb, yt + 0.1 * T, -0.46 * T, ca); streak(yb, yt + 0.1 * T, 0.46 * T, ca * 0.9);
        }

        motes.forEach(m => {
          const u = (t - m.d) / m.life;
          if (u <= 0 || u >= 1) return;
          const yy = by - 0.1 * T - m.v * (t - m.d) / 1000;
          ctx.globalAlpha = u < 0.6 ? 1 : 1 - (u - 0.6) / 0.4;
          ctx.fillStyle = m.c; ctx.fillRect(bx + m.x - 0.018 * T, yy - m.len, 0.036 * T, m.len);
        });

        const u = cl((t - 15) / 230);
        if (t > 15 && u < 1) {
          const r = (0.3 + 0.6 * out(u)) * T;
          ring(r, r * 0.32, 1 - u, 0.2 * T);
        }

        ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      if (ICSlot.onBurst) ICSlot.onBurst(false);
    };
    if (delay) setTimeout(go, delay); else go();
  }

  const none = () => {};
  return { play, card, FACE, burst, aura: none, heal: none, refill: none };
})();

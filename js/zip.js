window.ICZip = (function () {
  const L = 360, N = 48;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = u => 1 - Math.pow(1 - u, 3);
  const back = u => { const c = 2.2; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };

  function at(d) {
    d = ((d % L) + L) % L;
    const s = Math.floor(d / 90), u = d - s * 90;
    if (s === 0) return { x: 5, y: 95 - u, nx: -1, ny: 0, tx: 0, ty: -1 };
    if (s === 1) return { x: 5 + u, y: 5, nx: 0, ny: -1, tx: 1, ty: 0 };
    if (s === 2) return { x: 95, y: 5 + u, nx: 1, ny: 0, tx: 0, ty: 1 };
    return { x: 95 - u, y: 95, nx: 0, ny: 1, tx: -1, ty: 0 };
  }
  function tooth(p, off, shift, fill) {
    const q = at(p), r = (q.tx || q.ty) ? Math.atan2(q.ty, q.tx) * 180 / Math.PI : 0;
    const cx = q.x - q.nx * (off - 5) + q.tx * shift, cy = q.y - q.ny * (off - 5) + q.ty * shift;
    return "<rect x='-2.3' y='-1.6' width='4.6' height='3.2' rx='.7' fill='" + fill + "' stroke='#1f2c33' stroke-width='.35' transform='translate(" + cx.toFixed(2) + " " + cy.toFixed(2) + ") rotate(" + r.toFixed(0) + ")'/>";
  }
  function pull(D) {
    const q = at(D), r = Math.atan2(q.ty, q.tx) * 180 / Math.PI;
    return "<g transform='translate(" + q.x.toFixed(2) + " " + q.y.toFixed(2) + ") rotate(" + r.toFixed(0) + ")'>" +
      "<rect x='-5.5' y='-4.6' width='11' height='9.2' rx='2.4' fill='url(#ztg)' stroke='#1f2c33' stroke-width='.6'/>" +
      "<rect x='-2' y='-2' width='5' height='4' rx='1' fill='#26343b'/>" +
      "<path d='M-5.5 0 L-9 0' stroke='#9fb3bc' stroke-width='1' />" +
      "<circle cx='-11.5' cy='0' r='3' fill='none' stroke='#cfe0e8' stroke-width='1.3'/></g>";
  }

  function frame(light, p, f, a) {
    const D = p >= 1 ? L + 40 : p * L;
    let s = "<svg viewBox='0 0 100 100' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'><defs>" +
      "<radialGradient id='zpg' cx='50%' cy='50%' r='70%'><stop offset='0' stop-color='#000'/><stop offset='.65' stop-color='#02070a'/><stop offset='1' stop-color='#0f2c37'/></radialGradient>" +
      "<linearGradient id='ztg' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#eef6f9'/><stop offset='1' stop-color='#86a0ac'/></linearGradient></defs>";
    s += "<rect x='4' y='4' width='92' height='92' rx='3' fill='url(#zpg)'/>";
    s += "<rect class='rim' x='4.6' y='4.6' width='90.8' height='90.8' rx='3' fill='none' stroke='#6fd8ee' stroke-opacity='" + (0.55 * f).toFixed(2) + "' stroke-width='1.1'/>";
    const covered = f < 1;
    if (covered) {
      const k = 1 - Math.pow(f, 1.6);
      const tf = f > 0 ? " transform='translate(0 " + (-5 * f).toFixed(2) + ") translate(50 50) scale(" + (1 + 0.07 * f).toFixed(3) + ") rotate(" + (-6 * f).toFixed(1) + ") translate(-50 -50)'" : "";
      s += "<g opacity='" + k.toFixed(2) + "'" + tf + ">";
      s += "<rect x='4' y='4' width='92' height='92' rx='3' style='fill:var(" + (light ? "--light" : "--dark") + ")'/>";
      s += "<g opacity='" + a.toFixed(2) + "'>";
      for (let i = 0; i < N; i++) {
        const d = i * L / N, g = D > d ? clamp((D - d) / 26, 0, 1) : 0;
        s += tooth(d, 6.5 + 3.8 * g, 3.75, "url(#ztg)");
      }
      s += "</g></g>";
      let c = "";
      const end = Math.min(D, L);
      for (let d = 0; d < end; d += 6) {
        const d1 = Math.min(d + 6, end), dm = (d + d1) / 2, g = clamp((D - dm) / 26, 0, 1), w = 6.4 * g;
        if (w < 0.2) continue;
        const q0 = at(d), q1 = at(d1);
        c += "<line x1='" + q0.x.toFixed(1) + "' y1='" + q0.y.toFixed(1) + "' x2='" + q1.x.toFixed(1) + "' y2='" + q1.y.toFixed(1) + "' stroke='#020608' stroke-width='" + w.toFixed(2) + "' stroke-linecap='round'/>";
      }
      s += "<g opacity='" + (1 - f).toFixed(2) + "'>" + c + "</g>";
    }
    s += "<g opacity='" + a.toFixed(2) + "'>";
    for (let i = 0; i < N; i++) {
      const d = i * L / N, g = D > d ? clamp((D - d) / 26, 0, 1) : 0;
      s += tooth(d, 3.5 - 1.2 * g, 0, "url(#ztg)");
    }
    s += "</g>";
    if (p < 1) s += pull(D);
    return s + "</svg>";
  }

  function pit(light) { return frame(light, 1, 1, 1); }

  function open(host, tiles, done) {
    const els = tiles.map(t => {
      const d = document.createElement("div");
      d.className = "zfx";
      d.style.left = (t.x * 12.5) + "%";
      d.style.top = (t.y * 12.5) + "%";
      host.appendChild(d);
      return d;
    });
    const T1 = 950, T2 = 430, t0 = performance.now();
    let flapped = false;
    function step(now) {
      const t = now - t0;
      const p = clamp(t / T1, 0, 1), f = clamp((t - T1) / T2, 0, 1), a = clamp(t / 160, 0, 1);
      if (t >= T1 && !flapped) { flapped = true; if (ICZip.onFlap) ICZip.onFlap(); }
      els.forEach((e, i) => { e.innerHTML = frame(tiles[i].light, p, ease(f), a); });
      if (t < T1 + T2) requestAnimationFrame(step);
      else { els.forEach(e => e.remove()); if (done) done(); }
    }
    if (ICZip.onOpen) ICZip.onOpen();
    requestAnimationFrame(step);
    return T1 + T2;
  }

  function hop(el, p0, p1, p2, done) {
    const T1 = 190, T2 = 300, T3 = 140, T4 = 360, t0 = performance.now();
    const keep = el.style.transition;
    el.style.transition = "none";
    el.style.zIndex = 14;
    const put = (p, s, r) => {
      el.style.left = (p.x * 12.5) + "%";
      el.style.top = (p.y * 12.5) + "%";
      el.style.scale = s;
      el.style.rotate = r + "deg";
    };
    if (ICZip.onIn) setTimeout(ICZip.onIn, T1);
    if (ICZip.onOut) setTimeout(ICZip.onOut, T1 + T2 + T3);
    function step(now) {
      const t = now - t0;
      if (t < T1) { const u = ease(t / T1); put({ x: p0.x + (p1.x - p0.x) * u, y: p0.y + (p1.y - p0.y) * u }, 1, 0); }
      else if (t < T1 + T2) { const u = (t - T1) / T2; put(p1, 1 - u * u, 220 * u); }
      else if (t < T1 + T2 + T3) put(p2, 0, 0);
      else if (t < T1 + T2 + T3 + T4) { const u = (t - T1 - T2 - T3) / T4; put(p2, Math.max(0, back(u)), -220 * (1 - ease(u))); }
      else {
        put(p2, 1, 0);
        el.style.scale = ""; el.style.rotate = ""; el.style.zIndex = "";
        el.style.transition = keep;
        if (done) done();
        return;
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    return T1 + T2 + T3 + T4;
  }

  return { frame, pit, open, hop };
})();

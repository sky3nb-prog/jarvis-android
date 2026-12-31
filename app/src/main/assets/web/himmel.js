// Wetter bei Lumi: Regen springt von ihrem Schirm und macht das Textfeld nass, Schnee bleibt darauf liegen (antippen = er rutscht runter).
(function () {
  "use strict";
  const A = window.Android, F = document.getElementById("typefeld"), V = document.getElementById("v-fokus"); if (!F || !V || !window.Lumi) return;
  // --- Schalter „Lumi in anderen Apps“ und Wetter holen ---
  const S = document.getElementById("set-lapps"), marke = () => { let an = false; try { an = A.lumiApps(); } catch (e) {} if (S) [...S.children].forEach((b) => b.classList.toggle("on", (b.dataset.k === "1") === an)); };
  if (S) { marke(); S.addEventListener("click", (e) => { const k = e.target.dataset.k; if (k) { try { A.lumiAppsSetzen(k === "1"); } catch (x) {} marke(); } }); }
  let geholt = 0; const holen = () => { if (document.hidden || Date.now() - geholt < 18e5) return; geholt = Date.now(); try { A.lumiWetter(); } catch (e) {} };
  setTimeout(holen, 2500); setInterval(holen, 60000); document.addEventListener("visibilitychange", holen);

  const c = document.createElement("canvas"); c.id = "himmel"; c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:6;pointer-events:none;opacity:0;transition:opacity .6s"; c.setAttribute("aria-hidden", "true"); document.body.append(c);
  const x = c.getContext("2d"), R = (a, b) => a + Math.random() * (b - a);
  let art = "", W = 0, H = 0, f = null, dach = null, rand = [], fern = [], nah = [], sp = [], pf = [], glas = [], ringe = [], fl = [], hoch = null, nass = 0, rutsch = 0, zeit = 0, nr = 0, laeuft = false, aus = 0;
  const oben = (q) => { if (q < f.l || q > f.r) return 1e9; const r = f.rad, d = q < f.l + r ? f.l + r - q : q > f.r - r ? q - f.r + r : 0; return f.t + r - Math.sqrt(Math.max(0, r * r - d * d)); };
  function messen() { const b = F.getBoundingClientRect(), w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1); f = { l: b.left, r: b.right, t: b.top, b: b.bottom, rad: Math.min(26, b.height / 2) }; if (w !== W || h !== H || !hoch) { W = w; H = h; c.width = Math.round(w * d); c.height = Math.round(h * d); x.setTransform(d, 0, 0, d, 0, 0); hoch = new Float32Array(Math.ceil(w) + 1); } }
  function neu(a) { art = a; fern = []; nah = []; sp = []; pf = []; glas = []; ringe = []; fl = []; nass = 0; rutsch = 0; if (hoch) hoch.fill(0);
    if (a === "regen") { for (let i = 0; i < 42; i++) fern.push({ x: R(0, W * 1.1), y: R(0, f.t), v: R(480, 600) }); for (let i = 0; i < 24; i++) nah.push({ x: R(0, W * 1.15), y: R(-H, 0), v: R(780, 940) }); }
    if (a === "schnee") for (let i = 0; i < 95; i++) fl.push({ x: R(0, W), y: R(-H * .7, f.b), r: R(.8, 3.2), v: R(34, 74), p: R(0, 6) }); }
  function spritz(a, b, n, k) { for (let i = 0; i < n && sp.length < 160; i++) sp.push({ x: a, y: b, vx: R(-70, 70) * k, vy: -R(48, 155) * k, r: R(.7, 1.7), l: 0, ab: b }); }
  function schirm() { const L = window.Lumi.motor(); dach = null; rand = []; if (!L || !L.schirmbild) return; const P = L.schirmbild(); if (!P.length) return; const b = L.c.getBoundingClientRect(); dach = new Float32Array(Math.ceil(W) + 1).fill(1e9);
    for (const [px, py, r] of P) { const a = b.left + px * b.width, y = b.top + py * b.height; for (let i = -5; i <= 5; i++) { const k = Math.round(a) + i; if (k >= 0 && k <= W) dach[k] = Math.min(dach[k], y); } if (r) rand.push([a, y]); } }
  const auf = (a) => { const k = Math.round(a); return dach && k >= 0 && k < dach.length && dach[k] < 1e8 ? dach[k] : 1e9; };
  function regen(dt) {
    if (nr % 3 === 0) schirm(); x.lineCap = "round"; x.strokeStyle = "rgba(207,228,255,.3)"; x.lineWidth = .9; x.beginPath();
    for (const d of fern) { d.y += d.v * dt; d.x -= d.v * .07 * dt; if (d.y > f.t) { d.y = -20; d.x = R(0, W * 1.1); } x.moveTo(d.x, d.y); x.lineTo(d.x + 1.3, d.y - 18); } x.stroke();
    x.strokeStyle = "rgba(226,240,255,.78)"; x.lineWidth = 1.4; x.beginPath();
    for (const d of nah) { d.y += d.v * dt; d.x -= d.v * .07 * dt; const s = auf(d.x), t = oben(d.x), z = Math.min(s, t === 1e9 ? f.b + 14 : t + 1);
      if (d.y >= z) { if (z === s) { spritz(d.x, z, 4, 1); if (Math.random() < .6) pf.push({ x: d.x, y: z, s: Math.sign(d.x - (rand.length ? rand.reduce((q, o) => q + o[0], 0) / rand.length : W / 2)) || 1, l: 0 }); } else if (t < 1e9) feldtropfen(d.x, z, 5); d.y = -R(10, 240); d.x = R(0, W * 1.15); continue; }
      if (d.y > 0) { x.moveTo(d.x, d.y); x.lineTo(d.x + 1.7, d.y - 25); } } x.stroke();
    if (rand.length && Math.random() < .5) { const o = rand[Math.random() * rand.length | 0]; pf.push({ x: o[0], y: o[1], vy: 0, frei: 1 }); }
    x.fillStyle = "#dff0ff"; for (const p of pf) { if (p.frei) { p.vy += 820 * dt; p.y += p.vy * dt; const t = oben(p.x); if (p.y >= Math.min(t, f.b + 14)) { if (t < 1e9) feldtropfen(p.x, t, 3); p.aus = 1; } x.beginPath(); x.ellipse(p.x, p.y, 1.4, 2 + Math.min(5, p.vy * .012), 0, 0, 7); x.fill(); } else { p.x += p.s * (70 + p.l * 150) * dt; p.l += dt; const s = auf(p.x); if (s === 1e9) { p.frei = 1; p.vy = 30; } else { p.y = s; x.beginPath(); x.arc(p.x, s + 1, 1.6, 0, 7); x.fill(); } } } pf = pf.filter((p) => !p.aus);
    for (const s of sp) { s.vy += 600 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.l += dt; x.globalAlpha = Math.max(0, 1 - s.l * 2.1); x.beginPath(); x.arc(s.x, s.y, s.r, 0, 7); x.fill(); } x.globalAlpha = 1; sp = sp.filter((s) => s.l < .48 && s.y < s.ab + 8);
    if (nass > .02) { x.save(); x.beginPath(); x.roundRect(f.l, f.t, f.r - f.l, f.b - f.t, f.rad); x.clip(); const g = x.createLinearGradient(0, f.t, 0, f.t + 14); g.addColorStop(0, `rgba(190,225,255,${.5 * nass})`); g.addColorStop(1, "rgba(190,225,255,0)"); x.fillStyle = g; x.fillRect(f.l, f.t, f.r - f.l, 14);
      for (const d of glas) { if (d.r > 2.5) d.v += R(0, 22) * dt; d.y += d.v * dt; d.r += .16 * dt; x.fillStyle = "rgba(200,230,255,.38)"; x.beginPath(); x.ellipse(d.x, d.y, d.r, d.r * 1.15, 0, 0, 7); x.fill(); x.fillStyle = "rgba(255,255,255,.85)"; x.beginPath(); x.arc(d.x - d.r * .3, d.y - d.r * .35, d.r * .28, 0, 7); x.fill(); } x.restore(); glas = glas.filter((d) => d.y < f.b + 4); }
    x.lineWidth = 1.1; for (const r of ringe) { r.l += dt; x.strokeStyle = `rgba(225,242,255,${Math.max(0, .85 - r.l * 2.4)})`; x.beginPath(); x.ellipse(r.x, r.y, 2 + r.l * 34, .8 + r.l * 7, 0, 0, 7); x.stroke(); } ringe = ringe.filter((r) => r.l < .35);
  }
  function feldtropfen(a, y, n) { spritz(a, y, n, 1); ringe.push({ x: a, y: y + 1.5, l: 0 }); nass = Math.min(1, nass + .02); if (Math.random() < .4 && glas.length < 30) glas.push({ x: a + R(-8, 8), y: f.t + R(6, f.b - f.t - 8), r: R(1.3, 3.1), v: 0 }); }
  function schnee(dt) {
    const l = Math.ceil(f.l + 6), r = Math.floor(f.r - 6); x.fillStyle = "#fff";
    for (const q of fl) { q.y += q.v * dt; q.x += Math.sin(zeit * 1.3 + q.p) * 12 * dt; const k = Math.round(q.x), t = oben(q.x);
      if (t < 1e8 && !rutsch && q.y >= t - hoch[k] && q.y < t + 20) { if (q.r > 1.3) for (let i = -24; i <= 24; i++) { const m = k + i; if (m >= l && m <= r) hoch[m] = Math.min((13 + 3.5 * Math.sin(m * .035 + 1) + 1.8 * Math.sin(m * .11)) * Math.sqrt(Math.min(1, Math.min(m - l, r - m) / 34)), hoch[m] + 1.5 * Math.exp(-i * i / 130)); } q.y = -R(3, 90); q.x = R(0, W); }
      if (q.y > f.b + 12) { q.y = -6; q.x = R(0, W); } x.globalAlpha = q.r < 1.7 ? .6 : .92; x.beginPath(); x.arc(q.x, q.y, q.r, 0, 7); x.fill(); } x.globalAlpha = 1;
    if (rutsch) { rutsch += dt; if (rutsch > .75) { rutsch = 0; hoch.fill(0); return; } }
    let m = 0; for (let i = l; i <= r; i++) m = Math.max(m, hoch[i]); if (m < .6) return; const u = rutsch * rutsch * 210; x.save(); if (rutsch) { x.globalAlpha = 1 - rutsch / .75; x.translate(0, u); x.rotate(rutsch * .02); }
    x.beginPath(); x.moveTo(l, oben(l) + 1); for (let i = l; i <= r; i += 2) x.lineTo(i, oben(i) - hoch[i]); for (let i = r; i >= l; i -= 2) x.lineTo(i, oben(i) + Math.min(5, hoch[i] * .4) * (1 + .35 * Math.sin(i * .16))); x.closePath();
    const g = x.createLinearGradient(0, f.t - 17, 0, f.t + 7); g.addColorStop(0, "#fff"); g.addColorStop(1, "#cfdcf6"); x.fillStyle = g; x.shadowColor = "rgba(0,0,0,.35)"; x.shadowBlur = 6; x.shadowOffsetY = 2; x.fill(); x.restore();
  }
  F.addEventListener("pointerdown", () => { if (art === "schnee" && !rutsch) rutsch = .001; });
  const soll = () => document.hidden || !V.classList.contains("active") || document.body.classList.contains("tippt") || document.body.classList.contains("clean") || document.documentElement.classList.contains("wischt") ? "" : window.Lumi.himmel();
  let letzt = 0;
  function bild(n) {
    if (!laeuft) return; if (n - letzt < 30) { requestAnimationFrame(bild); return; } const dt = Math.min(.05, (n - letzt) / 1000); letzt = n; zeit += dt; nr++;
    if (nr % 6 === 0) { const w = soll(); if (w !== art) { if (!aus) { aus = n; c.style.opacity = 0; } } else { aus = 0; c.style.opacity = 1; } messen(); }
    if (aus && n - aus > 650) { laeuft = false; aus = 0; art = ""; x.clearRect(0, 0, W, H); return; }
    x.clearRect(0, 0, W, H); if (art === "regen") regen(dt); else schnee(dt); requestAnimationFrame(bild);
  }
  setInterval(() => { if (laeuft) return; const w = soll(); if (!w) return; messen(); neu(w); laeuft = true; letzt = performance.now(); c.style.opacity = 1; requestAnimationFrame(bild); }, 500);
})();

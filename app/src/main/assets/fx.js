// Effekte: Teilchen auf einer Leinwand (läuft nur, solange welche fliegen), Einsaugen, Hochzählen, Farbe/Ruhig-Schalter.
(function () {
  const FARBEN = { lumi: ["#ff8fbf", "255,143,191", "#b8457e", "Lumi"], mint: ["#2ee6a8", "46,230,168", "#0f9c6d", "Mint"], orchidee: ["#e88be6", "232,139,230", "#9c4a9b", "Orchidee"],
    violett: ["#a88bff", "168,139,255", "#6547c4", "Violett"], magenta: ["#ff6bbd", "255,107,189", "#b52f79", "Magenta"] };
  const lies = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
  const merk = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  if (lies("look", "") !== "lumi") { merk("look", "lumi"); merk("farbe", "lumi"); }   // einmal auf Lumis Farben umstellen, danach gilt wieder die eigene Wahl
  const cv = document.getElementById("fx"), x = cv.getContext("2d");
  let T = [], an = false, letzt = 0, W = 0, H = 0;
  function gross() { const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); }
  addEventListener("resize", gross); gross();
  const z = (a, b) => a + Math.random() * (b - a);
  function stern(r) { x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? r * .38 : r; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); x.fill(); }
  function bild(t) {
    const dt = Math.min(.04, (t - letzt) / 1000); letzt = t;
    x.clearRect(0, 0, W, H);
    T = T.filter((p) => (p.l -= dt) > 0 && p.y < H + 60);
    for (const p of T) {
      p.vy += p.g * dt; p.vx *= 1 - p.b * dt; p.vy *= 1 - p.b * dt * .5; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; p.k += dt * p.fl;
      x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.globalAlpha = Math.min(1, p.l / (p.L * .35)); x.fillStyle = p.f;
      if (p.typ === "stern") stern(p.r * (p.l / p.L));
      else if (p.typ === "staub") { x.beginPath(); x.arc(0, 0, p.r * (.5 + p.l / p.L * .5), 0, 7); x.fill(); }
      else { x.scale(1, Math.cos(p.k)); x.fillRect(-p.r, -p.r * .6, p.r * 2, p.r * 1.2); }
      x.restore();
    }
    if (T.length) requestAnimationFrame(bild); else { an = false; x.clearRect(0, 0, W, H); }
  }
  function los() { if (!an) { an = true; letzt = performance.now(); requestAnimationFrame(bild); } }
  // Hintergrund: 60 × 130 Punkte, 14 Bilder/s
  const wc = document.getElementById("welt"), w2 = wc.getContext("2d"); wc.width = 60; wc.height = 130;
  function welt() {
    setTimeout(welt, FX.ruhig ? 1500 : 70); if (document.hidden) return;
    const t = FX.ruhig ? 0 : performance.now() / 1000, ac = (FARBEN[FX.farbe] || FARBEN.lumi)[1];
    w2.globalCompositeOperation = "source-over"; const g = w2.createLinearGradient(0, 0, 0, 130); g.addColorStop(0, "#11091c"); g.addColorStop(.75, "#08050e"); w2.fillStyle = g; w2.fillRect(0, 0, 60, 130);
    w2.globalCompositeOperation = "lighter";
    [[ac, .34, 4 + 12 * Math.sin(t / 6), 6 + 12 * Math.cos(t / 7.5), 70], ["107,228,238", .22, 60 + 10 * Math.cos(t / 8), 52 + 20 * Math.sin(t / 6.7), 58], ["255,84,112", .2, 12 + 22 * Math.sin(t / 9 + 2), 132 + 8 * Math.cos(t / 5), 52]].forEach(([f, a, x0, y0, r]) => {
      const q = w2.createRadialGradient(x0, y0, 0, x0, y0, r); q.addColorStop(0, `rgba(${f},${a})`); q.addColorStop(1, `rgba(${f},0)`); w2.fillStyle = q; w2.fillRect(0, 0, 60, 130); });
  }
  const FX = {
    weg() { T = []; },
    FARBEN, ruhig: lies("ruhig", matchMedia("(prefers-reduced-motion: reduce)").matches ? "1" : "0") === "1", farbe: lies("farbe", "lumi"),
    setze(farbe, ruhig) {
      if (farbe && FARBEN[farbe]) { this.farbe = farbe; merk("farbe", farbe); }
      if (ruhig != null) { this.ruhig = ruhig; merk("ruhig", ruhig ? "1" : "0"); }
      const f = FARBEN[this.farbe] || FARBEN.lumi, r = document.documentElement.style;
      r.setProperty("--ac", f[0]); r.setProperty("--ac-rgb", f[1]); r.setProperty("--ac-d", f[2]);
      const ok = this.farbe === "lumi"; r.setProperty("--ok", ok ? "#6be4ee" : f[0]); r.setProperty("--ok-d", ok ? "#1f8f9a" : f[2]);   // Lumi: Türkis heißt „bleibt“ und „richtig“
      document.body.classList.toggle("ruhig", this.ruhig);
    },
    bunt() { return [(FARBEN[this.farbe] || FARBEN.lumi)[0], "#ff5470", "#5aa9ff", "#ffd25e", "#f4faf6"]; },
    // Knall aus einem Punkt. o: {n, typ, farben, kraft, auf (nach oben gerichtet)}
    knall(px, py, o) {
      if (this.ruhig) return; o = o || {}; const fs = o.farben || this.bunt(), kr = o.kraft || 420;
      for (let i = 0; i < (o.n || 22); i++) {
        const w = o.auf ? z(-2.6, -.55) : z(0, 6.3), v = z(.35, 1) * kr, L = z(.5, 1.1) * (o.dauer || 1);
        T.push({ x: px, y: py, vx: Math.cos(w) * v, vy: Math.sin(w) * v, g: o.g == null ? 900 : o.g, b: 1.6, a: z(0, 6), va: z(-9, 9), k: z(0, 6), fl: z(6, 16), r: z(4, 9) * (o.gr || 1), l: L, L, f: fs[i % fs.length], typ: o.typ || "zettel" });
      } los();
    },
    regen(n) {
      if (this.ruhig) return; const fs = this.bunt();
      for (let i = 0; i < (n || 110); i++) { const L = z(2.2, 4); T.push({ x: z(0, W), y: z(-H * .7, -20), vx: z(-40, 40), vy: z(60, 240), g: 170, b: .5, a: z(0, 6), va: z(-5, 5), k: z(0, 6), fl: z(4, 12), r: z(5, 10), l: L, L, f: fs[i % fs.length], typ: "zettel" }); } los();
    },
    mitte(el) { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    // Element im Bogen in einen Knopf saugen. Gibt ein Promise.
    saug(el, ziel, o) {
      o = o || {}; const a = this.mitte(el), b = this.mitte(ziel), start = getComputedStyle(el).transform, t0 = start === "none" ? "translate(0px,0px)" : start;
      if (this.ruhig) return el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "forwards" }).finished;
      // Ausgangslage ohne Transform bestimmen, damit das Ziel stimmt
      const m = new DOMMatrixReadOnly(start === "none" ? "" : start), bx = b.x - (a.x - m.m41), by = b.y - (a.y - m.m42);
      const sx = o.schwung || 0;
      return el.animate([
        { transform: t0, opacity: 1, easing: "cubic-bezier(.3,0,.6,1)" },
        { transform: `translate(${m.m41 * .6 + bx * .4 + sx}px,${m.m42 + (by - m.m42) * .22 - 40}px) rotate(${(o.dreh || 0) * .6}deg) scale(.55)`, opacity: 1, offset: .45, easing: "cubic-bezier(.5,0,.9,.6)" },
        { transform: `translate(${bx}px,${by}px) rotate(${o.dreh || 0}deg) scale(.04)`, opacity: .9 },
      ], { duration: o.dauer || 360, fill: "forwards" }).finished;
    },
    // Umgekehrt: aus einem Knopf wieder herausspringen
    heraus(el, von) {
      if (this.ruhig) return; const a = this.mitte(el), b = this.mitte(von);
      el.animate([{ transform: `translate(${b.x - a.x}px,${b.y - a.y}px) scale(.05) rotate(-30deg)` }, { transform: "translate(0,-26px) scale(1.04) rotate(3deg)", offset: .65 }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.8,.3,1)" });
    },
    zaehl(el, bis, nach) {
      const t0 = performance.now(), d = this.ruhig ? 1 : 900;
      (function s(t) { const p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 3); el.textContent = nach(bis * e); if (p < 1) requestAnimationFrame(s); })(t0);
    },
    klasse(el, k, ms) { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); setTimeout(() => el.classList.remove(k), ms || 600); },
    worte(el, text) { el.innerHTML = text.split(" ").map((w, i) => `<span style="animation-delay:${i * 60}ms">${w}</span>`).join(" "); },
  };
  window.FX = FX; FX.setze(); welt();
})();

// HUD-Seite MUSIK: großes Cover, Zeitleiste, Steuerung, Visualizer und dein Overlay im Kleinen.
// Außerdem die Verteilstelle für alle Musik-Ereignisse vom PC (musik, musik_cover, musik_cfg).
(function () {
  const $ = (id) => document.getElementById(id);
  const mmss = (s) => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const FEST = (window.MusikTeil && window.MusikTeil.FEST) || { lumi: [255, 128, 184], teal: [36, 194, 143] };
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>', PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
  if (!$("pv-musik")) return;

  let macRGB = [255, 128, 184];
  let st = { leer: true }, stand = { pos: 0, dauer: 0, t: performance.now() }, C = {}, sichtbar = false, ziehen = false;
  const ctl = (was, wert) => window.PC.post("musik_ctl", { was, wert });

  // ---- Plattenspieler
  let winkel = 0, tempo = 0, scratch = null, songKey = null, welleA = 0, noteT = 0;
  const klasse = (el, k, ms) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); setTimeout(() => el.classList.remove(k), ms); };
  function stellung() {   // Platte und Tonarm passend zum Zustand
    const da = !st.leer && st.ok !== false;
    $("m-platte").classList.toggle("raus", da && !!st.spielt); $("m-platte").classList.toggle("halb", da && !st.spielt);
    if (!da || !st.spielt) $("m-arm").style.setProperty("--arm", "-9deg");
  }

  function zeigeState(s) {
    st = s || { leer: true };
    const leer = st.leer || st.ok === false, key = leer ? "" : st.titel + "|" + st.kuenstler;
    if (key && songKey && key !== songKey) {   // neuer Song: Hülle dreht sich um, Schrift rutscht rein
      klasse($("m-covw"), "neu", 780); for (const id of ["m-titel", "m-kuen", "m-album"]) klasse($(id), "neu-t", 720);
    }
    if (key) songKey = key;
    document.body.classList.toggle("m-spielt", !!st.spielt && !leer);
    $("m-titel").textContent = st.ok === false ? "Medien nicht verfügbar" : leer ? "Gerade läuft nichts" : st.titel;
    $("m-kuen").textContent = leer ? (st.fehler || "Starte Deezer – dann siehst du hier alles.") : (st.kuenstler || "");
    $("m-album").textContent = leer ? "" : (st.album || "");
    $("m-app").textContent = leer ? "" : (st.app || "");
    $("m-app").style.display = leer || !st.app ? "none" : "";
    const ico = st.spielt ? PAUSE : PLAY; if ($("m-pp").dataset.i !== String(!!st.spielt)) { $("m-pp").innerHTML = ico; $("m-pp").dataset.i = !!st.spielt; klasse($("m-pp"), "pop", 360); }
    if (!ziehen && !scratch && !leer) stand = { pos: st.pos || 0, dauer: st.dauer || 0, t: performance.now() };
    if (leer) stand = { pos: 0, dauer: 0, t: performance.now() };
    stellung();
  }
  function zeigeCover(src) {
    const img = $("m-img");
    if (src) { img.onload = () => { img.style.opacity = 1; $("m-ph").style.display = "none"; }; img.src = src; $("m-label").src = src; $("m-amb").style.backgroundImage = `url("${src}")`; $("m-amb").classList.add("da"); }
    else { img.style.opacity = 0; img.removeAttribute("src"); $("m-label").removeAttribute("src"); $("m-ph").style.display = ""; $("m-amb").classList.remove("da"); }
    // Akzent wie beim Overlay: aus dem Cover oder fest
    const fest = C.farbe && C.farbe !== "cover" ? FEST[C.farbe] : null;
    if (fest) return farbe(fest);
    if (!src) return farbe(FEST.lumi);
    const i2 = new Image(); i2.onload = () => {
      try {
        const c = document.createElement("canvas"); c.width = c.height = 24; const x = c.getContext("2d"); x.drawImage(i2, 0, 0, 24, 24);
        const d = x.getImageData(0, 0, 24, 24).data; let best = null, bw = 0;
        for (let k = 0; k < d.length; k += 4) {
          const r = d[k], g = d[k + 1], b = d[k + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 510, s = mx === mn ? 0 : (mx - mn) / (255 - Math.abs(mx + mn - 255));
          const w = s * s * (l > .12 && l < .9 ? 1 - Math.abs(l - .55) : 0); if (w > bw) { bw = w; best = [r, g, b]; }
        }
        if (!best || bw < .05) return farbe(FEST.lumi);
        const m = Math.max(...best), f = 245 / Math.max(1, m); farbe(best.map((v) => Math.min(255, Math.round(v * f))));
      } catch (e) { farbe(FEST.lumi); }
    }; i2.src = src;
  }
  function farbe(rgb) { const p = $("pv-musik"); p.style.setProperty("--mac", `rgb(${rgb})`); p.style.setProperty("--mac-rgb", rgb.join(",")); p.style.setProperty("--mac-d", `rgb(${rgb.map((v) => Math.round(v * .5))})`); macRGB = rgb; }

  // Zeitleiste
  function anteil(e) { const r = $("m-leiste").getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); }
  $("m-leiste").addEventListener("pointerdown", (e) => { if (!stand.dauer) return; ziehen = true; $("m-leiste").classList.add("zieht"); $("m-leiste").setPointerCapture(e.pointerId); stand = { ...stand, pos: anteil(e) * stand.dauer, t: performance.now() }; });
  $("m-leiste").addEventListener("pointermove", (e) => { const a = anteil(e); $("m-blase").style.left = a * 100 + "%"; $("m-blase").textContent = stand.dauer ? mmss(a * stand.dauer) : "–"; if (ziehen) stand = { ...stand, pos: anteil(e) * stand.dauer, t: performance.now() }; });
  $("m-leiste").addEventListener("pointerup", (e) => { if (!ziehen) return; ziehen = false; $("m-leiste").classList.remove("zieht"); ctl("seek", anteil(e) * stand.dauer); });
  // Platte mit der Maus drehen: eine Umdrehung = 8 Sekunden
  const pl = $("m-platte"), wink = (e) => { const r = pl.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); };
  pl.addEventListener("pointerdown", (e) => { if (!stand.dauer) return; pl.setPointerCapture(e.pointerId); const pos = stand.pos + (st.spielt ? (performance.now() - stand.t) / 1000 : 0); scratch = { w: wink(e), pos, weg: 0 }; });
  pl.addEventListener("pointermove", (e) => { if (!scratch) return; const w = wink(e); let d = w - scratch.w; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
    scratch.w = w; scratch.weg += Math.abs(d); winkel += d * 180 / Math.PI; scratch.pos = Math.max(0, Math.min(stand.dauer, scratch.pos + d / (2 * Math.PI) * 8)); stand = { ...stand, pos: scratch.pos, t: performance.now() }; });
  const ende = () => { if (!scratch) return; const s0 = scratch; scratch = null; if (s0.weg > .06) { stand = { ...stand, pos: s0.pos, t: performance.now() }; ctl("seek", s0.pos); } };
  pl.addEventListener("pointerup", ende); pl.addEventListener("pointercancel", ende);
  $("m-prev").addEventListener("click", () => { klasse($("m-prev"), "stups", 360); ctl("prev"); });
  $("m-pp").addEventListener("click", () => ctl("play"));
  $("m-next").addEventListener("click", () => { klasse($("m-next"), "stups", 360); ctl("next"); });
  $("m-deezer").addEventListener("click", () => window.PC.post("musik_deezer", {}));
  $("m-bauen").addEventListener("click", () => window.JSettings && window.JSettings.open("musik"));

  // Dein Overlay im Kleinen (+ schnelle Schalter)
  let teil = null;
  function overlayKarte() {
    $("m-ov-an").classList.toggle("on", !!C.an);
    $("m-ov-txt").textContent = C.an ? "an" : "aus";
    if (window.MusikTeil) {
      if (!teil) teil = window.MusikTeil.neu($("m-ov-vor"), C, { steuern: (w) => ctl(w) });
      else teil.cfg(C);
      teil.state(st.leer ? { leer: false, titel: "Beispiel-Song", kuenstler: "Künstler", spielt: true, pos: 40, dauer: 200 } : st);
    }
    document.querySelectorAll("#m-vorl span").forEach((e) => e.classList.toggle("on", e.dataset.v === C.vorlage));
  }
  $("m-ov-an").addEventListener("click", () => { C.an = !C.an; overlayKarte(); window.PC.post("musik_cfg", { cfg: { an: C.an } }); });
  document.querySelectorAll("#m-vorl span").forEach((e) => e.addEventListener("click", () => { C.vorlage = e.dataset.v; overlayKarte(); window.PC.post("musik_cfg", { cfg: { vorlage: C.vorlage } }); }));

  // Zeichnen: nur solange die Seite zu sehen ist
  function leinwand(c) { const d = devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const x = c.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); return [x, w, h]; }
  let noten = [], letzt = performance.now();
  const NOTE = ["♪", "♫", "♩"];
  function schleife(t) {
    if (!sichtbar || document.hidden) { setTimeout(() => requestAnimationFrame(schleife), 250); letzt = t; return; }
    const dt = Math.min(.05, (t - letzt) / 1000); letzt = t;
    const spielt = st.spielt && !st.leer, jetzt = performance.now();
    if (scratch) stand.t = jetzt;
    const pos = Math.min(stand.dauer || 0, stand.pos + (spielt && !ziehen && !scratch ? (jetzt - stand.t) / 1000 : 0)), p = stand.dauer > 0 ? pos / stand.dauer : 0;
    // Platte läuft an und aus wie ein echter Teller
    tempo += ((spielt && !scratch ? 200 : 0) - tempo) * Math.min(1, dt * (spielt ? 2.6 : 1.7));
    winkel = (winkel + tempo * dt) % 360; $("m-rille").style.transform = `rotate(${winkel}deg)`;
    if (spielt) $("m-arm").style.setProperty("--arm", (9 + p * 17 + (scratch ? Math.sin(jetzt / 30) * .5 : 0)).toFixed(2) + "deg");
    $("m-kn").style.left = p * 100 + "%"; $("m-pos").textContent = mmss(pos); $("m-dauer").textContent = stand.dauer > 0 ? mmss(stand.dauer) : "–:––";
    // Zeitleiste: gespielter Teil schlängelt sich, bei Pause wird er glatt
    welleA += ((spielt && !ziehen ? 7 : 0) - welleA) * Math.min(1, dt * 5);
    const [x, w, h] = leinwand($("m-welle")), m = h / 2, bis = p * w; x.lineCap = "round"; x.lineWidth = 6;
    x.strokeStyle = "rgba(255,255,255,.2)"; x.beginPath(); x.moveTo(Math.min(w - 3, bis + 3), m); x.lineTo(w - 3, m); x.stroke();
    x.strokeStyle = `rgb(${macRGB})`; x.beginPath();
    for (let q = 3; q <= Math.max(3, bis); q += 3) { const a = welleA * Math.min(1, (bis - q) / 26, q / 20); x.lineTo(q, m + Math.sin(q / 10.5 - jetzt / 260) * a); } x.stroke();
    // Noten steigen von der Platte auf
    if (spielt && (noteT -= dt) < 0) { noteT = .55 + Math.random() * .7; noten.push({ x: .5 + Math.random() * .2, y: .52, l: 0, d: 2.6 + Math.random(), s: 17 + Math.random() * 17, z: NOTE[Math.floor(Math.random() * 3)], w: Math.random() * 6 }); }
    if (noten.length || $("m-noten").dataset.v) {
      const [n, nw, nh] = leinwand($("m-noten")); $("m-noten").dataset.v = noten.length ? "1" : "";
      noten = noten.filter((o) => (o.l += dt) < o.d);
      for (const o of noten) { const q = o.l / o.d; n.save(); n.globalAlpha = Math.sin(Math.min(1, q * 1.05) * Math.PI) * .95; n.translate((o.x + Math.sin(o.w + q * 5) * .025) * nw, (o.y - q * .5) * nh); n.rotate(Math.sin(o.w + q * 6) * .35); n.fillStyle = `rgb(${macRGB})`; n.font = `700 ${o.s * Math.min(1, .3 + q * 5)}px "Segoe UI Symbol",sans-serif`; n.fillText(o.z, 0, 0); n.restore(); }
    }
    requestAnimationFrame(schleife);
  }

  function laden() {
    try { C = (window.PC.get("musik_cfg") || {}).cfg || {}; } catch (e) {}
    zeigeState(window.PC.get("musik"));
    try { zeigeCover((window.PC.get("musik_cover") || {}).src); } catch (e) {}
    overlayKarte();
    if (teil) try { teil.cover((window.PC.get("musik_cover") || {}).src); } catch (e) {}
  }
  laden(); requestAnimationFrame(schleife);
  new MutationObserver(() => { sichtbar = document.body.dataset.mode === "musik"; }).observe(document.body, { attributes: true, attributeFilter: ["data-mode"] });

  // Verteilstelle: hud.js reicht alles mit "musik…" hierher
  window.JMusik = {
    ev(type, d) {
      if (type === "musik") { zeigeState(d); if (teil && !d.leer) teil.state(d); }
      else if (type === "musik_cover") { zeigeCover(d.src); if (teil) teil.cover(d.src); }
      else if (type === "musik_cfg") { C = d || C; overlayKarte(); zeigeCover($("m-img").getAttribute("src")); }
      if (window.JMusikBau) window.JMusikBau.ev(type, d);
    },
  };
  // Leertaste/Pfeile auf der Musik-Seite (nicht, wenn man tippt)
  document.addEventListener("keydown", (e) => {
    if (document.body.dataset.mode !== "musik" || /input|textarea|select/i.test(e.target.tagName) || (window.JSettings && window.JSettings.isOpen())) return;
    if (e.key === " ") { e.preventDefault(); ctl("play"); }
    else if (e.key === "ArrowRight") ctl("next");
    else if (e.key === "ArrowLeft") ctl("prev");
  });
})();

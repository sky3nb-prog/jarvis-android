// HUD-Seite MUSIK: großes Cover, Zeitleiste, Steuerung, Visualizer und dein Overlay im Kleinen.
// Außerdem die Verteilstelle für alle Musik-Ereignisse vom PC (musik, musik_cover, musik_cfg).
(function () {
  const $ = (id) => document.getElementById(id);
  const mmss = (s) => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const FEST = (window.MusikTeil && window.MusikTeil.FEST) || { teal: [36, 194, 143] };
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>', PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
  if (!$("pv-musik")) return;

  let st = { leer: true }, stand = { pos: 0, dauer: 0, t: performance.now() }, C = {}, sichtbar = false, ziehen = false;
  const ctl = (was, wert) => window.PC.post("musik_ctl", { was, wert });

  // Visualizer
  const VN = 48, vz = [];
  for (let i = 0; i < VN; i++) { const b = document.createElement("i"); $("m-viz").appendChild(b); vz.push(b); }

  function zeigeState(s) {
    st = s || { leer: true };
    const leer = st.leer || st.ok === false;
    document.body.classList.toggle("m-spielt", !!st.spielt && !leer);
    $("m-titel").textContent = st.ok === false ? "Medien nicht verfügbar" : leer ? "Gerade läuft nichts" : st.titel;
    $("m-kuen").textContent = leer ? (st.fehler || "Starte Deezer – dann siehst du hier alles.") : (st.kuenstler || "");
    $("m-album").textContent = leer ? "" : (st.album || "");
    $("m-app").textContent = leer ? "" : (st.app || "");
    $("m-app").style.display = leer || !st.app ? "none" : "";
    $("m-pp").innerHTML = st.spielt ? PAUSE : PLAY;
    if (!ziehen && !leer) stand = { pos: st.pos || 0, dauer: st.dauer || 0, t: performance.now() };
    if (leer) stand = { pos: 0, dauer: 0, t: performance.now() };
  }
  function zeigeCover(src) {
    const img = $("m-img");
    if (src) { img.onload = () => { img.style.opacity = 1; $("m-ph").style.display = "none"; }; img.src = src; $("m-amb").style.backgroundImage = `url("${src}")`; $("m-amb").classList.add("da"); }
    else { img.style.opacity = 0; img.removeAttribute("src"); $("m-ph").style.display = ""; $("m-amb").classList.remove("da"); }
    // Akzent wie beim Overlay: aus dem Cover oder fest
    const fest = C.farbe && C.farbe !== "cover" ? FEST[C.farbe] : null;
    if (fest) return farbe(fest);
    if (!src) return farbe(FEST.teal);
    const i2 = new Image(); i2.onload = () => {
      try {
        const c = document.createElement("canvas"); c.width = c.height = 24; const x = c.getContext("2d"); x.drawImage(i2, 0, 0, 24, 24);
        const d = x.getImageData(0, 0, 24, 24).data; let best = null, bw = 0;
        for (let k = 0; k < d.length; k += 4) {
          const r = d[k], g = d[k + 1], b = d[k + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 510, s = mx === mn ? 0 : (mx - mn) / (255 - Math.abs(mx + mn - 255));
          const w = s * s * (l > .12 && l < .9 ? 1 - Math.abs(l - .55) : 0); if (w > bw) { bw = w; best = [r, g, b]; }
        }
        if (!best || bw < .05) return farbe(FEST.teal);
        const m = Math.max(...best), f = 200 / Math.max(1, m); farbe(best.map((v) => Math.min(255, Math.round(v * f))));
      } catch (e) { farbe(FEST.teal); }
    }; i2.src = src;
  }
  function farbe(rgb) { const p = $("pv-musik"); p.style.setProperty("--mac", `rgb(${rgb})`); p.style.setProperty("--mac-rgb", rgb.join(",")); }

  // Zeitleiste
  function anteil(e) { const r = $("m-leiste").getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); }
  $("m-leiste").addEventListener("pointerdown", (e) => { if (!stand.dauer) return; ziehen = true; $("m-leiste").setPointerCapture(e.pointerId); stand = { ...stand, pos: anteil(e) * stand.dauer, t: performance.now() }; });
  $("m-leiste").addEventListener("pointermove", (e) => { if (ziehen) stand = { ...stand, pos: anteil(e) * stand.dauer, t: performance.now() }; });
  $("m-leiste").addEventListener("pointerup", (e) => { if (!ziehen) return; ziehen = false; ctl("seek", anteil(e) * stand.dauer); });
  $("m-prev").addEventListener("click", () => ctl("prev"));
  $("m-pp").addEventListener("click", () => ctl("play"));
  $("m-next").addEventListener("click", () => ctl("next"));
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

  let tick = 0;
  function schleife() {
    tick++;
    if (sichtbar) {
      const spielt = st.spielt && !st.leer;
      const pos = Math.min(stand.dauer || 0, stand.pos + (spielt && !ziehen ? (performance.now() - stand.t) / 1000 : 0));
      const p = stand.dauer > 0 ? pos / stand.dauer * 100 : 0;
      $("m-fg").style.width = p + "%"; $("m-kn").style.left = p + "%";
      $("m-pos").textContent = mmss(pos); $("m-dauer").textContent = stand.dauer > 0 ? mmss(stand.dauer) : "–:––";
      const beat = .65 + .35 * Math.abs(Math.sin(tick * .09));
      for (let i = 0; i < VN; i++) {
        const mitte = 1 - Math.abs(i - (VN - 1) / 2) / (VN / 2);
        const v = spielt ? (.5 + .5 * Math.sin(tick * .17 + i * .55)) * (.4 + .6 * Math.abs(Math.sin(tick * .06 + i * 1.3))) * (.45 + .55 * mitte) * beat : .02;
        vz[i].style.height = (3 + v * 97) + "%";
      }
    }
    setTimeout(() => requestAnimationFrame(schleife), 60);
  }

  function laden() {
    try { C = (window.PC.get("musik_cfg") || {}).cfg || {}; } catch (e) {}
    zeigeState(window.PC.get("musik"));
    try { zeigeCover((window.PC.get("musik_cover") || {}).src); } catch (e) {}
    overlayKarte();
    if (teil) try { teil.cover((window.PC.get("musik_cover") || {}).src); } catch (e) {}
  }
  laden(); schleife();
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

// Lumi – die Person hinter der Kugel. Die Kugel ist ihr Gehirn: In Ruhe sieht man nur die Kugel. Hört, denkt oder spricht
// Vector, tritt Lumi heraus und die Kugel schwebt klein neben ihrem Kopf. Danach geht sie wieder hinein.
// DIESELBE Datei in App und PC-HUD. Figur und Motor (lumi3d.js, lumi_daten.js) werden erst geladen, wenn sie gebraucht werden.
//   Lumi.zustand("listening" | "thinking" | "speaking" | "idle" | "ended")   aus app.js / hud.js
//   Lumi.pegel(0..1)  Lautstärke für den Mund      Lumi.wach(true/false)   Schalter oben rechts
//   Lumi.setze("kommt" | "immer" | "aus")          Einstellung
(function () {
  const wrap = document.getElementById("sphere-fokus") || document.getElementById("f-sph");
  const KEY = "vector_lumi", ARTEN = ["kommt", "immer", "aus"];
  let art = "kommt";
  try { const s = window.PC && window.PC.get ? (window.PC.get("settings") || {}).lumi : localStorage.getItem(KEY); if (ARTEN.includes(s)) art = s; } catch (e) {}
  const api = window.Lumi = { art: () => art, zustand() {}, pegel() {}, wach() {}, setze(a) { if (ARTEN.includes(a)) { art = a; try { localStorage.setItem(KEY, a); } catch (e) {} } } };
  if (!wrap || !window.WebGLRenderingContext) return;

  const css = document.createElement("style");
  css.textContent = `
    .lumi-c{position:absolute!important;left:-14%!important;top:-9%!important;width:128%!important;height:128%!important;inset:auto;z-index:1;opacity:0;pointer-events:none;transition:opacity .25s}
    #fokus-hint{transition:opacity .3s} body.lumi-hier #fokus-hint{opacity:0!important}
    .lumi-da .lumi-c{opacity:1}
    .lumi-kugel canvas.sphere,.lumi-kugel canvas.brain{transition:transform .7s cubic-bezier(.3,1.35,.45,1)}
    .lumi-da canvas.sphere,.lumi-da canvas.brain{transform:translate(38%,-33%) scale(.30)}
    .lumi-da.lumi-denkt canvas.sphere,.lumi-da.lumi-denkt canvas.brain{transform:translate(34%,-34%) scale(.38)}`;
  document.head.appendChild(css); wrap.classList.add("lumi-kugel");

  let L = null, laedt = null, c = null, st = "idle", wach = true, geht = 0, hallo = false, zuletzt = 0, kaputt = false;
  const skript = (u) => new Promise((ja, nein) => { const s = document.createElement("script"); s.src = u; s.onload = ja; s.onerror = nein; document.head.appendChild(s); });
  function laden() {
    if (L) return Promise.resolve(L); if (kaputt) return Promise.reject(new Error("aus")); if (laedt) return laedt;
    return laedt = (async () => {
      c = document.createElement("canvas"); c.className = "lumi-c"; wrap.appendChild(c);
      c.addEventListener("webglcontextlost", (e) => { e.preventDefault(); weg(); c.remove(); L = null; laedt = null; });   // Grafik weg: Kugel zeigt sich, beim nächsten Mal neu laden
      await Promise.all([skript("lumi3d.js"), skript("lumi_daten.js")]);
      const l = await new window.Lumi3D(c).laden(window.LUMI_DATEN); window.LUMI_DATEN = null; L = l; requestAnimationFrame(bild); return l;
    })().catch((e) => { kaputt = true; if (c) c.remove(); console.error("Lumi:", e && e.message); throw e; });
  }
  const aktiv = () => ["listening", "thinking", "speaking", "connecting"].includes(st);
  const sichtbar = () => { const r = wrap.getBoundingClientRect(); return r.width > 90 && r.right > 20 && r.left < innerWidth - 20 && r.bottom > 0 && r.top < innerHeight; };
  const verdeckt = () => !!document.querySelector("#settings.on, #feed.on, .ln-ov.on, .gd-ov.on, #logbuch.on, #phcam.on, #bootfx:not(.out), #intro-ov.on, .pset.on");
  const pose = () => (st === "connecting" ? "listening" : aktiv() ? st : !wach ? "sleep" : "idle");
  function komm(dann) { clearTimeout(geht); laden().then(() => { if (art === "aus" || (!aktiv() && art !== "immer" && !dann)) return; const neu = !L.ziel; L.ziel = 1; wrap.classList.add("lumi-da"); document.body.classList.add("lumi-hier"); L.zustand(pose()); if (dann && neu) L.zustand(dann); }).catch(() => {}); }
  function weg() { clearTimeout(geht); wrap.classList.remove("lumi-da", "lumi-denkt"); document.body.classList.remove("lumi-hier"); if (L) L.ziel = 0; }
  function bleibt(ms) { clearTimeout(geht); if (art !== "immer") geht = setTimeout(() => { if (!aktiv()) weg(); }, ms); }

  api.zustand = (s) => { st = s || "idle"; wrap.classList.toggle("lumi-denkt", st === "thinking"); if (art === "aus") return;
    if (aktiv()) komm(); else { if (L && L.ziel) L.zustand(pose()); bleibt(9000); } };
  api.pegel = (v) => { if (L) L.pegel = v; };
  api.wach = (w) => { wach = !!w; if (L && L.ziel) { L.zustand(pose()); if (!wach) bleibt(4000); } };
  const vorher = api.setze;
  api.setze = (a) => { vorher(a); if (art === "aus") weg(); else if (art === "immer") komm("wave"); else if (!aktiv()) { komm("wave"); bleibt(6000); } };

  // Antippen: Kopf = streicheln, Hut = wabbelt, sonst wie bisher (reden)
  wrap.addEventListener("click", (e) => {
    if (!L || !L.ziel) return; const r = c.getBoundingClientRect(), t = L.teil((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    if (t !== "hut" && t !== "kopf") return; e.stopImmediatePropagation(); e.preventDefault(); if (t === "hut") L.hut(); else L.streicheln(); if (!aktiv()) bleibt(8000);
  }, true);
  addEventListener("pointermove", (e) => { if (!L || !L.ziel) return; const r = wrap.getBoundingClientRect(); L.blick = [Math.max(-22, Math.min(22, (e.clientX - r.left - r.width / 2) / r.width * 26)), Math.max(-10, Math.min(12, (e.clientY - r.top - r.height * .25) / r.height * 14))]; }, { passive: true });

  let deckAt = 0, deck = false;
  function bild(n) {
    if (!L) return; requestAnimationFrame(bild);
    if (n - deckAt > 300) { deckAt = n; deck = verdeckt() || !sichtbar(); }
    if (deck || (!L.ziel && L.da <= 0)) { zuletzt = n; return; }
    const eile = aktiv() || L.da < 1 || L.wob > 0 || L.rest > 0; if (n - zuletzt < (eile ? 15 : 31)) return;   // in Ruhe reichen 30 Bilder
    if (document.documentElement.classList.contains("wischt")) return;
    const dt = Math.min(.05, (n - zuletzt) / 1000); zuletzt = n; L.zeichnen(dt);
  }
  // Einmal pro Start stellt sie sich kurz vor, sobald nichts mehr drüberliegt
  let ver = 0; const start = setInterval(() => {
    if (art === "aus" || ++ver > 120) { clearInterval(start); return; }
    if (document.hidden || verdeckt() || !sichtbar() || performance.now() < 3500 || hallo) return;
    hallo = true; clearInterval(start); if (!aktiv() && wach) { komm("wave"); laden().then(() => bleibt(7000)).catch(() => {}); } else laden().catch(() => {});
  }, 1000);
})();

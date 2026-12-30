// Lumi – die Person hinter der Kugel. Die Kugel ist ihr Gehirn und in Ruhe das Einzige, was man sieht.
//   Unterhaltung (zuhören, sprechen): Lumi ist im Vordergrund, nur Oberkörper und Kopf. Die Kugel schwebt klein daneben.
//   Er arbeitet nur etwas ab (denken ohne vorheriges Zuhören): nur das Gehirn.
//   Zwischendurch: Ab und zu schaut sie kurz vom Rand herein. Ganz sieht man sie selten (einmal am Tag beim ersten Öffnen).
// DIESELBE Datei in App und PC-HUD. Figur und Motor (lumi3d.js, lumi_daten.js) werden erst geladen, wenn sie gebraucht werden.
//   Lumi.zustand("listening" | "thinking" | "speaking" | "idle" | "ended")   aus app.js / hud.js
//   Lumi.pegel(0..1)  Lautstärke für den Mund      Lumi.wach(true/false)   Schalter oben rechts
//   Lumi.da()         true, solange sie gemalt wird (dann malen Kugel und Hintergrund nur jedes zweite Bild)
//   Lumi.setze("kommt" | "immer" | "aus")          Einstellung
(function () {
  const wrap = document.getElementById("sphere-fokus") || document.getElementById("f-sph");
  const KEY = "vector_lumi", TAG = "vector_lumi_tag", ARTEN = ["kommt", "immer", "aus"];
  let art = "kommt";
  try { const s = window.PC && window.PC.get ? (window.PC.get("settings") || {}).lumi : localStorage.getItem(KEY); if (ARTEN.includes(s)) art = s; } catch (e) {}
  const api = window.Lumi = { art: () => art, da: () => false, zustand() {}, pegel() {}, wach() {}, setze(a) { if (ARTEN.includes(a)) { art = a; try { localStorage.setItem(KEY, a); } catch (e) {} } } };
  if (!wrap || !window.WebGLRenderingContext) return;

  const css = document.createElement("style");
  css.textContent = `
    .lumi-c{pointer-events:none;opacity:0;transition:opacity .22s}
    .lumi-kugel>.lumi-c{position:absolute!important;left:-14%!important;top:-9%!important;width:128%!important;height:128%!important;z-index:1}
    .lumi-kugel>.lumi-c.oben{top:-12%!important;height:122%!important;-webkit-mask-image:linear-gradient(#000 76%,transparent 97%);mask-image:linear-gradient(#000 76%,transparent 97%)}
    .lumi-c.rechts,.lumi-c.links{position:fixed!important;z-index:7;top:19%!important;width:min(48vw,300px)!important;height:min(56vw,350px)!important;-webkit-mask-image:linear-gradient(#000 80%,transparent);mask-image:linear-gradient(#000 80%,transparent)}
    .lumi-c.rechts{right:0!important;left:auto!important}.lumi-c.links{left:0!important;right:auto!important}
    .lumi-c.an{opacity:1}
    #fokus-hint{transition:opacity .3s} body.lumi-hier #fokus-hint{opacity:0!important}
    .lumi-kugel canvas.sphere,.lumi-kugel canvas.brain{transition:transform .7s cubic-bezier(.3,1.35,.45,1)}
    .lumi-da canvas.sphere,.lumi-da canvas.brain{transform:translate(39%,-36%) scale(.26)}
    .lumi-da.lumi-denkt canvas.sphere,.lumi-da.lumi-denkt canvas.brain{transform:translate(36%,-36%) scale(.36)}`;
  document.head.appendChild(css); wrap.classList.add("lumi-kugel");

  let L = null, laedt = null, c = null, st = "idle", wach = true, geht = 0, kaputt = false, wo = "", dialog = false, naechst = 0, folge = 0;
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
  const redet = () => ["listening", "speaking", "connecting"].includes(st) || (st === "thinking" && dialog);
  const sichtbar = () => { const r = wrap.getBoundingClientRect(); return r.width > 90 && r.right > 20 && r.left < innerWidth - 20 && r.bottom > 0 && r.top < innerHeight; };
  const verdeckt = () => !!document.querySelector("#settings.on, #feed.on, .ln-ov.on, .gd-ov.on, #logbuch.on, #phcam.on, #bootfx:not(.out), #intro-ov.on, .pset.on");
  const pose = () => (st === "connecting" ? "listening" : redet() ? st : !wach ? "sleep" : "idle");
  const rand = () => wo === "links" || wo === "rechts";

  /** Auftritt: ort = "oben" | "ganz" | "links" | "rechts" */
  function auftritt(ort, geste) {
    clearTimeout(geht); const nr = ++folge;
    laden().then(() => {
      if (nr !== folge || art === "aus") return;
      const los = () => {
        if (nr !== folge) return;
        if (wo !== ort) { wo = ort; const raus = ort === "links" || ort === "rechts"; (raus ? document.body : wrap).appendChild(c); c.className = "lumi-c " + ort; L.da = 0; L.sicht(ort); }
        L.ziel = 1; void c.offsetWidth; c.classList.add("an"); wrap.classList.toggle("lumi-da", !rand()); document.body.classList.toggle("lumi-hier", !rand());
        L.zustand(rand() ? "peek" : pose()); if (geste) L.zustand(geste);
      };
      if (L.ziel && wo && wo !== ort) { L.ziel = 0; c.classList.remove("an"); setTimeout(los, 200); } else los();   // anderer Ort: erst kurz verschwinden
    }).catch(() => {});
  }
  function weg() { clearTimeout(geht); folge++; wrap.classList.remove("lumi-da", "lumi-denkt"); document.body.classList.remove("lumi-hier"); if (L) L.ziel = 0;
    const alt = folge; setTimeout(() => { if (alt === folge && c) c.classList.remove("an"); }, rand() ? 450 : 260); planen(); }
  function bleibt(ms) { clearTimeout(geht); geht = setTimeout(() => { if (redet()) return; if (art === "immer" && sichtbar()) auftritt("oben"); else weg(); }, ms); }
  const planen = () => { naechst = performance.now() + 45000 + Math.random() * 75000; };   // nächster Blick um die Ecke in 45 bis 120 s

  api.da = () => !!(L && (L.ziel || L.da > 0));
  api.zustand = (s) => {
    const vorher = st; st = s || "idle"; if (st === "listening" || st === "connecting") dialog = true; else if (st === "idle" || st === "ended") dialog = false;
    wrap.classList.toggle("lumi-denkt", st === "thinking"); if (art === "aus") return;
    if (redet()) { if (L && L.ziel && !rand()) { clearTimeout(geht); L.zustand(pose()); } else if (vorher !== st || !L) auftritt("oben"); }
    else if (st === "thinking") { if (art !== "immer") weg(); else if (L) L.zustand("thinking"); }   // er arbeitet nur etwas ab: nur das Gehirn
    else if (L && L.ziel && !rand()) { L.zustand(pose()); bleibt(6000); }
  };
  api.pegel = (v) => { if (L) L.pegel = v; };
  api.wach = (w) => { wach = !!w; if (L && L.ziel) { if (rand()) weg(); else { L.zustand(pose()); if (!wach) bleibt(4000); } } };
  const merke = api.setze;
  api.setze = (a) => { merke(a); if (art === "aus") weg(); else if (!redet()) { auftritt("oben", "wave"); if (art !== "immer") bleibt(6000); } };

  // Antippen: Kopf = streicheln, Hut = wabbelt, sonst wie bisher (reden). Schaut sie vom Rand herein, freut sie sich.
  addEventListener("click", (e) => {
    if (!L || !L.ziel || verdeckt()) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; if (x < 0 || x > 1 || y < 0 || y > 1) return;
    if (!rand() && !wrap.contains(e.target)) return; const t = L.teil(x, y); if (!t || (!rand() && t === "koerper")) return;
    e.stopImmediatePropagation(); e.preventDefault(); if (t === "hut") L.hut(); else L.streicheln(); if (!redet()) bleibt(rand() ? 3500 : 6000);
  }, true);
  addEventListener("pointermove", (e) => { if (!L || !L.ziel || rand()) return; const r = wrap.getBoundingClientRect(); L.blick = [Math.max(-22, Math.min(22, (e.clientX - r.left - r.width / 2) / r.width * 26)), Math.max(-10, Math.min(12, (e.clientY - r.top - r.height * .35) / r.height * 14))]; }, { passive: true });

  let deckAt = 0, deck = false, zuletzt = 0, glatt = .0167;
  function bild(n) {
    if (!L) return; requestAnimationFrame(bild);
    if (n - deckAt > 300) { deckAt = n; deck = verdeckt() || (!rand() && !sichtbar()); }
    if (deck || (!L.ziel && L.da <= 0)) { zuletzt = n; return; }
    const ms = n - zuletzt; if (ms < 13) return;   // 120-Hz-Bildschirm: 60 Bilder reichen
    if (document.documentElement.classList.contains("wischt")) { zuletzt = n; return; }
    zuletzt = n; L.takt(ms); glatt += (Math.min(.05, ms / 1000) - glatt) * .25; L.zeichnen(glatt);   // Zeitschritt glätten, sonst zittert es
  }
  // Alle zwei Sekunden nachsehen: erster Auftritt des Tages, sonst ab und zu ein Blick um die Ecke
  let erst = true; naechst = performance.now() + 9000;
  setInterval(() => {
    if (art === "aus" || kaputt || document.hidden || !wach || redet() || st === "thinking" || verdeckt() || performance.now() < 4000) return;
    if (document.body.classList.contains("tippt") || document.querySelector("input:focus, textarea:focus, .view.active#v-lage")) return;
    if (!L) { laden().catch(() => {}); return; }
    if (erst) { erst = false; let heute = ""; try { heute = localStorage.getItem(TAG) || ""; } catch (e) {} const d = new Date().toDateString();
      if (heute !== d && sichtbar()) { try { localStorage.setItem(TAG, d); } catch (e) {} auftritt("ganz", "wave"); bleibt(6500); return; }
      if (art === "immer" && sichtbar()) { auftritt("oben", "wave"); return; } }
    if (L.ziel || art === "immer" || performance.now() < naechst) return;
    auftritt(Math.random() < .5 ? "rechts" : "links"); bleibt(5200);
  }, 2000);
})();

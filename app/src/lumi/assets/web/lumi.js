// Lumi – die Person hinter der Kugel. Die Kugel ist ihr Gehirn und in Ruhe das Einzige, was man sieht.
//   Unterhaltung (zuhören, sprechen): Lumi ist im Vordergrund, nur Oberkörper und Kopf. Die Kugel schwebt klein daneben.
//   Sie arbeitet nur etwas ab (denken ohne vorheriges Zuhören): nur das Gehirn.
//   Zwischendurch: Ab und zu schaut sie kurz vom Rand herein. Ganz sieht man sie selten (einmal am Tag beim ersten Öffnen).
// DIESELBE Datei in App und PC-HUD. Figur und Motor (lumi3d.js, lumi_daten.js) werden erst geladen, wenn sie gebraucht werden.
//   Lumi.zustand("listening" | "thinking" | "speaking" | "idle" | "ended")   aus app.js / hud.js
//   Lumi.pegel(0..1)  Lautstärke für den Mund      Lumi.wach(true/false)   Schalter oben rechts
//   Lumi.da()         true, solange sie gemalt wird (dann malen Kugel und Hintergrund nur jedes zweite Bild)
//   Lumi.setze("kommt" | "immer" | "aus")          Wechselt / nur Lumi / nur Kugel (Auswahl unter der Kugel, in den Einstellungen dieselbe)
//   Lumi.geste("dreh" | "wink" | "tanz" | "verbeug" | "freu" | "spring" | "nick" | "schuettel" | "ganz" | "da" | "weg" | "bleib" | "kugel")   auf Zuruf
//   Lumi.sagt(text)   ihre Antwort, Lumi.hoert(text)   dein Satz: dazu passend winkt, nickt oder freut sie sich
// Ist oben rechts ausgeschaltet, ist sie in jeder Einstellung da und schläft.
(function () {
  const wrap = document.getElementById("sphere-fokus") || document.getElementById("f-sph");
  const KEY = "vector_lumi", TAG = "vector_lumi_tag", ARTEN = ["kommt", "immer", "aus"];
  let art = "kommt";
  try { const s = window.PC && window.PC.get ? (window.PC.get("settings") || {}).lumi : localStorage.getItem(KEY); if (ARTEN.includes(s)) art = s; } catch (e) {}
  const api = window.Lumi = { art: () => art, da: () => false, zustand() {}, pegel() {}, wach() {}, geste() {}, sagt() {}, hoert() {},
    setze(a, still) { if (!ARTEN.includes(a)) return; art = a; try { localStorage.setItem(KEY, a); if (!still && window.PC && window.PC.post) window.PC.post("lumi_art", { art: a }); } catch (e) {} dispatchEvent(new Event("lumi-art")); } };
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
    .lumi-kugel canvas.sphere,.lumi-kugel canvas.brain{transition:transform .7s cubic-bezier(.3,1.35,.45,1),opacity .35s}
    .lumi-da.lumi-nur:not(.lumi-denkt) canvas.sphere,.lumi-da.lumi-nur:not(.lumi-denkt) canvas.brain{opacity:0!important}
    .lumi-wahl{position:absolute;left:50%;bottom:-2px;transform:translateX(-50%);z-index:4;display:flex;gap:2px;padding:3px;border-radius:99px;background:rgba(14,6,26,.62);border:1px solid hsl(var(--ton,333) 70% 60%/.28);font-size:12px;line-height:1;white-space:nowrap;cursor:default}
    .lumi-wahl button{all:unset;box-sizing:border-box;padding:9px 13px;border-radius:99px;color:rgba(255,255,255,.62);cursor:pointer;-webkit-tap-highlight-color:transparent}
    .lumi-wahl button:focus-visible{outline:2px solid hsl(var(--ton,333) 88% 70%)}
    .lumi-wahl button.an{background:hsl(var(--ton,333) 80% 60%/.26);color:#fff}
    .lumi-wahl{transition:opacity .3s} .lumi-ganz .lumi-wahl{opacity:0;pointer-events:none}
    body.clean .lumi-wahl,body.tippt .lumi-wahl{display:none}
    .lumi-da canvas.sphere,.lumi-da canvas.brain{transform:translate(39%,-36%) scale(.26)}
    .lumi-da.lumi-denkt canvas.sphere,.lumi-da.lumi-denkt canvas.brain{transform:translate(36%,-36%) scale(.36)}`;
  document.head.appendChild(css); wrap.classList.add("lumi-kugel");

  // Auswahl direkt unter der Kugel: wechselt | nur Lumi | nur Kugel
  const wahl = document.createElement("div"); wahl.className = "lumi-wahl"; wahl.setAttribute("role", "group"); wahl.setAttribute("aria-label", "Was hier zu sehen ist");
  for (const [k, t] of [["kommt", "Wechselt"], ["immer", "Nur Lumi"], ["aus", "Nur Kugel"]]) { const b = document.createElement("button"); b.type = "button"; b.dataset.l = k; b.textContent = t; wahl.appendChild(b); }
  const markiere = () => { for (const b of wahl.children) { b.classList.toggle("an", b.dataset.l === art); b.setAttribute("aria-pressed", b.dataset.l === art); } wrap.classList.toggle("lumi-nur", art === "immer"); };
  wahl.addEventListener("click", (e) => { e.stopPropagation(); const b = e.target.closest("button"); if (b && b.dataset.l !== art) api.setze(b.dataset.l); });
  addEventListener("lumi-art", markiere); wrap.appendChild(wahl); markiere();

  let L = null, laedt = null, c = null, st = "idle", wach = true, geht = 0, kaputt = false, wo = "", dialog = false, naechst = 0, folge = 0, bis = 0, zurueck = 0;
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
  const dauer = () => !wach || art === "immer";                 // sie bleibt stehen, auch wenn keiner redet
  const inGeste = () => performance.now() < bis;
  const stell = () => { if (inGeste()) L.grund = pose(); else L.zustand(pose()); };   // eine Geste auf Zuruf läuft zu Ende
  const pose = () => (st === "connecting" ? "listening" : redet() ? st : !wach ? "sleep" : "idle");
  const rand = () => wo === "links" || wo === "rechts";

  /** Auftritt: ort = "oben" | "ganz" | "links" | "rechts" */
  function auftritt(ort, geste) {
    clearTimeout(geht); const nr = ++folge;
    laden().then(() => {
      if (nr !== folge || (art === "aus" && wach && !inGeste())) return;
      const los = () => {
        if (nr !== folge) return;
        if (wo !== ort) { wo = ort; const raus = ort === "links" || ort === "rechts"; (raus ? document.body : wrap).appendChild(c); c.className = "lumi-c " + ort; L.da = 0; L.sicht(ort); }
        L.ziel = 1; void c.offsetWidth; c.classList.add("an"); wrap.classList.toggle("lumi-da", !rand()); wrap.classList.toggle("lumi-ganz", ort === "ganz"); document.body.classList.toggle("lumi-hier", !rand());
        L.zustand(rand() ? "peek" : pose()); if (geste) { if (typeof geste === "function") geste(); else L.zustand(geste); }
      };
      if (L.ziel && wo && wo !== ort) { L.ziel = 0; c.classList.remove("an"); setTimeout(los, 200); } else los();   // anderer Ort: erst kurz verschwinden
    }).catch(() => {});
  }
  function weg() { clearTimeout(geht); folge++; wrap.classList.remove("lumi-da", "lumi-denkt", "lumi-ganz"); document.body.classList.remove("lumi-hier"); if (L) L.ziel = 0;
    const alt = folge; setTimeout(() => { if (alt === folge && c) c.classList.remove("an"); }, rand() ? 450 : 260); planen(); }
  function bleibt(ms) { clearTimeout(geht); geht = setTimeout(() => { if (redet()) return; if (dauer() && sichtbar()) auftritt("oben"); else weg(); }, ms); }
  const planen = () => { naechst = performance.now() + 45000 + Math.random() * 75000; };   // nächster Blick um die Ecke in 45 bis 120 s

  api.da = () => !!(L && (L.ziel || L.da > 0));
  api.zustand = (s) => {
    const vorher = st; st = s || "idle"; if (st === "listening" || st === "connecting") dialog = true; else if (st === "idle" || st === "ended") dialog = false;
    wrap.classList.toggle("lumi-denkt", st === "thinking"); if (art === "aus" && wach && !inGeste()) return;
    if (redet()) { if (L && L.ziel && !rand()) { if (!inGeste()) clearTimeout(geht); stell(); if (wo === "ganz" && !inGeste()) auftritt("oben"); } else if (!inGeste() && (vorher !== st || !L)) auftritt("oben"); }
    else if (st === "thinking") { if (inGeste()) return; if (art !== "immer") weg(); else if (L) stell(); }   // sie arbeitet nur etwas ab: nur das Gehirn
    else if (L && L.ziel && !rand()) { stell(); if (!inGeste()) bleibt(wach ? 6000 : 300); }
  };
  api.pegel = (v) => { if (L) L.pegel = v; };
  api.wach = (w) => {
    w = !!w; if (w === wach) return; wach = w; if (redet() || inGeste() || performance.now() < 4000) return;   // beim Start übernimmt das die Schleife unten
    if (!wach) { if (sichtbar()) auftritt("oben"); }
    else if (L && L.ziel) { if (rand()) weg(); else { L.zustand("idle"); L.zustand("wave"); if (!dauer()) bleibt(art === "aus" ? 2600 : 4000); } }
  };
  const merke = api.setze;
  api.setze = (a, still) => { merke(a, still); if (redet() && art !== "aus") auftritt("oben"); else if (art === "aus") { if (wach) weg(); } else if (!redet()) { auftritt("oben", wach ? "wave" : null); if (!dauer()) bleibt(6000); } };

  // Auf Zuruf: Pose, Ausschnitt (ganz, wenn man die Beine sehen muss), Dauer
  const GESTEN = { dreh: ["dreh", "ganz", 2100], wink: ["wave", "oben", 2500], tanz: ["dance", "ganz", 9000], verbeug: ["bow", "ganz", 3300], freu: ["joy", "oben", 2500], spring: ["spring", "ganz", 1700],
    nick: ["", "oben", 1500, "nick"], schuettel: ["", "oben", 1700, "schuettel"], ganz: ["wave", "ganz", 6000], da: ["wave", "oben", 2500] };
  api.geste = (n) => {
    if (n === "bleib") return api.setze("immer"); if (n === "kugel") return api.setze("aus");
    if (n === "weg") { bis = 0; if (art === "immer") api.setze("kommt"); if (wach) weg(); return; }
    if (n === "trick") n = ["dreh", "tanz", "spring", "verbeug"][Math.random() * 4 | 0];
    const g = GESTEN[n]; if (!g) return; clearTimeout(zurueck); bis = performance.now() + 9000;   // so lange darf das Laden dauern
    auftritt(g[1], () => {
      bis = performance.now() + g[2]; clearTimeout(geht); L.grund = pose(); if (g[0] === "dance") { L.zustand("dance"); L.grund = "dance"; } else if (g[0]) L.zustand(g[0]); if (g[3]) L.kopf(g[3]);
      zurueck = setTimeout(() => { bis = 0; if (redet() || dauer()) { if (wo === "ganz") auftritt("oben"); else L.zustand(pose()); } else { L.zustand(pose()); bleibt(1800); } }, g[2]);
    });
  };

  // Im Gespräch: was sie sagt (und was du sagst) bewegt sie. Steht sie nicht da oder läuft eine Geste, passiert nichts.
  const steht = () => L && L.ziel && !rand() && !inGeste();
  const spaeter = (f, ms) => setTimeout(() => { if (steht()) f(); }, ms);
  api.sagt = (text) => {
    const t = String(text || "").toLowerCase().trim(); if (!t) return;
    spaeter(() => {
      if (/^(hallo|hey\b|hi\b|moin|guten (morgen|tag|abend)|gute nacht|willkommen|tschüss|bis (später|dann|bald|gleich|morgen))/.test(t)) L.zustand("wave");
      else if (/glückwunsch|geschafft|freut mich|freue mich|juhu|großartig|sehr stark|richtig stark|alles gute|gut gemacht|haha/.test(t)) L.zustand("joy");
      else if (/^(nein|nee|leider)\b|geht (gerade |leider )?nicht|finde ich nicht|kann ich (gerade |leider )?nicht|weiß ich (gerade |leider )?nicht/.test(t)) L.kopf("schuettel");
      else if (/^(ja|klar|okay|ok|alles klar|erledigt|gern|gerne|mach ich|natürlich|notiert|verstanden|jawohl|sehr wohl|sicher|stimmt|genau|fertig|läuft)\b/.test(t)) L.kopf("nick");
      else if (/\?["“”]?$/.test(t) && t.length < 90) L.kopf("schief");
      else if (Math.random() < .5) L.kopf(Math.random() < .5 ? "mhm" : "schief");
    }, 350);
    if (/\?["“”]?$/.test(t) && t.length >= 90) spaeter(() => L.kopf("schief"), Math.min(14000, t.length * 62));   // die Frage kommt am Ende
  };
  api.hoert = (text) => {
    const t = String(text || "").toLowerCase();
    if (/\b(danke|dankeschön|gut gemacht|du bist (so |echt |wirklich )?(toll|süß|cool|die beste|super|lieb|klasse))\b|hab dich lieb/.test(t)) spaeter(() => L.zustand("joy"), 100);
    else if (/\b(traurig|schlecht drauf|müde|kaputt|stress|genervt|krank|kein bock)\b/.test(t)) spaeter(() => L.kopf("schief"), 100);
    else spaeter(() => L.kopf("mhm"), 100);
  };
  setInterval(() => {   // kleine Regungen: nickt beim Zuhören, schaut sich in Ruhe um
    if (!steht() || document.hidden || deck) return;
    if (st === "listening") { if (L.pegel > .12 && Math.random() < .55) L.kopf("mhm"); }
    else if (wach && !redet() && st !== "thinking" && Math.random() < .3) { const z = Math.random(); if (z < .5) L.kopf("umher"); else if (z < .75) L.kopf("schief"); else if (z < .9) L.hut(); else L.zustand("wave"); }
  }, 3500);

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
    const ms = n - zuletzt, ruhe = st === "idle" || st === "ended", takt = !ruhe ? 13 : !wach ? 48 : L.art === "idle" && !L.kopfart && L.da === 1 ? 30 : 13;
    if (ms < takt) return;   // 60 Bilder reichen; schläft oder steht sie nur da, noch weniger (Akku)
    if (document.documentElement.classList.contains("wischt")) { zuletzt = n; return; }
    zuletzt = n; if (takt === 13) L.takt(ms); glatt += (Math.min(.05, ms / 1000) - glatt) * .25; L.zeichnen(glatt);   // Zeitschritt glätten, sonst zittert es
  }
  // Alle zwei Sekunden nachsehen: erster Auftritt des Tages, sonst ab und zu ein Blick um die Ecke
  let erst = true; naechst = performance.now() + 9000;
  setInterval(() => {
    if ((art === "aus" && wach) || kaputt || document.hidden || inGeste() || redet() || st === "thinking" || verdeckt() || performance.now() < 4000) return;
    if (document.body.classList.contains("tippt") || document.querySelector("input:focus, textarea:focus, .view.active#v-lage")) return;
    if (!L) { laden().catch(() => {}); return; }
    if (!wach) { if (!L.ziel && sichtbar()) auftritt("oben"); return; }
    if (erst) { erst = false; let heute = ""; try { heute = localStorage.getItem(TAG) || ""; } catch (e) {} const d = new Date().toDateString();
      if (heute !== d && sichtbar()) { try { localStorage.setItem(TAG, d); } catch (e) {} auftritt("ganz", "wave"); bleibt(6500); return; }
      if (art === "immer" && sichtbar()) { auftritt("oben", "wave"); return; } }
    if (art === "immer" && !L.ziel && sichtbar()) { auftritt("oben"); return; }
    if (L.ziel || art === "immer" || performance.now() < naechst) return;
    auftritt(Math.random() < .5 ? "rechts" : "links"); bleibt(5200);
  }, 2000);
})();

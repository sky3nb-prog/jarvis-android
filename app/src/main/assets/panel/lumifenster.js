// Lumi über anderen Apps: sitzt auf der Leiste, solange ihr redet (Fenster: LumiFenster.kt). Dieselbe Figur wie in der App.
(function () {
  "use strict";
  const B = window.Fenster, c = document.getElementById("c"); let L = null, st = "listening", da = false, zuletzt = 0, pegel = 0;
  const lies = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const skript = (u) => new Promise((ja, nein) => { const s = document.createElement("script"); s.src = u; s.onload = ja; s.onerror = nein; document.head.append(s); });
  function anziehen() { let t = null; try { t = JSON.parse(lies("vector_lumi_tracht") || "null"); } catch (e) {} if (!t || Date.now() - t[2] > 3 * 36e5) t = ["", ""]; const k = t[0] === "regen" ? "" : t[0]; L.kleid(k); L.anlass(t[0] === "regen" ? "" : t[1]); }
  function bild(n) { requestAnimationFrame(bild); if (!da && L.da <= 0) return; const ms = n - zuletzt; if (ms < 30) return; zuletzt = n; L.pegel = st === "speaking" ? pegel : 0; L.zeichnen(Math.min(.05, ms / 1000)); L.ring.visible = L.schein.visible = false; }
  const J = window.JL = {
    zustand(s) { st = s; if (!L) return; if (s === "speaking") L.kopf("nick"); else if (s === "thinking") L.kopf("schief"); else if (s === "listening") L.kopf("mhm"); },
    pegel(v) { pegel = v; },
    da(an) { da = an; if (!L) return; if (an) { anziehen(); L.zustand("sitzt"); } L.ziel = an ? 1 : 0; },
    tipp() { if (!L) return; L.hut(); L.kopf("schief"); }
  };
  (async () => {
    if (lies("vector_lumi") === "aus") { B.weg(); return; }
    try {
      await Promise.all([skript("../web/lumi3d.js"), skript("../web/lumi_daten.js")]);
      const l = await new window.Lumi3D(c).laden(window.LUMI_DATEN); window.LUMI_DATEN = null; l.guete = 1; l.leben = false; l.W = 0; l.ring.material.visible = l.schein.material.visible = false; L = l; J.da(da); requestAnimationFrame(bild); B.fertig();
    } catch (e) { B.weg(); }
  })();
})();

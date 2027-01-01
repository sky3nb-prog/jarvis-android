// TimeTree-Farben: Der PC schickt, welche Farben es im Kalender gibt (pc_timetree.py), hier trägt man ein, wofür sie stehen (TimeTree.kt).
(function () {
  "use strict";
  const A = window.Android, $ = (i) => document.getElementById(i), L = $("tt-liste"); if (!L) return; const el = (t, k, x) => { const e = document.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; return e; };
  function malen() {
    let d = {}; try { d = JSON.parse(A.ttFarben()) || {}; } catch (e) {} const l = d.farben || []; if (L.contains(document.activeElement)) return; L.textContent = "";
    for (const f of l) { const z = el("div", "tt-z"), p = el("i"), r = el("div"), i = el("input"); p.style.background = f.c || "#888"; i.type = "text"; i.value = f.b || ""; i.maxLength = 40; i.placeholder = "Steht für …"; i.setAttribute("aria-label", "Bedeutung von " + f.n); i.addEventListener("change", () => { try { A.ttBedeutung(f.k, i.value.trim()); } catch (e) {} });
      r.append(el("b", "", f.n), el("small", "", (f.bsp || []).length ? "Zum Beispiel: " + f.bsp.join(", ") : "Gerade kein Termin in dieser Farbe"), i); z.append(p, r); L.append(z); }
    $("tt-stand").textContent = l.length ? "Du kannst es auch sagen: „Grün bedeutet im Kalender Mama“." : "Noch keine Farben da. Sie kommen vom PC, sobald Lumi dort läuft und TimeTree abgeglichen hat. Das dauert nach dem Start ein paar Minuten.";
  }
  malen(); const s = $("sec-tt"); if (s) s.addEventListener("click", (e) => { if (e.target.closest("h3")) malen(); }); window.JTTFarben = { malen };
})();

// TimeTree-Farben: Der PC schickt, welche Farben es im Kalender gibt (pc_timetree.py), hier trägt man ein, wofür sie stehen (TimeTree.kt).
(function () {
  "use strict";
  const A = window.Android; let G, arbeitet = false; const $ = (i) => document.getElementById(i), L = $("tt-liste"); if (!L) return; const el = (t, k, x) => { const e = document.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; return e; };
  function malen() {
    let d = {}; try { d = JSON.parse(A.ttFarben()) || {}; } catch (e) {} const l = d.farben || []; if (L.contains(document.activeElement)) { google(d); return; } L.textContent = "";
    for (const f of l) { const z = el("div", "tt-z"), p = el("i"), r = el("div"), i = el("input"); p.style.background = f.c || "#888"; i.type = "text"; i.value = f.b || ""; i.maxLength = 40; i.placeholder = f.tn ? f.tn + " (aus TimeTree)" : "Steht für …"; i.setAttribute("aria-label", "Bedeutung von " + f.n); i.addEventListener("change", () => { try { A.ttBedeutung(f.k, i.value.trim()); } catch (e) {} });
      r.append(el("b", "", f.n), el("small", "", (f.bsp || []).length ? "Zum Beispiel: " + f.bsp.join(", ") : "Gerade kein Termin in dieser Farbe"), i); z.append(p, r); L.append(z); }
    google(d);
    $("tt-stand").textContent = l.length ? "Du kannst es auch sagen: „Grün bedeutet im Kalender Mama“." : "Noch keine Farben da. Sie kommen vom PC, sobald Lumi dort läuft und TimeTree abgeglichen hat. Das dauert nach dem Start ein paar Minuten.";
  }
  // Google Kalender: beim ersten Mal von selbst (TimeTree.kt), danach per Knopf
  G = $("tt-google");
  function google(d) { G.textContent = ""; if (!(d.farben || []).length) return; const z = el("div", "srow"), t = el("div", "", "Google Kalender einfärben"), b = el("div", "sbtn", arbeitet ? "Färbt …" : d.gefaerbt ? "Nochmal" : "Jetzt"); t.append(el("small", "", d.gefaerbt ? "Erledigt. Neue Termine bekommen ihre Farbe von selbst." : "Passiert beim ersten Eintragen nach etwa 40 Sekunden von selbst. Deine eigenen Google-Termine bleiben, wie sie sind."));
    b.addEventListener("click", () => { if (arbeitet) return; arbeitet = true; google(d); try { A.ttFaerben(false); } catch (e) { arbeitet = false; } }); z.append(t, b); G.append(z); if (d.gefaerbt && d.rest) G.append(el("div", "note", "Ohne Farbe geblieben. " + d.rest));
    if (d.gefaerbt) { const y = el("div", "srow"), w = el("div", "sbtn", "Zurücksetzen"); y.append(el("div", "", "Farben wieder wegnehmen"), w); w.addEventListener("click", () => { if (arbeitet) return; arbeitet = true; google(d); try { A.ttFaerben(true); } catch (e) { arbeitet = false; } }); G.append(y); } }
  malen(); const s = $("sec-tt"); if (s) s.addEventListener("click", (e) => { if (e.target.closest("h3")) malen(); }); window.JTTFarben = { malen, fertig(t) { arbeitet = false; malen(); if (t) $("tt-stand").textContent = t; } };
})();

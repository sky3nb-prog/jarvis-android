// Herz im Musikscreen: Song zu den Favoriten hinzufügen oder entfernen. Zuerst in der Musik-App selbst (MusikPhone.herzSetzen),
// dazu eine eigene Liste auf dem Handy (Liste → Favoriten). Lange drücken zeigt, was die Musik-App an Knöpfen anbietet.
(function () {
  "use strict";
  const M = window.JMusikScreen, A = window.Android, H = document.getElementById("ms-herz"); if (!M || !H) return;
  const key = (s) => (s && s.titel ? s.titel + "|" + (s.kuenstler || "") : ""); let L = [], ruhe = 0, song = "", pruef = 0, lang = 0, war = false;
  try { L = JSON.parse(localStorage.getItem("vector_musik_herz") || "[]"); } catch (e) {}
  const merk = () => { try { localStorage.setItem("vector_musik_herz", JSON.stringify(L.slice(0, 2000))); } catch (e) {} if (window.JMusikMehr) window.JMusikMehr.herzNeu(); };
  const drin = (k) => L.some((x) => key(x) === k);
  const raus = (s) => { const k = key(s); L = L.filter((x) => key(x) !== k); merk(); };
  function rein(s) { const k = key(s); if (drin(k)) return; const n = { titel: s.titel, kuenstler: s.kuenstler || "", dauer: Math.round(s.dauer || 0) || undefined }; L.unshift(n); merk(); M.sucheDz(n).then((t) => { if (t && drin(k)) { n.id = t.id; n.ico = t.album && (t.album.cover_small || t.album.cover_medium) || ""; merk(); } }); }
  function mal(an) { H.classList.toggle("an", an); H.setAttribute("aria-pressed", String(an)); H.setAttribute("aria-label", an ? "Aus den Favoriten entfernen" : "Zu Favoriten hinzufügen"); }
  function stand(s) { const k = s && !s.leer ? key(s) : ""; if (k !== song) { song = k; ruhe = 0; clearTimeout(pruef); } if (!k || performance.now() < ruhe) return; mal(s.herz === 1 || (s.herz !== 0 && drin(k))); }   // sagt die App nichts, gilt die eigene Liste
  function tipp() {
    const s = M.stand(), k = key(s); if (s.leer || !k) return; const an = !H.classList.contains("an"); mal(an); H.classList.remove("pop"); void H.offsetWidth; H.classList.add("pop"); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {}
    ruhe = performance.now() + 2600; if (an) rein(s); else raus(s); const app = s.app || "Die Musik-App"; let r = "nein"; try { r = A.musikHerz(s.titel, an) || "nein"; } catch (e) {}
    if (r === "ok" || r === "schon") { M.toast(an ? "Zu deinen Favoriten hinzugefügt." : "Aus deinen Favoriten entfernt."); clearTimeout(pruef); if (r === "ok") pruef = setTimeout(() => { const n = M.stand(); if (key(n) === k && n.herz === (an ? 0 : 1)) M.toast(app + " hat das nicht übernommen. Bei mir ist es gespeichert."); }, 2700); }
    else M.toast((an ? "Bei mir gemerkt (Liste → Favoriten). " : "Bei mir entfernt. ") + app + " lässt mich dort nicht ran.");
  }
  H.addEventListener("pointerdown", () => { war = false; clearTimeout(lang); lang = setTimeout(() => { war = true; let t = ""; try { t = A.musikHerzInfo(); } catch (e) {} M.toast(t || "Keine Angaben."); }, 900); });
  for (const e of ["pointerup", "pointercancel", "pointerleave"]) H.addEventListener(e, () => clearTimeout(lang)); H.addEventListener("contextmenu", (e) => e.preventDefault());
  H.addEventListener("click", () => { if (!war) tipp(); });
  window.JMusikHerz = { stand, raus, liste: () => L };
})();

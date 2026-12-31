// Herz im Musikscreen: Song zu den Favoriten hinzufügen oder entfernen. Zuerst in der Musik-App selbst (MusikPhone.herzSetzen),
// dazu eine eigene Liste auf dem Handy (Liste → Favoriten). Lange drücken zeigt, was die Musik-App an Knöpfen anbietet.
(function () {
  "use strict";
  const M = window.JMusikScreen, A = window.Android, H = document.getElementById("ms-herz"); if (!M || !H) return;
  const key = (s) => (s && s.titel ? s.titel + "|" + (s.kuenstler || "") : ""); let L = [], ruhe = 0, song = "", lang = 0, war = false;
  try { L = JSON.parse(localStorage.getItem("vector_musik_herz") || "[]"); } catch (e) {}
  const merk = () => { try { localStorage.setItem("vector_musik_herz", JSON.stringify(L.slice(0, 2000))); } catch (e) {} if (window.JMusikMehr) window.JMusikMehr.herzNeu(); };
  const drin = (k) => L.some((x) => key(x) === k);
  const raus = (s) => { const k = key(s); L = L.filter((x) => key(x) !== k); merk(); };
  function rein(s) { const k = key(s); if (drin(k)) return; const n = { titel: s.titel, kuenstler: s.kuenstler || "", dauer: Math.round(s.dauer || 0) || undefined }; L.unshift(n); merk(); M.sucheDz(n).then((t) => { if (t && drin(k)) { n.id = t.id; n.ico = t.album && (t.album.cover_small || t.album.cover_medium) || ""; merk(); } }); }
  function mal(an) { H.classList.toggle("an", an); H.setAttribute("aria-pressed", String(an)); H.setAttribute("aria-label", an ? "Aus den Favoriten entfernen" : "Zu Favoriten hinzufügen"); }
  function stand(s) { const k = s && !s.leer ? key(s) : ""; if (k !== song) { song = k; ruhe = 0; } if (!k || performance.now() < ruhe) return; mal(s.herz === 1 || (s.herz !== 0 && drin(k))); }   // sagt die App nichts, gilt die eigene Liste
  // Zweimal tippen heißt: raus und wieder rein, dann steht der Song oben. Deezer braucht dafür beide Schritte, darum wartet jeder, bis der davor angekommen ist.
  let schritte = [], laeuft = false; const pause = (ms) => new Promise((r) => setTimeout(r, ms)), lies = () => { try { return JSON.parse(A.musikStand()); } catch (e) { return {}; } };
  async function abarbeiten() {
    if (laeuft) return; laeuft = true;
    while (schritte.length) {
      const { s, k, an } = schritte.shift(), app = s.app || "Die Musik-App", letzter = () => !schritte.length; let r = "nein"; try { r = A.musikHerz(s.titel, an) || "nein"; } catch (e) {}
      if (r === "ok") { let da = false; for (let i = 0; i < 14 && !da; i++) { await pause(200); const n = lies(); if (key(n) !== k) { da = true; break; } da = n.herz === (an ? 1 : 0); } await pause(250); if (letzter()) M.toast(!da ? app + " hat das nicht übernommen. Bei mir ist es gespeichert." : an ? "In deinen Favoriten, ganz oben." : "Aus deinen Favoriten entfernt."); }
      else if (letzter()) M.toast(r === "schon" ? (an ? "Ist schon in deinen Favoriten." : "Aus deinen Favoriten entfernt.") : (an ? "Bei mir gemerkt (Liste → Favoriten). " : "Bei mir entfernt. ") + app + " lässt mich dort nicht ran.");
    }
    laeuft = false; ruhe = performance.now() + 300;
  }
  function tipp() {
    const s = { ...M.stand() }, k = key(s); if (s.leer || !k) return; const an = !H.classList.contains("an"); mal(an); H.classList.remove("pop"); void H.offsetWidth; H.classList.add("pop"); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {}
    ruhe = performance.now() + 1e6; if (an) rein(s); else raus(s); schritte.push({ s, k, an }); abarbeiten();
  }
  H.addEventListener("pointerdown", () => { war = false; clearTimeout(lang); lang = setTimeout(() => { war = true; let t = ""; try { t = A.musikHerzInfo(); } catch (e) {} M.toast(t || "Keine Angaben."); }, 900); });
  for (const e of ["pointerup", "pointercancel", "pointerleave"]) H.addEventListener(e, () => clearTimeout(lang)); H.addEventListener("contextmenu", (e) => e.preventDefault());
  H.addEventListener("click", () => { if (!war) tipp(); });
  window.JMusikHerz = { stand, raus, liste: () => L };
})();

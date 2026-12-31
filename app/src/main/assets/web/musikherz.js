// Herz im Musikscreen: Song aus den Favoriten nehmen oder wieder reinlegen. Drückt den Favoriten-Knopf der Musik-App (MusikPhone.herzDruecken),
// dazu eine eigene Liste auf dem Handy (Liste → Favoriten).
// Ob ein Song schon Favorit ist, sagt die App nicht direkt, nur wie ihr Knopf gerade aussieht (herzSig). Was welches Aussehen heißt:
//   1. was der Nutzer selbst gesagt hat (Herz lange drücken → Ja/Nein)
//   2. sonst: Er hört fast nur Favoriten, also ist das Aussehen, das bei den meisten Songs da ist, „Favorit“ (nur Ausgabe privat)
//   3. sonst der Name des Knopfs (herz 1/0)
// Ändert sich der Knopf beim Drücken gar nicht, merkt sie sich selbst, welche Songs draußen sind.
(function () {
  "use strict";
  const M = window.JMusikScreen, A = window.Android, H = document.getElementById("ms-herz"), S = document.getElementById("mscreen"); if (!M || !H) return;
  const key = (s) => (s && s.titel ? s.titel + "|" + (s.kuenstler || "") : ""), lade = (n, l) => { try { return JSON.parse(localStorage.getItem(n)) || l; } catch (e) { return l; } }, leg = (n, w) => { try { localStorage.setItem(n, JSON.stringify(w)); } catch (e) {} };
  let L = lade("vector_musik_herz", []), W = lade("vector_musik_herzwissen", {}), ruhe = 0, song = "", lang = 0, war = false;
  W.sagt = W.sagt || {}; W.tipp = W.tipp || {}; W.songs = W.songs || {}; W.aus = W.aus || []; const wissen = () => leg("vector_musik_herzwissen", W);
  const merk = () => { leg("vector_musik_herz", L.slice(0, 2000)); if (window.JMusikMehr) window.JMusikMehr.herzNeu(); };
  const drin = (k) => L.some((x) => key(x) === k), raus = (s) => { const k = key(s); L = L.filter((x) => key(x) !== k); merk(); };
  function rein(s) { const k = key(s); if (drin(k)) return; const n = { titel: s.titel, kuenstler: s.kuenstler || "", dauer: Math.round(s.dauer || 0) || undefined }; L.unshift(n); merk(); M.sucheDz(n).then((t) => { if (t && drin(k)) { n.id = t.id; n.ico = t.album && (t.album.cover_small || t.album.cover_medium) || ""; merk(); } }); }

  /** Zählt mit, bei welchen Songs der Knopf wie aussieht. Selbst angetippte Songs zählen nicht. */
  function lerne(s, k) { const g = s.herzSig; if (!g || W.stumm || (W.finger || []).includes(k)) return; const l = W.songs[g] = W.songs[g] || []; if (l.includes(k)) return; for (const n in W.songs) W.songs[n] = W.songs[n].filter((x) => x !== k); W.songs[g].push(k); if (W.songs[g].length > 60) W.songs[g].shift(); wissen(); }
  function favorit(s, k) {
    const g = s.herzSig, eigen = () => (s.liebt ? !W.aus.includes(k) : drin(k)); if (!g || W.stumm) return eigen();
    const aus = (o) => { if (g in o) return o[g]; const v = Object.values(o); return v.length === 1 ? !v[0] : undefined; };   // eins ist geklärt, das andere ist das Gegenteil
    let a = aus(W.sagt); if (a !== undefined) return a;
    const n = (x) => (W.songs[x] || []).length, alle = Object.keys(W.songs).map(n), m = Math.max(0, ...alle), mehrheit = () => n(g) >= m && (n(g) > 0 || m === 0);
    if (s.liebt && alle.reduce((x, y) => x + y, 0) >= 3) return mehrheit();   // ab drei Songs ist die Mehrheit sicherer als ein einzelner Tipp
    a = aus(W.tipp); if (a !== undefined) return a; if (s.liebt) return mehrheit();
    return s.herz === 1 || (s.herz !== 0 && drin(k));
  }
  function mal(an) { H.classList.toggle("an", an); H.setAttribute("aria-pressed", String(an)); H.setAttribute("aria-label", an ? "Aus den Favoriten entfernen" : "Zu Favoriten hinzufügen"); }
  function stand(s) { const k = s && !s.leer ? key(s) : ""; if (k !== song) { song = k; if (!laeuft) ruhe = 0; else ruhe = performance.now() + 200; } if (!k) return; if (performance.now() < ruhe) return; lerne(s, k); mal(favorit(s, k)); }

  // Zweimal tippen heißt: raus und wieder rein, dann steht der Song oben. Deezer braucht dafür beide Schritte, darum wartet jeder, bis der davor angekommen ist.
  let schritte = [], laeuft = false; const pause = (ms) => new Promise((r) => setTimeout(r, ms)), lies = () => { try { return JSON.parse(A.musikStand()); } catch (e) { return {}; } };
  async function abarbeiten() {
    if (laeuft) return; laeuft = true;
    while (schritte.length) {
      const { s, k, an } = schritte.shift(), app = s.app || "Die Musik-App", letzter = () => !schritte.length, vor = lies().herzSig || ""; let ok = false; try { ok = A.musikHerz(s.titel, an); } catch (e) {}
      if (ok) {
        let neu = "", weg = false; for (let i = 0; i < (W.stumm ? 4 : 13) && !neu; i++) { await pause(200); const n = lies(); if (key(n) !== k) { weg = true; break; } if (n.herzSig && n.herzSig !== vor) neu = n.herzSig; }
        if (neu) { W.tipp = { [neu]: an, [vor]: !an }; W.stumm = false; wissen(); }   // der Knopf hat sich geändert: daran erkennt sie es ab jetzt
        else if (!weg && !W.stumm && !(vor in W.sagt) && !(vor in W.tipp)) { W.stumm = true; wissen(); }
        W.aus = W.aus.filter((x) => x !== k); if (!an) W.aus.push(k); if (W.aus.length > 800) W.aus.shift(); wissen(); await pause(250);
        if (letzter()) M.toast(an ? "Wieder in deinen Favoriten, ganz oben." : "Aus deinen Favoriten entfernt.");
      } else if (letzter()) M.toast((an ? "Bei mir gemerkt (Liste → Favoriten). " : "Bei mir entfernt. ") + app + " lässt mich dort nicht ran.");
      if (!ok) { W.aus = W.aus.filter((x) => x !== k); if (!an) W.aus.push(k); wissen(); }
    }
    laeuft = false; ruhe = performance.now() + 300;
  }
  function tipp() {
    const s = { ...M.stand() }, k = key(s); if (s.leer || !k) return; const an = !H.classList.contains("an"); mal(an); H.classList.remove("pop"); void H.offsetWidth; H.classList.add("pop"); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {}
    ruhe = performance.now() + 1e6; W.finger = (W.finger || []).filter((x) => x !== k).concat(k).slice(-200); for (const n in W.songs) W.songs[n] = W.songs[n].filter((x) => x !== k); if (an) rein(s); else raus(s); schritte.push({ s, k, an }); abarbeiten();
  }

  // Lange drücken: selbst sagen, ob der Song gerade Favorit ist. Darunter steht, was die Musik-App an Knöpfen anbietet.
  const el = (t, k, x, tu) => { const e = document.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; if (tu) e.addEventListener("click", tu); return e; };
  const F = el("div"); F.id = "ms-frage"; S.append(F); F.addEventListener("click", (e) => { if (e.target === F) F.classList.remove("on"); });
  function frage() {
    const s = { ...M.stand() }, k = key(s); if (s.leer || !k) return; let t = ""; try { t = A.musikHerzInfo(); } catch (e) {}
    const sag = (ja) => () => { if (s.herzSig) { W.sagt = { [s.herzSig]: ja }; W.stumm = false; } W.aus = W.aus.filter((x) => x !== k); if (!ja) W.aus.push(k); wissen(); if (ja) rein(s); else raus(s); ruhe = 0; mal(ja); F.classList.remove("on"); M.toast("Alles klar, gemerkt."); };
    F.textContent = ""; const o = el("div"), r = el("div", "r"); r.append(el("button", "ms-pille", "Nein", sag(false)), el("button", "ms-pille voll", "Ja", sag(true))); o.append(el("b", "", "Ist „" + s.titel + "“ gerade in deinen " + (s.app || "") + "-Favoriten?"), r, el("pre", "", t)); F.append(o); F.classList.add("on");
  }
  H.addEventListener("pointerdown", () => { war = false; clearTimeout(lang); lang = setTimeout(() => { war = true; frage(); }, 650); });
  for (const e of ["pointerup", "pointercancel", "pointerleave"]) H.addEventListener(e, () => clearTimeout(lang)); H.addEventListener("contextmenu", (e) => e.preventDefault());
  H.addEventListener("click", () => { if (!war) tipp(); });
  setTimeout(() => { if (!window.jarvis) return; const alt = window.jarvis.back; window.jarvis.back = function () { if (F.classList.contains("on")) { F.classList.remove("on"); return true; } return alt ? alt.call(window.jarvis) : false; }; }, 20);
  window.JMusikHerz = { stand, raus, liste: () => L };
})();

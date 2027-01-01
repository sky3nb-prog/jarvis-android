// Lumis Zettel in der App: Was morgens nicht erledigt war, hängt klein bei ihr, bis du es abhakst (Zettel.kt).
(function () {
  "use strict";
  const A = window.Android, V = document.getElementById("v-fokus"); if (!V) return; const el = (t, k, x, tu) => { const e = document.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; if (tu) e.addEventListener("click", tu); return e; };
  const K = el("button", "zt-klein"); K.setAttribute("aria-label", "Zettel von Lumi"); K.addEventListener("click", (e) => { e.stopPropagation(); auf(); }); V.append(K); const G = el("div"); G.id = "zt-gross"; G.addEventListener("click", (e) => { if (e.target === G) zu(); }); document.body.append(G); let l = [];
  function holen() { try { const q = JSON.parse(A.zettelStand()); l = Array.isArray(q) ? q : []; } catch (e) { l = []; } K.classList.toggle("da", l.length > 0); if (!l.length) { zu(); return; } K.textContent = ""; K.append(el("i"), el("span", "", l[l.length - 1].text)); if (l.length > 1) K.append(el("b", "", l.length)); if (G.classList.contains("on")) malen(); }
  function malen() { G.textContent = ""; const b = el("div", "zt-blatt"); b.append(el("i"), el("small", "", "Von Lumi")); for (const z of l) { const r = el("button", "zt-z", null, () => { r.classList.add("weg"); setTimeout(() => { try { A.zettelFertig(z.id); } catch (e) {} holen(); }, 420); }); r.append(el("u"), el("span", "", z.text)); b.append(r); } b.append(el("p", "", "Antippen, wenn es erledigt ist."), el("button", "zt-zu", "Später", zu)); G.append(b); }
  function auf() { malen(); G.classList.add("on"); } function zu() { if (!G.classList.contains("on")) return false; G.classList.remove("on"); return true; }
  holen(); document.addEventListener("visibilitychange", () => { if (!document.hidden) holen(); }); setInterval(() => { if (!document.hidden) holen(); }, 60000);
  setTimeout(() => { if (!window.jarvis) return; const alt = window.jarvis.back; window.jarvis.back = function () { return zu() || (alt ? alt.call(window.jarvis) : false); }; }, 14);
  window.JZettel = { holen, auf };
})();

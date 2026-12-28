// Glas-Look für alle Vector-Apps (Handy, Lern-App, PC – überall dieselbe Datei). Früh geladen, damit beim Start nichts umspringt.
//   JGlas.an() / JGlas.setze(true|false)
(function () {
  const an = () => { try { return localStorage.getItem("glas") !== "0"; } catch (e) { return true; } };
  const male = () => { document.documentElement.classList.toggle("glas", an()); alle(); };
  const L = [];   // Leisten mit gleitender Linse: der aktive Punkt gleitet, statt umzuspringen
  function leiste(box, wahl) {
    const l = document.createElement("g-linse"); l.className = "g-linse"; box.classList.add("g-leiste"); box.prepend(l);
    let da = false;
    const hin = () => {
      const e = box.querySelector(wahl); if (!e || !e.offsetWidth) { l.classList.remove("da"); da = false; return; }
      l.classList.toggle("los", da);   // beim ersten Mal ohne Anlauf
      l.style.width = e.offsetWidth + "px"; l.style.height = e.offsetHeight + "px"; l.style.transform = `translate3d(${e.offsetLeft}px,${e.offsetTop}px,0)`;
      l.classList.add("da"); if (!da) { void l.offsetWidth; da = true; }
    };
    new MutationObserver((m) => { if (m.some((x) => x.target !== l && x.target !== box)) hin(); }).observe(box, { subtree: true, attributes: true, attributeFilter: ["class"] });
    if (window.ResizeObserver) new ResizeObserver(() => { da = false; hin(); }).observe(box);
    L.push(hin); hin();
  }
  function alle() { L.forEach((f) => f()); }
  // Beim Scrollen machen Zierbewegungen Pause (html.rollt, glas.css), damit die Liste am Finger klebt
  let rollT = 0; const ruhe = () => { JGlas.rollt = false; document.documentElement.classList.remove("rollt"); };
  addEventListener("scroll", () => { clearTimeout(rollT); rollT = setTimeout(ruhe, 160); if (!JGlas.rollt) { JGlas.rollt = true; document.documentElement.classList.add("rollt"); } }, { passive: true, capture: true });
  window.JGlas = { rollt: false, an, setze(v) { try { localStorage.setItem("glas", v ? "1" : "0"); } catch (e) {} male(); } };
  male();
  addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("nav:not(.pnav)").forEach((b) => leiste(b, ".tab.on"));
    document.querySelectorAll(".pnav").forEach((b) => leiste(b, "div.on"));
    document.querySelectorAll(".seg, .modes, .wseg").forEach((b) => leiste(b, "span.on"));
  });
})();

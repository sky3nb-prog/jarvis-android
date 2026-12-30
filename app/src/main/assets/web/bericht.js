// Eine Meldung lange gedrückt halten: Menü mit Öffnen, Vorlesen, Im Browser öffnen, Schließen.
// „Öffnen“ zeigt den ganzen Bericht und lädt im Hintergrund den vollständigen Artikel nach.
//   JBericht.menu(p)  p = {titel, art, ort, text, warum, link, quelle, farbe}
(function () {
  const A = window.Android || {};
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const abs = (t) => String(t || "").split(/\n{1,}/).filter((x) => x.trim()).map((x) => `<p>${esc(x.trim())}</p>`).join("");

  const css = document.createElement("style");
  css.textContent = `
#br-ov{position:fixed;inset:0;z-index:9100;background:rgba(2,6,8,.86);display:none;align-items:flex-end;justify-content:center}
#br-ov.on{display:flex}
#br-ov .br-sheet{--c:hsl(var(--ton,333) 88% 80%);width:100%;max-width:560px;max-height:92vh;display:flex;flex-direction:column;
 background:linear-gradient(hsl(calc(var(--tonT,264) - 13) 50% 7%),#05090c 45%);border:1px solid color-mix(in srgb,var(--c) 45%,transparent);border-bottom:0;
 border-radius:24px 24px 0 0;color:hsl(calc(var(--tonH,300) + 5) 48% 87%);animation:br-auf .18s ease-out}
@keyframes br-auf{from{transform:translateY(26px);opacity:.4}to{transform:none;opacity:1}}
#br-ov .br-kopf{flex:0 0 auto;padding:16px 18px 10px;border-bottom:1px solid rgba(248,142,190,.12)}
#br-ov .br-art{font:700 10.5px/1 system-ui,sans-serif;letter-spacing:1.8px;color:var(--c)}
#br-ov .br-tt{font:600 18px/1.3 system-ui,sans-serif;color:hsl(calc(var(--tonH,300) - 3) 56% 96%);margin-top:7px;overflow-wrap:anywhere}
#br-ov .br-q{font-size:12.5px;color:hsl(var(--tonH,300) 18% 52%);margin-top:6px;overflow-wrap:anywhere}
#br-ov .br-inhalt{flex:1;min-height:0;overflow-y:auto;padding:2px 18px 6px;-webkit-overflow-scrolling:touch}
#br-ov .br-warum{margin:12px 0 0;padding:10px 12px;border-radius:12px;background:rgba(244,75,151,.14);
 border-left:3px solid var(--c);font-size:13.5px;line-height:1.45;color:hsl(calc(var(--ton,333) + 5) 60% 80%)}
#br-ov .br-text p{font-size:15.5px;line-height:1.62;color:hsl(calc(var(--tonH,300) + 1) 28% 88%);margin:13px 0;overflow-wrap:anywhere}
#br-ov .br-lad{display:flex;align-items:center;gap:10px;margin:14px 0;font-size:13px;color:hsl(var(--tonH,300) 18% 52%)}
#br-ov .br-ring{width:17px;height:17px;border-radius:50%;border:2px solid rgba(244,75,151,.3);border-top-color:hsl(calc(var(--ton2,185) - 1) 79% 72%);animation:br-dreh .9s linear infinite;flex:0 0 17px}
@keyframes br-dreh{to{transform:rotate(360deg)}}
#br-ov .br-hinweis{margin:14px 0;padding:11px 13px;border-radius:12px;border:1px dashed hsl(calc(var(--ton,333) - 2) 60% 34%);font-size:13.5px;line-height:1.5;color:hsl(var(--tonH,300) 25% 63%)}
#br-ov .br-fuss{flex:0 0 auto;display:flex;gap:8px;padding:10px 14px calc(14px + env(safe-area-inset-bottom));border-top:1px solid rgba(248,142,190,.12)}
#br-ov .br-b{flex:1;padding:13px 6px;border-radius:14px;border:1px solid hsl(var(--tonH,300) 25% 23%);background:#170e24;text-align:center;
 font:600 14px/1.2 system-ui,sans-serif;color:hsl(var(--ton,333) 60% 79%);cursor:pointer;user-select:none}
#br-ov .br-b.pri{border-color:hsl(calc(var(--ton2,185) - 1) 79% 72%);color:hsl(calc(var(--ton2,185) - 1) 79% 72%)}
#br-ov .br-b.an{background:hsl(var(--tonT,264) 50% 10%)}
/* Menü */
#br-ov .br-menu{padding:6px 14px calc(14px + env(safe-area-inset-bottom))}
#br-ov .br-m{display:flex;align-items:center;gap:13px;padding:15px 14px;border-radius:15px;margin-top:8px;
 border:1px solid hsl(calc(var(--tonT,264) + 2) 23% 21%);background:#160d24;cursor:pointer}
#br-ov .br-m i{font-style:normal;font-size:20px;line-height:1;flex:0 0 24px;text-align:center}
#br-ov .br-m b{font:600 15.5px/1.2 system-ui,sans-serif;color:hsl(calc(var(--tonH,300) + 5) 48% 87%)}
#br-ov .br-m small{display:block;margin-top:2px;font-size:12.5px;color:hsl(var(--tonH,300) 18% 52%)}
#br-ov .br-m.zu b{color:#a68cac}`;
  document.head.appendChild(css);

  const ov = document.createElement("div");
  ov.id = "br-ov";
  ov.innerHTML = `<div class="br-sheet" id="br-sheet"></div>`;
  document.body.appendChild(ov);
  ov.addEventListener("click", (e) => { if (e.target === ov) zu(); });

  let P = null, geladen = null, lesend = false;
  const zu = () => { ov.classList.remove("on"); try { A.readStop && A.readStop(); } catch (e) {} lesend = false; };
  const sheet = () => document.getElementById("br-sheet");

  function kopf() {
    return `<div class="br-kopf">
      <div class="br-art">${esc([(P.art || "MELDUNG").toUpperCase(), (P.ort || "").toUpperCase()].filter(Boolean).join(" · "))}</div>
      <div class="br-tt">${esc(P.titel || "")}</div>
      ${P.quelle ? `<div class="br-q">${esc(P.quelle)}</div>` : ""}</div>`;
  }

  /** Schritt 1: das Menü nach dem langen Drücken. */
  function menu(p) {
    P = p || {}; geladen = null;
    sheet().style.setProperty("--c", P.farbe || "#f99fc7");
    sheet().innerHTML = kopf() + `<div class="br-menu">
      <div class="br-m" data-a="auf"><i>📄</i><div><b>Öffnen</b><small>Ganzer Bericht, mit vollem Artikel</small></div></div>
      <div class="br-m" data-a="vor"><i>🔊</i><div><b>Vorlesen</b><small>Vector liest dir die Meldung vor</small></div></div>
      ${P.link ? `<div class="br-m" data-a="web"><i>🌐</i><div><b>Im Browser öffnen</b><small>Beim Anbieter weiterlesen</small></div></div>` : ""}
      <div class="br-m zu" data-a="zu"><i>✕</i><div><b>Schließen</b></div></div></div>`;
    sheet().querySelectorAll("[data-a]").forEach((e) => e.addEventListener("click", () => {
      const a = e.dataset.a;
      if (a === "zu") return zu();
      if (a === "web") { try { A.openUrl(P.link); } catch (x) {} return zu(); }
      if (a === "vor") { vorlesen(P.text || ""); return zu(); }
      auf();
    }));
    ov.classList.add("on");
  }

  /** Schritt 2: der ganze Bericht – erst die Zusammenfassung, dann der nachgeladene Artikel. */
  function auf() {
    sheet().innerHTML = kopf() +
      `<div class="br-inhalt">
        ${P.warum ? `<div class="br-warum">${esc(P.warum)}</div>` : ""}
        <div class="br-text" id="br-text">${abs(P.text) || "<p>Zu dieser Meldung habe ich keinen Text.</p>"}</div>
        <div id="br-mehr">${P.link ? `<div class="br-lad"><div class="br-ring"></div><div>Ich hole den ganzen Artikel …</div></div>` : ""}</div>
      </div>
      <div class="br-fuss">
        <div class="br-b pri" id="br-vor">🔊 Vorlesen</div>
        ${P.link ? `<div class="br-b" id="br-web">🌐 Browser</div>` : ""}
        <div class="br-b" id="br-zu">Schließen</div></div>`;
    document.getElementById("br-zu").addEventListener("click", zu);
    const wb = document.getElementById("br-web");
    if (wb) wb.addEventListener("click", () => { try { A.openUrl(geladen && geladen.url || P.link); } catch (x) {} });
    document.getElementById("br-vor").addEventListener("click", () => {
      if (lesend) { try { A.readStop(); } catch (x) {} lesend = false; document.getElementById("br-vor").classList.remove("an"); document.getElementById("br-vor").textContent = "🔊 Vorlesen"; return; }
      vorlesen(geladen && geladen.ok ? geladen.text : (P.text || ""));
      document.getElementById("br-vor").classList.add("an");
      document.getElementById("br-vor").textContent = "■ Stopp";
    });
    if (P.link) { try { A.lageArtikel(P.link); } catch (x) { fertig({ ok: false, text: "" }); } }
  }

  function fertig(d) {
    const mehr = document.getElementById("br-mehr"); if (!mehr) return;
    geladen = d;
    if (d && d.ok && d.text) {
      const kurz = (P.text || "").trim();
      document.getElementById("br-text").innerHTML =
        (kurz ? `<div class="br-warum">${esc(kurz)}</div>` : "") + abs(d.text);
      mehr.innerHTML = `<div class="br-hinweis">Ganzer Artikel von ${esc(d.quelle || "der Quelle")}. Oben steht Vectors Kurzfassung.</div>`;
    } else {
      mehr.innerHTML = `<div class="br-hinweis">${esc((d && d.text) || "Den ganzen Artikel konnte ich nicht laden.")}</div>`;
    }
  }

  function vorlesen(t) {
    const stck = String(t || "").replace(/([.!?])\s+/g, "$1\u0001").split("\u0001").reduce((a, s) => {
      if (!a.length || (a[a.length - 1] + " " + s).length > 240) a.push(s); else a[a.length - 1] += " " + s;
      return a;
    }, []);
    const liste = [P.titel || "", ...stck].filter((x) => x && x.trim());
    lesend = true;
    try { A.readStart(JSON.stringify(liste.slice(0, 40))); } catch (x) { lesend = false; }
  }

  const prev = window.jarvis && window.jarvis.onEvent;
  if (window.jarvis) window.jarvis.onEvent = function (type, data) {
    if (type === "lage_artikel") { fertig(typeof data === "string" ? JSON.parse(data) : (data || {})); return; }
    if (type === "read_end" && lesend) {      // kein return: feed.js braucht das Ereignis auch noch
      lesend = false;
      const v = document.getElementById("br-vor");
      if (v) { v.classList.remove("an"); v.textContent = "🔊 Vorlesen"; }
    }
    return prev && prev.call(window.jarvis, type, data);
  };

  window.JBericht = { menu, zeig: (p) => { menu(p); auf(); }, zu };
})();

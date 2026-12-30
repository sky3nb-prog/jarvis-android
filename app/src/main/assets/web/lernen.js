// Lernen: Blatt abfotografieren -> Vector macht Lernkarten -> abfragen in drei Spielarten.
//   JLernen.open({fach, ziel, stapel})  Vollbild-Abfrage
//   JLernen.mount(el)                   kleine Übersicht (Einstellungen -> Schule)
(function () {
  const A = window.Android || {};
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ART = { arbeit: "Arbeit", test: "Test" };
  const BEARB = { loesen: "gelöst", korrektur: "korrigiert" };
  const MT = (t) => (window.JMathe ? window.JMathe.text(t) : esc(t));   // Mathe schön: Brüche, Hochzahlen, Wurzeln
  const FIG = (f) => (f && window.JMathe ? window.JMathe.figur(f) : "");
  const dstr = (d) => { try { const [y, m, t] = d.split("-"); return t + "." + m + "."; } catch (e) { return d; } }
  const tage = (d) => { try { return Math.round((new Date(d + "T12:00") - new Date().setHours(12, 0, 0, 0)) / 864e5); } catch (e) { return null; } };

  const css = document.createElement("style");
  css.textContent = `
.ln-ov{position:fixed;inset:0;z-index:9998;display:none;flex-direction:column;overflow:hidden;
 background:radial-gradient(120% 55% at 50% -8%,hsl(var(--ton,333) 88% 28% / .55),transparent 70%),radial-gradient(80% 40% at 100% 100%,hsl(calc(var(--tonT,264) + 40) 50% 21% / .25),transparent 70%),hsl(calc(var(--tonT,264) - 4) 40% 2%)}
.ln-ov.on{display:flex}
.ln-hd{display:flex;align-items:center;gap:10px;padding:calc(14px + env(safe-area-inset-top)) 16px 10px;flex:0 0 auto}
.ln-hd .ln-ti{flex:1;min-width:0}
.ln-hd b{display:block;font:800 14px/1 system-ui,sans-serif;letter-spacing:.22em;color:hsl(calc(var(--ton2,185) - 1) 79% 72%);text-shadow:0 0 18px hsl(var(--ton,333) 88% 68% / .35);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ln-hd small{display:block;margin-top:5px;font-size:12px;color:hsl(var(--tonH,300) 25% 58%);letter-spacing:.02em}
.ln-hd small:empty{display:none}
#ln-set{font-size:16px}
.ln-x{all:unset;cursor:pointer;width:34px;height:34px;flex:0 0 34px;border-radius:50%;border:1px solid hsl(calc(var(--ton,333) - 1) 88% 28%);color:hsl(calc(var(--ton,333) - 5) 88% 72%);display:flex;align-items:center;justify-content:center;font-size:17px}
.ln-body{flex:1;min-height:0;overflow-y:auto;padding:0 16px 20px;-webkit-overflow-scrolling:touch}
.ln-foot{flex:0 0 auto;padding:10px 16px calc(14px + env(safe-area-inset-bottom));display:flex;gap:8px;position:relative;
 background:linear-gradient(transparent,hsl(calc(var(--tonT,264) - 4) 40% 2% / .92) 30%)}
.ln-foot::before{content:"";position:absolute;left:0;right:0;top:-22px;height:22px;background:linear-gradient(transparent,hsl(calc(var(--tonT,264) - 4) 40% 2% / .9));pointer-events:none}
.ln-foot:empty{display:none}
.ln-b{all:unset;box-sizing:border-box;cursor:pointer;flex:1;text-align:center;padding:14px 12px;border-radius:14px;font:600 15px/1.2 system-ui,sans-serif;color:hsl(var(--ton,333) 60% 79%);border:1px solid hsl(calc(var(--ton,333) - 1) 88% 28%);background:rgba(0,0,0,.3)}
.ln-b.ok{background:hsl(calc(var(--ton,333) + 1) 88% 63%);border-color:hsl(calc(var(--ton,333) + 1) 88% 63%);color:hsl(calc(var(--tonT,264) - 5) 50% 6%);font-weight:700}
.ln-b.gross{padding:17px 12px;font-size:16px}
.ln-b[disabled]{opacity:.4}
.ln-note{font-size:13px;line-height:1.45;color:hsl(var(--tonH,300) 25% 63%);margin:4px 0 12px}
.ln-h{display:flex;align-items:center;gap:10px;font:700 11.5px/1 system-ui,sans-serif;letter-spacing:.16em;color:hsl(calc(var(--ton,333) - 1) 88% 71%);margin:20px 0 10px}
.ln-h::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,hsl(var(--ton,333) 88% 66% / .35),transparent)}
/* Stapel-Liste */
.ln-st{all:unset;box-sizing:border-box;display:block;width:100%;cursor:pointer;margin-bottom:9px;padding:13px 14px;border-radius:16px;
 border:1px solid rgba(248,142,190,.18);background:linear-gradient(170deg,rgba(244,75,151,.16),rgba(0,0,0,.3));box-shadow:0 6px 18px rgba(0,0,0,.25);transition:transform .12s}
.ln-st:active,.ln-m:active{transform:scale(.98)}
.ln-st b{display:block;font:600 15px/1.25 system-ui,sans-serif;color:hsl(calc(var(--tonH,300) + 8) 56% 89%)}
.ln-st small{display:block;margin-top:3px;font-size:12.5px;color:hsl(var(--tonH,300) 25% 63%)}
.ln-st .ln-tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:7px}
.ln-tag{font:600 11px/1 system-ui;letter-spacing:.06em;padding:4px 8px;border-radius:999px;color:hsl(var(--ton,333) 88% 80%);background:rgba(244,75,151,.25)}
.ln-tag.warn{color:#ffd0a0;background:rgba(255,160,60,.22)}
.ln-tag.dran{color:hsl(calc(var(--tonT,264) - 5) 50% 6%);background:hsl(calc(var(--ton2,185) - 1) 79% 72%)}
.ln-leer{padding:26px 14px;text-align:center;color:hsl(var(--tonH,300) 23% 46%);font-size:14px;line-height:1.5;border:1px dashed hsl(calc(var(--ton,333) - 1) 88% 28%);border-radius:14px}
/* Kamera */
.ln-cam{position:relative;border-radius:16px;overflow:hidden;background:#000;aspect-ratio:3/4;max-height:52vh;margin:0 auto}
.ln-cam video{width:100%;height:100%;object-fit:cover;display:block}
.ln-shot{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);width:62px;height:62px;border-radius:50%;border:4px solid rgba(255,255,255,.85);background:rgba(255,255,255,.3);cursor:pointer}
.ln-quellen{display:flex;gap:8px;margin-top:10px}
.ln-quellen .ln-b{padding:11px 8px;font-size:14px;cursor:pointer}
.ln-seiten{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}
.ln-seite{position:relative;width:62px;height:82px;border-radius:9px;overflow:hidden;border:1px solid hsl(calc(var(--ton,333) - 1) 88% 28%)}
.ln-seite img{width:100%;height:100%;object-fit:cover}
.ln-seite span{position:absolute;top:2px;right:2px;width:19px;height:19px;border-radius:50%;background:rgba(0,0,0,.72);color:#ff8a6a;font:700 12px/19px system-ui;text-align:center;cursor:pointer}
/* Chips */
.ln-chips{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 2px}
.ln-chip{all:unset;cursor:pointer;padding:8px 12px;border-radius:999px;font-size:14px;color:hsl(var(--ton,333) 60% 79%);border:1px solid hsl(calc(var(--ton,333) - 1) 88% 28%)}
.ln-chip.on{color:hsl(calc(var(--tonT,264) - 5) 50% 6%);background:hsl(var(--ton,333) 88% 80%);border-color:hsl(var(--ton,333) 88% 80%);font-weight:600}
.ln-in{width:100%;box-sizing:border-box;font-size:16px;padding:12px 13px;border-radius:12px;border:1px solid hsl(calc(var(--ton,333) + 1) 88% 63%);background:rgba(0,0,0,.45);color:hsl(calc(var(--tonH,300) + 8) 56% 89%);outline:none}
/* Modus-Kacheln */
.ln-modi{display:flex;flex-direction:column;gap:10px;margin-top:4px}
.ln-m{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:13px;padding:16px 15px;border-radius:16px;
 border:1px solid rgba(248,142,190,.25);background:linear-gradient(160deg,rgba(244,75,151,.2),rgba(0,0,0,.3))}
.ln-m i{font-style:normal;font-size:27px;line-height:1;flex:0 0 32px;text-align:center}
.ln-m b{display:block;font:700 16px/1.2 system-ui,sans-serif;color:hsl(calc(var(--tonH,300) + 8) 56% 89%)}
.ln-m small{display:block;margin-top:3px;font-size:12.5px;color:hsl(var(--tonH,300) 25% 63%);line-height:1.35}
/* Abfrage */
.ln-bar{height:4px;border-radius:999px;background:rgba(244,75,151,.2);overflow:hidden;margin:2px 0 14px}
.ln-bar i{display:block;height:100%;background:hsl(calc(var(--ton2,185) - 1) 79% 72%);transition:width .3s}
.ln-frage{font:600 20px/1.35 system-ui,sans-serif;color:hsl(calc(var(--tonH,300) - 3) 56% 96%);margin:6px 0 16px;overflow-wrap:anywhere}
.ln-quiz{display:flex;flex-direction:column;gap:8px}
.ln-q{all:unset;box-sizing:border-box;cursor:pointer;padding:14px 14px;border-radius:13px;font-size:15.5px;line-height:1.35;color:hsl(calc(var(--tonH,300) + 8) 56% 89%);
 border:1px solid rgba(248,142,190,.2);background:rgba(0,0,0,.3);overflow-wrap:anywhere}
.ln-q.rich{border-color:hsl(calc(var(--ton2,185) - 1) 79% 72%);background:hsl(calc(var(--ton,333) - 1) 88% 78% / .17);color:hsl(calc(var(--tonH,300) - 3) 56% 96%)}
.ln-q.falsch{border-color:#ff8a6a;background:rgba(255,138,106,.15)}
.ln-q b{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:7px;margin-right:9px;
 background:rgba(244,75,151,.3);color:hsl(var(--ton,333) 88% 80%);font:700 12.5px/1 system-ui;vertical-align:1px}
.ln-q.rich b{background:hsl(calc(var(--ton2,185) - 1) 79% 72%);color:hsl(calc(var(--tonT,264) - 5) 50% 6%)}
.ln-q.falsch b{background:#ff8a6a;color:#2a0a06}
.ln-q[disabled]{cursor:default}
.ln-mic{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;margin:10px auto;
 width:124px;height:124px;border-radius:50%;border:2px solid hsl(calc(var(--ton,333) + 1) 88% 63%);color:hsl(var(--ton,333) 88% 80%);font:600 12px/1 system-ui;letter-spacing:.1em;background:hsl(calc(var(--ton,333) + 1) 88% 63% / .1)}
.ln-mic i{font-style:normal;font-size:34px}
.ln-mic.an{border-color:hsl(calc(var(--ton2,185) - 1) 79% 72%);color:hsl(calc(var(--ton2,185) - 1) 79% 72%);background:rgba(248,151,195,.14);animation:ln-puls 1.3s infinite}
@keyframes ln-puls{0%,100%{box-shadow:0 0 0 0 rgba(248,151,195,.45)}70%{box-shadow:0 0 0 18px hsl(calc(var(--ton,333) - 1) 88% 78% / 0)}}
.ln-gehoert{text-align:center;font-size:15px;color:hsl(calc(var(--tonH,300) + 8) 56% 89%);min-height:22px;margin:4px 0 2px;overflow-wrap:anywhere}
.ln-erg{margin-top:14px;padding:13px 14px;border-radius:13px;font-size:14.5px;line-height:1.45;overflow-wrap:anywhere}
.ln-erg.ja{border:1px solid hsl(calc(var(--ton2,185) - 1) 79% 72%);background:hsl(calc(var(--ton,333) - 1) 88% 78% / .12);color:hsl(calc(var(--tonH,300) - 2) 56% 92%)}
.ln-erg.nein{border:1px solid #ff8a6a;background:rgba(255,138,106,.12);color:#ffded3}
.ln-erg b{display:block;margin-bottom:4px;font-size:13px;letter-spacing:.1em}
.ln-lad{display:flex;flex-direction:column;align-items:center;gap:14px;padding:40px 10px;color:hsl(var(--tonH,300) 25% 63%);font-size:14.5px;text-align:center;line-height:1.5}
.ln-ring{width:42px;height:42px;border-radius:50%;border:3px solid rgba(244,75,151,.3);border-top-color:hsl(calc(var(--ton2,185) - 1) 79% 72%);animation:ln-dreh .9s linear infinite}
@keyframes ln-dreh{to{transform:rotate(360deg)}}
/* Aufgabenblatt: Lösungen bzw. Korrektur */
.ln-auf{margin-bottom:10px;padding:13px 14px;border-radius:15px;border:1px solid rgba(248,142,190,.16);background:rgba(0,0,0,.28)}
.ln-auf.ja{border-color:rgba(248,151,195,.45);background:rgba(248,151,195,.07)}
.ln-auf.nein{border-color:rgba(255,138,106,.5);background:rgba(255,138,106,.07)}
.ln-auf .nr{display:flex;align-items:center;gap:8px;font:700 12px/1 system-ui;letter-spacing:.1em;color:hsl(var(--tonH,300) 18% 52%)}
.ln-auf .nr b{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:22px;padding:0 6px;border-radius:7px;
 background:rgba(244,75,151,.25);color:hsl(var(--ton,333) 88% 80%);font-size:12.5px;letter-spacing:0}
.ln-auf.ja .nr b{background:rgba(248,151,195,.22);color:hsl(calc(var(--ton2,185) - 1) 79% 72%)}
.ln-auf.nein .nr b{background:rgba(255,138,106,.22);color:#ff8a6a}
.ln-auf .nr i{margin-left:auto;font-style:normal;font-size:13px;font-weight:700}
.ln-auf.ja .nr i{color:hsl(calc(var(--ton2,185) - 1) 79% 72%)}.ln-auf.nein .nr i{color:#ff8a6a}
.ln-auf .fr{font-size:14px;line-height:1.45;color:hsl(calc(var(--tonH,300) - 1) 24% 72%);margin:8px 0 0;overflow-wrap:anywhere}
.ln-auf .dein{font-size:14.5px;line-height:1.45;margin:9px 0 0;color:#ffcbb8;overflow-wrap:anywhere}
.ln-auf .dein s{color:hsl(var(--tonH,300) 8% 58%);text-decoration:none;font-size:12px;display:block;letter-spacing:.08em;margin-bottom:2px}
.ln-auf .loe{font-size:16.5px;line-height:1.45;font-weight:600;color:hsl(calc(var(--tonH,300) - 3) 56% 96%);margin:9px 0 0;overflow-wrap:anywhere}
.ln-auf .loe s{color:hsl(var(--tonH,300) 18% 52%);text-decoration:none;font-size:12px;font-weight:400;display:block;letter-spacing:.08em;margin-bottom:2px}
.ln-auf .weg{margin:10px 0 0;padding:10px 12px;border-radius:11px;background:rgba(244,75,151,.12);border-left:3px solid hsl(calc(var(--ton,333) + 1) 88% 63%);
 font-size:14px;line-height:1.55;color:hsl(calc(var(--ton,333) - 2) 60% 83%);white-space:pre-wrap;overflow-wrap:anywhere}
.ln-kopfz{display:flex;gap:7px;flex-wrap:wrap;margin:2px 0 14px}
.ln-ende{text-align:center;padding:26px 6px}
.ln-ende .gr{font:700 46px/1 system-ui;color:hsl(calc(var(--ton2,185) - 1) 79% 72%);font-variant-numeric:tabular-nums}
.ln-ende p{font-size:15px;color:hsl(var(--ton,333) 60% 79%);line-height:1.5;margin:12px 0 0}
.ln-liste{margin-top:18px;text-align:left}
.ln-li{padding:9px 0;border-bottom:1px solid rgba(248,142,190,.1);font-size:13.5px;line-height:1.4;color:hsl(var(--ton,333) 88% 83%)}
.ln-li:last-child{border-bottom:0}
.ln-li s{color:#ff8a6a;text-decoration:none}
.ln-li em{display:block;font-style:normal;color:hsl(calc(var(--ton2,185) - 1) 79% 72%);margin-top:2px}
.ln-frg{position:absolute;inset:0;z-index:5;background:rgba(3,8,6,.8);display:flex;align-items:center;justify-content:center;padding:18px}
.ln-frgbox{width:min(400px,100%);background:linear-gradient(180deg,hsl(calc(var(--tonT,264) - 3) 46% 9%),hsl(calc(var(--tonT,264) - 7) 48% 3%));border:1px solid rgba(248,142,190,.35);border-radius:18px;padding:18px}
.ln-fotos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.ln-fotos img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:10px;border:1px solid hsl(var(--ton,333) 88% 73% / .25);cursor:pointer}
.ln-gross{position:absolute;inset:0;z-index:6;background:rgba(0,0,0,.94);display:flex;align-items:center;justify-content:center;padding:14px}
.ln-gross img{max-width:100%;max-height:100%;object-fit:contain;border-radius:8px}
.ln-gross span{position:absolute;top:14px;right:16px;color:#fff;font-size:22px}
.ln-frgt{font-size:15.5px;line-height:1.45;color:hsl(calc(var(--tonH,300) + 8) 56% 89%);overflow-wrap:anywhere}`;
  document.head.appendChild(css);

  // --- Ereignisse vom Handy -------------------------------------------------------------------
  const warte = {};
  const einmal = (typ) => new Promise((f) => { (warte[typ] = warte[typ] || []).push(f); });
  { const prev = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, data) {
      if (warte[type] && warte[type].length) { const l = warte[type]; warte[type] = []; l.forEach((f) => f(data || {})); return; }
      if (type === "lern_los") { open(data || {}); return; }
      if (type === "lern_bild") { if (data && data.b && bilder.length < 8) { bilder.push(data.b); seiten(); } return; }
      if (type === "lern_galerie") { galerieFertig(data || {}); return; }
      return prev && prev.call(window.jarvis, type, data);
    }; }

  // --- Gerüst ---------------------------------------------------------------------------------
  const ov = document.createElement("div");
  ov.className = "ln-ov";
  ov.innerHTML = `<div class="ln-hd"><button class="ln-x" id="ln-zur">‹</button><div class="ln-ti"><b id="ln-tt">LERNEN</b><small id="ln-sub"></small></div><button class="ln-x" id="ln-set" aria-label="Einstellungen">⚙</button><button class="ln-x" id="ln-x">✕</button></div>
    <div class="ln-body" id="ln-body"></div><div class="ln-foot" id="ln-foot"></div>`;
  document.body.appendChild(ov);
  const $b = () => document.getElementById("ln-body");
  const $f = () => document.getElementById("ln-foot");
  const titel = (t) => { document.getElementById("ln-tt").textContent = t; };
  let zurueck = null;
  document.getElementById("ln-x").addEventListener("click", () => close());
  document.getElementById("ln-zur").addEventListener("click", () => { if (zurueck) zurueck(); else close(); });

  /** Eigene Rückfrage – confirm() ist im WebView nicht verlässlich. */
  function frag(text, jaText, dann) {
    const d = document.createElement("div");
    d.className = "ln-frg";
    d.innerHTML = `<div class="ln-frgbox"><div class="ln-frgt">${esc(text)}</div>
      <div style="display:flex;gap:8px;margin-top:14px"><button class="ln-b" data-n>Abbrechen</button><button class="ln-b ok" data-j>${esc(jaText)}</button></div></div>`;
    ov.appendChild(d);
    const weg = () => d.remove();
    d.querySelector("[data-n]").addEventListener("click", weg);
    d.querySelector("[data-j]").addEventListener("click", () => { weg(); dann(); });
  }

  function zeig(t, html, foot, back) {
    titel(t); $b().innerHTML = html; $f().innerHTML = foot || ""; zurueck = back || null;
    document.getElementById("ln-zur").style.visibility = back ? "" : "hidden";
    // Auf der Übersicht: Datum + Zahnrad; in Unterseiten ruhiger Kopf
    document.getElementById("ln-set").style.display = back ? "none" : "";
    document.getElementById("ln-zur").style.display = back ? "" : (window.LERNAPP ? "none" : "");
    const h = new Date().getHours();
    document.getElementById("ln-sub").textContent = back ? "" : (h < 11 ? "Guten Morgen" : h < 18 ? "Hallo" : "Guten Abend") + " · " +
      new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
    $b().scrollTop = 0;
  }
  function laden(text) { zeig(titel.letzte || "LERNEN", `<div class="ln-lad"><div class="ln-ring"></div><div>${esc(text)}</div></div>`, "", null); }

  // --- Übersicht ------------------------------------------------------------------------------
  function daten() { try { return JSON.parse(A.lernUebersicht() || "{}"); } catch (e) { return {}; } }

  let filter = { art: "", wert: "" };   // "" = alles, sonst nach Arbeit oder Fach

  function start() {
    const d = daten();
    const alle = d.stapel || [];
    const arbeiten = d.arbeiten || [];
    // Was gehört zu dieser Arbeit? Der Stapel selbst, und sonst alles aus dem Fach.
    const passt = (s) => {
      if (!filter.art) return true;
      if (filter.art === "fach") return (s.fach || "").toLowerCase() === filter.wert.toLowerCase();
      const a = arbeiten.find((x) => x.id === filter.wert);
      return s.ziel === filter.wert || (a && a.fach && (s.fach || "").toLowerCase() === a.fach.toLowerCase());
    };
    const st = alle.filter(passt);

    let h = window.JUeben ? window.JUeben.oben(d) : "";
    if (alle.length) {
      const chips = [`<button class="ln-chip${filter.art ? "" : " on"}" data-fl="" data-w="">Alles</button>`];
      arbeiten.forEach((a) => {
        const n = tage(a.datum);
        const wann = n === 0 ? "heute" : n === 1 ? "morgen" : n > 0 ? "in " + n + " T" : dstr(a.datum);
        chips.push(`<button class="ln-chip${filter.art === "arbeit" && filter.wert === a.id ? " on" : ""}" data-fl="arbeit" data-w="${esc(a.id)}">${
          esc(ART[a.art] || "Termin")}${a.fach ? " " + esc(a.fach) : ""} · ${esc(wann)}</button>`);
      });
      [...new Set(alle.map((s) => s.fach).filter(Boolean))].forEach((f) => {
        chips.push(`<button class="ln-chip${filter.art === "fach" && filter.wert === f ? " on" : ""}" data-fl="fach" data-w="${esc(f)}">${esc(f)}</button>`);
      });
      if (chips.length > 1) h += `<div class="ln-chips" style="margin-bottom:4px">${chips.join("")}</div>`;
    }

    if (alle.length) h += `<div class="ln-h">ABFOTOGRAFIERTER STOFF</div>`;
    if (!alle.length) {
      h += `<div class="ln-leer">Noch kein Lernstoff da.<br>Fotografier ein Blatt ab – Hausaufgaben, Hefteintrag, Vokabelliste –<br>und ich mach Karten daraus.</div>`;
    } else if (!st.length) {
      h += `<div class="ln-leer">Dafür habe ich noch nichts.<br>Fotografier ein Blatt dazu ab, dann üben wir gezielt darauf.</div>`;
    } else {
      const dran = st.filter((s) => s.faellig > 0);
      if (dran.length) h += `<div class="ln-h">JETZT DRAN</div>` + dran.map(karte).join("");
      const rest = st.filter((s) => !s.faellig);
      if (rest.length) h += `<div class="ln-h">${dran.length ? "SITZT SCHON" : "DEIN STOFF"}</div>` + rest.map(karte).join("");
    }

    const name = !filter.art ? "Alles"
      : filter.art === "fach" ? filter.wert
      : (() => { const a = arbeiten.find((x) => x.id === filter.wert); return a ? (ART[a.art] || "Termin") + " " + (a.fach || "") : "Auswahl"; })();
    zeig("LERNEN", h,
      `<button class="ln-b gross" id="ln-neu">📷 Blatt abfotografieren</button>` +
      (st.length ? `<button class="ln-b ok gross" id="ln-alles">${filter.art ? "Dafür abfragen" : "Alles abfragen"}</button>` : ""), null);
    document.getElementById("ln-neu").addEventListener("click", () => scanStart(false, "blatt"));
    if (window.JUeben) window.JUeben.dran(start);
    const al = document.getElementById("ln-alles");
    if (al) al.addEventListener("click", () => {
      if (filter.art === "fach") modusWahl({ fach: filter.wert }, name);
      else if (filter.art === "arbeit") modusWahl({ ziel: filter.wert, fach: (arbeiten.find((x) => x.id === filter.wert) || {}).fach || "" }, name);
      else modusWahl({}, name);
    });
    $b().querySelectorAll("[data-fl]").forEach((e) => e.addEventListener("click", () => {
      filter = { art: e.dataset.fl, wert: e.dataset.w }; start();
    }));
    $b().querySelectorAll("[data-s]").forEach((e) => e.addEventListener("click", () => {
      const s = alle.find((x) => x.id === e.dataset.s); if (s) stapelAuf(s);
    }));
  }

  function karte(s) {
    const t = [];
    if (s.fach) t.push(`<span class="ln-tag">${esc(s.fach)}</span>`);
    if (s.aufgaben) t.push(`<span class="ln-tag dran">${s.aufgaben} ${BEARB[s.art] || "Aufgaben"}</span>`);
    t.push(`<span class="ln-tag">${s.karten} Karten</span>`);
    if (s.faellig) t.push(`<span class="ln-tag dran">${s.faellig} dran</span>`);
    if (s.arbeit && s.arbeit.datum) {
      const n = tage(s.arbeit.datum);
      const w = n === null ? "" : n === 0 ? "heute" : n === 1 ? "morgen" : n > 0 ? "in " + n + " Tagen" : "";
      t.push(`<span class="ln-tag ${n !== null && n >= 0 && n <= 3 ? "warn" : ""}">${esc(ART[s.arbeit.art] || "Termin")} ${esc(dstr(s.arbeit.datum))}${w ? " · " + w : ""}</span>`);
    }
    return `<button class="ln-st" data-s="${esc(s.id)}"><b>${esc(s.titel || "Ohne Titel")}</b>
      <div class="ln-tags">${t.join("")}</div></button>`;
  }

  function stapelAuf(s) {
    zeig(s.titel || "STAPEL",
      `<div class="ln-note">${esc(s.fach || "ohne Fach")} · ${s.karten} Karten${s.aufgaben ? " · " + s.aufgaben + " Aufgaben " + (BEARB[s.art] || "") : ""}${s.sitzt ? " · " + s.sitzt + " sitzen schon" : ""}${
        s.arbeit && s.arbeit.datum ? "<br>Gehört zur " + esc(ART[s.arbeit.art] || "Arbeit") + " am " + esc(dstr(s.arbeit.datum)) : "<br>Noch keiner Arbeit zugeordnet"}</div>
       <div class="ln-modi">
       ${s.aufgaben ? `<button class="ln-m" id="ln-loe"><i>📝</i><div><b>${s.art === "korrektur" ? "Korrektur ansehen" : "Lösungen ansehen"}</b><small>${s.aufgaben} Aufgaben mit Weg dahin</small></div></button>` : ""}
       ${s.aufgaben > s.karten ? `<button class="ln-m" id="ln-nach"><i>➕</i><div><b>Karten nachliefern</b><small>${s.aufgaben} Aufgaben, aber nur ${s.karten} Karten – ich mach zu jeder eine</small></div></button>` : ""}
       <button class="ln-m" id="ln-go"><i>▶</i><div><b>Abfragen</b><small>${s.faellig || s.karten} Karten</small></div></button>
       <button class="ln-m" id="ln-del"><i>🗑</i><div><b>Stapel löschen</b><small>Karten sind dann weg</small></div></button></div>
       <div id="ln-fotos"></div>`, "", start);
    // Die Fotos, aus denen der Stapel entstanden ist – nachgeladen, damit das Menü sofort da ist
    setTimeout(() => {
      let f = []; try { f = JSON.parse((A.lernFotos && A.lernFotos(s.id)) || "[]"); } catch (e) {}
      const box = document.getElementById("ln-fotos"); if (!box || !f.length) return;
      box.innerHTML = `<div class="ln-h">DEINE FOTOS · ${f.length}</div><div class="ln-fotos">${f.map((b, i) => `<img src="${b}" data-fi="${i}">`).join("")}</div>`;
      box.querySelectorAll("[data-fi]").forEach((im) => im.addEventListener("click", () => {
        const v = document.createElement("div"); v.className = "ln-gross";
        v.innerHTML = `<img src="${f[+im.dataset.fi]}"><span>✕</span>`;
        v.addEventListener("click", () => v.remove()); ov.appendChild(v);
      }));
    }, 60);
    const lo = document.getElementById("ln-loe");
    if (lo) lo.addEventListener("click", () => blattAuf(s.id, () => stapelAuf(s)));
    const na = document.getElementById("ln-nach");
    if (na) na.addEventListener("click", async () => {
      laden("Ich gehe deine " + s.aufgaben + " Aufgaben durch und mache zu jeder eine Karte …");
      let r = {};
      try { A.lernKartenNach(s.id); r = await einmal("lern_nach"); } catch (e) { r = { ok: false, text: "Ging nicht." }; }
      zeig("KARTEN NACHGELIEFERT",
        `<div class="ln-ende">${r.ok ? `<div class="gr">+${r.neu}</div><p>${esc(r.text)}</p>` : `<div class="ln-leer">${esc(r.text || "Ging nicht.")}</div>`}</div>`,
        r.ok ? `<button class="ln-b ok gross" id="ln-ab3">Direkt abfragen</button>` : "", start);
      const ab = document.getElementById("ln-ab3");
      if (ab) ab.addEventListener("click", () => modusWahl({ stapel: s.id }, s.titel));
    });
    document.getElementById("ln-go").addEventListener("click", () => modusWahl({ stapel: s.id }, s.titel));
    document.getElementById("ln-del").addEventListener("click", () =>
      frag("Stapel „" + (s.titel || "") + "“ mit " + s.karten + " Karten löschen?", "Löschen", () => {
        try { A.lernLoeschen(s.id); } catch (e) {}
        start();
      }));
  }

  // --- Abfotografieren ------------------------------------------------------------------------
  let bilder = [], stream = null;

  function kameraAus() { try { if (stream) stream.getTracks().forEach((t) => t.stop()); } catch (e) {} stream = null; }

  // Akku + Datenschutz: App verlassen (oder Galerie offen) -> Kamera aus; zurück auf dem Scan-Bildschirm -> wieder an.
  // Die schon gesammelten Seiten bleiben dabei erhalten.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { if (stream) { kameraAus(); kameraWar = true; } }
    else if (kameraWar) { kameraWar = false; if (document.getElementById("ln-cam") && ov.classList.contains("on")) scanStart(true); }
  });
  let kameraWar = false;

  let scanZweck = "blatt";   // blatt | vorlage (alte Arbeit) | schnell (Foto -> Lösung)
  function scanStart(behalten, zweck) {
    if (behalten !== true) { bilder = []; eigenerText = ""; scanZweck = zweck || "blatt"; }
    const KOPF = { blatt: "BLATT ABFOTOGRAFIEREN", vorlage: "ALTE ARBEIT ABFOTOGRAFIEREN", schnell: "AUFGABE FOTOGRAFIEREN" };
    const NOTE = {
      blatt: "Blatt flach hinlegen, gutes Licht, Rand mit drauf. Mehrere Seiten gehen auch – einfach weiter knipsen.",
      vorlage: "Alle Seiten der Arbeit nacheinander – ich merke mir, wie dein Lehrer Arbeiten baut. Die Fotos selbst speichere ich nicht.",
      schnell: "Aufgabe drauf, Foto, fertig. Ich schreib dir die Lösungen so hin, wie du sie selbst formulieren würdest." };
    zeig(KOPF[scanZweck] || KOPF.blatt,
      `<div class="ln-cam" id="ln-cam"><video id="ln-v" playsinline autoplay muted></video><button class="ln-shot" id="ln-shot"></button></div>
       <div class="ln-quellen">
         <button class="ln-b" style="flex:1" id="ln-gal">🖼 Galerie</button><input id="ln-datei2" type="file" accept="image/*" multiple hidden>
         ${scanZweck === "blatt" ? `<button class="ln-b" style="flex:1" id="ln-text">⌨ Text eintippen</button>` : ""}
       </div>
       <div class="ln-note" style="margin-top:10px">${NOTE[scanZweck] || NOTE.blatt}</div>
       <div class="ln-seiten" id="ln-seiten"></div>`,
      `<button class="ln-b ok gross" id="ln-fertig" disabled>${scanZweck === "schnell" ? "⚡ Lösen" : "Weiter"}</button>`,
      () => { kameraAus(); if (scanZweck === "vorlage" && window.JUeben) window.JUeben.vorlagen(); else start(); });
    const v = document.getElementById("ln-v");
    const ausweichen = () => {
      const cam = document.getElementById("ln-cam"); if (!cam) return;
      cam.outerHTML = `<div class="ln-leer">Die Kamera geht hier gerade nicht.<br>
        <label class="ln-b ok" style="display:inline-block;margin-top:12px;padding:12px 18px">Foto aussuchen
        <input id="ln-datei" type="file" accept="image/*" capture="environment" multiple hidden></label></div>`;
      const f = document.getElementById("ln-datei");
      if (f) f.addEventListener("change", () => dateien(f));
    };
    const md = navigator.mediaDevices;
    if (!md || !md.getUserMedia) ausweichen();
    else md.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 } }, audio: false })
      .then((s) => { if (document.getElementById("ln-v")) { stream = s; v.srcObject = s; } else s.getTracks().forEach((t) => t.stop()); })
      .catch(ausweichen);
    const shot = document.getElementById("ln-shot");
    if (shot) shot.addEventListener("click", () => {
      if (!v.videoWidth) return;
      const c = document.createElement("canvas");
      const m = 1600, f = Math.min(1, m / Math.max(v.videoWidth, v.videoHeight));
      c.width = Math.round(v.videoWidth * f); c.height = Math.round(v.videoHeight * f);
      c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
      bilder.push(c.toDataURL("image/jpeg", 0.85));
      try { shot.animate([{ transform: "translateX(-50%) scale(.85)" }, { transform: "translateX(-50%) scale(1)" }], 160); } catch (e) {}
      seiten();
    });
    seiten();
    const gal = document.getElementById("ln-datei2");
    if (gal) gal.addEventListener("change", () => dateien(gal));
    const galBtn = document.getElementById("ln-gal");
    if (galBtn) galBtn.addEventListener("click", () => {
      // Nativer Fotopicker (mehrere Bilder, HEIC, große Fotos) – das Dateifeld nur, wenn es den nicht gibt
      if (A.lernGalerie && A.lernGalerie()) { galBtn.textContent = "Galerie offen …"; galBtn.disabled = true; }
      else if (gal) gal.click();
    });
    const txt = document.getElementById("ln-text");
    if (txt) txt.addEventListener("click", () => { kameraAus(); textEingabe(); });
    document.getElementById("ln-fertig").addEventListener("click", () => {
      kameraAus();
      if (scanZweck === "vorlage" && window.JUeben) window.JUeben.vorlageNach();
      else if (scanZweck === "schnell" && window.JUeben) window.JUeben.schnellNach();
      else zuordnen();
    });
  }

  /** Bild auf max. 1600 px verkleinern und als JPEG zurückgeben (null, wenn es sich nicht öffnen lässt). */
  function verkleinern(src) {
    return new Promise((ok) => {
      const img = new Image();
      img.onload = () => {
        try {
          const m = 1600, k = Math.min(1, m / Math.max(img.naturalWidth, img.naturalHeight));
          const c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          ok(c.toDataURL("image/jpeg", 0.85));
        } catch (e) { ok(null); }
      };
      img.onerror = () => ok(null);
      img.src = src;
    });
  }

  function hinweis(t) {
    const n = document.querySelector("#ln-body .ln-note");
    if (n) { n.textContent = t; n.style.color = "#ffb08a"; }
  }

  function galerieFertig(d) {
    const b = document.getElementById("ln-gal");
    if (b) { b.textContent = "🖼 Galerie"; b.disabled = false; }
    if (d.fehler) hinweis("Die Galerie ging nicht auf: " + d.fehler);
    else if (d.weg) hinweis(d.weg === 1 ? "Ein Bild konnte ich nicht öffnen." : d.weg + " Bilder konnte ich nicht öffnen.");
  }

  // Notweg übers Dateifeld (falls es den Fotopicker nicht gibt)
  function dateien(f) {
    const liste = [...(f.files || [])];
    let weg = 0;
    Promise.all(liste.map((file) => {
      const u = URL.createObjectURL(file);
      return verkleinern(u).then((b) => { URL.revokeObjectURL(u); if (b && bilder.length < 8) bilder.push(b); else if (!b) weg++; });
    })).then(() => {
      seiten();
      try { f.value = ""; } catch (e) {}
      if (weg) hinweis(weg === 1 ? "Ein Bild konnte ich nicht öffnen (evtl. HEIC-Format)." : weg + " Bilder konnte ich nicht öffnen.");
    });
  }

  /** Statt zu fotografieren: Aufgaben abtippen oder einfügen. */
  let eigenerText = "";
  function textEingabe() {
    zeig("TEXT STATT FOTO",
      `<div class="ln-note">Tipp die Aufgaben ab oder füg sie ein. Geht genauso: offene Aufgaben löse ich, gelöste korrigiere ich.</div>
       <textarea class="ln-in" id="ln-ta" rows="10" placeholder="z. B.&#10;1) Berechne 3x + 7 = 22&#10;2) Was versteht man unter Sterberate?" style="resize:vertical;min-height:180px;line-height:1.5">${esc(eigenerText)}</textarea>`,
      `<button class="ln-b ok gross" id="ln-tweiter">Weiter</button>`, () => scanStart(true));
    const ta = document.getElementById("ln-ta");
    setTimeout(() => ta.focus(), 120);
    document.getElementById("ln-tweiter").addEventListener("click", () => {
      eigenerText = ta.value.trim();
      if (eigenerText.length < 8) { $b().querySelector(".ln-note").textContent = "Da steht noch zu wenig – schreib die Aufgabe einmal ganz hin."; return; }
      zuordnen();
    });
  }

  function seiten() {
    const el = document.getElementById("ln-seiten"); if (!el) return;
    el.innerHTML = bilder.map((b, i) => `<div class="ln-seite"><img src="${b}"><span data-w="${i}">✕</span></div>`).join("");
    el.querySelectorAll("[data-w]").forEach((x) => x.addEventListener("click", () => { bilder.splice(+x.dataset.w, 1); seiten(); }));
    const f = document.getElementById("ln-fertig");
    const wort = scanZweck === "schnell" ? "⚡ Lösen" : "Weiter";
    if (f) { f.disabled = !bilder.length; f.textContent = bilder.length > 1 ? wort + " (" + bilder.length + " Seiten)" : wort; }
  }

  function zuordnen() {
    const d = daten();
    const fa = d.faecher || [], ar = d.arbeiten || [];
    zeig("WOZU GEHÖRT DAS?",
      `<div class="ln-h">FACH</div>
       <div class="ln-chips" id="ln-fach">${fa.map((f) => `<button class="ln-chip" data-f="${esc(f)}">${esc(f)}</button>`).join("")}
         <button class="ln-chip" data-f="">anderes</button></div>
       <input class="ln-in" id="ln-fachfrei" placeholder="Fach selbst eintippen" style="margin-top:8px;display:none">
       <div class="ln-h">FÜR WELCHE ARBEIT?</div>
       <div class="ln-chips" id="ln-ziel">
         <button class="ln-chip on" data-z="">Noch keine Arbeit</button>
         ${ar.map((a) => `<button class="ln-chip" data-z="${esc(a.id)}">${esc(ART[a.art] || "Termin")}${a.fach ? " " + esc(a.fach) : ""} · ${esc(dstr(a.datum))}</button>`).join("")}</div>
       <div class="ln-note">Ohne Arbeit ist völlig in Ordnung – der Stapel liegt dann beim Fach und du kannst ihn trotzdem jederzeit abfragen. Kommt später eine Arbeit dazu, erinnere ich dich von allein daran.</div>
       <div class="ln-h">WAS SOLL ICH DAMIT MACHEN?</div>
       <div class="ln-chips" id="ln-modus">
         <button class="ln-chip on" data-k="auto">Schau selbst</button>
         <button class="ln-chip" data-k="loesen">Lösen</button>
         <button class="ln-chip" data-k="korrektur">Korrigieren</button>
         <button class="ln-chip" data-k="karten">Nur Lernkarten</button></div>
       <div class="ln-note"><b>Schau selbst</b> reicht meistens – steht schon was von dir drauf, korrigiere ich; ist das Blatt leer, löse ich es.<br>
         <b>Lösen</b>: ich rechne durch und zeige den Weg, auch wenn du schon was hingeschrieben hast.<br>
         <b>Korrigieren</b>: Nummer für Nummer, was stimmt und woran es lag – ich löse nichts Neues.<br>
         <b>Nur Lernkarten</b>: für Buchseiten und Hefteinträge. Ich löse nichts, korrigiere aber trotzdem, wenn was von dir draufsteht.<br>
         Karten kommen in allen vier Fällen mit – einmal abfotografieren reicht.</div>
       <div class="ln-h">NOCH EIN HINWEIS FÜR MICH (freiwillig)</div>
       <input class="ln-in" id="ln-hinweis" placeholder="z. B. nur die rechte Spalte, oder: auf Englisch abfragen">
       <div class="ln-note">Freitext an mich, für alles, was ich auf dem Foto nicht sehen kann: welcher Teil des Blatts zählt, wie gefragt werden soll, worauf der Lehrer Wert legt. Leer lassen ist völlig okay.</div>`,
      `<button class="ln-b ok gross" id="ln-machen">Los</button>`,
      () => (eigenerText ? textEingabe() : scanStart(true)));
    let fach = fa.length === 1 ? fa[0] : "", ziel = "", modus = "auto";
    const setz = (wrap, attr, cb) => $b().querySelectorAll(wrap + " [data-" + attr + "]").forEach((e) => e.addEventListener("click", () => {
      $b().querySelectorAll(wrap + " .ln-chip").forEach((x) => x.classList.remove("on"));
      e.classList.add("on"); cb(e.dataset[attr], e);
    }));
    setz("#ln-fach", "f", (v, e) => {
      fach = v;
      const frei = document.getElementById("ln-fachfrei");
      frei.style.display = v === "" ? "" : "none";
      if (v === "") frei.focus();
    });
    setz("#ln-ziel", "z", (v) => { ziel = v; });
    setz("#ln-modus", "k", (v) => { modus = v; });
    if (fach) { const c = $b().querySelector('#ln-fach [data-f="' + fach + '"]'); if (c) c.classList.add("on"); }
    document.getElementById("ln-machen").addEventListener("click", async () => {
      const frei = document.getElementById("ln-fachfrei");
      const f = (fach || (frei && frei.value) || "").trim();
      if (!fach && f) try { A.lernFachDazu(f); } catch (e) {}   // eigenes Fach dauerhaft merken
      const hw = (document.getElementById("ln-hinweis") || {}).value || "";
      laden(modus === "korrektur" ? "Ich gehe deine Lösungen Nummer für Nummer durch …"
        : modus === "loesen" ? "Ich rechne das durch und schreib dir den Weg dazu …"
        : "Ich schaue mir das an …\nDas dauert ein paar Sekunden.");
      let r = {};
      try {
        A.lernSeitenWeg();
        for (const b of bilder) A.lernSeite(b);     // jedes Foto einzeln – große Strings mag die Brücke nicht
        A.lernScan(f, ziel, hw, modus, eigenerText || "");
        r = await einmal("lern_scan");
      } catch (e) { r = { ok: false, text: "Das hat nicht geklappt." }; }
      if (!r.ok) {
        zeig("HAT NICHT GEKLAPPT", `<div class="ln-leer">${esc(r.text || "Unbekannter Fehler.")}</div>`,
          `<button class="ln-b" id="ln-nochmal">Nochmal fotografieren</button>`, start);
        document.getElementById("ln-nochmal").addEventListener("click", () => scanStart(false, scanZweck));
        return;
      }
      bilder = []; eigenerText = "";
      if (r.aufgaben > 0) { blattAuf(r.stapel); return; }
      zeig("FERTIG", `<div class="ln-ende"><div class="gr">${r.karten}</div><p>Karten zu „${esc(r.titel || "")}“${r.fach ? " in " + esc(r.fach) : ""}.<br>Direkt mal durchgehen?</p></div>`,
        `<button class="ln-b" id="ln-spaeter">Später</button><button class="ln-b ok" id="ln-jetzt">Abfragen</button>`, start);
      document.getElementById("ln-spaeter").addEventListener("click", start);
      document.getElementById("ln-jetzt").addEventListener("click", () => modusWahl({ stapel: r.stapel }, r.titel));
    });
  }

  // --- Aufgabenblatt: Lösungen bzw. Korrektur --------------------------------------------------
  function blattAuf(id, zurueckZu) {
    let b = {};
    try { b = JSON.parse(A.lernBlatt(id) || "{}"); } catch (e) {}
    const auf = b.aufgaben || [];
    const korr = b.art === "korrektur";
    const falsch = auf.filter((a) => a.ok === false).length;
    const kopf = [];
    if (b.fach) kopf.push(`<span class="ln-tag">${esc(b.fach)}</span>`);
    kopf.push(`<span class="ln-tag">${auf.length} Aufgabe${auf.length === 1 ? "" : "n"}</span>`);
    if (korr) kopf.push(`<span class="ln-tag ${falsch ? "warn" : "dran"}">${falsch ? falsch + " stimmen nicht" : "alles richtig"}</span>`);
    if ((b.karten || []).length) kopf.push(`<span class="ln-tag">${b.karten.length} Karten</span>`);

    const kasten = (a) => {
      const art = a.ok === true ? "ja" : a.ok === false ? "nein" : "";
      const zeichen = a.ok === true ? "✓ richtig" : a.ok === false ? "✗ falsch" : "";
      return `<div class="ln-auf ${art}">
        <div class="nr"><b>${esc(a.nr)}</b>${esc(korr ? "DEINE LÖSUNG" : "AUFGABE")}${zeichen ? `<i>${zeichen}</i>` : ""}</div>
        ${a.frage ? `<div class="fr">${MT(a.frage)}</div>` : ""}${FIG(a.figur)}
        ${a.deine && a.ok === false ? `<div class="dein"><s>DU HATTEST</s>${MT(a.deine)}</div>` : ""}
        ${a.loesung && a.ok !== true ? `<div class="loe"><s>${korr ? "RICHTIG IST" : "LÖSUNG"}</s>${MT(a.loesung)}</div>` : ""}
        ${a.weg ? `<div class="weg">${MT(a.weg)}</div>` : ""}</div>`;
    };

    zeig(korr ? "KORREKTUR" : "LÖSUNGEN",
      `<div class="ln-kopfz">${kopf.join("")}</div>` +
      (b.titel ? `<div class="ln-note" style="margin-top:-6px">${esc(b.titel)}</div>` : "") +
      (auf.length ? auf.map(kasten).join("") : `<div class="ln-leer">Auf dem Blatt standen keine Aufgaben – aber die Lernkarten sind da.</div>`) +
      (korr && falsch ? `<div class="ln-note" style="margin-top:14px">Geh die ${falsch} nochmal selbst durch, bevor du bei mir nachschaust – dann sitzt es.</div>` : ""),
      ((b.karten || []).length ? `<button class="ln-b ok" id="ln-ab2">Dazu abfragen</button>` : "") +
      `<button class="ln-b" id="ln-zu2">Fertig</button>`,
      zurueckZu || start);
    const ab = document.getElementById("ln-ab2");
    if (ab) ab.addEventListener("click", () => modusWahl({ stapel: id }, b.titel));
    document.getElementById("ln-zu2").addEventListener("click", start);
  }

  // --- Spielart wählen ------------------------------------------------------------------------
  let rundeLaenge = 10;

  function modusWahl(sel, name) {
    // Wie viele Karten stehen überhaupt dahinter? Danach richten sich die angebotenen Längen.
    const d = daten();
    const zaehlt = (s) => sel.stapel ? s.id === sel.stapel
      : sel.ziel ? (s.ziel === sel.ziel || (sel.fach && (s.fach || "").toLowerCase() === sel.fach.toLowerCase()))
      : sel.fach ? (s.fach || "").toLowerCase() === sel.fach.toLowerCase() : true;
    const da = (d.stapel || []).filter(zaehlt).reduce((n, s) => n + (s.karten || 0), 0);
    const laengen = [10, 20, 40].filter((n) => n < da).concat([da]);
    if (rundeLaenge > da) rundeLaenge = da;
    if (!laengen.includes(rundeLaenge)) rundeLaenge = laengen[0];

    zeig("WIE SOLL ICH FRAGEN?",
      `<div class="ln-note">${esc(name || "")}${da ? " · " + da + " Karten" : ""}</div>` +
      (laengen.length > 1 ? `<div class="ln-h">WIE VIELE FRAGEN?</div>
         <div class="ln-chips" id="ln-laenge">${laengen.map((n) => `<button class="ln-chip${n === rundeLaenge ? " on" : ""}" data-n="${n}">${n === da ? "alle " + n : n}</button>`).join("")}</div>` : "") +
      `<div class="ln-h">UND WIE?</div>
       <div class="ln-modi">
         <button class="ln-m" data-m="sagen"><i>🎤</i><div><b>Sagen</b><small>Ich lese die Frage vor, du antwortest laut. Wie echtes Abfragen.</small></div></button>
         <button class="ln-m" data-m="schreiben"><i>⌨</i><div><b>Schreiben</b><small>Du tippst die Antwort. Sinngemäß richtig reicht.</small></div></button>
         <button class="ln-m" data-m="quiz"><i>◆</i><div><b>Quiz</b><small>Möglichkeiten antippen. Geht schnell.</small></div></button>
       </div>`, "", start);
    $b().querySelectorAll("[data-n]").forEach((e) => e.addEventListener("click", () => {
      rundeLaenge = +e.dataset.n;
      $b().querySelectorAll("#ln-laenge .ln-chip").forEach((x) => x.classList.toggle("on", x === e));
    }));
    $b().querySelectorAll("[data-m]").forEach((e) => e.addEventListener("click", () => losgehen(sel, e.dataset.m, name)));
  }

  // --- Abfrage --------------------------------------------------------------------------------
  let S = null;

  function losgehen(sel, modus, name) {
    let d = {};
    try { d = JSON.parse(A.lernRunde(sel.fach || "", sel.ziel || "", sel.stapel || "", rundeLaenge || 10) || "{}"); } catch (e) {}
    if (!d.ok || !(d.karten || []).length) {
      zeig("NICHTS DA", `<div class="ln-leer">${esc(d.text || "Dafür habe ich keine Karten.")}</div>`, "", start);
      return;
    }
    S = { k: d.karten, i: 0, modus, rich: 0, fehler: [], name: name || d.titel || d.fach || "" , xpd: {} };
    if (window.JSpiel) window.JSpiel.laufStart();
    frage();
  }

  const TYP = { luecke: "LÜCKE", wahr: "STIMMT DAS?", rechnen: "RECHNEN", begriff: "BEGRIFF" };

  function kopf() {
    const p = Math.round(S.i / S.k.length * 100), t = TYP[(S.k[S.i] || {}).typ];
    return `<div class="ln-bar"><i style="width:${p}%"></i></div>
      <div class="ln-note" style="margin:0 0 2px">Frage ${S.i + 1} von ${S.k.length}${S.name ? " · " + esc(S.name) : ""}${
        t ? ` · <b style="color:hsl(calc(var(--ton2,185) - 1) 79% 72%)">${t}</b>` : ""}</div>`;
  }

  const ABC = "ABCD";
  /** "A", "antwort b", "c bitte" -> 0,1,2. Sonst -1. */
  function buchstabe(t, n) {
    const m = /^\s*(?:antwort\s*)?([a-d])\b/i.exec(String(t || "").trim());
    if (!m) return -1;
    const i = ABC.indexOf(m[1].toUpperCase());
    return i < n ? i : -1;
  }

  const wahlListe = (k) => (k.quiz || [])
    .map((o, i) => `<button class="ln-q" data-o="${i}" data-t="${esc(o)}"><b>${ABC[i]}</b>${esc(o)}</button>`).join("");

  function wahlBinden(k, nachher) {
    $b().querySelectorAll("[data-o]").forEach((e) => e.addEventListener("click", () => wahlAuswerten(k, +e.dataset.o, e)));
    if (nachher) nachher();
  }

  function wahlAuswerten(k, i, el) {
    const gew = k.quiz[i], ok = gew === k.a;
    $b().querySelectorAll(".ln-q").forEach((x) => {
      x.disabled = true;
      if (x.dataset.t === k.a) x.classList.add("rich");
      else if (x === el) x.classList.add("falsch");
    });
    try { A.readStop(); } catch (e) {}
    fertig(ok, "", gew);
  }

  function frage() {
    if (S.i >= S.k.length) return ende();
    const k = S.k[S.i];
    // Fragen nach konkreten Zahlen, Jahren oder Reihenfolgen kann man nicht frei beantworten –
    // da gehören die Möglichkeiten dazu, egal in welcher Spielart.
    const wahl = !!k.wahl && (k.quiz || []).length > 1;
    const M = { sagen: "SAGEN", schreiben: "SCHREIBEN", quiz: "QUIZ" };

    if (S.modus === "quiz" || (wahl && S.modus === "schreiben")) {
      zeig(M[S.modus], kopf() + `<div class="ln-frage">${MT(k.f)}</div>${FIG(k.figur)}
        <div class="ln-quiz" id="ln-q">${wahlListe(k)}</div><div id="ln-erg"></div>`, "", abbruch);
      wahlBinden(k);
      return;
    }

    if (S.modus === "schreiben") {
      zeig(M[S.modus], kopf() + `<div class="ln-frage">${MT(k.f)}</div>${FIG(k.figur)}
        <input class="ln-in" id="ln-ant" placeholder="Deine Antwort" autocomplete="off" autocapitalize="sentences">
        <div id="ln-erg"></div>`,
        `<button class="ln-b" id="ln-weiss">Weiß ich nicht</button><button class="ln-b ok" id="ln-ab">Prüfen</button>`, abbruch);
      const inp = document.getElementById("ln-ant");
      setTimeout(() => inp.focus(), 120);
      const ab = async () => {
        const v = inp.value.trim(); if (!v) return;
        document.getElementById("ln-ab").disabled = true; inp.disabled = true;
        const r = await pruef(k.f, k.a, v);
        if (r.unsicher) unsicher(v); else fertig(r.ok, r.text, v);
      };
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") ab(); });
      document.getElementById("ln-ab").addEventListener("click", ab);
      document.getElementById("ln-weiss").addEventListener("click", () => { inp.disabled = true; fertig(false, "", ""); });
      return;
    }

    // Sagen – bei Auswahlfragen liest er die Möglichkeiten mit vor, und du sagst einfach „A“
    const vorlesen = () => {
      const teile = [k.f];
      if (wahl) k.quiz.forEach((o, i) => teile.push(ABC[i] + ": " + o));
      try { A.readStart(JSON.stringify(teile)); } catch (e) {}
    };
    zeig(M[S.modus], kopf() + `<div class="ln-frage">${MT(k.f)}</div>${FIG(k.figur)}` +
      (wahl ? `<div class="ln-quiz" id="ln-q">${wahlListe(k)}</div>
               <div class="ln-note" style="text-align:center;margin:10px 0 0">Sag einfach den Buchstaben – oder tipp drauf.</div>` : "") +
      `<button class="ln-mic" id="ln-mic"><i>🎤</i><span id="ln-mict">ANTWORT SAGEN</span></button>
       <div class="ln-gehoert" id="ln-geh"></div><div id="ln-erg"></div>`,
      `<button class="ln-b" id="ln-weiss">Weiß ich nicht</button><button class="ln-b" id="ln-vor">Nochmal vorlesen</button>`, abbruch);
    vorlesen();
    if (wahl) wahlBinden(k);
    document.getElementById("ln-vor").addEventListener("click", vorlesen);
    document.getElementById("ln-weiss").addEventListener("click", () => fertig(false, "", ""));
    const mic = document.getElementById("ln-mic");
    let an = false;
    mic.addEventListener("click", async () => {
      if (!an) {
        try { A.readStop(); } catch (e) {}
        // Die Frage (und bei Auswahl die Möglichkeiten) mitgeben: Whisper erkennt die Fachwörter dann viel besser
        let ok = false; try { ok = A.lernHoerenStart(k.f + " " + (k.quiz || []).join(" ")); } catch (e) {}
        if (!ok) { document.getElementById("ln-geh").textContent = "Fürs Mikrofon fehlt noch die Erlaubnis – einmal bestätigen, dann nochmal tippen."; return; }
        an = true; mic.classList.add("an"); document.getElementById("ln-mict").textContent = "FERTIG";
        return;
      }
      an = false; mic.classList.remove("an"); mic.disabled = true;
      document.getElementById("ln-mict").textContent = "…";
      document.getElementById("ln-geh").textContent = "Moment …";
      let g = {};
      try { A.lernHoerenStop(); g = await einmal("lern_gehoert"); } catch (e) {}
      const roh = (g.text || "").trim();
      const stumm = roh === "\u0000stumm";
      const txt = stumm ? "" : roh;
      if (!txt) {
        document.getElementById("ln-geh").textContent = stumm
          ? "Mein Mikrofon war noch belegt – ich hab nichts aufgenommen. Tipp nochmal drauf."
          : "Da kam nichts an.";
        mic.disabled = false; an = false; document.getElementById("ln-mict").textContent = "NOCHMAL"; return;
      }
      // Erst zeigen, dann abschicken. Das Mikrofon aus zu machen heißt nicht, dass die Antwort steht:
      // oft merkt man mitten im Satz, dass man was anderes meinte, und manchmal hat er sich verhört.
      // Darum kommt das Gehörte in ein Feld, das man ändern kann, und abgeschickt wird auf Knopfdruck.
      mic.disabled = false; document.getElementById("ln-mict").textContent = "NOCHMAL SAGEN";
      document.getElementById("ln-geh").innerHTML =
        `<div class="ln-note" style="text-align:left;margin:0 0 6px">Verstanden – stimmt das so? Du kannst es noch ändern.</div>
         <textarea class="ln-in" id="ln-ant" rows="2" style="width:100%;box-sizing:border-box">${esc(txt)}</textarea>`;
      const fuss = document.getElementById("ln-foot");
      if (fuss) fuss.innerHTML = `<button class="ln-b ok gross" id="ln-ab">Abschicken</button>`;
      const abschicken = async () => {
        const ant = (document.getElementById("ln-ant") || {}).value || "";
        if (!ant.trim()) return;
        document.getElementById("ln-geh").textContent = "„" + ant.trim() + "“";
        if (wahl) {
          const i = buchstabe(ant, k.quiz.length);
          if (i >= 0) { wahlAuswerten(k, i, $b().querySelector(`[data-o="${i}"]`)); return; }
        }
        const r = await pruef(k.f, k.a, ant.trim());
        if (r.unsicher) unsicher(ant.trim()); else fertig(r.ok, r.text, ant.trim());
      };
      const abk = document.getElementById("ln-ab");
      if (abk) abk.addEventListener("click", abschicken);
      const feld = document.getElementById("ln-ant");
      if (feld) {
        // KEIN focus(): sonst springt die Tastatur auf, obwohl man meistens nur abschicken will.
        // Antippen öffnet sie, wenn man wirklich etwas ändern möchte.
        feld.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); abschicken(); } });
      }
    });
  }

  async function pruef(f, a, g) {
    const e = document.getElementById("ln-erg");
    if (e) e.innerHTML = `<div class="ln-lad" style="padding:18px"><div class="ln-ring"></div></div>`;
    try { A.lernPruefen(f, a, g); return await einmal("lern_pruef"); }
    catch (x) { return { ok: false, text: "" }; }
  }

  /** Konnte er es nicht beurteilen: du entscheidest, statt dass eine richtige Antwort als falsch zählt. */
  function unsicher(gesagt) {
    const k = S.k[S.i];
    const e = document.getElementById("ln-erg");
    if (e) e.innerHTML = `<div class="ln-erg"><b style="color:hsl(var(--ton,333) 88% 80%)">RICHTIG WÄRE</b>${esc(k.a)}
      <div style="margin-top:8px;color:hsl(var(--tonH,300) 25% 63%);font-size:13.5px">Ich komme gerade nicht ans Netz, um das zu beurteilen – sag du, ob es das getroffen hat.</div></div>`;
    $f().innerHTML = `<button class="ln-b" id="ln-nein2">Hatte ich nicht</button><button class="ln-b ok" id="ln-ja2">Hatte ich</button>`;
    document.getElementById("ln-ja2").addEventListener("click", () => fertig(true, "", gesagt, true));
    document.getElementById("ln-nein2").addEventListener("click", () => fertig(false, "", gesagt, true));
  }

  function fertig(ok, text, gesagt, selbst) {
    const k = S.k[S.i];
    try { A.lernMerken(k.stapel, k.i, !!ok); } catch (e) {}
    if (window.JSpiel && S.xpd) {   // XP: einmal pro Karte; nachträglich richtig ("Hab ich anders gesagt") gibt die Differenz
      if (S.xpd[S.i] === undefined) { window.JSpiel.antwort(ok ? 1 : 0, 1); S.xpd[S.i] = !!ok; }
      else if (!S.xpd[S.i] && ok) { window.JSpiel.nachtrag(1, 0); S.xpd[S.i] = true; }
    }
    if (ok) S.rich++; else S.fehler.push({ f: k.f, a: k.a, g: gesagt });
    const e = document.getElementById("ln-erg");
    if (e) e.innerHTML = `<div class="ln-erg ${ok ? "ja" : "nein"}"><b>${ok ? "RICHTIG" : "LEIDER NICHT"}</b>${
      ok ? esc(text || (selbst ? "Gut – dann weiter." : "")) : "Richtig wäre: " + MT(k.a) + (text ? "<br>" + esc(text) : "")}</div>`;
    const letzte = S.i >= S.k.length - 1;
    // Falsch, und er hat gesprochen? Dann kann es auch am Verstehen gelegen haben – korrigieren lassen.
    const vertippt = !ok && S.modus === "sagen" && gesagt && !selbst;
    $f().innerHTML = (vertippt ? `<button class="ln-b" id="ln-anders">Hab ich anders gesagt</button>` : "") +
      `<button class="ln-b ok gross" id="ln-next">${letzte ? "Auswertung" : "Weiter"}</button>`;
    document.getElementById("ln-next").addEventListener("click", () => { S.i++; frage(); });
    const and = document.getElementById("ln-anders");
    if (and) and.addEventListener("click", () => {
      S.fehler.pop();   // den eben notierten Fehler zurücknehmen (gezählt wurde er noch nicht als richtig)
      const e2 = document.getElementById("ln-erg");
      e2.innerHTML = `<div class="ln-note" style="margin:0 0 8px">Schreib, was du gesagt hattest:</div>
        <input class="ln-in" id="ln-korr" value="${esc(gesagt)}" autocomplete="off">`;
      $f().innerHTML = `<button class="ln-b ok gross" id="ln-korrab">Nochmal prüfen</button>`;
      const inp = document.getElementById("ln-korr");
      setTimeout(() => { inp.focus(); inp.select(); }, 120);
      const ab = async () => {
        const v = inp.value.trim(); if (!v) return;
        inp.disabled = true;
        e2.innerHTML = `<div class="ln-lad" style="padding:18px"><div class="ln-ring"></div></div>`;
        const r = await pruef(k.f, k.a, v);
        if (r.unsicher) unsicher(v); else fertig(r.ok, r.text, v);
      };
      inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") ab(); });
      document.getElementById("ln-korrab").addEventListener("click", ab);
    });
  }

  function ende() {
    const p = Math.round(S.rich / S.k.length * 100);
    const lob = p === 100 ? "Alles richtig. Das sitzt." : p >= 80 ? "Stark – fast alles sitzt." :
      p >= 50 ? "Solide Grundlage, der Rest kommt." : "Noch wacklig – aber genau dafür üben wir ja.";
    zeig("AUSWERTUNG",
      (window.JSpiel ? window.JSpiel.laufEnde() : "") + `<div class="ln-ende"><div class="gr">${S.rich}/${S.k.length}</div><p>${esc(lob)}</p>
        ${S.fehler.length ? `<div class="ln-liste"><div class="ln-h">DAS NOCHMAL ANSCHAUEN</div>` +
          S.fehler.map((f) => `<div class="ln-li">${esc(f.f)}<em>${esc(f.a)}</em></div>`).join("") + `</div>` : ""}</div>`,
      `<button class="ln-b" id="ln-fertig2">Fertig</button>` +
      (S.fehler.length ? `<button class="ln-b ok" id="ln-wdh">Fehler nochmal</button>` : ""), null);
    document.getElementById("ln-fertig2").addEventListener("click", start);
    const w = document.getElementById("ln-wdh");
    if (w) w.addEventListener("click", () => {
      const k = S.k.filter((x) => S.fehler.some((f) => f.f === x.f));
      S = { k, i: 0, modus: S.modus, rich: 0, fehler: [], name: S.name, xpd: {} };
      if (window.JSpiel) window.JSpiel.laufStart();
      frage();
    });
  }

  function abbruch() {
    const raus = () => { try { A.readStop(); } catch (e) {} start(); };
    if (S && S.i > 0) frag("Runde abbrechen? Was du bisher beantwortet hast, bleibt gemerkt.", "Abbrechen", raus);
    else raus();
  }

  // --- außen ----------------------------------------------------------------------------------
  function open(o) {
    o = o || {};
    ov.classList.add("on");
    if (o.schule && window.JUeben) window.JUeben.schule(start);
    else if (o.schnelltraining && window.JUeben) window.JUeben.schnellTraining();
    else if (o.training && window.JUeben) window.JUeben.setup(o);
    else if (o.schnell) scanStart(false, "schnell");
    else if (o.stapel || o.fach || o.ziel) modusWahl(o, o.name || "");
    else start();
  }
  function close() { kameraAus(); try { A.readStop(); } catch (e) {} ov.classList.remove("on"); S = null; if (window.JLernKnopf) window.JLernKnopf(); }

  /** Kleine Übersicht für die Einstellungen. */
  function mount(el) {
    if (!el) return;
    const zeichne = () => {
      const d = daten(), st = d.stapel || [];
      const dran = st.reduce((n, s) => n + (s.faellig || 0), 0);
      el.innerHTML = `<div class="ln-note" style="margin:0 0 8px">${st.length
        ? st.length + " Stapel, " + st.reduce((n, s) => n + s.karten, 0) + " Karten" + (dran ? " · " + dran + " wären jetzt dran" : " · alles sitzt gerade")
        : "Noch nichts eingescannt."}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="ln-b" style="flex:1 1 140px" id="ln-m-scan">📷 Blatt abfotografieren</button>
          <button class="ln-b ok" style="flex:1 1 120px" id="ln-m-ab"${st.length ? "" : " disabled"}>Abfragen</button>
          ${st.length ? `<button class="ln-b" style="flex:1 1 100%" id="ln-m-pc">An den PC schicken</button>` : ""}</div>`;
      el.querySelector("#ln-m-scan").addEventListener("click", () => { ov.classList.add("on"); scanStart(false, "blatt"); });
      const a = el.querySelector("#ln-m-ab");
      if (a && st.length) a.addEventListener("click", () => open({}));
      const pc = el.querySelector("#ln-m-pc");
      if (pc) pc.addEventListener("click", () => {
        pc.textContent = "Schicke …";
        try { A.lernAnPc(); } catch (e) {}
        einmal("lern_anpc").then((d) => {
          pc.textContent = d && d.n ? d.n + " Stapel sind unterwegs" : "Ging gerade nicht";
          setTimeout(() => (pc.textContent = "An den PC schicken"), 3000);
        });
      });
    };
    zeichne();
    return { reload: zeichne };
  }

  window.JLernen = { open, close, mount };
  // Für ueben.js (Training, alte Arbeiten, Schnell lösen) – dieselbe Oberfläche, dieselben Bausteine
  window.JLernenIntern = { esc, zeig, laden, frag, einmal, daten, tage, dstr, ART, start, scanStart, zuordnen,
    bilder: () => bilder, titel, ov, $b, $f };

  // Selbst in die Einstellungen (Schule) einhängen – app.js läuft vorher, kann uns also noch nicht kennen
  let host = null;
  function einhaengen() {
    const el = document.getElementById("ln-host");
    if (!el) return;
    host = mount(el);
    document.addEventListener("visibilitychange", () => { if (!document.hidden && host) host.reload(); });
    document.querySelectorAll('.sitem[data-go="schule"], #stabs span[data-p="schule"]')
      .forEach((e) => e.addEventListener("click", () => setTimeout(() => host && host.reload(), 120)));
  }
  /** Knopf oben auf der Kugel-Seite: immer da, und er leuchtet, wenn Karten dran wären. */
  function knopf() {
    const b = document.getElementById("lernbtn-f");
    if (!b) return;
    b.addEventListener("click", () => open({}));
    const pruefen = () => {
      try {
        const d = daten();
        const dran = (d.stapel || []).reduce((n, s) => n + (s.faellig || 0), 0);
        const sp = window.JSpiel ? window.JSpiel.stand() : {};
        const streak = sp.streak || 0, fertig = !!sp.heute_fertig, p = Math.min(100, Math.round((sp.heute || 0) * 100 / Math.max(1, sp.ziel || 50)));
        b.innerHTML = `<span class="lf">🔥</span><span>${streak}</span><i class="ldot"></i>`;
        b.style.setProperty("--p", p);
        b.classList.toggle("dran", dran > 0);
        b.classList.toggle("fertig", fertig);
        b.classList.toggle("kalt", !fertig && !streak);
        // Abends noch nichts gelernt und ein Streak läuft: pulsieren
        b.classList.toggle("gefahr", !fertig && streak > 0 && new Date().getHours() >= 17);
        b.title = (fertig ? "Tagesziel geschafft" : `${sp.heute || 0}/${sp.ziel || 50} XP heute`) + (dran ? " · " + dran + " Karten dran" : "");
      } catch (e) {}
    };
    window.JLernKnopf = pruefen;
    setTimeout(pruefen, 1800);
    setInterval(pruefen, 5 * 60 * 1000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(pruefen, 300); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { einhaengen(); knopf(); });
  else { einhaengen(); knopf(); }
})();

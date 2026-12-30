// Abfragen am PC. Den Stoff machst du am Handy (abfotografieren, lösen oder korrigieren lassen),
// hier wird nur abgefragt – schriftlich oder als Quiz. Knopf oben in der Leiste oder "frag mich ab".
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hol = (name, q) => { try { return window.PC.get(name, q); } catch (e) { return null; } };
  // Prüfen kann das Sprachmodell fragen und damit dauern – synchron würde das HUD stehen bleiben
  const holLang = (name, q) => fetch("/api/" + name + (q ? "?" + new URLSearchParams(q) : ""))
    .then((r) => r.json()).catch(() => null);

  const css = document.createElement("style");
  css.textContent = `
.ab-ov{position:fixed;inset:0;z-index:72;background:rgba(3,8,6,.78);backdrop-filter:blur(5px);display:none;align-items:center;justify-content:center;padding:18px}
.ab-ov.on{display:flex}
.ab-win{width:min(760px,100%);max-height:88vh;display:flex;flex-direction:column;border-radius:22px;
 background:linear-gradient(180deg,#150c22,#0a0611);border:1px solid rgba(248,142,190,.35);box-shadow:0 16px 70px rgba(0,0,0,.6)}
.ab-hd{flex:0 0 auto;display:flex;align-items:center;gap:12px;padding:16px 20px 12px;border-bottom:1px solid rgba(248,142,190,.12)}
.ab-hd b{flex:1;font:700 13px/1 system-ui,sans-serif;letter-spacing:.2em;color:#f44b97;min-width:0}
.ab-x{all:unset;cursor:pointer;width:32px;height:32px;border-radius:50%;border:1px solid #81083f;color:#f677b0;display:flex;align-items:center;justify-content:center}
.ab-body{flex:1;min-height:0;overflow-y:auto;padding:16px 20px 8px;color:#eecdee}
.ab-foot{flex:0 0 auto;display:flex;gap:9px;padding:12px 20px 16px;border-top:1px solid rgba(248,142,190,.12)}
.ab-b{all:unset;box-sizing:border-box;cursor:pointer;flex:1;text-align:center;padding:13px 10px;border-radius:13px;
 font:600 15px/1.2 system-ui,sans-serif;color:#eaaac7;border:1px solid #442d49;background:rgba(0,0,0,.3)}
.ab-b.ok{background:#f44b97;border-color:#f44b97;color:#0d0715;font-weight:700}
.ab-b[disabled]{opacity:.4;cursor:default}
.ab-note{font-size:13.5px;line-height:1.5;color:#af8bb8;margin:2px 0 14px}
.ab-h{font:700 11px/1 system-ui,sans-serif;letter-spacing:.18em;color:#da699c;margin:16px 0 8px}
.ab-st{all:unset;box-sizing:border-box;display:block;width:100%;cursor:pointer;margin-bottom:8px;padding:13px 15px;border-radius:14px;
 border:1px solid rgba(248,142,190,.18);background:linear-gradient(170deg,rgba(244,75,151,.14),rgba(0,0,0,.3))}
.ab-st b{display:block;font:600 16px/1.25 system-ui,sans-serif;color:#faeffa}
.ab-tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:7px}
.ab-tag{font:600 11px/1 system-ui;letter-spacing:.06em;padding:4px 8px;border-radius:999px;color:#f99fc7;background:rgba(244,75,151,.25)}
.ab-tag.dran{color:#0d0715;background:#7de6f0}
.ab-leer{padding:30px 16px;text-align:center;color:#845b8e;font-size:14.5px;line-height:1.6;border:1px dashed #81083f;border-radius:14px}
.ab-modi{display:flex;gap:10px;margin-top:4px}
.ab-m{all:unset;box-sizing:border-box;cursor:pointer;flex:1;padding:18px 16px;border-radius:16px;
 border:1px solid rgba(248,142,190,.25);background:linear-gradient(160deg,rgba(244,75,151,.2),rgba(0,0,0,.3))}
.ab-m i{font-style:normal;font-size:26px;line-height:1;display:block;margin-bottom:9px}
.ab-m b{display:block;font:700 16px/1.2 system-ui,sans-serif;color:#faeffa}
.ab-m small{display:block;margin-top:4px;font-size:12.5px;color:#af8bb8;line-height:1.4}
.ab-bar{height:4px;border-radius:999px;background:rgba(244,75,151,.2);overflow:hidden;margin:0 0 14px}
.ab-bar i{display:block;height:100%;background:var(--akzent,#C45CFF);transition:width .3s}
.ab-frage{font:600 22px/1.35 system-ui,sans-serif;color:#faeffa;margin:8px 0 18px;overflow-wrap:anywhere}
.ab-quiz{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.ab-q{all:unset;box-sizing:border-box;cursor:pointer;padding:15px 16px;border-radius:13px;font-size:15.5px;line-height:1.35;
 color:#eecdee;border:1px solid rgba(248,142,190,.2);background:rgba(0,0,0,.3);overflow-wrap:anywhere}
.ab-q:hover{border-color:rgba(248,142,190,.45)}
.ab-q.rich{border-color:#7de6f0;background:rgba(248,151,195,.17);color:#faeffa}
.ab-q.falsch{border-color:#ff8a6a;background:rgba(255,138,106,.15)}
.ab-q b{display:inline-flex;align-items:center;justify-content:center;width:23px;height:23px;border-radius:7px;margin-right:10px;
 background:rgba(244,75,151,.3);color:#f99fc7;font:700 13px/1 system-ui;vertical-align:1px}
.ab-q.rich b{background:#7de6f0;color:#0d0715}
.ab-q.falsch b{background:#ff8a6a;color:#2a0a06}
.ab-q[disabled]{cursor:default}
.ab-in{width:100%;box-sizing:border-box;font:400 17px/1.4 system-ui,sans-serif;padding:14px 15px;border-radius:13px;
 border:1px solid #f44b97;background:rgba(0,0,0,.45);color:#f3d4f3;outline:none}
.ab-erg{margin-top:16px;padding:14px 16px;border-radius:13px;font-size:15px;line-height:1.5;overflow-wrap:anywhere}
.ab-erg.ja{border:1px solid #7de6f0;background:rgba(248,151,195,.12);color:#f6dff6}
.ab-erg.nein{border:1px solid #ff8a6a;background:rgba(255,138,106,.12);color:#ffded3}
.ab-erg b{display:block;margin-bottom:5px;font-size:12.5px;letter-spacing:.12em}
.ab-ende{text-align:center;padding:28px 6px}
.ab-ende .gr{font:700 54px/1 system-ui;color:#7de6f0;font-variant-numeric:tabular-nums}
.ab-ende p{font-size:16px;color:#eaaac7;line-height:1.5;margin:14px 0 0}
.ab-li{text-align:left;padding:10px 0;border-bottom:1px solid rgba(248,142,190,.1);font-size:14px;line-height:1.45;color:#faaccf}
.ab-li:last-child{border-bottom:0}
.ab-li em{display:block;font-style:normal;color:#7de6f0;margin-top:3px}
.ab-lad{display:flex;align-items:center;gap:11px;padding:22px 4px;color:#af8bb8;font-size:14px}
.ab-ring{width:19px;height:19px;border-radius:50%;border:2px solid rgba(244,75,151,.3);border-top-color:#7de6f0;animation:ab-dreh .9s linear infinite;flex:0 0 19px}
@keyframes ab-dreh{to{transform:rotate(360deg)}}`;
  document.head.appendChild(css);

  const ov = document.createElement("div");
  ov.className = "ab-ov";
  ov.innerHTML = `<div class="ab-win"><div class="ab-hd"><button class="ab-x" id="ab-zur">‹</button><b id="ab-tt">ABFRAGE</b><button class="ab-x" id="ab-x">✕</button></div>
    <div class="ab-body" id="ab-body"></div><div class="ab-foot" id="ab-foot"></div></div>`;
  document.body.appendChild(ov);
  ov.addEventListener("click", (e) => { if (e.target === ov) zu(); });
  let zurueck = null;
  $("ab-x").addEventListener("click", () => zu());
  $("ab-zur").addEventListener("click", () => (zurueck ? zurueck() : zu()));

  function zeig(t, html, foot, back) {
    $("ab-tt").textContent = t; $("ab-body").innerHTML = html; $("ab-foot").innerHTML = foot || "";
    zurueck = back || null;
    $("ab-zur").style.visibility = back ? "" : "hidden";
    $("ab-body").scrollTop = 0;
  }
  const zu = () => { ov.classList.remove("on"); S = null; };

  // --- Übersicht ------------------------------------------------------------------------------
  function start() {
    const d = hol("abfrage") || {};
    const st = d.stapel || [];
    let h = "";
    if (!st.length) {
      h = `<div class="ab-leer">Hier liegt noch kein Lernstoff.<br><br>
        Fotografier am Handy ein Blatt ab – unter Schule, Lernen und Abfragen.<br>
        Was dabei herauskommt, schickt das Handy von selbst hierher.</div>`;
    } else {
      const dran = st.filter((s) => s.faellig > 0);
      if (dran.length) h += `<div class="ab-h">JETZT DRAN</div>` + dran.map(karte).join("");
      const rest = st.filter((s) => !s.faellig);
      if (rest.length) h += `<div class="ab-h">${dran.length ? "SITZT SCHON" : "DEIN STOFF"}</div>` + rest.map(karte).join("");
    }
    zeig("ABFRAGE", h, st.length ? `<button class="ab-b ok" id="ab-alles">Alles abfragen</button>` : "", null);
    const al = $("ab-alles");
    if (al) al.addEventListener("click", () => modusWahl({}, "Alles"));
    $("ab-body").querySelectorAll("[data-s]").forEach((e) => e.addEventListener("click", () => {
      const s = st.find((x) => x.id === e.dataset.s);
      if (s) modusWahl({ stapel: s.id }, s.titel);
    }));
  }

  const BEARB = { loesen: "gelöst", korrektur: "korrigiert" };
  function karte(s) {
    const t = [];
    if (s.fach) t.push(`<span class="ab-tag">${esc(s.fach)}</span>`);
    t.push(`<span class="ab-tag">${s.karten} Karten</span>`);
    if (s.faellig) t.push(`<span class="ab-tag dran">${s.faellig} dran</span>`);
    if (BEARB[s.art]) t.push(`<span class="ab-tag">am Handy ${BEARB[s.art]}</span>`);
    return `<button class="ab-st" data-s="${esc(s.id)}"><b>${esc(s.titel || "Ohne Titel")}</b>
      <div class="ab-tags">${t.join("")}</div></button>`;
  }

  // --- Spielart -------------------------------------------------------------------------------
  let rundeLaenge = 10;

  function modusWahl(sel, name) {
    const d = hol("abfrage") || {};
    const zaehlt = (s) => sel.stapel ? s.id === sel.stapel
      : sel.fach ? (s.fach || "").toLowerCase() === sel.fach.toLowerCase() : true;
    const da = (d.stapel || []).filter(zaehlt).reduce((n, s) => n + (s.karten || 0), 0);
    const laengen = [10, 20, 40].filter((n) => n < da).concat([da]);
    if (rundeLaenge > da) rundeLaenge = da;
    if (!laengen.includes(rundeLaenge)) rundeLaenge = laengen[0];

    zeig("WIE SOLL ICH FRAGEN?",
      `<div class="ab-note">${esc(name || "")}${da ? " · " + da + " Karten" : ""}</div>` +
      (laengen.length > 1 ? `<div class="ab-h">WIE VIELE FRAGEN?</div>
         <div class="ab-tags" id="ab-laenge" style="margin-bottom:14px">${laengen.map((n) =>
           `<button class="ab-st" style="display:inline-block;width:auto;margin:0 6px 0 0;padding:9px 14px" data-n="${n}">${n === da ? "alle " + n : n}</button>`).join("")}</div>` : "") +
      `<div class="ab-modi">
         <button class="ab-m" data-m="schreiben"><i>⌨</i><b>Schreiben</b><small>Du tippst die Antwort. Sinngemäß richtig reicht.</small></button>
         <button class="ab-m" data-m="quiz"><i>◆</i><b>Quiz</b><small>Vier Möglichkeiten, du klickst die richtige an.</small></button>
       </div>
       <div class="ab-note" style="margin-top:16px">Laut antworten geht am Handy – hier am PC würde dir das Mikrofon ins normale Gespräch laufen.</div>`,
      "", start);
    const malen = () => $("ab-body").querySelectorAll("[data-n]").forEach((x) =>
      x.style.borderColor = (+x.dataset.n === rundeLaenge) ? "var(--akzent,#C45CFF)" : "");
    $("ab-body").querySelectorAll("[data-n]").forEach((e) => e.addEventListener("click", () => { rundeLaenge = +e.dataset.n; malen(); }));
    malen();
    $("ab-body").querySelectorAll("[data-m]").forEach((e) => e.addEventListener("click", () => losgehen(sel, e.dataset.m, name)));
  }

  // --- Abfrage --------------------------------------------------------------------------------
  let S = null;

  function losgehen(sel, modus, name) {
    const d = hol("abfrage_runde", { fach: sel.fach || "", stapel: sel.stapel || "", anzahl: rundeLaenge || 10 }) || {};
    if (!d.ok || !(d.karten || []).length) {
      zeig("NICHTS DA", `<div class="ab-leer">${esc(d.text || "Dafür habe ich keine Karten.")}</div>`, "", start);
      return;
    }
    S = { k: d.karten, i: 0, modus, rich: 0, fehler: [], name: name || d.titel || d.fach || "" };
    frage();
  }

  const TYP = { luecke: "LÜCKE", wahr: "STIMMT DAS?", rechnen: "RECHNEN", begriff: "BEGRIFF" };
  const kopf = () => { const t = TYP[(S.k[S.i] || {}).typ];
    return `<div class="ab-bar"><i style="width:${Math.round(S.i / S.k.length * 100)}%"></i></div>
      <div class="ab-note" style="margin:0 0 2px">Frage ${S.i + 1} von ${S.k.length}${S.name ? " · " + esc(S.name) : ""}${
        t ? ` · <b style="color:#7de6f0">${t}</b>` : ""}</div>`; };

  const ABC = "ABCD";

  function frage() {
    if (S.i >= S.k.length) return ende();
    const k = S.k[S.i];
    // Fragen nach konkreten Zahlen, Jahren oder Reihenfolgen kann man nicht frei beantworten –
    // da gehoeren die Moeglichkeiten dazu, auch wenn er eigentlich schreiben wollte.
    const wahl = !!k.wahl && (k.quiz || []).length > 1;
    if (S.modus === "quiz" || wahl) {
      zeig("QUIZ", kopf() + `<div class="ab-frage">${esc(k.f)}</div>
        <div class="ab-quiz">${(k.quiz || []).map((o, i) => `<button class="ab-q" data-o="${i}" data-t="${esc(o)}"><b>${ABC[i]}</b>${esc(o)}</button>`).join("")}</div>
        <div id="ab-erg"></div>`, "", abbruch);
      $("ab-body").querySelectorAll("[data-o]").forEach((e) => e.addEventListener("click", () => {
        const gew = k.quiz[+e.dataset.o], ok = gew === k.a;
        $("ab-body").querySelectorAll(".ab-q").forEach((x) => {
          x.disabled = true;
          if (x.dataset.t === k.a) x.classList.add("rich");
          else if (x === e) x.classList.add("falsch");
        });
        fertig(ok, "", gew);
      }));
    } else {
      zeig("SCHREIBEN", kopf() + `<div class="ab-frage">${esc(k.f)}</div>
        <input class="ab-in" id="ab-ant" placeholder="Deine Antwort" autocomplete="off">
        <div id="ab-erg"></div>`,
        `<button class="ab-b" id="ab-weiss">Weiß ich nicht</button><button class="ab-b ok" id="ab-ab">Prüfen</button>`, abbruch);
      const inp = $("ab-ant");
      setTimeout(() => inp.focus(), 80);
      const ab = () => {
        const v = inp.value.trim(); if (!v) return;
        $("ab-ab").disabled = true; inp.disabled = true;
        $("ab-erg").innerHTML = `<div class="ab-lad"><div class="ab-ring"></div><div>Ich schau mir das an …</div></div>`;
        holLang("abfrage_pruefen", { frage: k.f, richtig: k.a, gesagt: v })
          .then((r) => (r && r.unsicher) ? unsicher(v) : fertig(!!(r && r.ok), (r && r.text) || "", v));
      };
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") ab(); });
      $("ab-ab").addEventListener("click", ab);
      $("ab-weiss").addEventListener("click", () => { inp.disabled = true; fertig(false, "", ""); });
    }
  }

  /** Konnte er es nicht beurteilen: du entscheidest, statt dass eine richtige Antwort als falsch zählt. */
  function unsicher(gesagt) {
    const k = S.k[S.i];
    $("ab-erg").innerHTML = `<div class="ab-erg"><b style="color:#f99fc7">RICHTIG WÄRE</b>${esc(k.a)}
      <div style="margin-top:9px;color:#af8bb8;font-size:14px">Ich komme gerade nicht ans Modell, um das zu beurteilen – sag du, ob es das getroffen hat.</div></div>`;
    $("ab-foot").innerHTML = `<button class="ab-b" id="ab-nein2">Hatte ich nicht</button><button class="ab-b ok" id="ab-ja2">Hatte ich</button>`;
    $("ab-ja2").addEventListener("click", () => fertig(true, "Gut – dann weiter.", gesagt));
    $("ab-nein2").addEventListener("click", () => fertig(false, "", gesagt));
  }

  function fertig(ok, text, gesagt) {
    const k = S.k[S.i];
    hol("abfrage_merken", { stapel: k.stapel, i: k.i, ok: ok ? "1" : "0" });
    if (ok) S.rich++; else S.fehler.push({ f: k.f, a: k.a, g: gesagt });
    $("ab-erg").innerHTML = `<div class="ab-erg ${ok ? "ja" : "nein"}"><b>${ok ? "RICHTIG" : "LEIDER NICHT"}</b>${
      ok ? esc(text || "") : "Richtig wäre: " + esc(k.a) + (text ? "<br>" + esc(text) : "")}</div>`;
    const letzte = S.i >= S.k.length - 1;
    $("ab-foot").innerHTML = `<button class="ab-b ok" id="ab-next">${letzte ? "Auswertung" : "Weiter"}</button>`;
    const n = $("ab-next");
    n.addEventListener("click", () => { S.i++; frage(); });
    setTimeout(() => n.focus(), 40);
  }

  function ende() {
    const p = Math.round(S.rich / S.k.length * 100);
    const lob = p === 100 ? "Alles richtig. Das sitzt." : p >= 80 ? "Stark – fast alles sitzt."
      : p >= 50 ? "Solide Grundlage, der Rest kommt." : "Noch wacklig – aber genau dafür üben wir ja.";
    zeig("AUSWERTUNG",
      `<div class="ab-ende"><div class="gr">${S.rich}/${S.k.length}</div><p>${esc(lob)}</p>
        ${S.fehler.length ? `<div style="margin-top:20px"><div class="ab-h">DAS NOCHMAL ANSCHAUEN</div>` +
          S.fehler.map((f) => `<div class="ab-li">${esc(f.f)}<em>${esc(f.a)}</em></div>`).join("") + `</div>` : ""}</div>`,
      `<button class="ab-b" id="ab-fertig2">Fertig</button>` +
      (S.fehler.length ? `<button class="ab-b ok" id="ab-wdh">Fehler nochmal</button>` : ""), null);
    $("ab-fertig2").addEventListener("click", start);
    const w = $("ab-wdh");
    if (w) w.addEventListener("click", () => {
      const k = S.k.filter((x) => S.fehler.some((f) => f.f === x.f));
      S = { k, i: 0, modus: S.modus, rich: 0, fehler: [], name: S.name };
      frage();
    });
  }

  function abbruch() { S = null; start(); }

  function open() { ov.classList.add("on"); start(); }
  window.JAbfrage = { open, close: zu };

  // Knopf oben in die Leiste, neben die Modi
  const host = document.querySelector(".top #feedbtn-f");
  if (host) {
    const b = document.createElement("div");
    b.className = "mdbtn"; b.id = "abbtn"; b.title = "Abfrage: Lernkarten vom Handy";
    b.innerHTML = "<b>✎</b>ABFRAGE";
    host.parentNode.insertBefore(b, host);
    b.addEventListener("click", open);
  }

  // "frag mich ab" im Gespräch: der PC schickt das Ereignis, wir machen auf
  { const prev = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, d) {
      if (type === "abfrage_auf") { open(); return; }
      return prev && prev.call(window.jarvis, type, d);
    }; }
  addEventListener("keydown", (e) => { if (e.key === "Escape" && ov.classList.contains("on")) zu(); });
})();

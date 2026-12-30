/* Probearbeit (Wunsch 09.12.): eine ganze Arbeit im Stil deines Lehrers – in der App mit Timer schreiben
   oder als PDF ausdrucken (mit Lösungsblatt). Korrektur mit Punkten pro Aufgabe und Note. Logik: Ueben.kt */
(() => {
  const L = window.JLernenIntern; if (!L) return;
  const A = window.Android || {};
  const { esc, zeig, laden, frag, einmal, daten, tage, dstr, ART } = L;
  const $b = () => document.getElementById("ln-body");
  const MT = (t) => (window.JMathe ? window.JMathe.text(t) : esc(t));
  const FIG = (f, o) => (f && window.JMathe ? window.JMathe.figur(f, o) : "");
  const arr = (x) => (Array.isArray(x) ? x : x == null || x === "" ? [] : [x]);

  const css = document.createElement("style");
  css.textContent = `
.pr-deck,.pr-a,.pr-zahl,.pr-uhr,.pr-li{font-family:system-ui,sans-serif}
.pr-deck{text-align:center;padding:18px 8px 6px}
.pr-deck .t{font:800 22px/1.25 system-ui;color:hsl(calc(var(--tonH,300) - 3) 56% 96%)}
.pr-deck .s{font-size:14px;color:hsl(var(--tonH,300) 25% 63%);margin-top:6px}
.pr-zahl{display:flex;gap:8px;margin:16px 0}
.pr-zahl div{flex:1;text-align:center;padding:12px 6px;border-radius:14px;background:rgba(0,0,0,.3);border:1px solid hsl(var(--ton,333) 88% 73% / .2)}
.pr-zahl b{display:block;font:800 20px/1 system-ui;color:hsl(calc(var(--ton2,185) - 1) 79% 72%)}
.pr-zahl small{display:block;margin-top:5px;font-size:11.5px;color:hsl(var(--tonH,300) 25% 63%)}
.pr-uhr{position:sticky;top:0;z-index:3;margin:0 -16px 12px;padding:8px 16px;background:rgba(3,8,6,.95);display:flex;align-items:center;gap:10px;font:700 14px/1 system-ui;color:#ffe6cc}
.pr-uhr .bar{flex:1;height:6px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}
.pr-uhr .bar i{display:block;height:100%;background:linear-gradient(90deg,#7de6f0,#ffd27a,#ff8a6a);transition:width 1s linear}
.pr-a{color:hsl(calc(var(--tonH,300) + 8) 56% 89%);margin-bottom:16px;padding:14px;border-radius:16px;background:rgba(0,0,0,.3);border:1px solid hsl(var(--ton,333) 88% 73% / .16)}
.pr-a .k{display:flex;justify-content:space-between;font:700 12.5px/1 system-ui;letter-spacing:.06em;color:hsl(var(--tonH,300) 25% 63%);margin-bottom:8px}
.pr-a .k b{color:#ffd27a}
.pr-a .anw{font:600 15.5px/1.45 system-ui;color:hsl(calc(var(--tonH,300) - 3) 56% 96%);margin-bottom:8px}
.pr-a .mat{font-size:15px;line-height:1.6;color:hsl(calc(var(--tonH,300) + 8) 56% 89%);margin-bottom:10px;white-space:pre-wrap}
.pr-a textarea{width:100%;box-sizing:border-box;min-height:84px;font-size:15.5px;line-height:1.45;padding:10px 12px;border-radius:12px;border:1px solid hsl(161 69% 37% / .6);background:rgba(0,0,0,.4);color:#faeffa;outline:none;resize:vertical}
.pr-opt{display:flex;flex-direction:column;gap:6px}
.pr-opt label{color:hsl(calc(var(--tonH,300) + 8) 56% 89%);display:flex;gap:9px;align-items:flex-start;padding:10px 12px;border-radius:11px;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.08);font-size:14.5px;line-height:1.35}
.pr-note{font:900 64px/1 system-ui;text-align:center;margin:8px 0 2px}
.pr-bew{color:#faedfa;margin-top:10px;padding:10px 12px;border-radius:12px;font-size:14px;line-height:1.5}
.pr-bew.gut{background:rgba(248,151,195,.1);border-left:3px solid #7de6f0}
.pr-bew.halb{background:rgba(255,210,122,.1);border-left:3px solid #ffd27a}
.pr-bew.schlecht{background:rgba(255,138,106,.1);border-left:3px solid #ff8a6a}
.pr-dein{font-size:13.5px;opacity:.75;margin-bottom:6px;white-space:pre-wrap}
.pr-li{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:12px;width:100%;cursor:pointer;margin-bottom:8px;padding:11px 13px;border-radius:14px;border:1px solid rgba(215,168,255,.3);background:linear-gradient(170deg,rgba(160,100,255,.13),rgba(0,0,0,.3))}
.pr-li .tx{flex:1;min-width:0}.pr-li .tx b{display:block;font:600 15px/1.25 system-ui;color:#f0e4ff}.pr-li .tx small{display:block;margin-top:3px;font-size:12.5px;color:#bba6d6}
.pr-li .n{font:900 22px/1 system-ui;color:#d7a8ff;min-width:34px;text-align:center}`;
  document.head.appendChild(css);

  const noteFarbe = (n) => { const z = parseInt(n, 10); return z <= 2 ? "#7de6f0" : z === 3 ? "#ffd27a" : z === 4 ? "#ffb347" : "#ff8a6a"; };
  const liste = () => { try { return JSON.parse(A.probeListe() || "[]"); } catch (e) { return []; } };

  // --- Übersicht: Liste vergangener Probearbeiten ---
  function listeHtml() {
    const l = liste(); if (!l.length) return "";
    return `<div class="ln-h">DEINE PROBEARBEITEN</div>` + l.slice(0, 5).map((p) => `<button class="pr-li" data-pr="${esc(p.id)}"><div class="tx"><b>${esc(p.titel)}</b>
      <small>${esc(p.fach || "")} · ${p.minuten} Min. · ${p.punkte} Punkte · ${new Date(p.ts).toLocaleDateString("de-DE")}</small></div>
      <div class="n" style="color:${p.note ? noteFarbe(p.note) : "#bba6d6"}">${p.note ? esc(p.note) : "–"}</div></button>`).join("");
  }
  function listeDran() { $b().querySelectorAll("[data-pr]").forEach((e) => e.addEventListener("click", () => deckblatt(e.dataset.pr))); }

  // --- Einrichten ---
  function setup(o) {
    o = o || {};
    const d = daten(), ar = d.arbeiten || [];
    let fach = o.fach || "", ziel = o.ziel || "", minuten = 45;
    zeig("PROBEARBEIT",
      `<div class="ln-note">Eine komplette Arbeit wie beim Lehrer – mit Punkten, Zeit und Note. In der App schreiben oder ausdrucken.</div>
       <div class="ln-h">FÜR WELCHE ARBEIT?</div>
       <div class="ln-chips" id="pr-ziel"><button class="ln-chip${ziel ? "" : " on"}" data-z="">Einfach so</button>
         ${ar.map((a) => `<button class="ln-chip${a.id === ziel ? " on" : ""}" data-z="${esc(a.id)}">${esc(ART[a.art] || "Arbeit")}${a.fach ? " " + esc(a.fach) : ""} · ${esc(dstr(a.datum))}</button>`).join("")}</div>
       <div class="ln-h">FACH</div><div class="ln-chips" id="pr-fach"></div>
       <div class="ln-h">WAS KOMMT DRAN?</div>
       <textarea class="ln-in" id="pr-themen" rows="3" placeholder="z. B. Strahlensätze, Ähnlichkeit, Maßstab">${esc(o.themen || "")}</textarea>
       <div class="ln-h">WIE LANGE?</div>
       <div class="ln-chips" id="pr-min">${[30, 45, 60, 90].map((m) => `<button class="ln-chip${m === 45 ? " on" : ""}" data-m="${m}">${m} Min.</button>`).join("")}</div>
       <div class="ln-note" id="pr-hin"></div>`,
      `<button class="ln-b ok gross" id="pr-bau">Probearbeit erstellen</button>`, L.start);
    const fachSetzen = (v) => { fach = v; const n = (JSON.parse(A.uebenListe() || "{}").vorlagen || []).filter((x) => (x.fach || "").toLowerCase() === v.toLowerCase()).length;
      document.getElementById("pr-hin").textContent = n ? `Im Stil deiner ${n} alten ${v}-Arbeit${n > 1 ? "en" : ""}.` : "Tipp: Mit einer abfotografierten alten Arbeit triffst du den Stil deines Lehrers."; };
    window.JUeben.fachWahl("pr-fach", d.faecher || [], fach, fachSetzen);
    if (fach) fachSetzen(fach);
    $b().querySelectorAll("#pr-min [data-m]").forEach((e) => e.addEventListener("click", () => { $b().querySelectorAll("#pr-min .ln-chip").forEach((x) => x.classList.remove("on")); e.classList.add("on"); minuten = +e.dataset.m; }));
    $b().querySelectorAll("#pr-ziel [data-z]").forEach((e) => e.addEventListener("click", () => {
      $b().querySelectorAll("#pr-ziel .ln-chip").forEach((x) => x.classList.remove("on")); e.classList.add("on"); ziel = e.dataset.z;
      const a = ar.find((x) => x.id === ziel);
      if (a) { if (a.fach) { window.JUeben.fachWahl("pr-fach", d.faecher || [], a.fach, fachSetzen); fachSetzen(a.fach); } const t = document.getElementById("pr-themen"); if (!t.value.trim() && a.text) t.value = a.text; }
    }));
    document.getElementById("pr-bau").addEventListener("click", async () => {
      const themen = document.getElementById("pr-themen").value.trim();
      if (!fach && !themen) { document.getElementById("pr-hin").textContent = "Sag mir das Fach oder die Themen."; return; }
      laden(`Ich schreibe dir eine ${minuten}-Minuten-Arbeit${fach ? " in " + fach : ""} …\nDas dauert etwa eine halbe Minute.`);
      let r = {}; try { A.probeBauen(fach, themen, ziel, minuten); r = await einmal("probe_bau"); } catch (e) { r = { ok: false, text: "Ging gerade nicht." }; }
      if (!r.ok) { zeig("HAT NICHT GEKLAPPT", `<div class="ln-leer">${esc(r.text || "")}</div>`, `<button class="ln-b ok gross" id="pr-n">Nochmal</button>`, () => setup(o));
        document.getElementById("pr-n").addEventListener("click", () => setup({ fach, themen, ziel })); return; }
      deckblatt(r.probe.id);
    });
  }

  const holen = (id) => { try { return JSON.parse(A.probeGet(id) || "{}"); } catch (e) { return {}; } };

  // --- Deckblatt ---
  function deckblatt(id) {
    const p = holen(id); if (!p.id) return L.start();
    const e = p.ergebnis;
    zeig("PROBEARBEIT",
      `<div class="pr-deck"><div class="t">${esc(p.titel)}</div><div class="s">${esc(p.fach || "")}${p.vorlage ? " · im Stil deines Lehrers" : ""}</div></div>
       <div class="pr-zahl"><div><b>${p.minuten}</b><small>Minuten</small></div><div><b>${(p.aufgaben || []).length}</b><small>Aufgaben</small></div><div><b>${p.punkte}</b><small>Punkte</small></div></div>
       ${e ? `<div class="pr-zahl"><div><b style="color:${noteFarbe(e.note)}">${esc(e.note)}</b><small>Note</small></div><div><b>${Math.round(e.erreicht * 10) / 10}/${e.max}</b><small>Punkte</small></div></div>` : ""}
       <div class="ln-modi">
         <button class="ln-m" id="pr-los"><i>⏱</i><div><b>${e ? "Nochmal schreiben" : "Jetzt schreiben"}</b><small>Mit Timer, danach korrigiere ich wie dein Lehrer</small></div></button>
         <button class="ln-m" id="pr-druck"><i>🖨</i><div><b>Ausdrucken / als PDF</b><small>Aufgabenblatt zum Ausdrucken</small></div></button>
         <button class="ln-m" id="pr-druckl"><i>📄</i><div><b>Mit Lösungen drucken</b><small>Lösungsblatt hinten dran – zum Selbstkorrigieren</small></div></button>
         ${e ? `<button class="ln-m" id="pr-erg"><i>✔</i><div><b>Korrektur ansehen</b><small>Punkte und Kommentar pro Aufgabe</small></div></button>` : ""}
         <button class="ln-m" id="pr-weg"><i>🗑</i><div><b>Löschen</b><small>Probearbeit ist dann weg</small></div></button></div>`, "", L.start);
    document.getElementById("pr-los").addEventListener("click", () => schreiben(p));
    document.getElementById("pr-druck").addEventListener("click", () => drucken(p, false));
    document.getElementById("pr-druckl").addEventListener("click", () => drucken(p, true));
    const eb = document.getElementById("pr-erg"); if (eb) eb.addEventListener("click", () => ergebnis(p, e));
    document.getElementById("pr-weg").addEventListener("click", () => frag("Probearbeit „" + p.titel + "“ löschen?", "Löschen", () => { try { A.probeWeg(p.id); } catch (er) {} L.start(); }));
  }

  // --- Schreiben (mit Timer) ---
  let uhr = null;
  function schreiben(p) {
    const auf = p.aufgaben || [], ende = Date.now() + p.minuten * 60000;
    const feld = (a, i) => {
      if (a.typ === "auswahl" && arr(a.optionen).length) return `<div class="pr-opt">${arr(a.optionen).map((o, k) => `<label><input type="radio" name="pr${i}" value="${esc(o)}"> <span>${MT(o)}</span></label>`).join("")}</div>`;
      return `<textarea data-i="${i}" placeholder="Deine Lösung${a.typ === "rechnen" ? " – mit Rechenweg" : ""}"></textarea>`;
    };
    zeig("PROBEARBEIT · " + (p.fach || "").toUpperCase(),
      `<div class="pr-uhr"><span id="pr-rest">${p.minuten}:00</span><div class="bar"><i id="pr-bar" style="width:100%"></i></div><span>${p.punkte} P.</span></div>` +
      auf.map((a, i) => `<div class="pr-a"><div class="k"><span>AUFGABE ${esc(a.nr)}</span><b>${a.punkte} P.</b></div>
        <div class="anw">${MT(a.anweisung)}</div>${FIG(a.figur)}${a.text ? `<div class="mat">${MT(a.text)}</div>` : ""}${feld(a, i)}</div>`).join(""),
      `<button class="ln-b ok gross" id="pr-ab">Abgeben</button>`, () => frag("Probearbeit abbrechen? Deine Antworten gehen verloren.", "Abbrechen", () => { clearInterval(uhr); deckblatt(p.id); }));
    clearInterval(uhr);
    const tick = () => {
      const r = Math.max(0, ende - Date.now()); const m = Math.floor(r / 60000), s = Math.floor(r / 1000) % 60;
      const el = document.getElementById("pr-rest"); if (!el) { clearInterval(uhr); return; }
      el.textContent = m + ":" + String(s).padStart(2, "0"); document.getElementById("pr-bar").style.width = (r / (p.minuten * 600)) + "%";
      if (r <= 0) { clearInterval(uhr); frag("Die Zeit ist um! Ich sammle ein.", "Abgeben", abgeben); }
    };
    uhr = setInterval(tick, 1000); tick();
    const abgeben = async () => {
      clearInterval(uhr);
      const ant = {};
      auf.forEach((a, i) => { const t = $b().querySelector(`textarea[data-i="${i}"]`); const r = $b().querySelector(`input[name="pr${i}"]:checked`);
        ant[a.nr] = t ? t.value.trim() : r ? r.value : ""; });
      laden("Ich korrigiere wie dein Lehrer …\nPunkte pro Aufgabe, dann die Note.");
      let r = {}; try { A.probeKorrigieren(p.id, JSON.stringify(ant)); r = await einmal("probe_korr"); } catch (e) { r = { ok: false, text: "Ging gerade nicht." }; }
      if (!r.ok) { zeig("KORREKTUR GING NICHT", `<div class="ln-leer">${esc(r.text || "")}</div>`, `<button class="ln-b ok gross" id="pr-nk">Zurück</button>`, () => deckblatt(p.id));
        document.getElementById("pr-nk").addEventListener("click", () => deckblatt(p.id)); return; }
      const e = r.ergebnis;
      if (window.JSpiel) { try { const x = Math.round(e.erreicht * 2); const s = JSON.parse(A.spielXp(x, true, 0, e.prozent >= 92) || "{}"); } catch (er) {} }
      if (e.prozent >= 81 && window.JSpiel) window.JSpiel.konfetti(80);
      ergebnis(holen(p.id), e);
    };
    document.getElementById("pr-ab").addEventListener("click", () => frag("Wirklich abgeben?", "Abgeben", abgeben));
  }

  // --- Ergebnis ---
  function ergebnis(p, e) {
    const auf = p.aufgaben || [], bew = e.bewertung || {}, ant = e.antworten || {};
    const schwach = [...new Set(auf.filter((a) => { const b = bew[a.nr]; return b && a.punkte && b.punkte / a.punkte < 0.6; }).map((a) => a.thema).filter(Boolean))];
    zeig("KORREKTUR",
      `<div class="pr-note" style="color:${noteFarbe(e.note)}">${esc(e.note)}</div>
       <div class="pr-deck" style="padding-top:0"><div class="s">${Math.round(e.erreicht * 10) / 10} von ${e.max} Punkten · ${Math.round(e.prozent)} %</div></div>
       ${e.gesamt ? `<div class="ue-tipp" style="margin:10px 0 14px">${MT(e.gesamt)}</div>` : ""}` +
      auf.map((a) => { const b = bew[a.nr] || { punkte: 0, kommentar: "" }; const q = a.punkte ? b.punkte / a.punkte : 0;
        return `<div class="pr-a"><div class="k"><span>AUFGABE ${esc(a.nr)}</span><b>${Math.round(b.punkte * 10) / 10}/${a.punkte} P.</b></div>
          <div class="anw">${MT(a.anweisung)}</div>${FIG(a.figur)}
          ${ant[a.nr] ? `<div class="pr-dein">Du: ${MT(ant[a.nr])}</div>` : `<div class="pr-dein">Du: (leer)</div>`}
          <div class="pr-bew ${q >= 0.85 ? "gut" : q >= 0.4 ? "halb" : "schlecht"}">${b.kommentar ? MT(b.kommentar) + "<br>" : ""}<span style="opacity:.75">Lösung:</span> ${MT(Array.isArray(a.loesung) ? a.loesung.join(" · ") : a.loesung)}</div></div>`; }).join(""),
      (schwach.length ? `<button class="ln-b" id="pr-tr">Training zu ${esc(schwach.slice(0, 2).join(", "))}</button>` : "") +
      `<button class="ln-b ok" id="pr-zu">Fertig</button>`, () => deckblatt(p.id));
    document.getElementById("pr-zu").addEventListener("click", L.start);
    const tr = document.getElementById("pr-tr");
    if (tr) tr.addEventListener("click", () => window.JUeben.setup({ fach: p.fach, themen: schwach.join(", "), ziel: p.ziel }));
  }

  // --- Drucken: sauberes Aufgabenblatt (schwarz auf weiß), optional mit Lösungsblatt ---
  function drucken(p, mitLoesung) {
    const auf = p.aufgaben || [];
    const fig = (f) => FIG(f, { farbe: "#000", label: "#000", akzent: "#555" });
    const linien = (a) => { const n = a.typ === "auswahl" ? 0 : Math.min(14, 3 + (a.punkte || 2)); return n ? `<div class="lin">${"<div></div>".repeat(n)}</div>` : ""; };
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(p.titel)}</title><style>
      @page{size:A4;margin:16mm 15mm}
      body{font:11.5pt/1.5 "Helvetica Neue",Arial,sans-serif;color:#000;margin:0}
      .kopf{display:flex;justify-content:space-between;border-bottom:2px solid #000;padding-bottom:6px;margin-bottom:4px}
      .kopf h1{font-size:17pt;margin:0}.kopf .r{text-align:right;font-size:10pt}
      .felder{display:flex;gap:18px;font-size:10.5pt;margin:8px 0 14px}.felder span{flex:1;border-bottom:1px solid #000;padding-top:14px}
      .a{margin:0 0 12px;break-inside:avoid}
      .a .k{display:flex;justify-content:space-between;font-weight:700;margin-bottom:3px}
      .mat{margin:4px 0 6px;white-space:pre-wrap}
      .opt{margin:4px 0 4px 18px}.opt div{margin:2px 0}
      .lin div{height:8.5mm;border-bottom:1px solid #999}
      .m-fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 .12em;line-height:1.05;font-size:.92em}
      .m-fr>span:first-child{border-bottom:1.2px solid #000;padding:0 .18em .05em}.m-fr>span:last-child{padding:.05em .18em 0}
      .m-sq>span{border-top:1.2px solid #000;padding:0 .1em}
      .m-fig{display:block;width:85mm;margin:4px 0}.m-fig text{font:600 12px Arial}.m-figt{font-size:9.5pt;color:#444}
      .neu{break-before:page}.loe{margin:4px 0 2px;padding:6px 8px;border-left:3px solid #000;background:#f2f2f2;white-space:pre-wrap}
      .erw{font-size:9.5pt;color:#444}.fuss{margin-top:18px;font-size:9pt;color:#666;text-align:center}
      .note td{border:1px solid #000;padding:3px 8px;font-size:9.5pt;text-align:center}
    </style></head><body>
      <div class="kopf"><h1>${esc(p.titel)}</h1><div class="r">${esc(p.fach || "")} · ${p.minuten} Minuten<br>${p.punkte} Punkte</div></div>
      <div class="felder"><span>Name:</span><span>Datum:</span><span>Punkte: ____ / ${p.punkte}</span><span>Note:</span></div>
      ${auf.map((a) => `<div class="a"><div class="k"><span>Aufgabe ${esc(a.nr)}</span><span>${a.punkte} P.</span></div>
        <div>${MT(a.anweisung)}</div>${fig(a.figur)}${a.text ? `<div class="mat">${MT(a.text)}</div>` : ""}
        ${a.typ === "auswahl" ? `<div class="opt">${arr(a.optionen).map((o) => `<div>☐ ${MT(o)}</div>`).join("")}</div>` : ""}${linien(a)}</div>`).join("")}
      <table class="note" style="border-collapse:collapse;margin-top:10px"><tr><td>Note</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr>
        <tr><td>ab Punkte</td>${[92, 81, 67, 50, 30, 0].map((g) => `<td>${String(Math.ceil(p.punkte * g / 50) / 2).replace(".", ",")}</td>`).join("")}</tr></table>
      ${mitLoesung ? `<div class="neu"><div class="kopf"><h1>Lösungen</h1><div class="r">${esc(p.titel)}</div></div>
        ${auf.map((a) => `<div class="a"><div class="k"><span>Aufgabe ${esc(a.nr)}</span><span>${a.punkte} P.</span></div>
          <div class="loe">${MT(Array.isArray(a.loesung) ? a.loesung.join(" · ") : a.loesung)}</div>${a.erwartung ? `<div class="erw">Punkte: ${MT(a.erwartung)}</div>` : ""}</div>`).join("")}</div>` : ""}
      <div class="fuss">Erstellt von Vector · Probearbeit</div></body></html>`;
    if (A.drucken) { try { A.drucken(html, p.titel + (mitLoesung ? " mit Loesungen" : "")); } catch (e) {} }
    else { const w = window.open(""); if (w) { w.document.write(html); w.document.close(); w.print(); } }
  }

  window.JProbe = { setup, deckblatt, listeHtml, listeDran };
})();

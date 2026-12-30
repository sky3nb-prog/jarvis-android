/* Strategisch lernen (Wunsch 09.12.): Training aus Themen, alte Arbeiten als Vorlage, Schnell lösen.
   Hängt sich in die Lernen-Oberfläche (lernen.js) ein und nutzt deren Bausteine. Logik dahinter: Ueben.kt */
(() => {
  const L = window.JLernenIntern;
  if (!L) return;
  const A = window.Android || {};
  const { esc, zeig, laden, frag, einmal, daten, tage, dstr, ART } = L;
  const $b = () => document.getElementById("ln-body");
  const MT = (t) => (window.JMathe ? window.JMathe.text(t) : esc(t));
  const FIG = (f) => (f && window.JMathe ? window.JMathe.figur(f) : "");

  const css = document.createElement("style");
  css.textContent = `
.ue-kach{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:2px 0 12px}
.ue-k{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;
 padding:14px 6px;border-radius:16px;border:1px solid hsl(var(--ton,333) 88% 73% / .28);background:linear-gradient(165deg,hsl(var(--ton,333) 88% 63% / .22),rgba(0,0,0,.3))}
.ue-schule{display:flex;align-items:center;gap:8px;margin:-4px 0 12px;padding:10px 12px;border-radius:12px;cursor:pointer;font-size:13px;color:hsl(var(--ton,333) 60% 79%);border:1px dashed hsl(calc(var(--ton,333) - 1) 88% 28%)}
.ue-schule span{flex:1}.ue-schule b{opacity:.6}
select.ln-in{appearance:auto}
.ue-k i{font-style:normal;font-size:24px;line-height:1}
.ue-k b{font:700 12.5px/1.2 system-ui,sans-serif;color:hsl(calc(var(--tonH,300) + 8) 56% 89%)}
.ue-k small{font-size:10.5px;color:hsl(var(--tonH,300) 25% 63%);line-height:1.25}
.ue-arb{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:12px;width:100%;cursor:pointer;margin-bottom:8px;padding:12px 13px;border-radius:14px;
 border:1px solid rgba(255,176,96,.4);background:linear-gradient(165deg,rgba(255,160,60,.14),rgba(0,0,0,.3))}
.ue-arb .cd{flex:0 0 52px;height:52px;border-radius:13px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(255,160,60,.2);color:#ffd0a0}
.ue-arb .cd b{font:800 20px/1 system-ui;font-variant-numeric:tabular-nums}
.ue-arb .cd small{font-size:9.5px;letter-spacing:.08em;margin-top:2px}
.ue-arb .tx{flex:1;min-width:0}
.ue-arb .tx b{display:block;font:600 15px/1.25 system-ui;color:#ffe6cc}
.ue-arb .tx small{display:block;margin-top:3px;font-size:12.5px;color:#d9b48f;line-height:1.35}
.ue-ring{flex:0 0 44px}
.ue-tr{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:12px;width:100%;cursor:pointer;margin-bottom:8px;padding:12px 13px;border-radius:14px;
 border:1px solid hsl(var(--ton,333) 88% 73% / .2);background:linear-gradient(170deg,hsl(var(--ton,333) 88% 63% / .14),rgba(0,0,0,.3))}
.ue-tr .tx{flex:1;min-width:0}
.ue-tr .tx b{display:block;font:600 15px/1.25 system-ui;color:hsl(calc(var(--tonH,300) + 8) 56% 89%)}
.ue-tr .tx small{display:block;margin-top:3px;font-size:12.5px;color:hsl(var(--tonH,300) 25% 63%);line-height:1.35;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ue-spick{margin-bottom:12px;padding:14px;border-radius:16px;border:1px solid hsl(var(--ton,333) 88% 73% / .22);background:rgba(0,0,0,.3)}
.ue-spick h4{margin:0 0 8px;font:700 13px/1.2 system-ui;letter-spacing:.12em;color:hsl(calc(var(--ton2,185) - 1) 79% 72%);text-transform:uppercase}
.ue-spick p{margin:0 0 10px;font-size:15px;line-height:1.5;color:hsl(calc(var(--tonH,300) + 8) 56% 89%)}
.ue-tab{width:100%;border-collapse:separate;border-spacing:0;margin:4px 0 10px;font-size:13.5px;border-radius:11px;overflow:hidden;border:1px solid hsl(var(--ton,333) 88% 73% / .2)}
.ue-tab th{background:hsl(var(--ton,333) 88% 63% / .35);color:hsl(calc(var(--tonH,300) + 8) 56% 89%);font-weight:700;text-align:left;padding:8px 9px}
.ue-tab td{padding:7px 9px;color:hsl(var(--ton,333) 88% 83%);border-top:1px solid hsl(var(--ton,333) 88% 73% / .12);overflow-wrap:anywhere}
.ue-bsp{margin:0 0 8px;padding:0;list-style:none}
.ue-bsp li{font-size:14px;line-height:1.45;color:hsl(var(--ton,333) 88% 83%);padding:3px 0 3px 16px;position:relative}
.ue-bsp li:before{content:"›";position:absolute;left:3px;color:hsl(calc(var(--ton2,185) - 1) 79% 72%)}
.ue-acht{font-size:13.5px;line-height:1.45;color:#ffd0a0;background:rgba(255,160,60,.12);border-left:3px solid #ffa03c;border-radius:8px;padding:8px 10px}
.ue-kopf{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0 0 12px}
.ue-dots{display:inline-flex;gap:3px;margin-left:auto}
.ue-dots i{width:8px;height:8px;border-radius:50%;background:hsl(var(--ton,333) 88% 63% / .3)}
.ue-dots i.an{background:hsl(calc(var(--ton2,185) - 1) 79% 72%)}
.ue-anw{font:700 16.5px/1.35 system-ui,sans-serif;color:hsl(calc(var(--tonH,300) - 3) 56% 96%);margin:0 0 12px;overflow-wrap:anywhere}
.ue-text{font-size:17px;line-height:1.9;color:hsl(calc(var(--tonH,300) + 8) 56% 89%);margin:0 0 12px;padding:13px 14px;border-radius:14px;background:rgba(0,0,0,.32);
 border:1px solid hsl(var(--ton,333) 88% 73% / .16);overflow-wrap:anywhere;white-space:pre-wrap}
.ue-in{font:600 16px/1.2 system-ui;color:hsl(calc(var(--tonH,300) - 3) 56% 96%);background:hsl(var(--ton,333) 88% 63% / .18);border:0;border-bottom:2px solid hsl(calc(var(--ton2,185) - 1) 79% 72%);
 border-radius:6px 6px 0 0;padding:3px 6px;min-width:60px;outline:none;text-align:center}
.ue-in.ja{border-bottom-color:#7de6f0;background:rgba(248,151,195,.18)}
.ue-in.nein{border-bottom-color:#ff8a6a;background:rgba(255,138,106,.16)}
.ue-zu{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ue-zu button{all:unset;box-sizing:border-box;cursor:pointer;padding:12px 10px;border-radius:12px;font-size:14.5px;line-height:1.3;text-align:center;
 color:hsl(calc(var(--tonH,300) + 8) 56% 89%);border:1px solid hsl(var(--ton,333) 88% 73% / .22);background:rgba(0,0,0,.3);overflow-wrap:anywhere}
.ue-zu button.sel{border-color:hsl(calc(var(--ton2,185) - 1) 79% 72%);background:hsl(var(--ton,333) 88% 63% / .3)}
.ue-zu button.fest{opacity:.85}
.ue-zu button.ja{border-color:#7de6f0;background:rgba(248,151,195,.15)}
.ue-zu button.nein{border-color:#ff8a6a;background:rgba(255,138,106,.14)}
.ue-tipp{margin:10px 0 0;font-size:14px;line-height:1.45;color:#ffe6a8;background:rgba(255,210,90,.1);border-radius:10px;padding:9px 11px}
.ue-gross{display:flex;align-items:center;gap:16px;margin:8px 0 16px}
.ue-gross .z b{display:block;font:800 30px/1 system-ui;color:hsl(calc(var(--ton2,185) - 1) 79% 72%)}
.ue-gross .z small{display:block;margin-top:5px;font-size:13.5px;color:hsl(var(--ton,333) 60% 79%);line-height:1.4}
.ue-bar{margin:0 0 11px}
.ue-bar .k{display:flex;justify-content:space-between;font-size:13.5px;color:hsl(var(--ton,333) 88% 83%);margin-bottom:5px}
.ue-bar .k b{font-weight:600}
.ue-bar .s{height:9px;border-radius:99px;background:rgba(255,255,255,.07);overflow:hidden}
.ue-bar .s i{display:block;height:100%;border-radius:99px;transition:width .6s}
.ue-loes{margin-bottom:10px;padding:13px 14px;border-radius:15px;border:1px solid hsl(var(--ton,333) 88% 73% / .22);background:rgba(0,0,0,.3)}
.ue-loes .nr{font:700 12px/1 system-ui;letter-spacing:.1em;color:hsl(var(--tonH,300) 18% 52%);margin-bottom:6px}
.ue-loes .fr{font-size:13.5px;line-height:1.4;color:hsl(var(--tonH,300) 25% 63%);margin-bottom:8px}
.ue-loes .hin{font-size:17px;line-height:1.5;font-weight:600;color:hsl(calc(var(--tonH,300) - 3) 56% 96%);white-space:pre-wrap;overflow-wrap:anywhere;
 padding:10px 12px;border-radius:11px;background:hsl(var(--ton,333) 88% 63% / .16);border-left:3px solid hsl(calc(var(--ton2,185) - 1) 79% 72%)}
.ue-loes .wg{margin-top:8px;font-size:13px;line-height:1.45;color:hsl(var(--tonH,300) 25% 63%)}
.ue-cp{all:unset;cursor:pointer;float:right;font-size:12px;color:hsl(calc(var(--ton2,185) - 1) 79% 72%);padding:2px 4px}
.ue-vl{all:unset;box-sizing:border-box;display:block;width:100%;cursor:pointer;margin-bottom:8px;padding:12px 13px;border-radius:14px;border:1px solid hsl(var(--ton,333) 88% 73% / .18);background:rgba(0,0,0,.3)}
.ue-vl b{display:block;font:600 15px/1.25 system-ui;color:hsl(calc(var(--tonH,300) + 8) 56% 89%)}
.ue-vl small{display:block;margin-top:3px;font-size:12.5px;color:hsl(var(--tonH,300) 25% 63%);line-height:1.35}`;
  document.head.appendChild(css);

  const TYP = { luecke: "Lücken füllen", umformen: "Umformen", rechnen: "Rechnen", auswahl: "Quiz", zuordnen: "Zuordnen", fehler: "Fehler finden", frei: "Freie Aufgabe" };
  const liste = () => { try { return JSON.parse(A.uebenListe() || "{}"); } catch (e) { return {}; } };
  const prozent = (r, g) => (g ? Math.round((r / g) * 100) : 0);
  const farbe = (p) => (p >= 80 ? "#7de6f0" : p >= 50 ? "#ffd27a" : "#ff8a6a");
  const mischen = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  function ring(p, gr) {
    const r = gr ? 34 : 18, s = gr ? 8 : 5, d = (r + s) * 2, u = 2 * Math.PI * r;
    return `<svg class="ue-ring" width="${d}" height="${d}" viewBox="0 0 ${d} ${d}" style="flex:0 0 ${d}px">
      <circle cx="${d / 2}" cy="${d / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="${s}"/>
      ${p == null ? "" : `<circle cx="${d / 2}" cy="${d / 2}" r="${r}" fill="none" stroke="${farbe(p)}" stroke-width="${s}" stroke-linecap="round"
        stroke-dasharray="${(u * p) / 100} ${u}" transform="rotate(-90 ${d / 2} ${d / 2})"/>`}
      <text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" fill="${p == null ? "#9f78a9" : farbe(p)}" font-family="system-ui" font-weight="700" font-size="${gr ? 17 : 11}">${p == null ? "–" : p + "%"}</text></svg>`;
  }

  // --- Übersicht: oben in "Lernen" -------------------------------------------------------------------------
  function oben(d) {
    const u = liste(), tr = u.trainings || [];
    let h = (window.JSpiel ? window.JSpiel.kopf() : "") + `<div class="ue-kach">
      <button class="ue-k" data-ue="setup"><i>🎯</i><b>Für Arbeit üben</b><small>Themen sagen – ich mach die Aufgaben</small></button>
      <button class="ue-k" data-ue="probe"><i>📝</i><b>Probearbeit</b><small>Mit Zeit, Note – auch zum Drucken</small></button>
      <button class="ue-k" data-ue="schnell"><i>⚡</i><b>Schnell lösen</b><small>Foto – Lösung in deinen Worten</small></button>
      <button class="ue-k" data-ue="vorlagen"><i>📄</i><b>Alte Arbeiten</b><small>${(u.vorlagen || []).length ? (u.vorlagen.length + " gemerkt") : "Stil deines Lehrers"}</small></button></div>`;
    const sc = schulDaten(), scT = [sc.klasse ? "Klasse " + sc.klasse : "", sc.schulart, sc.land].filter(Boolean).join(" · ");
    h += `<div class="ue-schule" data-ue="schule">🏫 <span>${scT ? esc(scT) + (sc.buecher ? " · Bücher ✓" : "") : "Deine Schule eintragen – Bundesland, Klasse, Bücher"}</span><b>›</b></div>`;
    const bald = (d.arbeiten || []).filter((a) => { const n = tage(a.datum); return n !== null && n >= 0 && n <= 60; });
    h += `<div class="ln-h" style="display:flex;justify-content:space-between;align-items:center">ARBEITEN, DIE KOMMEN<span data-ue="arbeit" style="letter-spacing:0;font-weight:600;color:#ffd0a0;cursor:pointer">+ Eintragen</span></div>`;
    if (!bald.length) h += `<div class="ln-note" style="margin-top:0">Noch keine eingetragen – tipp auf „+ Eintragen“, dann gibt's Countdown und Training.</div>`;
    if (bald.length) {
      bald.forEach((a) => {
        const n = tage(a.datum), mine = tr.filter((t) => t.ziel === a.id);
        const letzt = mine.find((t) => t.letzt);
        const p = letzt ? prozent(letzt.letzt.richtig, letzt.letzt.gesamt) : null;
        const zeile = !mine.length ? "Noch kein Training – tipp, dann baue ich dir eins"
          : p == null ? mine.length + " Training" + (mine.length > 1 ? "s" : "") + ", noch nicht geübt"
          : "Zuletzt " + p + " % – " + (p >= 80 ? "sitzt gut" : p >= 50 ? "noch eine Runde" : "da müssen wir ran");
        h += `<button class="ue-arb" data-arb="${esc(a.id)}"><div class="cd"><b>${n}</b><small>${n === 1 ? "TAG" : "TAGE"}</small></div>
          <div class="tx"><b>${esc(ART[a.art] || "Arbeit")}${a.fach ? " " + esc(a.fach) : ""} · ${esc(dstr(a.datum))}</b><small>${a.text ? esc(a.text) + "<br>" : ""}${esc(zeile)}</small></div>
          ${ring(p, false)}</button>`;
      });
    }
    if (tr.length) {
      h += `<div class="ln-h">DEINE TRAININGS</div>`;
      tr.slice(0, 6).forEach((t) => {
        const p = t.letzt ? prozent(t.letzt.richtig, t.letzt.gesamt) : null;
        h += `<button class="ue-tr" data-tr="${esc(t.id)}"><div class="tx"><b>${esc(t.titel || t.themen || "Training")}</b>
          <small>${esc(t.fach || "")}${t.fach ? " · " : ""}${t.anzahl} Aufgaben${t.vorlage ? " · im Stil deiner Arbeiten" : ""}${t.laeufe ? " · " + t.laeufe + "× geübt" : ""}${t.anpassung ? " · angepasst" : ""}</small></div>${ring(p, false)}</button>`;
      });
    }
    if (window.JProbe) h += window.JProbe.listeHtml();
    return h;
  }

  function dran(zurueck) {
    const b = $b(); if (!b) return;
    if (window.JSpiel) window.JSpiel.kopfDran(L.start);
    b.querySelectorAll("[data-ue]").forEach((e) => e.addEventListener("click", () => {
      const w = e.dataset.ue;
      if (w === "setup") setup({});
      else if (w === "schnell") L.scanStart(false, "schnell");
      else if (w === "arbeit") arbeitNeu(L.start);
      else if (w === "probe" && window.JProbe) window.JProbe.setup({});
      else if (w === "schule") schule(L.start);
      else vorlagen();
    }));
    const d = daten();
    b.querySelectorAll("[data-arb]").forEach((e) => e.addEventListener("click", () => {
      const a = (d.arbeiten || []).find((x) => x.id === e.dataset.arb) || {};
      const mine = (liste().trainings || []).filter((t) => t.ziel === a.id);
      if (mine.length) trainingAuf(mine[0].id);
      else setup({ ziel: a.id, fach: a.fach, themen: a.text });
    }));
    b.querySelectorAll("[data-tr]").forEach((e) => e.addEventListener("click", () => trainingAuf(e.dataset.tr)));
    if (window.JProbe) window.JProbe.listeDran();
  }

  /** Fach-Auswahl mit „+ Eigenes“ (bleibt gespeichert). onPick(fach) bei jeder Auswahl. */
  function fachWahl(wrapId, faecher, gewaehlt, onPick) {
    const box = document.getElementById(wrapId); if (!box) return;
    const male = (liste, aktiv) => {
      box.innerHTML = liste.map((f) => `<button class="ln-chip${aktiv && f.toLowerCase() === aktiv.toLowerCase() ? " on" : ""}" data-f="${esc(f)}">${esc(f)}</button>`).join("") +
        `<button class="ln-chip" data-neu="1">+ Eigenes Fach</button>`;
      box.querySelectorAll("[data-f]").forEach((e) => e.addEventListener("click", () => { male(liste, e.dataset.f); onPick(e.dataset.f); }));
      box.querySelector("[data-neu]").addEventListener("click", () => {
        box.innerHTML = `<input class="ln-in" id="${wrapId}-in" placeholder="z. B. Latein, NwT, Erdkunde" style="flex:1 1 180px;margin:0">
          <button class="ln-chip on" data-ok="1">Hinzufügen</button><button class="ln-chip" data-ab="1">Abbrechen</button>`;
        const inp = document.getElementById(wrapId + "-in"); setTimeout(() => inp.focus(), 80);
        const ok = () => { const v = inp.value.trim(); if (!v) return; let neu = liste; try { neu = JSON.parse(A.lernFachDazu(v) || "[]"); } catch (er) { neu = liste.concat([v]); }
          male(neu, v); onPick(v); };
        inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") ok(); });
        box.querySelector("[data-ok]").addEventListener("click", ok);
        box.querySelector("[data-ab]").addEventListener("click", () => male(liste, aktiv));
      });
    };
    male(faecher, gewaehlt);
  }

  /** Arbeit oder Test selbst eintragen (in der Lern-App gibt es keinen Schul-Kalender). */
  function arbeitNeu(zurueck) {
    const d = daten(); let fach = "", art = "arbeit";
    const morgen = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
    zeig("ARBEIT EINTRAGEN",
      `<div class="ln-h" style="margin-top:4px">WAS?</div>
       <div class="ln-chips" id="ue-art"><button class="ln-chip on" data-a="arbeit">Klassenarbeit</button><button class="ln-chip" data-a="test">Test</button></div>
       <div class="ln-h">FACH</div><div class="ln-chips" id="ue-afach"></div>
       <div class="ln-h">WANN?</div><input class="ln-in" id="ue-adat" type="date" value="${morgen}" style="max-width:200px">
       <div class="ln-h">WAS KOMMT DRAN? (freiwillig)</div>
       <input class="ln-in" id="ue-athemen" placeholder="z. B. Simple Past, Past Perfect">
       <div class="ln-note" id="ue-ahin">Danach siehst du sie oben mit Countdown – und ich baue dir ein Training dafür.</div>`,
      `<button class="ln-b ok gross" id="ue-aok">Eintragen</button>`, zurueck || L.start);
    fachWahl("ue-afach", d.faecher || [], "", (f) => { fach = f; });
    $b().querySelectorAll("#ue-art [data-a]").forEach((e) => e.addEventListener("click", () => {
      $b().querySelectorAll("#ue-art .ln-chip").forEach((x) => x.classList.remove("on")); e.classList.add("on"); art = e.dataset.a; }));
    document.getElementById("ue-aok").addEventListener("click", () => {
      const dat = document.getElementById("ue-adat").value, th = document.getElementById("ue-athemen").value.trim();
      if (!fach) { document.getElementById("ue-ahin").textContent = "Welches Fach?"; return; }
      if (!dat) { document.getElementById("ue-ahin").textContent = "Wann ist sie?"; return; }
      let a = {}; try { a = JSON.parse(A.lernArbeitDazu(art, fach, th, dat) || "{}"); } catch (e) {}
      if (a.id) setup({ ziel: a.id, fach, themen: th }); else L.start();
    });
  }

  // --- Meine Schule (Wunsch 09.12.): Bundesland, Schulart, Klasse, Bücher – fließt in jede Aufgabe ein --------------
  function schulDaten() { try { return JSON.parse(A.uebenSchule ? A.uebenSchule() : "{}") || {}; } catch (e) { return {}; } }
  const LAENDER = ["Baden-Württemberg", "Bayern", "Berlin", "Brandenburg", "Bremen", "Hamburg", "Hessen", "Mecklenburg-Vorpommern", "Niedersachsen", "Nordrhein-Westfalen", "Rheinland-Pfalz", "Saarland", "Sachsen", "Sachsen-Anhalt", "Schleswig-Holstein", "Thüringen", "Österreich", "Schweiz"];
  const ARTEN = ["Gymnasium", "Realschule", "Gemeinschaftsschule", "Werkrealschule", "Gesamtschule", "Oberschule", "Berufsschule"];
  function schule(zurueck) {
    const sc = schulDaten();
    let land = sc.land || "", art = sc.schulart || "";
    zeig("MEINE SCHULE",
      `<div class="ln-note" style="margin-top:0">Das nimmt er für alles beim Lernen: Aufgaben, Probearbeiten, Lösungen, Lernkarten – passend zu Bildungsplan, Klasse und deinen Büchern.</div>
       <div class="ln-h">BUNDESLAND</div>
       <select class="ln-in" id="sc-land"><option value="">– wählen –</option>${LAENDER.map((l) => `<option${l === land ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>
       <div class="ln-h">SCHULART</div>
       <div class="ln-chips" id="sc-art">${ARTEN.map((a) => `<button class="ln-chip${a === art ? " on" : ""}" data-a="${esc(a)}">${esc(a)}</button>`).join("")}</div>
       <input class="ln-in" id="sc-art2" placeholder="oder selbst eintragen" value="${ARTEN.includes(art) ? "" : esc(art)}" style="margin-top:6px">
       <div class="ln-h">KLASSE</div>
       <input class="ln-in" id="sc-kl" placeholder="z. B. 9" value="${esc(sc.klasse || "")}" style="max-width:120px" inputmode="numeric">
       <div class="ln-h">DEINE SCHULBÜCHER</div>
       <textarea class="ln-in" id="sc-bu" rows="3" style="resize:vertical;line-height:1.45" placeholder="z. B. Mathe: Lambacher Schweizer 9&#10;Englisch: Green Line 5&#10;Französisch: Découvertes 4">${esc(sc.buecher || "")}</textarea>
       <div class="ln-h">SONST NOCH WICHTIG?</div>
       <textarea class="ln-in" id="sc-ex" rows="2" style="resize:vertical;line-height:1.45" placeholder="z. B. Wir nennen das Zentrum beim Strahlensatz S · Taschenrechner erlaubt · Profilfach NwT">${esc(sc.extra || "")}</textarea>`,
      `<button class="ln-b" id="sc-ab">Zurück</button><button class="ln-b ok" id="sc-ok">Speichern</button>`, zurueck || L.start);
    $b().querySelectorAll("#sc-art [data-a]").forEach((e) => e.addEventListener("click", () => {
      const war = e.classList.contains("on"); $b().querySelectorAll("#sc-art .ln-chip").forEach((x) => x.classList.remove("on"));
      art = war ? "" : e.dataset.a; if (!war) e.classList.add("on"); document.getElementById("sc-art2").value = "";
    }));
    document.getElementById("sc-ab").addEventListener("click", () => (zurueck || L.start)());
    document.getElementById("sc-ok").addEventListener("click", () => {
      const eigen = document.getElementById("sc-art2").value.trim();
      const o = { land: document.getElementById("sc-land").value, schulart: eigen || art, klasse: document.getElementById("sc-kl").value.trim(),
        buecher: document.getElementById("sc-bu").value.trim(), extra: document.getElementById("sc-ex").value.trim() };
      try { A.uebenSchuleSet(JSON.stringify(o)); } catch (e) {}
      (zurueck || L.start)();
    });
  }

  // --- Training einrichten -----------------------------------------------------------------------------------
  function setup(o) {
    o = o || {};
    const d = daten(), u = liste();
    const fa = d.faecher || [], ar = d.arbeiten || [];
    let fach = o.fach || "", ziel = o.ziel || "", anzahl = 12, mix = "gemischt";
    zeig("FÜR EINE ARBEIT ÜBEN",
      `<div class="ln-h" style="margin-top:4px">FÜR WELCHE ARBEIT?</div>
       <div class="ln-chips" id="ue-ziel"><button class="ln-chip${ziel ? "" : " on"}" data-z="">Einfach so üben</button>
         ${ar.map((a) => `<button class="ln-chip${a.id === ziel ? " on" : ""}" data-z="${esc(a.id)}">${esc(ART[a.art] || "Arbeit")}${a.fach ? " " + esc(a.fach) : ""} · ${esc(dstr(a.datum))}</button>`).join("")}</div>
       <div class="ln-h">FACH</div>
       <div class="ln-chips" id="ue-fach"></div>
       <div class="ln-h">WAS KOMMT DRAN? (oder: was musst du können)</div>
       <textarea class="ln-in" id="ue-themen" rows="4" style="resize:vertical;line-height:1.45" placeholder="z. B. Simple Past und Past Perfect, unregelmäßige Verben&#10;oder: Ich muss Bruchgleichungen lösen können">${esc(o.themen || "")}</textarea>
       <div class="ln-note" id="ue-vlhin"></div>
       <div class="ln-h">WIE VIEL?</div>
       <div class="ln-chips" id="ue-n"><button class="ln-chip" data-n="8">Kurz · 8</button><button class="ln-chip on" data-n="12">Normal · 12</button><button class="ln-chip" data-n="20">Lang · 20</button></div>
       <div class="ln-h">WIE?</div>
       <div class="ln-chips" id="ue-mix"><button class="ln-chip on" data-m="gemischt">Aufgaben + Quiz</button><button class="ln-chip" data-m="aufgaben">Nur Aufgaben</button><button class="ln-chip" data-m="quiz">Nur Quiz</button></div>
       <div class="ln-note" id="ue-schulhin" style="cursor:pointer">🏫 ${(() => { const sc = schulDaten(); const t = [sc.klasse ? "Klasse " + sc.klasse : "", sc.schulart, sc.land].filter(Boolean).join(" · "); return t ? esc(t) + " – <u>ändern</u>" : "<u>Trag deine Schule ein</u> (Klasse, Bundesland, Bücher) – dann passt das Niveau genau."; })()}</div>`,
      `<button class="ln-b ok gross" id="ue-bau">Training bauen</button>`, L.start);
    const vlHin = () => {
      const n = (liste().vorlagen || []).filter((v) => fach && (v.fach || "").toLowerCase() === fach.toLowerCase()).length;
      document.getElementById("ue-vlhin").innerHTML = !fach ? "Ich erfinde die Aufgaben selbst – so, wie sie in einer Arbeit drankommen."
        : n ? `Ich kenne ${n} alte ${esc(fach)}-Arbeit${n > 1 ? "en" : ""} – die Aufgaben baue ich im selben Stil und auf demselben Niveau.`
        : `Tipp: Fotografier unter <b>Alte Arbeiten</b> eine alte ${esc(fach)}-Arbeit ab, dann treffe ich den Stil deines Lehrers.`;
    };
    const wahl = (wrap, attr, cb) => $b().querySelectorAll(wrap + " [data-" + attr + "]").forEach((e) => e.addEventListener("click", () => {
      $b().querySelectorAll(wrap + " .ln-chip").forEach((x) => x.classList.remove("on")); e.classList.add("on"); cb(e.dataset[attr]);
    }));
    fachWahl("ue-fach", fa, fach, (v) => { fach = v; vlHin(); });
    wahl("#ue-n", "n", (v) => { anzahl = +v; });
    wahl("#ue-mix", "m", (v) => { mix = v; });
    wahl("#ue-ziel", "z", (v) => {
      ziel = v;
      const a = ar.find((x) => x.id === v);
      if (a) {
        if (a.fach) { fach = a.fach; fachWahl("ue-fach", fa, fach, (v) => { fach = v; vlHin(); }); }
        const ta = document.getElementById("ue-themen"); if (!ta.value.trim() && a.text) ta.value = a.text;
        vlHin();
      }
    });
    vlHin();
    document.getElementById("ue-schulhin").addEventListener("click", () => schule(() => setup({ fach, ziel, themen: document.getElementById("ue-themen") ? document.getElementById("ue-themen").value : o.themen })));
    document.getElementById("ue-bau").addEventListener("click", () => {
      const themen = document.getElementById("ue-themen").value.trim();
      if (!themen && !fach) { document.getElementById("ue-vlhin").textContent = "Sag mir wenigstens das Fach oder ein Thema."; return; }
      bauen({ fach, themen, ziel, anzahl, mix, fokus: "" });
    });
  }

  async function bauen(p) {
    laden("Ich baue dir " + p.anzahl + " Aufgaben" + (p.themen ? " zu " + p.themen.slice(0, 60) : "") + " …\nMit Spickzettel. Dauert etwa eine halbe Minute.");
    let r = {};
    try { A.uebenBauen(p.fach, p.themen, p.ziel, p.anzahl, p.mix, p.fokus || ""); r = await einmal("ueben_bau"); }
    catch (e) { r = { ok: false, text: "Das ging gerade nicht." }; }
    if (!r.ok) {
      zeig("HAT NICHT GEKLAPPT", `<div class="ln-leer">${esc(r.text || "Unbekannter Fehler.")}</div>`,
        `<button class="ln-b ok gross" id="ue-nochmal">Nochmal versuchen</button>`, () => setup(p));
      document.getElementById("ue-nochmal").addEventListener("click", () => bauen(p));
      return;
    }
    spick(r.training);
  }

  // --- Spickzettel ------------------------------------------------------------------------------------------
  function tabelle(t) {
    if (!Array.isArray(t) || t.length < 2) return "";
    const [kopf, ...rest] = t;
    return `<table class="ue-tab"><tr>${kopf.map((k) => `<th>${MT(k)}</th>`).join("")}</tr>${rest.map((z) => `<tr>${(z || []).map((c) => `<td>${MT(c)}</td>`).join("")}</tr>`).join("")}</table>`;
  }
  function spickHtml(t) {
    return (t.erklaerung || []).map((e) => `<div class="ue-spick"><h4>${esc(e.thema)}${e.neu ? ' <span class="ln-tag" style="margin-left:6px">neu erklärt</span>' : ""}</h4>${e.regel ? `<p>${MT(e.regel)}</p>` : ""}${FIG(e.figur)}${tabelle(e.tabelle)}
      ${(e.beispiele || []).length ? `<ul class="ue-bsp">${e.beispiele.map((b) => `<li>${MT(b)}</li>`).join("")}</ul>` : ""}
      ${e.achtung ? `<div class="ue-acht">⚠ ${MT(e.achtung)}</div>` : ""}</div>`).join("");
  }
  function spick(t) {
    zeig((t.titel || "TRAINING").toUpperCase(),
      `<div class="ln-note">Erst kurz der Spickzettel – dann ${(t.aufgaben || []).length} Aufgaben, von leicht nach schwer.</div>${spickHtml(t)}`,
      `<button class="ln-b ok gross" id="ue-los">Los – ${(t.aufgaben || []).length} Aufgaben</button>`, L.start);
    document.getElementById("ue-los").addEventListener("click", () => lauf(t, t.aufgaben || []));
  }

  function trainingAuf(id) {
    let t = {}; try { t = JSON.parse(A.uebenTraining(id) || "{}"); } catch (e) {}
    if (!t.id) { L.start(); return; }
    const l = t.laeufe || [], letzt = l[l.length - 1];
    const p = letzt ? prozent(letzt.richtig, letzt.gesamt) : null;
    const schwach = letzt ? Object.entries(letzt.themen || {}).filter(([, v]) => v[1] && v[0] / v[1] < 0.75).map(([k]) => k) : [];
    zeig((t.titel || "TRAINING").toUpperCase(),
      `<div class="ue-gross">${ring(p, true)}<div class="z"><b>${p == null ? "Noch nicht geübt" : p + " %"}</b>
         <small>${esc(t.fach || "")}${t.fach ? " · " : ""}${(t.aufgaben || []).length} Aufgaben${l.length ? " · " + l.length + "× geübt" : ""}<br>${esc(t.themen || "")}</small></div></div>
       ${letzt ? themenBalken(letzt.themen || {}) : ""}
       ${t.anpassung ? `<div class="ue-tipp" style="margin:4px 0 12px">🔧 <b>Angepasst:</b> ${esc(t.anpassung)}</div>` : ""}
       <div class="ln-modi">
         <button class="ln-m" id="ue-a-los"><i>▶</i><div><b>${l.length ? "Weiter üben" : "Üben"}</b><small>${(t.aufgaben || []).length} Aufgaben${(t.aufgaben || []).some((x) => x.neu) ? ", die neuen zuerst" : ", neu gemischt"}</small></div></button>
         <button class="ln-m" id="ue-a-neu"><i>✨</i><div><b>Neue Aufgaben</b><small>${schwach.length ? "Mehr zu: " + esc(schwach.join(", ")) : "Gleiche Themen, frische Aufgaben"}</small></div></button>
         <button class="ln-m" id="ue-a-sp"><i>📋</i><div><b>Spickzettel</b><small>Regeln, Tabellen, typische Fehler</small></div></button>
         <button class="ln-m" id="ue-a-pr"><i>📝</i><div><b>Probearbeit dazu</b><small>Ganze Arbeit mit Zeit und Note – auch zum Drucken</small></div></button>
         <button class="ln-m" id="ue-a-del"><i>🗑</i><div><b>Löschen</b><small>Training ist dann weg</small></div></button></div>`, "", L.start);
    document.getElementById("ue-a-los").addEventListener("click", () => {
      const a = t.aufgaben || [], neu = a.filter((x) => x.neu), alt = a.filter((x) => !x.neu);
      lauf(t, neu.length ? mischenStufen(neu).concat(mischenStufen(alt)) : mischenStufen(a));
    });
    document.getElementById("ue-a-neu").addEventListener("click", () => bauen({ fach: t.fach, themen: t.themen, ziel: t.ziel, anzahl: t.anzahl || 12, mix: t.mix || "gemischt", fokus: schwach.join(", ") }));
    document.getElementById("ue-a-sp").addEventListener("click", () => spick(t));
    document.getElementById("ue-a-pr").addEventListener("click", () => window.JProbe && window.JProbe.setup({ fach: t.fach, themen: t.themen, ziel: t.ziel }));
    document.getElementById("ue-a-del").addEventListener("click", () => frag("Training „" + (t.titel || "") + "“ löschen?", "Löschen", () => { try { A.uebenLoeschen(t.id); } catch (e) {} L.start(); }));
  }
  // innerhalb gleicher Schwierigkeit mischen, leicht -> schwer bleibt
  const mischenStufen = (a) => [1, 2, 3].flatMap((s) => mischen(a.filter((x) => (+x.stufe || 2) === s))).concat(a.filter((x) => ![1, 2, 3].includes(+x.stufe || 2)));

  // --- Durchgang ----------------------------------------------------------------------------------------------
  const norm = (s) => String(s == null ? "" : s).toLowerCase().replace(/[’`´]/g, "'").replace(/[.,!?;:"„“«»()]/g, " ").replace(/\s+/g, " ").trim();
  const arr = (x) => (Array.isArray(x) ? x : x == null || x === "" ? [] : [x]);
  const zahl = (s) => { const m = String(s).replace(/\s/g, "").replace(/(\d)\.(?=\d{3}\b)/g, "$1").replace(",", ".").match(/^[^\d-]*(-?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?/); if (!m) return null; return m[2] ? +m[1] / +m[2] : +m[1]; };
  const gleich = (a, liste) => { const n = norm(a); return n !== "" && liste.some((x) => norm(x) === n); };

  function lauf(t, aufgaben) {
    const S = { t, auf: aufgaben, i: 0, erg: [] };
    if (window.JSpiel) window.JSpiel.laufStart();
    zeigeAufgabe(S);
  }

  function zeigeAufgabe(S) {
    const a = S.auf[S.i];
    if (!a) return ende(S);
    const st = Math.max(1, Math.min(3, +a.stufe || 2));
    let body = `<div class="ln-bar"><i style="width:${(S.i / S.auf.length) * 100}%"></i></div>
      <div class="ue-kopf"><span class="ln-tag">${esc(a.thema || "")}</span><span class="ln-tag">${esc(TYP[a.typ] || "")}</span>
        ${window.JSpiel ? window.JSpiel.comboHtml() : ""}<span class="ue-dots" title="Schwierigkeit">${[1, 2, 3].map((k) => `<i class="${k <= st ? "an" : ""}"></i>`).join("")}</span></div>
      <div class="ue-anw">${MT(a.anweisung || "")}</div>${FIG(a.figur)}`;
    if (a.typ === "luecke") {
      const teile = String(a.text || "").split("___");
      const loes = arr(a.loesung);
      body += `<div class="ue-text">${teile.map((x, k) => MT(x) + (k < teile.length - 1
        ? `<input class="ue-in" data-l="${k}" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:${Math.max(70, Math.min(220, ((loes[k] || "").length + 3) * 11))}px">` : "")).join("")}</div>`;
    } else if (a.typ === "auswahl") {
      if (a.text) body += `<div class="ue-text">${MT(a.text)}</div>`;
      S.opt = mischen(arr(a.optionen));
      body += `<div class="ln-quiz">${S.opt.map((o, k) => `<button class="ln-q" data-o="${k}"><b>${"ABCD"[k] || k + 1}</b>${MT(o)}</button>`).join("")}</div>`;
    } else if (a.typ === "zuordnen") {
      const p = arr(a.paare).filter((x) => Array.isArray(x) && x.length >= 2);
      S.links = p.map((x) => x[0]); S.rechts = mischen(p.map((x) => x[1])); S.paar = {}; S.wahlL = null;
      body += `<div class="ln-note">Tipp links, dann rechts – so verbindest du ein Paar. Nochmal tippen löst es wieder.</div>
        <div class="ue-zu" id="ue-zu">${S.links.map((x, k) => `<button data-zl="${k}">${esc(x)}</button><button data-zr="${k}">${esc(S.rechts[k])}</button>`).join("")}</div>`;
    } else {
      if (a.text && a.typ !== "fehler") body += `<div class="ue-text">${MT(a.text)}</div>`;
      const gross = a.typ === "frei" || a.typ === "fehler" || String(a.text || "").length > 60;
      const vor = a.typ === "fehler" ? esc(a.text || "") : "";
      body += gross
        ? `<textarea class="ln-in" id="ue-ant" rows="${a.typ === "frei" ? 5 : 3}" style="resize:vertical;line-height:1.45" autocapitalize="off" placeholder="${a.typ === "fehler" ? "" : "Deine Antwort"}">${vor}</textarea>`
        : `<input class="ln-in" id="ue-ant" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Deine Antwort">`;
      if (a.typ === "fehler") body += `<div class="ln-note">Verbessere direkt im Text.</div>`;
    }
    body += `<div id="ue-fb"></div>`;
    const knoepfe = a.typ === "auswahl" ? "" :
      `${a.tipp ? `<button class="ln-b" id="ue-tipp" style="flex:0 0 auto;padding:14px 16px">💡</button>` : ""}
       <button class="ln-b" id="ue-weiss">Weiß nicht</button><button class="ln-b ok" id="ue-pruef">Prüfen</button>`;
    zeig((S.t.titel || "TRAINING").toUpperCase() + " · " + (S.i + 1) + "/" + S.auf.length, body, knoepfe, () => frag("Training abbrechen? Bisherige Antworten zählen nicht.", "Abbrechen", L.start));
    const first = $b().querySelector(".ue-in, #ue-ant"); if (first && a.typ !== "fehler") setTimeout(() => first.focus(), 150);

    if (a.typ === "auswahl") $b().querySelectorAll("[data-o]").forEach((e) => e.addEventListener("click", () => {
      const ok = norm(S.opt[+e.dataset.o]) === norm(a.loesung);
      $b().querySelectorAll("[data-o]").forEach((x) => { x.disabled = true; if (norm(S.opt[+x.dataset.o]) === norm(a.loesung)) x.classList.add("rich"); });
      if (!ok) e.classList.add("falsch");
      fertig(S, a, ok ? 1 : 0, "");
    }));
    if (a.typ === "zuordnen") verbinden(S);
    const tp = document.getElementById("ue-tipp");
    if (tp) tp.addEventListener("click", () => { document.getElementById("ue-fb").innerHTML = `<div class="ue-tipp">💡 ${esc(a.tipp)}</div>`; tp.disabled = true; });
    const ws = document.getElementById("ue-weiss");
    if (ws) ws.addEventListener("click", () => fertig(S, a, 0, "Kein Problem – schau dir die Lösung an, die nächste kommt wieder."));
    const pr = document.getElementById("ue-pruef");
    if (pr) pr.addEventListener("click", () => pruefen(S, a));
    const ant = document.getElementById("ue-ant");
    if (ant && ant.tagName === "INPUT") ant.addEventListener("keydown", (e) => { if (e.key === "Enter") pruefen(S, a); });
  }

  function verbinden(S) {
    const box = document.getElementById("ue-zu");
    const male = () => {
      box.querySelectorAll("button").forEach((b) => b.classList.remove("sel", "fest"));
      if (S.wahlL != null) box.querySelector(`[data-zl="${S.wahlL}"]`).classList.add("sel");
      Object.entries(S.paar).forEach(([l, r]) => { box.querySelector(`[data-zl="${l}"]`).classList.add("fest"); box.querySelector(`[data-zr="${r}"]`).classList.add("fest");
        box.querySelector(`[data-zl="${l}"]`).style.borderStyle = box.querySelector(`[data-zr="${r}"]`).style.borderStyle = "dashed"; });
      box.querySelectorAll("button").forEach((b) => { if (!b.classList.contains("fest")) b.style.borderStyle = ""; });
      // Nummern zeigen, welches Paar zusammengehört
      box.querySelectorAll("button").forEach((b) => { b.dataset.nr = ""; });
      Object.entries(S.paar).forEach(([l, r], k) => { const m = " ·" + (k + 1); const bl = box.querySelector(`[data-zl="${l}"]`), br = box.querySelector(`[data-zr="${r}"]`);
        bl.textContent = S.links[l] + m; br.textContent = S.rechts[r] + m; });
      box.querySelectorAll("[data-zl]").forEach((b) => { if (!(b.dataset.zl in S.paar)) b.textContent = S.links[b.dataset.zl]; });
      box.querySelectorAll("[data-zr]").forEach((b) => { if (!Object.values(S.paar).map(String).includes(b.dataset.zr)) b.textContent = S.rechts[b.dataset.zr]; });
    };
    box.querySelectorAll("[data-zl]").forEach((b) => b.addEventListener("click", () => {
      const l = b.dataset.zl;
      if (l in S.paar) { delete S.paar[l]; S.wahlL = null; } else S.wahlL = S.wahlL === l ? null : l;
      male();
    }));
    box.querySelectorAll("[data-zr]").forEach((b) => b.addEventListener("click", () => {
      const r = b.dataset.zr;
      const schon = Object.entries(S.paar).find(([, v]) => String(v) === r);
      if (schon) { delete S.paar[schon[0]]; male(); return; }
      if (S.wahlL == null) return;
      S.paar[S.wahlL] = r; S.wahlL = null; male();
    }));
  }

  async function pruefen(S, a) {
    const pr = document.getElementById("ue-pruef"); if (pr && pr.disabled) return;
    let antwort = "", lokal = null;
    if (a.typ === "luecke") {
      const ins = [...$b().querySelectorAll(".ue-in")], loes = arr(a.loesung), alt = arr(a.alternativen);
      const werte = ins.map((x) => x.value.trim());
      if (werte.every((w) => !w)) return;
      const treffer = ins.map((x, k) => gleich(x.value, [loes[k], ...arr(alt[k])]));
      ins.forEach((x, k) => x.classList.add(treffer[k] ? "ja" : "nein"));
      antwort = werte.map((w, k) => "Lücke " + (k + 1) + ": " + (w || "(leer)")).join(" | ");
      if (treffer.every(Boolean)) lokal = 1;
    } else if (a.typ === "zuordnen") {
      const n = S.links.length; if (Object.keys(S.paar).length < n) { document.getElementById("ue-fb").innerHTML = `<div class="ln-note">Erst alle ${n} Paare verbinden.</div>`; return; }
      const p = arr(a.paare); let r = 0;
      const box = document.getElementById("ue-zu");
      Object.entries(S.paar).forEach(([l, ri]) => { const ok = norm(S.rechts[ri]) === norm(p[l][1]); if (ok) r++;
        box.querySelector(`[data-zl="${l}"]`).classList.add(ok ? "ja" : "nein"); box.querySelector(`[data-zr="${ri}"]`).classList.add(ok ? "ja" : "nein"); });
      return fertig(S, a, r === n ? 1 : r / n >= 0.5 ? 0.5 : 0, r === n ? "" : r + " von " + n + " Paaren stimmen.");
    } else {
      const el = document.getElementById("ue-ant"); antwort = el ? el.value.trim() : "";
      if (!antwort || (a.typ === "fehler" && norm(antwort) === norm(a.text))) { document.getElementById("ue-fb").innerHTML = `<div class="ln-note">${a.typ === "fehler" ? "Du hast noch nichts verbessert." : "Da steht noch nichts."}</div>`; return; }
      const ziel = [a.loesung, ...arr(a.alternativen)];
      if (gleich(antwort, ziel)) lokal = 1;
      else if (a.typ === "rechnen") { const x = zahl(antwort), y = zahl(a.loesung); if (x != null && y != null && Math.abs(x - y) <= Math.max(1e-6, Math.abs(y) * 1e-3)) lokal = 1; }
    }
    if (lokal === 1) return fertig(S, a, 1, "");
    // Sonst prüft das Modell – andere richtige Formulierungen sollen auch zählen
    if (pr) { pr.disabled = true; pr.textContent = "Prüfe …"; }
    let r = {};
    try { A.uebenPruefen(JSON.stringify(a), antwort); r = await Promise.race([einmal("ueben_pruef"), new Promise((f) => setTimeout(() => f({ unsicher: true, text: "Das Prüfen dauert zu lange – vergleich selbst mit der Lösung." }), 25000))]); }
    catch (e) { r = { unsicher: true, text: "Konnte ich nicht prüfen – vergleich selbst mit der Lösung." }; }
    fertig(S, a, r.ok ? 1 : r.teil ? 0.5 : 0, r.text || "", !!r.unsicher);
  }

  function fertig(S, a, punkte, kommentar, unsicher) {
    S.erg[S.i] = { punkte, thema: a.thema || "Allgemein", a };
    const st = Math.max(1, Math.min(3, +a.stufe || 2));
    if (window.JSpiel) window.JSpiel.antwort(punkte, st, document.getElementById("ue-fb"));
    const loes = a.typ === "zuordnen" ? arr(a.paare).map((p) => p[0] + " → " + p[1]).join("\n")
      : a.typ === "luecke" ? arr(a.loesung).join(" · ") : String(a.loesung || "");
    const art = punkte >= 1 ? "ja" : punkte > 0 ? "ja" : "nein";
    const kopf = punkte >= 1 ? "✓ RICHTIG" : punkte > 0 ? "◐ HALB RICHTIG" : unsicher ? "? NICHT SICHER" : "✗ NOCH NICHT";
    document.getElementById("ue-fb").innerHTML = `<div class="ln-erg ${art}" style="${punkte > 0 && punkte < 1 ? "border-color:#ffd27a;background:rgba(255,210,122,.1);color:#fff2d6" : ""}"><b>${kopf}</b>
      ${kommentar ? MT(kommentar) + "<br>" : ""}${punkte < 1 || a.typ === "frei" ? `<span style="opacity:.75">${a.typ === "frei" ? "Musterlösung" : "Lösung"}:</span> <b style="display:inline;letter-spacing:0;font-size:inherit">${MT(loes)}</b><br>` : ""}
      ${a.weg ? `<span style="opacity:.8">${MT(a.weg)}</span><br>` : ""}${a.erklaerung ? `<span style="opacity:.8">${MT(a.erklaerung)}</span>` : ""}</div>`;
    document.getElementById("ln-foot").innerHTML = (punkte < 1 ? `<button class="ln-b" id="ue-doch" style="flex:0 0 auto">Zählt doch</button>` : "") +
      `<button class="ln-b ok gross" id="ue-weiter">${S.i + 1 < S.auf.length ? "Weiter" : "Auswertung"}</button>`;
    const doch = document.getElementById("ue-doch");
    if (doch) doch.addEventListener("click", () => { if (window.JSpiel) window.JSpiel.nachtrag(st, S.erg[S.i].punkte); S.erg[S.i].punkte = 1; doch.remove(); });
    document.getElementById("ue-weiter").addEventListener("click", () => { S.i++; zeigeAufgabe(S); });
    document.getElementById("ue-fb").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function themenBalken(themen) {
    return Object.entries(themen).map(([k, v]) => { const p = prozent(v[0], v[1]);
      return `<div class="ue-bar"><div class="k"><b>${esc(k)}</b><span>${Math.round(v[0] * 10) / 10} / ${v[1]}</span></div><div class="s"><i style="width:${p}%;background:${farbe(p)}"></i></div></div>`; }).join("");
  }

  function ende(S) {
    const themen = {}; let r = 0;
    S.erg.forEach((e) => { if (!e) return; r += e.punkte; const t = themen[e.thema] || (themen[e.thema] = [0, 0]); t[0] += e.punkte; t[1] += 1; });
    const g = S.erg.filter(Boolean).length, p = prozent(r, g);
    try { A.uebenErgebnis(S.t.id, JSON.stringify({ richtig: r, gesamt: g, themen })); } catch (e) {}
    const falsch = S.erg.filter((e) => e && e.punkte < 1);
    const schwach = Object.entries(themen).filter(([, v]) => v[0] / v[1] < 0.75).map(([k]) => k);
    const satz = p >= 90 ? "Stark – das sitzt. So kannst du in die Arbeit gehen." : p >= 70 ? "Gut! Ein paar Stellen noch festigen, dann passt das."
      : p >= 50 ? "Halb drin. Schau dir den Spickzettel nochmal an und mach eine Runde mit neuen Aufgaben." : "Da müssen wir nochmal ran – kein Stress, genau dafür üben wir. Erst Spickzettel, dann die leichten Aufgaben.";
    const spielSum = window.JSpiel ? window.JSpiel.laufEnde() : "";
    if (p >= 90 && window.JSpiel) window.JSpiel.konfetti(60);
    zeig("AUSWERTUNG",
      spielSum + `<div class="ue-gross">${ring(p, true)}<div class="z"><b>${Math.round(r * 10) / 10} von ${g}</b><small>${esc(satz)}</small></div></div>
       ${schwach.length || Object.entries(themen).some(([, v]) => v[0] / v[1] >= 0.9) ? `<div class="ue-tipp" style="margin:0 0 12px">🔧 Ich passe das Training gerade an: ${schwach.length ? "mehr Aufgaben und eine neue Erklärung zu " + esc(schwach.join(", ")) : ""}${schwach.length && Object.entries(themen).some(([, v]) => v[0] / v[1] >= 0.9) ? ", " : ""}${Object.entries(themen).filter(([, v]) => v[0] / v[1] >= 0.9).length ? "schwerere Aufgaben zu " + esc(Object.entries(themen).filter(([, v]) => v[0] / v[1] >= 0.9).map(([k]) => k).join(", ")) : ""}. Beim nächsten Üben ist es drin.</div>` : ""}
       <div class="ln-h">NACH THEMEN</div>${themenBalken(themen)}
       ${falsch.length ? `<div class="ln-h">DAS SCHAUEN WIR UNS NOCHMAL AN</div><div class="ln-liste">${falsch.map((e) => `<div class="ln-li">${esc(e.a.anweisung || "")}${e.a.text ? " – " + esc(String(e.a.text).slice(0, 90)) : ""}
         <em>${esc(e.a.typ === "zuordnen" ? arr(e.a.paare).map((x) => x[0] + " → " + x[1]).join(", ") : arr(e.a.loesung).join(" · "))}</em></div>`).join("")}</div>` : ""}`,
      (falsch.length ? `<button class="ln-b" id="ue-e-f">Fehler nochmal</button>` : "") +
      `<button class="ln-b ok" id="ue-e-n">${schwach.length ? "Neue zu schwachen Themen" : "Neue Aufgaben"}</button>`, () => trainingAuf(S.t.id));
    const ef = document.getElementById("ue-e-f");
    if (ef) ef.addEventListener("click", () => lauf(S.t, falsch.map((e) => e.a)));
    document.getElementById("ue-e-n").addEventListener("click", () => bauen({ fach: S.t.fach, themen: S.t.themen, ziel: S.t.ziel, anzahl: S.t.anzahl || 12, mix: S.t.mix || "gemischt", fokus: schwach.join(", ") }));
  }

  // --- Alte Arbeiten -------------------------------------------------------------------------------------------
  function vorlagen() {
    const v = (liste().vorlagen || []).slice().sort((a, b) => (a.fach || "").localeCompare(b.fach || "") || b.ts - a.ts);
    zeig("ALTE ARBEITEN",
      `<div class="ln-note">Fotografier alte Arbeiten ab – ich merke mir, welche Aufgabenarten, Formulierungen und welches Niveau dein Lehrer nimmt.
         Trainings in dem Fach baue ich dann genau so. Mit Korrektur drauf sehe ich sogar, wo du Punkte verloren hast.</div>
       ${v.length ? v.map((x) => `<button class="ue-vl" data-vl="${esc(x.id)}"><b>${esc(x.fach || "?")} · ${esc(x.titel || "Arbeit")}</b>
         <small>${x.note ? "Note " + esc(x.note) + " · " : ""}${esc(x.niveau || "")}</small></button>`).join("")
        : `<div class="ln-leer">Noch keine alte Arbeit gemerkt.</div>`}`,
      `<button class="ln-b ok gross" id="ue-vl-neu">📷 Alte Arbeit abfotografieren</button>`, L.start);
    document.getElementById("ue-vl-neu").addEventListener("click", () => L.scanStart(false, "vorlage"));
    $b().querySelectorAll("[data-vl]").forEach((e) => e.addEventListener("click", () => {
      const x = v.find((y) => y.id === e.dataset.vl) || {};
      frag("„" + (x.titel || "Arbeit") + "“ (" + (x.fach || "") + ") vergessen?", "Vergessen", () => { try { A.uebenVorlageWeg(x.id); } catch (er) {} vorlagen(); });
    }));
  }

  function vorlageNach() {
    const d = daten(), fa = d.faecher || [];
    let fach = "";
    zeig("ALTE ARBEIT",
      `<div class="ln-h" style="margin-top:4px">FACH</div>
       <div class="ln-chips" id="ue-vf"></div>
       <div class="ln-h">NOTE (freiwillig)</div>
       <input class="ln-in" id="ue-note" placeholder="z. B. 2-" style="max-width:140px">
       <div class="ln-note">Ich lese die Arbeit einmal durch und merke mir nur, wie sie gebaut ist – die Fotos speichere ich nicht.</div>`,
      `<button class="ln-b ok gross" id="ue-merk">Merken</button>`, () => L.scanStart(true));
    fachWahl("ue-vf", fa, "", (f) => { fach = f; });
    document.getElementById("ue-merk").addEventListener("click", async () => {
      const note = document.getElementById("ue-note").value.trim();
      laden("Ich lese die Arbeit und merke mir, wie sie gebaut ist …");
      let r = {};
      try { A.lernSeitenWeg(); for (const b of L.bilder()) A.lernSeite(b); A.uebenVorlage(fach, note); r = await einmal("ueben_vorlage"); }
      catch (e) { r = { ok: false, text: "Das ging gerade nicht." }; }
      if (!r.ok) {
        zeig("HAT NICHT GEKLAPPT", `<div class="ln-leer">${esc(r.text || "Unbekannter Fehler.")}</div>`, `<button class="ln-b" id="ue-vn">Nochmal fotografieren</button>`, vorlagen);
        document.getElementById("ue-vn").addEventListener("click", () => L.scanStart(false, "vorlage"));
        return;
      }
      const v = r.vorlage || {};
      zeig("GEMERKT",
        `<div class="ue-spick"><h4>${esc(v.fach || "")} · ${esc(v.titel || "")}</h4>
          ${(v.themen || []).length ? `<div class="ln-chips">${v.themen.map((t) => `<span class="ln-tag">${esc(t)}</span>`).join("")}</div>` : ""}
          ${(v.typen || []).length ? `<ul class="ue-bsp" style="margin-top:10px">${v.typen.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
          ${v.niveau ? `<p style="font-size:14px">${esc(v.niveau)}</p>` : ""}
          ${v.hinweis ? `<div class="ue-acht">Punkte verloren: ${esc(v.hinweis)}</div>` : ""}</div>
         <div class="ln-note">Ab jetzt baue ich ${esc(v.fach || "")}-Trainings in diesem Stil.</div>`,
        `<button class="ln-b" id="ue-vw">Noch eine</button><button class="ln-b ok" id="ue-vt">Training bauen</button>`, vorlagen);
      document.getElementById("ue-vw").addEventListener("click", () => L.scanStart(false, "vorlage"));
      document.getElementById("ue-vt").addEventListener("click", () => setup({ fach: v.fach }));
    });
  }

  // --- Schnell lösen --------------------------------------------------------------------------------------------
  async function schnellNach() {
    laden("Ich löse das …");
    let r = {};
    try { A.lernSeitenWeg(); for (const b of L.bilder()) A.lernSeite(b); A.uebenSchnell(""); r = await einmal("ueben_schnell"); }
    catch (e) { r = { ok: false, text: "Das ging gerade nicht." }; }
    if (!r.ok) {
      zeig("HAT NICHT GEKLAPPT", `<div class="ln-leer">${esc(r.text || "Unbekannter Fehler.")}</div>`, `<button class="ln-b ok gross" id="ue-sn">Nochmal fotografieren</button>`, L.start);
      document.getElementById("ue-sn").addEventListener("click", () => L.scanStart(false, "schnell"));
      return;
    }
    const auf = r.aufgaben || [];
    zeig("LÖSUNGEN" + (r.fach ? " · " + r.fach.toUpperCase() : ""),
      auf.map((a, k) => `<div class="ue-loes"><button class="ue-cp" data-cp="${k}">kopieren</button><div class="nr">AUFGABE ${esc(a.nr || k + 1)}</div>
        ${a.frage ? `<div class="fr">${MT(a.frage)}</div>` : ""}${FIG(a.figur)}<div class="hin">${MT(a.loesung || "")}</div>
        ${a.weg ? `<div class="wg">Warum: ${MT(a.weg)}</div>` : ""}</div>`).join(""),
      `<button class="ln-b" id="ue-s-st">Als Lernstapel</button><button class="ln-b ok" id="ue-s-neu">📷 Nächste</button>`, L.start);
    $b().querySelectorAll("[data-cp]").forEach((e) => e.addEventListener("click", () => {
      const t = (auf[+e.dataset.cp] || {}).loesung || "";
      try { navigator.clipboard.writeText(t).then(() => { e.textContent = "kopiert ✓"; }, () => { e.textContent = "ging nicht"; }); } catch (er) { e.textContent = "ging nicht"; }
    }));
    document.getElementById("ue-s-neu").addEventListener("click", () => L.scanStart(false, "schnell"));
    document.getElementById("ue-s-st").addEventListener("click", () => L.zuordnen());
  }

  /** Widget / Streak-Erinnerung: sofort lernen – 6 Aufgaben aus dem neuesten Training (neue und schwache zuerst), sonst Karten. */
  function schnellTraining() {
    const tr = (liste().trainings || []);
    if (tr.length) {
      let t = {}; try { t = JSON.parse(A.uebenTraining(tr[0].id) || "{}"); } catch (e) {}
      const a = t.aufgaben || [];
      if (a.length) {
        const l = t.laeufe || [], letzt = l[l.length - 1] || {};
        const schwach = new Set(Object.entries(letzt.themen || {}).filter(([, v]) => v[1] && v[0] / v[1] < 0.75).map(([k]) => k));
        const wahl = mischen(a.filter((x) => x.neu || schwach.has(x.thema))).concat(mischen(a.filter((x) => !(x.neu || schwach.has(x.thema))))).slice(0, 6);
        lauf(t, wahl.sort((x, y) => (+x.stufe || 2) - (+y.stufe || 2)));
        return;
      }
    }
    const d = daten();
    if ((d.stapel || []).length && window.JLernen) { window.JLernen.open({ fach: "" , name: "Alles" }); return; }
    setup({});
  }

  window.JUeben = { schule, oben, dran, setup, arbeitNeu, fachWahl, vorlagen, vorlageNach, schnellNach, trainingAuf, schnellTraining };
})();

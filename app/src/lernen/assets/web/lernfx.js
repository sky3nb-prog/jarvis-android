/* Vector Lernen – Leben in der Oberfläche (nur Lern-App). Schaut zu, was lernen.js/ueben.js/probe.js zeichnen, und
   hängt Vec, Papierkarten, Stempel und Bewegungen dran. Ändert nichts an Bedienung oder Auswertung. */
(() => {
  const A = window.Android || {}, H = document.documentElement, $ = (id) => document.getElementById(id);
  H.classList.add("lf");
  const TON = { lumi: 333, mint: 160, orchidee: 301, violett: 255, magenta: 326 };
  const setzAlt = FX.setze;
  FX.setze = function (f, r) {
    setzAlt.call(FX, f, r);
    const ton = TON[FX.farbe] || 333, eigen = ton === 333;   // Lumi mischt drei Farben, alle anderen bleiben bei einer
    H.style.setProperty("--ton", ton); H.style.setProperty("--ton2", eigen ? 185 : ton); H.style.setProperty("--tonT", eigen ? 264 : ton); H.style.setProperty("--tonH", eigen ? 300 : ton);
    H.style.setProperty("--k2", FX.farbe === "mint" ? "#b79bff" : FX.farbe === "lumi" ? "#7de7f0" : "#7cbcff"); H.style.setProperty("--k2-d", FX.farbe === "mint" ? "#6d4fc4" : FX.farbe === "lumi" ? "#1f8f9a" : "#2f73bb");
    H.style.setProperty("--ok-rgb", eigen ? "80,223,236" : FX.FARBEN[FX.farbe][1]);   // Lumi: Türkis heißt richtig
    H.classList.toggle("ruhig", FX.ruhig); if (window.LumiBuehne) LumiBuehne.ruhig(FX.ruhig || (() => { try { return localStorage.getItem("lumi3d") === "0"; } catch (e) { return false; } })());
  };
  FX.setze();
  const J = (f) => { try { return JSON.parse(f() || "{}") || {}; } catch (e) { return {}; } };
  const neuEl = (k, h) => { const d = document.createElement("div"); d.className = k; if (h) d.innerHTML = h; return d; };

  // --- Lumi: dieselbe Figur wie in Vector (lumi_app.js). Es gibt immer nur eine auf dem Bildschirm. -------------------
  const L = window.LumiBuehne, lies = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lumiArt = () => L.ruhig(FX.ruhig || lies("lumi3d") === "0");
  const vec = (k) => `<span class="vec ${k || ""}"></span>`;
  const ART = { froh: "froh", traurig: "traurig", jubel: "tanz", zu: "zu" };
  const stell = (v, art, sicht) => { if (v) L.auf(v, sicht || "kopf", art || "ruhe"); };
  const zust = (v, k, ms) => { if (v) L.art(ART[k] || "ruhe", ms); };
  lumiArt();
  // Die Augen folgen dem Finger, sonst schaut Vec ab und zu woanders hin
  let blick = 0, zuletzt = 0;
  const schau = (x, y) => L.blick(x, y);
  const finger = (e) => { zuletzt = Date.now(); if (blick) return; const x = e.clientX, y = e.clientY; blick = requestAnimationFrame(() => { blick = 0; schau(x, y); }); };
  addEventListener("pointerdown", finger, { passive: true, capture: true }); addEventListener("pointermove", finger, { passive: true });
  setInterval(() => { if (document.hidden || FX.ruhig || Date.now() - zuletzt < 2500) return; schau(Math.random() * innerWidth, Math.random() * innerHeight); }, 2600);

  const deko = neuEl("lf-deko", [["√", 8, 16], ["?", 78, 10], ["π", 62, 44], ["ß", 12, 58], ["7", 82, 72], ["é", 34, 86]].map(([z, x, y], i) => `<span style="left:${x}%;top:${y}%;animation-delay:${-i * 4}s">${z}</span>`).join(""));
  document.body.insertBefore(deko, document.body.firstChild.nextSibling);

  // --- Zeichnungen -----------------------------------------------------------------------------------------------
  const FLAMME = `<svg class="lf-fl" viewBox="0 0 34 40"><path class="a" fill="#ff7a3c" d="M17 0c2 8 13 12 13 25a13 14 0 0 1-26 0c0-6 3-9 5-13 1 3 2 4 4 5 1-6 0-11 4-17z"/><path class="b" fill="#ffd25e" d="M17 17c1 5 7 7 7 13a7 8 0 0 1-14 0c0-4 2-5 3-8 1 2 2 2 3 2 0-3 0-5 1-7z"/></svg>`;
  const T = "#11091c", P = "#f4faf6";
  const BILD = {
    setup: `<svg viewBox="0 0 54 54"><circle cx="25" cy="29" r="23" fill="${T}"/><circle cx="25" cy="29" r="17" fill="${P}"/><circle cx="25" cy="29" r="11" fill="#ff5470"/><circle cx="25" cy="29" r="4.500" fill="${P}"/><g class="i-pfeil"><path d="M26 28L44 10" stroke="${T}" stroke-width="4" stroke-linecap="round"/><path d="M41 13l1-9 6-4 1 6 6 1-5 6z" fill="#ffd25e" stroke="${T}" stroke-width="2" stroke-linejoin="round"/></g></svg>`,
    probe: `<svg viewBox="0 0 54 54"><rect x="6" y="3" width="36" height="48" rx="6" fill="${P}"/><path d="M13 14h22M13 23h22M13 32h13" stroke="#b09eb4" stroke-width="3.500" stroke-linecap="round"/><g class="i-stift"><path d="M30 42l3-9L48 18l6 6-15 15z" fill="#ffd25e" stroke="${T}" stroke-width="2.500" stroke-linejoin="round"/><path d="M30 42l2-6 4 4z" fill="${T}"/></g></svg>`,
    schnell: `<svg viewBox="0 0 54 54"><rect x="3" y="12" width="48" height="36" rx="9" fill="${T}"/><path d="M17 12l3-6h14l3 6z" fill="${T}"/><circle cx="27" cy="30" r="14" fill="${P}"/><g class="i-blitz"><path d="M30 17L18 32h8l-3 12 13-16h-8z" fill="#ff5470" stroke="${T}" stroke-width="2.200" stroke-linejoin="round"/></g></svg>`,
    vorlagen: `<svg viewBox="0 0 54 54"><g class="i-blatt"><rect x="6" y="6" width="31" height="42" rx="5" fill="#ffd9cf" transform="rotate(-9 21 27)"/></g><rect x="15" y="5" width="33" height="45" rx="5" fill="${P}"/><path d="M22 26h19M22 34h19M22 42h11" stroke="#b09eb4" stroke-width="3" stroke-linecap="round"/><text x="22" y="20" font-size="14" font-weight="900" fill="#d43c25" style="font-family:Unbounded">2+</text></svg>` };

  // --- Überschriften lesbar statt GROSS ------------------------------------------------------------------------------
  const TITEL = { "LERNEN": "Vector Lernen", "ALTE ARBEIT": "Alte Arbeit", "ALTE ARBEITEN": "Alte Arbeiten", "ARBEIT EINTRAGEN": "Arbeit eintragen", "AUSWERTUNG": "Auswertung", "EINSTELLUNGEN": "Einstellungen", "ERFOLGE": "Erfolge", "FERTIG": "Fertig",
    "FÜR EINE ARBEIT ÜBEN": "Für eine Arbeit üben", "GEMERKT": "Gemerkt", "HAT NICHT GEKLAPPT": "Hat nicht geklappt", "KARTEN NACHGELIEFERT": "Karten nachgeliefert", "KORREKTUR GING NICHT": "Korrektur ging nicht", "KORREKTUR": "Korrektur", "LÖSUNGEN": "Lösungen",
    "MEINE SCHULE": "Meine Schule", "NICHTS DA": "Nichts da", "PROBEARBEIT": "Probearbeit", "TEXT STATT FOTO": "Text statt Foto", "WIE SOLL ICH FRAGEN?": "Wie soll ich fragen?", "WOZU GEHÖRT DAS?": "Wozu gehört das?", "SAGEN": "Sagen", "SCHREIBEN": "Schreiben", "QUIZ": "Quiz",
    "BLATT ABFOTOGRAFIEREN": "Blatt abfotografieren", "ALTE ARBEIT ABFOTOGRAFIEREN": "Alte Arbeit abfotografieren", "AUFGABE FOTOGRAFIEREN": "Aufgabe fotografieren",
    "ABFOTOGRAFIERTER STOFF": "Dein Lernstoff", "ARBEITEN, DIE KOMMEN": "Arbeiten, die kommen", "ABZEICHEN": "Abzeichen", "BUNDESLAND": "Bundesland", "DAS NOCHMAL ANSCHAUEN": "Das nochmal anschauen", "DAS SCHAUEN WIR UNS NOCHMAL AN": "Das schauen wir uns nochmal an",
    "DEINE FOTOS": "Deine Fotos", "DEINE PROBEARBEITEN": "Deine Probearbeiten", "DEINE SCHULBÜCHER": "Deine Schulbücher", "DEINE TRAININGS": "Deine Trainings", "DEIN STOFF": "Dein Stoff", "SITZT SCHON": "Sitzt schon", "FACH": "Fach", "FÜR WELCHE ARBEIT?": "Für welche Arbeit?", "JETZT DRAN": "Jetzt dran",
    "KLASSE": "Klasse", "NACH THEMEN": "Nach Themen", "NOCH EIN HINWEIS FÜR MICH": "Noch ein Hinweis für mich", "NOTE": "Note", "SCHULART": "Schulart", "SONST NOCH WICHTIG?": "Sonst noch wichtig?", "TAGESZIEL": "Tagesziel", "UND WIE?": "Und wie?", "WANN?": "Wann?", "WAS?": "Was?", "WAS KOMMT DRAN?": "Was kommt dran?",
    "WAS SOLL ICH DAMIT MACHEN?": "Was soll ich damit machen?", "WIE LANGE?": "Wie lange?", "WIE VIEL?": "Wie viel?", "WIE VIELE FRAGEN?": "Wie viele Fragen?", "WIE?": "Wie?" };
  const schoen = (t) => { const m = /^(.*?)( · .*| \(.*)?$/.exec(t.trim()); return m && TITEL[m[1]] ? TITEL[m[1]] + (/^ · [A-ZÄÖÜ]{4,}$/.test(m[2] || "") ? " · " + m[2][3] + m[2].slice(4).toLowerCase() : m[2] || "") : null; };
  // Trainings stehen oben komplett groß – hier den echten Titel nachschlagen
  const echt = (t) => { const m = /^(.*?)( · \d+\/\d+)?$/.exec(t.trim()), x = (J(() => A.uebenListe()).trainings || []).find((y) => String(y.titel || "").toUpperCase() === m[1]); return x ? x.titel + (m[2] || "") : null; };
  const tt = $("ln-tt"), body = $("ln-body"), foot = $("ln-foot"), ov = body.closest(".ln-ov");
  // Der Titel selbst bleibt unverändert (lernapp.js fragt ihn ab), nur die Anzeige wird schöner
  const titel = () => { const s = schoen(tt.textContent) || echt(tt.textContent); if (s) tt.dataset.t = s; else delete tt.dataset.t; };

  const farbton = (f) => { let h = 0; for (const c of String(f).toLowerCase()) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  function hoch(el) { const m = el && /^([^\d]*)(\d+)(?![.,\d])(.*)$/.exec(el.textContent); if (m && +m[2] > 1) FX.zaehl(el, +m[2], (n) => m[1] + Math.round(n) + m[3]); }
  const ringe = () => body.querySelectorAll(".ue-ring circle[stroke-dasharray]").forEach((c) => { if (!FX.ruhig) c.animate([{ strokeDasharray: "0 999" }, { strokeDasharray: c.getAttribute("stroke-dasharray") }], { duration: 900, easing: "cubic-bezier(.2,.9,.3,1)" }); });

  // --- Startseite -----------------------------------------------------------------------------------------------------
  let spruch = "", kitzel = 0;
  function sprueche() {
    const d = J(() => A.lernUebersicht()), s = window.JSpiel ? window.JSpiel.stand() : {}, l = [];
    const st = d.stapel || [], dran = st.reduce((n, x) => n + (x.faellig || 0), 0), rest = Math.max(0, (s.ziel || 50) - (s.heute || 0));
    const nah = (d.arbeiten || []).map((a) => [a, Math.round((new Date(a.datum + "T12:00") - new Date().setHours(12, 0, 0, 0)) / 864e5)]).filter((x) => x[1] >= 0 && x[1] <= 7).sort((a, b) => a[1] - b[1])[0];
    if (!s.heute_fertig && s.streak > 0 && new Date().getHours() >= 17) l.push(`${s.streak} ${s.streak === 1 ? "Tag" : "Tage"} am Stück! Heute fehlen noch ${rest} XP.`);
    if (nah) l.push(`${nah[1] === 0 ? "Heute" : nah[1] === 1 ? "Morgen" : "In " + nah[1] + " Tagen"} ist ${nah[0].fach || "deine Arbeit"} dran. Kurz üben?`);
    if (dran) l.push(dran === 1 ? "Eine Karte wartet auf dich." : `${dran} Karten warten auf dich.`);
    if (s.heute_fertig) l.push("Tagesziel geschafft! Alles ab jetzt ist Bonus.");
    if (!st.length) l.push("Fotografier ein Blatt ab, ich mach Karten draus.");
    if (!l.length) l.push("Worauf hast du heute Lust?");
    return l;
  }
  function startseite(erstes) {
    const l = sprueche(); if (erstes || !spruch) spruch = l[0];
    const h = neuEl("lf-hallo", vec() + `<div class="lf-blase${erstes ? " neu" : ""}"></div>`), b = h.querySelector(".lf-blase"), v = h.querySelector(".vec");
    b.textContent = spruch; body.insertBefore(h, body.firstChild); stell(v);
    if (erstes) { L.art("froh", 1600); setTimeout(() => { if (v.isConnected) L.art("redet", 2200); }, 1700); }
    v.addEventListener("click", (ev) => {
      const alle = l.concat(["Das kitzelt!", "Tipp mal auf die Qualle.", "Ich halte schon mal den Stift."]); kitzel = (kitzel + 1) % alle.length; spruch = alle[kitzel];
      b.textContent = spruch; FX.klasse(b, "neu", 450); L.tipp(ev.clientX, ev.clientY); const m = FX.mitte(v); FX.knall(m.x, m.y - 20, { n: 9, typ: "stern", kraft: 260, auf: true });
    });
    body.querySelectorAll(".sp-fl").forEach((f) => { f.querySelector("i").innerHTML = FLAMME; if (f.querySelector("b").textContent === "0") f.classList.add("aus"); });
    const lv = body.querySelector(".sp-mid .t"); if (lv && lv.firstChild) lv.firstChild.textContent = lv.firstChild.textContent.replace("LEVEL", "Level");
    body.querySelectorAll(".ue-k").forEach((k) => { const i = k.querySelector("i"); if (BILD[k.dataset.ue]) i.innerHTML = BILD[k.dataset.ue]; });
    body.querySelectorAll(".ue-arb").forEach((a) => { const c = a.querySelector(".cd"), n = +c.querySelector("b").textContent; if (n <= 3) a.classList.add("bald"); const s = c.querySelector("small"); s.textContent = n === 1 ? "Tag" : "Tage"; });
    body.querySelectorAll(".ln-st").forEach((s) => { const t = s.querySelector(".ln-tag"); if (t) s.style.setProperty("--h", farbton(t.textContent)); });
    if (erstes) ringe();
  }

  // --- Frage als Papierkarte ----------------------------------------------------------------------------------------------
  let karte = null, lage = null, urteil = "", balken = 0, serie = 0;
  addEventListener("pointerdown", () => { if (karte && karte.isConnected) lage = karte.getBoundingClientRect(); }, { passive: true, capture: true });
  function fragekarte(alt) {
    const kopf = body.querySelector(".ln-frage, .ue-anw"), tisch = neuEl("lf-tisch", `<div class="lf-guck">${vec()}</div>`), k = neuEl("lf-karte zieh");
    kopf.parentNode.insertBefore(tisch, kopf); tisch.appendChild(k); stell(tisch.querySelector(".vec"));
    let n = kopf; while (n) { const x = n.nextSibling; if (n.nodeType === 3 ? !n.textContent.trim() : n === kopf || /(^| )(m-fig|m-figt|ue-text)( |$)/.test(n.getAttribute("class") || "")) k.appendChild(n); else break; n = x; }
    const i = body.querySelector(".ln-bar i");
    if (i) { const neu = parseFloat(i.style.width) || 0; if (alt && balken < neu && !FX.ruhig) { i.style.width = balken + "%"; void i.offsetWidth; i.style.width = neu + "%"; } if (!neu) serie = 0; balken = neu; }
    // Die alte Karte fliegt weg: richtig = nach oben raus, falsch = zurück unter den Stapel. Die neue ist sofort bedienbar.
    if (alt && lage && urteil && !FX.ruhig) {
      const f = alt, r = lage; f.className = "lf-karte lf-flug"; f.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;box-sizing:border-box`; f.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id")); ov.appendChild(f);
      const a = f.animate(urteil === "nein" ? [{ transform: "none" }, { transform: "translate(-42px,46px) rotate(-8deg) scale(.93)", offset: .5, opacity: 1 }, { transform: "translate(0,70px) rotate(-3deg) scale(.86)", opacity: 0 }]
        : [{ transform: "none" }, { transform: "translate(26px,30px) rotate(3deg)", offset: .2 }, { transform: `translate(${innerWidth * .9}px,-${innerHeight * .55}px) rotate(34deg) scale(.6)` }], { duration: urteil === "nein" ? 420 : 480, easing: "cubic-bezier(.5,0,.8,.6)" });
      a.onfinish = a.oncancel = () => f.remove(); setTimeout(() => f.remove(), 700);
    }
    const typ = body.querySelector(".ln-note > b"); if (typ) typ.textContent = { "LÜCKE": "Lücke", "STIMMT DAS?": "Stimmt das?", "RECHNEN": "Rechnen", "BEGRIFF": "Begriff" }[typ.textContent] || typ.textContent;
    karte = k; urteil = ""; lage = k.getBoundingClientRect();
  }
  function ergebnis(e) {
    if (!karte || !karte.isConnected) return;
    const halb = /HALB/.test(e.textContent.slice(0, 40)), offen = /NICHT SICHER/.test(e.textContent.slice(0, 40)), ok = e.classList.contains("ja");
    urteil = ok ? "ja" : "nein"; const g = body.querySelector(".lf-guck"), v = g && g.querySelector(".vec");
    const alt = karte.querySelector(".lf-stempel"); if (alt) alt.remove();
    const s = document.createElement("span"); s.className = "lf-stempel " + (halb || offen ? "halb" : urteil);
    s.textContent = halb ? "Halb!" : offen ? "Hm …" : ok ? (serie >= 4 ? "Läuft!" : "Sitzt!") : "Nochmal"; karte.appendChild(s);
    if (ok && !halb) {
      serie++; L.art("froh", 1600); g.classList.add("hoch");
      const m = FX.mitte(body.querySelector(".ln-q.rich") || karte); FX.knall(m.x, m.y, { n: Math.min(52, 16 + serie * 5), auf: true, kraft: 520 });
    } else { serie = 0; if (!ok && !offen) { zust(v, "traurig"); g.classList.add("runter"); FX.klasse(karte, "ab", 480); } }
    const kopf = e.querySelector("b"), kl = { "RICHTIG": "Richtig", "LEIDER NICHT": "Leider nicht", "✓ RICHTIG": "Richtig", "◐ HALB RICHTIG": "Halb richtig", "? NICHT SICHER": "Nicht sicher", "✗ NOCH NICHT": "Noch nicht" }[kopf && kopf.textContent];
    if (kl) kopf.textContent = kl;
  }

  // --- Auswertung, Laden, Einstellungen --------------------------------------------------------------------------------------
  const feier = (f, toll, gut) => { f.classList.toggle("gross", toll); stell(f.firstChild, toll ? "tanz" : gut ? "froh" : "ruhe", toll ? "ganz" : "kopf"); if (!toll && gut) L.art("froh", 1700); };
  function auswertung() {
    const gr = body.querySelector(".ln-ende .gr"), z = body.querySelector(".ue-gross .z b"), t = (gr || z || {}).textContent || "", m = /([\d.]+)\s*(?:\/|von)\s*([\d.]+)/.exec(t), q = m ? +m[1] / Math.max(1, +m[2]) : 1;
    const f = neuEl("lf-fest", vec()); body.insertBefore(f, body.firstChild); feier(f, q >= .75, q >= .45);
    if (q >= .75) FX.regen(q >= .99 ? 150 : 80);
    hoch(gr); body.querySelectorAll(".sp-sum b").forEach(hoch); ringe();
  }
  const jongliert = (r) => { const j = jongleur(); r.replaceWith(j); stell(j.querySelector(".vec"), "denkt"); };
  const jongleur = () => { const z = [["√", "é", "7"], ["π", "ß", "?"], ["+", "A", "%"]][Math.floor(Math.random() * 3)]; return neuEl("lf-jong", z.map((x) => `<span>${x}</span>`).join("") + vec()); };
  function aussehen() {
    const c = neuEl("ls-card", `<h4>Aussehen</h4><p>Farbe und kleine Bewegungen, nur für diese App.</p><div class="lf-farben">${Object.entries(FX.FARBEN).map(([k, f]) => `<button data-lf="${k}" style="--f:${f[0]}"><i></i>${f[3]}</button>`).join("")}</div>
      <div class="ls-row"><div>Animationen<small>Aus spart etwas Akku, alles steht dann ruhig.</small></div><div class="ls-sw" role="switch"></div></div>
      <div class="ls-row"><div>Glas-Look<small>Wie in Vector. Aus = der Look mit den Papierkarten.</small></div><div class="ls-sw" role="switch" data-glas></div></div>
      <div class="ls-row"><div>Lumi in 3D<small>Aus = ein Bild von ihr, spart Akku. Figur mit Meshy erstellt.</small></div><div class="ls-sw" role="switch" data-lumi></div></div>`), sw = c.querySelector(".ls-sw"), gs = c.querySelector("[data-glas]");
    if (window.JGlas) { gs.classList.toggle("on", JGlas.an()); gs.addEventListener("click", () => { JGlas.setze(!JGlas.an()); gs.classList.toggle("on", JGlas.an()); }); }
    const ls = c.querySelector("[data-lumi]"); ls.classList.toggle("on", lies("lumi3d") !== "0"); ls.addEventListener("click", () => { const an = lies("lumi3d") === "0"; try { localStorage.setItem("lumi3d", an ? "1" : "0"); } catch (e) {} ls.classList.toggle("on", an); lumiArt(); });
    const male = () => { c.querySelectorAll("[data-lf]").forEach((b) => b.classList.toggle("on", b.dataset.lf === FX.farbe)); sw.classList.toggle("on", !FX.ruhig); };
    c.querySelectorAll("[data-lf]").forEach((b) => b.addEventListener("click", () => { FX.setze(b.dataset.lf); male(); const m = FX.mitte(b.querySelector("i")); FX.knall(m.x, m.y, { n: 14, kraft: 300 }); }));
    sw.addEventListener("click", () => { FX.setze(null, !FX.ruhig); male(); }); male();
    body.insertBefore(c, body.firstChild);
  }

  // --- Zuschauen ------------------------------------------------------------------------------------------------------------------
  let vorher = "", startGesehen = 0;
  function seite(alt) {
    titel();
    body.querySelectorAll(".ln-h").forEach((h) => { const n = h.firstChild; if (n && n.nodeType === 3) { const s = schoen(n.textContent); if (s) n.textContent = s; } });
    const art = body.querySelector(".ue-kach") ? "start" : body.querySelector(".ln-frage, .ue-anw") ? "frage" : body.querySelector(".ln-lad") ? "laden" : tt.textContent === "AUSWERTUNG" ? "ende" : tt.textContent === "EINSTELLUNGEN" ? "einst" : "seite";
    body.querySelectorAll(".ln-m i").forEach((i) => { if (i.textContent === "🗑") i.style.background = "#785e7f"; });
    body.querySelectorAll(".pr-a .k span, .ue-loes .nr").forEach((e) => { e.textContent = e.textContent.replace("AUFGABE", "Aufgabe"); });
    if (vorher === "ende") FX.weg();
    body.classList.remove("lf-neu", "lf-vor", "lf-rueck");
    if (art === "start") { const erstes = !startGesehen || vorher === "laden" || Date.now() - startGesehen > 6e5; startseite(erstes); if (erstes) { void body.offsetWidth; body.classList.add("lf-neu"); } startGesehen = Date.now(); }
    else if (art === "frage") fragekarte(alt);
    else if (art === "ende") auswertung();
    else if (art === "einst") aussehen();
    else if (art === "laden") { const r = body.querySelector(".ln-lad .ln-ring"); if (r && !FX.ruhig) jongliert(r); }
    if (tt.textContent === "KORREKTUR" && body.querySelector(".pr-note")) { const n = parseInt(body.querySelector(".pr-note").textContent, 10); const f = neuEl("lf-fest", vec()); body.insertBefore(f, body.firstChild); feier(f, n <= 2, n <= 4); }
    if (art !== "frage" || vorher !== "frage") { if (art !== vorher && !(art === "start" && body.classList.contains("lf-neu"))) { void body.offsetWidth; body.classList.add(art === "start" ? "lf-rueck" : "lf-vor"); } }
    vorher = art;
  }
  let denkt = false;
  const mo = new MutationObserver((ms) => {
    let ganz = false, alt = null;
    for (const m of ms) if (m.target === body) { if (m.addedNodes.length) ganz = true; m.removedNodes.forEach((n) => { if (n.nodeType === 1) alt = alt || (n.matches(".lf-karte") ? n : n.querySelector && n.querySelector(".lf-karte")); }); }
    try { if (ganz) seite(alt);
      const prueft = !!body.querySelector("#ln-erg .ln-ring, #ue-fb .ln-ring"); if (prueft !== denkt) { denkt = prueft; if (body.querySelector(".lf-guck")) L.art(prueft ? "denkt" : "ruhe"); } body.querySelectorAll(".ln-erg.ja:not([data-lf]), .ln-erg.nein:not([data-lf])").forEach((e) => { e.dataset.lf = "1"; ergebnis(e); }); } catch (e) { console.error("lernfx", e); }
    mo.takeRecords();   // eigene Änderungen nicht nochmal ansehen
  });
  mo.observe(body, { childList: true, subtree: true });
  new MutationObserver((ms) => ms.forEach((m) => { if (m.target.matches && m.target.matches(".ln-mic")) L.art(m.target.classList.contains("an") ? "hoert" : "ruhe"); })).observe(body, { subtree: true, attributes: true, attributeFilter: ["class"] });
  // Rückfrage „… abbrechen?“ hatte zweimal denselben Knopf
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { const j = n.querySelector && n.querySelector("[data-j]"), w = n.querySelector && n.querySelector("[data-n]"); if (j && w && j.textContent === "Abbrechen") w.textContent = "Weitermachen"; }))).observe(ov, { childList: true });
  if (window.JSpiel) window.JSpiel.konfetti = (n) => FX.regen(n);

  // --- Anmelden: Vec hält sich beim Passwort die Augen zu ---------------------------------------------------------------------------
  const la = $("la"), moLa = new MutationObserver(() => {
    const logo = la.querySelector(".la-logo"), ring = la.querySelector(".la-ring"), gross = la.querySelector(".la-gross");
    if (logo) { logo.textContent = "Vector Lernen"; const s = la.querySelector(".la-sub"); if (s) s.textContent = "Testversion"; logo.insertAdjacentHTML("beforebegin", vec()); const v = la.querySelector(".vec"), pw = $("la-pw"); stell(v); L.art("froh", 1600);
      if (pw) { pw.addEventListener("focus", () => L.art("zu")); pw.addEventListener("blur", () => L.art("ruhe")); } }
    else if (ring && !FX.ruhig) jongliert(ring);
    else if (gross) { const weg = gross.textContent === "📡"; gross.outerHTML = vec(); stell(la.querySelector(".vec"), weg ? "traurig" : "froh"); }
    moLa.takeRecords();
  });
  moLa.observe(la, { childList: true });
})();

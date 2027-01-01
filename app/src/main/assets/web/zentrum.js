// Kontrollzentrum: die Seite links neben Fokus. Hier liegen die Knöpfe, die früher oben über Lumi standen, mit Symbol, Namen und Stand.
// Die alten Knöpfe bleiben unsichtbar im Fokus, die Kacheln drücken sie nur: So bleibt alles, was an ihnen hängt, wie es war.
(function () {
  "use strict";
  const A = window.Android, $ = (i) => document.getElementById(i), Z = $("v-zentrum"), V = $("v-fokus"); if (!Z || !V) return;
  const el = (t, k, x, tu) => { const e = document.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; if (tu) e.addEventListener("click", tu); return e; };
  const P = {
    an: '<path d="M12 3v8"/><path d="M6.6 6.6a7.6 7.6 0 1 0 10.8 0"/>',
    glocke: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 1.9H4.4z"/><path d="M10 21h4"/>',
    gross: '<path d="M8.5 3.5h-5v5M15.5 3.5h5v5M8.5 20.5h-5v-5M15.5 20.5h5v-5"/><circle cx="12" cy="10.2" r="2.3"/><path d="M7.8 16.6c.7-2.1 2.2-3.1 4.2-3.1s3.5 1 4.2 3.1"/>',
    modus: '<path d="M20 14.300A8.3 8.3 0 0 1 9.7 4a8.3 8.3 0 1 0 10.3 10.300z"/><path d="M16.5 4.500v4M14.5 6.500h4"/>',
    lernen: '<path d="M12 6.500C10 5 7.3 4.5 3.5 4.500v13.500c3.8 0 6.5.5 8.5 2 2-1.5 4.7-2 8.5-2V4.500c-3.8 0-6.5.5-8.5 2z"/><path d="M12 6.500V20"/>',
    kleid: '<path d="M9.6 6.200a2.4 2.4 0 1 1 3.3 2.200c-.6.3-.9.7-.9 1.300v.9"/><path d="M12 10.6 2.9 16.400c-1.1.7-.6 2.3.7 2.300h16.800c1.3 0 1.8-1.6.7-2.300z"/>',
    album: '<path d="M19.5 12.500V6a2 2 0 0 0-2-2h-11a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6z"/><path d="M12.5 20v-5.500a2 2 0 0 1 2-2h5z"/><path d="M8.5 9h.01M14 9h.01M8.5 12.200c.7.7 1.6 1 2.5 1"/>',
    system: '<path d="M12 3 4.5 6v5.500c0 4.6 3 7.9 7.5 9.5 4.5-1.6 7.5-4.9 7.5-9.500V6z"/><path d="m8.7 12 2.3 2.3 4.3-4.6"/>',
    probe: '<path d="M9.5 3.500h5M10.5 3.500v6L5 18.200a1.6 1.6 0 0 0 1.4 2.300h11.200a1.6 1.6 0 0 0 1.4-2.300L13.5 9.500v-6"/><path d="M7.7 14.500h8.6"/>',
    rad: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  };
  const bild = (n) => { const i = el("i", "kz-b"); i.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + P[n] + "</svg>"; return i; };
  const druck = (id) => () => { const b = $(id); if (b) b.click(); };
  const modus = () => { const m = document.documentElement.dataset.modus || ""; return m ? m[0].toUpperCase() + m.slice(1) : "Keiner"; };
  const an = () => $("powerbtn").classList.contains("on"), neu = () => $("feedbtn-f").classList.contains("has-new");
  const K = [   // Kennung, Symbol, Name, Stand, antippen, auffällig?
    ["glocke", "Mitteilungen", () => neu() ? "Neues da" : "Nichts Neues", druck("feedbtn-f"), neu],
    ["gross", "Nur Lumi", () => "Großansicht", () => { window.show("fokus"); setTimeout(druck("cleanbtn"), 560); }],
    ["modus", "Modus", modus, druck("mdbtn-f"), () => !!document.documentElement.dataset.modus],
    ["lernen", "Lernen", () => { const n = parseInt(($("lernbtn-f").textContent.match(/\d+/) || [0])[0], 10); return n === 1 ? "1 Tag Serie" : n + " Tage Serie"; }, druck("lernbtn-f"), () => $("lernbtn-f").classList.contains("dran")],
    ["kleid", "Garderobe", () => "Umziehen", () => window.JGarderobe && window.JGarderobe.auf()],
    ["album", "Sticker", () => "Album und Buch", () => window.JWelt && window.JWelt.auf("album")],
    ["system", "Systemstatus", () => $("sysbtn-f").classList.contains("warn") ? "Bitte ansehen" : "Alles gut", druck("sysbtn-f"), () => $("sysbtn-f").classList.contains("warn")],
    ["probe", "Ausprobieren", () => "Alles testen", () => testAuf()],
    ["rad", "Einstellungen", () => "Alles andere", druck("btn-settings")],
  ];
  const kopf = el("h2", "kz-t", "Kontrollzentrum"), strom = el("button", "kz-an", null, () => { $("powerbtn").click(); malen(); }), sn = el("b"), sx = el("small"), st = el("span"); st.append(sn, sx); const knopf = el("u"); strom.append(bild("an"), st, knopf); strom.setAttribute("role", "switch");
  const netz = el("div", "kz-netz"), L = K.map(([b, n, s, tu, auf]) => { const t = el("button", "kz-k", null, tu), c = el("small"); t.append(bild(b), el("b", "", n), c); netz.append(t); return () => { c.textContent = s(); t.classList.toggle("neu", !!(auf && auf())); }; });
  Z.append(kopf, strom, netz);
  // Griff am linken Rand im Fokus: zeigt, dass da noch eine Seite ist, und bekommt einen Punkt, wenn die Glocke etwas hat
  const G = el("button", "kz-griff jw-bleibt", null, (e) => { e.stopPropagation(); window.show("zentrum"); }); G.setAttribute("aria-label", "Kontrollzentrum öffnen"); G.append(el("i"), el("u")); V.append(G);
  function malen() { const a = an(); strom.classList.toggle("on", a); strom.setAttribute("aria-checked", a); sn.textContent = a ? "Lumi ist an" : "Lumi ist aus"; sx.textContent = a ? "Hört auf ihr Aktivierungswort" : "Hört nicht zu"; L.forEach((f) => f()); G.classList.toggle("neu", neu()); }
  const w = new MutationObserver(malen); for (const i of ["powerbtn", "feedbtn-f", "sysbtn-f", "lernbtn-f"]) w.observe($(i), { attributes: true, attributeFilter: ["class"], childList: true }); w.observe(document.documentElement, { attributes: true, attributeFilter: ["data-modus"] });

  // --- Ausprobieren: alles auf einen Blick, nichts davon verschickt etwas an andere Leute ---
  const T = el("div"); T.id = "kz-test"; document.body.append(T);
  const lumi = (g) => () => { testZu(); window.show("fokus"); setTimeout(() => window.Lumi && window.Lumi.geste(g), 700); }, weg = (f) => () => { testZu(); setTimeout(f, 250); };
  const sagen = (t) => { const o = $("toast"); if (!o || !t) return; o.textContent = t; o.style.display = "block"; clearTimeout(sagen.t); sagen.t = setTimeout(() => (o.style.display = "none"), 5000); };
  const LISTE = [
    ["Lumi", [["Tanzen", "Sie legt los, auch ohne Musik", lumi("tanz")], ["Umziehen", "Hinter der Stellwand", lumi("umziehen")], ["Drehung", "Einmal rundherum", lumi("dreh")], ["Ihre Stimme", "Ein kurzer Satz zum Probehören", druck("piper-test")]]],
    ["Besonderes", [["Zettel am Morgen", "Klebt gleich über allem, ein Beispiel", () => { let t = ""; try { t = A.zettelProbe(); } catch (e) {} sagen(t); }], ["Silvester-Countdown", "Ein Probelauf, dauert etwa 20 Sekunden", weg(() => { const b = document.querySelector('#set-silv [data-k="p"]'); if (b) b.click(); })], ["Rückblick", "Deine Zahlen, wie sie gerade stehen", weg(() => window.JJahr && window.JJahr.auf())], ["Startanimation", "So startet Lumi", weg(druck("tst-boot"))], ["Neue Fähigkeit", "Ploppt auf und fliegt in die Kugel", weg(druck("tst-skill"))], ["Statuscheck", "Alle Punkte laufen durch", weg(druck("tst-check"))]]],
    ["Meldungen", [["Erinnerung", "Kommt in 5 Sekunden, mit Ton", druck("tst-rem")], ["Nachricht auf der Uhr", "Danach das Handy sperren", druck("tst-uhr")], ["Fahrt-Mitteilung", "Wetter, Anziehen und Bahn", druck("tst-fahrt")], ["Bahn und Ticket", "Sucht eine echte Verbindung", druck("tst-bahn")]]],
  ];
  function testAuf() {
    T.textContent = ""; const k = el("div", "kz-tk"), x = el("button", "", "✕", testZu); x.setAttribute("aria-label", "Schließen"); k.append(el("b", "", "Ausprobieren"), x); const b = el("div", "kz-tl");
    for (const [n, l] of LISTE) { b.append(el("h3", "", n)); for (const [t, s, f] of l) { const z = el("button", "kz-z", null, f), d = el("span"); d.append(el("b", "", t), el("small", "", s)); z.append(d, el("i", "", "Zeigen")); b.append(z); } }
    b.append(el("p", "", "Tests, die wirklich etwas verschicken (SMS, Notfall, WhatsApp), liegen weiter in den Einstellungen.")); T.append(k, b); T.classList.add("on");
  }
  function testZu() { if (!T.classList.contains("on")) return false; T.classList.remove("on"); return true; }
  setTimeout(() => { if (!window.jarvis) return; const alt = window.jarvis.back; window.jarvis.back = function () { return testZu() || (alt ? alt.call(window.jarvis) : false); }; }, 15);
  malen(); window.JZentrum = { malen, test: testAuf };
})();

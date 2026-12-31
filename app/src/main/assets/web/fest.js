// Silvester: Countdown auf der Startseite, um 23:59 die große Bühne. Ton, Zahlen und Aufwecken macht Silvester.kt.
(function () {
  "use strict";
  const A = window.Android, $ = (id) => document.getElementById(id), el = (t, k, x, tu) => { const e = document.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; if (tu) e.addEventListener("click", tu); return e; };
  const stand = () => { try { return JSON.parse(A.silvesterStand()); } catch (e) { return { an: true, ziel: +new Date(new Date().getFullYear() + 1, 0, 1), darf: true }; } };
  const uhr = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, z = (n) => String(n).padStart(2, "0"); return h ? h + ":" + z(m) + ":" + z(s % 60) : m + ":" + z(s % 60); };
  const F = el("div"); F.id = "fest"; const fw = el("canvas", "fw"), bl = el("div", "fs-blitz"), ob = el("div", "fs-oben"), lu = el("div", "fs-lumi"), un = el("div", "fs-unten"), x = el("button", "fs-zu", "✕", () => zu()); x.setAttribute("aria-label", "Schließen");
  F.append(fw, lu, ob, bl, un, x); document.body.append(F);
  const B = el("div"); B.id = "sv-blatt"; document.body.append(B); B.addEventListener("click", (e) => { if (e.target === B) B.classList.remove("on"); });
  let ziel = 0, probe = false, nr = 0, letzte = -1, gefeiert = 0, weck = 0;

  // --- Feuerwerk ---
  let R = [], P = [], zuletzt = 0, naechste = 0, ton = null;
  const FARBEN = ["255,95,166", "56,220,232", "255,211,77", "157,107,255", "120,255,170", "255,255,255"];
  function knall(l) { try { if (!ton) ton = new (window.AudioContext || window.webkitAudioContext)(); if (ton.state !== "running") return; const n = ton.createBufferSource(), b = ton.createBuffer(1, ton.sampleRate * .5, ton.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / d.length * 7); n.buffer = b; const f = ton.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 420 + Math.random() * 500; const g = ton.createGain(); g.gain.value = .22 * l; n.connect(f).connect(g).connect(ton.destination); n.start(); } catch (e) {} }
  function rakete(w, h) { R.push({ x: w * (.12 + Math.random() * .76), y: h, zy: h * (.08 + Math.random() * .34), v: h * (.75 + Math.random() * .25), f: FARBEN[Math.random() * FARBEN.length | 0], s: Math.random() * 6 }); }
  function platz(r, w) { const n = 60 + Math.random() * 50 | 0, art = Math.random(), v0 = w * (.32 + Math.random() * .28), f2 = FARBEN[Math.random() * FARBEN.length | 0]; knall(.6 + Math.random() * .4);
    for (let i = 0; i < n && P.length < 700; i++) { const a = i / n * 6.283 + Math.random() * .1, v = art < .35 ? v0 : v0 * Math.sqrt(Math.random()); P.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 0, d: 1.1 + Math.random() * .9, f: art > .7 && i % 2 ? f2 : r.f, g: art > .85 ? 1 : 0 }); } }
  function malen(t, dt, viel) {
    const d = Math.min(2, devicePixelRatio || 1), w = fw.clientWidth, h = fw.clientHeight; if (fw.width !== Math.round(w * d)) { fw.width = Math.round(w * d); fw.height = Math.round(h * d); } const c = fw.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0);
    c.globalCompositeOperation = "destination-out"; c.fillStyle = `rgba(0,0,0,${Math.min(1, dt * 5.5)})`; c.fillRect(0, 0, w, h); c.globalCompositeOperation = "lighter";
    if (viel && t > naechste) { rakete(w, h); if (Math.random() < .3) rakete(w, h); naechste = t + (viel > 1 ? 160 : 520) + Math.random() * 520; }
    R = R.filter((r) => { r.v *= Math.exp(-dt * .5); r.y -= r.v * dt; r.x += Math.sin(t / 90 + r.s) * .5; c.fillStyle = "rgba(255,230,180,.9)"; c.beginPath(); c.arc(r.x, r.y, 2, 0, 7); c.fill(); if (r.y < r.zy) { platz(r, w); return false; } return true; });
    P = P.filter((p) => { p.l += dt; if (p.l > p.d) return false; const k = Math.exp(-dt * 1.9); p.vx *= k; p.vy = p.vy * k + 95 * dt; p.x += p.vx * dt; p.y += p.vy * dt; const a = 1 - p.l / p.d; if (p.g && Math.random() < .4) return true; c.fillStyle = `rgba(${p.f},${a})`; c.beginPath(); c.arc(p.x, p.y, 1 + 1.4 * a, 0, 7); c.fill(); return true; });
  }

  const motor = () => window.Lumi && window.Lumi.motor && window.Lumi.motor(), mach = (a) => { const L = motor(); if (L && L.ziel) L.zustand(a); };
  const FEIER = [["joy", 2600], ["prost", 3000], ["dance", 9000], ["spring", 1700], ["arme", 3500], ["dreh", 2100], ["dance", 8000], ["prost", 3000], ["klatsch", 2700], ["salto", 2100]]; let schritt = 0, naechsterSchritt = 0;
  function feiere(t) { if (t < naechsterSchritt) return; const L = motor(); if (!L || !L.ziel) return; const [a, ms] = FEIER[schritt++ % FEIER.length]; naechsterSchritt = t + ms; if (a === "prost") { L.zustand("idle"); L.prost(); } else { L.tempo = 1.05; L.zustand(a); } }

  function los(z, pr) {
    if (F.classList.contains("on") && Math.abs(z - ziel) < 1000) return; if (window.JMusikScreen) window.JMusikScreen.zu(); if (window.JJahr) window.JJahr.zu(); B.classList.remove("on");
    ziel = z; probe = !!pr; letzte = -1; gefeiert = 0; schritt = 0; R = []; P = []; naechsterSchritt = 0; ob.textContent = ""; un.textContent = ""; F.classList.add("on"); zuletzt = performance.now(); const n = ++nr; try { A.musikWach(true); } catch (e) {}
    const boot = $("bootfx"); if (boot && !boot.classList.contains("out")) boot.click();
    if (window.Lumi) { window.Lumi.verkleide("silvester"); const stell = () => { if (n === nr && F.classList.contains("on") && window.Lumi.gast(lu, "idle", true)) setTimeout(() => n === nr && Date.now() < ziel - 12500 && mach("wave"), 1800); }; stell(); }
    try { if (!ton) ton = new (window.AudioContext || window.webkitAudioContext)(); ton.resume(); } catch (e) {}
    requestAnimationFrame((t) => bild(t, n));
  }
  function bild(t, n) {
    if (n !== nr || !F.classList.contains("on")) return; requestAnimationFrame((q) => bild(q, n)); const dt = Math.min(.05, (t - zuletzt) / 1000); zuletzt = t; const rest = ziel - Date.now(), s = Math.ceil(rest / 1000), jahr = probe ? new Date().getFullYear() + (new Date().getMonth() > 5 ? 1 : 0) : new Date(ziel + 1000).getFullYear();
    if (rest > 0) {
      malen(t, dt, 0); if (s === letzte) { const L = motor(); if (L && s <= 10) L.pegel = Math.max(0, .75 - (1000 - (rest % 1000)) / 700); return; } const vorher = letzte; letzte = s;
      if (s > 10) { if (vorher < 0 || !ob.querySelector(".mm")) { ob.textContent = ""; ob.append(el("div", "fs-klein", probe ? "Probelauf" : "Gleich ist es so weit"), el("div", "fs-zahl mm")); } ob.querySelector(".fs-zahl").textContent = uhr(rest); }
      else { ob.textContent = ""; ob.append(el("div", "fs-klein", "bis " + jahr), el("div", "fs-zahl pop", s)); if (s === 10 || s === 5) mach("arme"); else if (s === 7 || s === 3) mach("klatsch"); else if (s === 1) mach("spring"); }
      return;
    }
    if (!gefeiert) { gefeiert = t; bl.classList.add("an"); setTimeout(() => bl.classList.remove("an"), 1200); ob.textContent = ""; ob.append(el("div", "fs-gruss", "Frohes neues Jahr!"), el("div", "fs-jahr fs-zahl pop", jahr)); ob.lastChild.classList.remove("fs-zahl"); const L = motor(); if (L) L.pegel = 0; for (let i = 0; i < 5; i++) rakete(fw.clientWidth, fw.clientHeight);
      const ganz = !probe && Date.now() - ziel < 9000; if (ganz) nachher(n); setTimeout(() => { if (n === nr) { un.append(el("button", "ms-pille", probe ? "Probe beenden" : "Fertig gefeiert", zu)); if (window.JJahr && !probe) un.append(el("button", "ms-pille voll", "Mein Jahresrückblick", () => { zu(); window.JJahr.auf(); })); } }, ganz ? 63000 : 5000); }
    if (still) { malen(t, dt, 0); ablauf(); return; }
    malen(t, dt, t - gefeiert < 25000 ? 2 : t - gefeiert < 240000 ? 1 : 0); feiere(t);
  }
  // --- Danach (Zeiten wie in Silvester.kt) ---
  let still = false, plan = [], karte = null;
  function ablauf() { const t = (Date.now() - ziel) / 1000; const L = motor(); if (L) L.pegel = REDET.some(([a, b]) => t > a && t < b) ? .35 + .35 * Math.abs(Math.sin(t * 11)) : 0; while (plan.length && t >= plan[0][0]) { const f = plan.shift()[1]; try { f(); } catch (e) {} } }
  const REDET = [[13, 14.4], [16, 17.6], [19.3, 22], [24.2, 26], [28.7, 29.3], [31.3, 33.4], [35.2, 41.6], [43, 45], [47, 48.4], [53, 53.9], [57, 59]];
  function nachher(n) {
    const bebe = (ms) => { F.classList.add("fs-bebt"); setTimeout(() => F.classList.remove("fs-bebt"), ms); };
    const zeile = (t, k) => { if (!karte) return null; const e = el("div", k || "", t); karte.append(e); return e; };
    const neu = (t) => { if (karte) karte.remove(); karte = el("div", "fs-karte"); karte.append(el("b", "", t)); F.append(karte); return karte; };
    let z = null, uhrZ = 0; const neuJahr = String(new Date(ziel + 1000).getFullYear()), alt = String(+neuJahr - 1);
    const jahrZeigen = (j) => { ob.textContent = ""; const J = el("div", "fs-jahr fs-ziffern"); for (const c of j) J.append(el("span", "", c)); ob.append(el("div", "fs-gruss", "Frohes neues Jahr!"), J); z = J; };
    plan = [
      [12, () => { bebe(900); knall(1); jahrZeigen(neuJahr); z.classList.add("fs-flackert"); setTimeout(() => { if (n === nr) z.lastChild.textContent = alt[3]; }, 520); }],
      [13, () => mach("idle")], [13.1, () => motor() && motor().kopf("schief")],
      [15.6, () => { neu("Fehler " + alt); zeile("Das alte Jahr wurde nicht richtig beendet."); bebe(300); ob.firstChild.textContent = "Frohes altes Jahr?"; }],
      [16.2, () => motor() && motor().kopf("umher")],
      [19, () => { neu(alt + " wird wiederholt"); uhrZ = 5; const e = zeile("Neustart in 5", "gross"); const iv = setInterval(() => { if (n !== nr || !karte) return clearInterval(iv); uhrZ--; if (uhrZ < 1) return clearInterval(iv); e.textContent = "Neustart in " + uhrZ; }, 1000); }],
      [19.4, () => motor() && motor().kopf("schuettel")], [21, () => mach("arme")],
      [24.2, () => { mach("idle"); }],
      [26.3, () => mach("bein")],
      [27.4, () => { bebe(500); knall(1.2); z.lastChild.classList.add("fs-weg"); if (karte) { karte.remove(); karte = null; } }],
      [28.7, () => mach("kratz")],
      [30.2, () => { const s = el("span", "fs-schief", neuJahr[3]); z.lastChild.replaceWith(s); setTimeout(() => { if (n === nr) { bebe(260); knall(.8); } }, 430); }],
      [31.4, () => { ob.firstChild.textContent = "Frohes neues Jahr!"; neu("Repariert"); zeile("Werkzeug: Fuß"); mach("klatsch"); }],
      [34.8, () => { neu(neuJahr + " wird eingerichtet"); mach("idle"); }],
      [35.4, () => zeile("Gute Vorsätze: nicht gefunden")], [37.6, () => zeile("Schlaf: gelöscht")], [39.4, () => zeile("Unsinn: 100 % geladen")],
      [43, () => { if (karte) { karte.remove(); karte = null; } mach("zwinker"); }],
      [46.2, () => { const L = motor(); if (L && L.umziehen && L.umziehen("morgen", "morgen")) window.Lumi.verkleide("morgen"); }],
      [52.4, () => mach("gaehn")],
      [55.6, () => { z.lastChild.classList.add("fs-faellt"); setTimeout(() => { if (n === nr) { bebe(700); knall(1.4); mach("spring"); } }, 620); }],
      [57, () => motor() && motor().kopf("schuettel")],
      [59.4, () => { jahrZeigen(neuJahr); z.lastChild.classList.add("fs-geklebt"); mach("joy"); }],
      [61.5, () => { still = false; gefeiert = performance.now(); naechsterSchritt = gefeiert + 1800; const L = motor(); if (L) L.pegel = 0; }]];
    setTimeout(() => { if (n === nr) still = true; }, Math.max(0, ziel + 11900 - Date.now()));
  }

  function zu() { if (!F.classList.contains("on")) return false; nr++; still = false; plan = []; F.classList.remove("on", "fs-bebt"); if (karte) karte.remove(); R = []; P = []; try { A.silvesterStopp(); } catch (e) {} try { A.musikWach(false); } catch (e) {} if (window.Lumi) { window.Lumi.gast(null); window.Lumi.verkleide(""); } chip(); return true; }

  // --- Chip auf der Startseite: am 31.12. ab Mittag, am 1.1. der Rückblick ---
  const C = $("sv-chip");
  function chip() { const d = new Date(), sil = d.getMonth() === 11 && d.getDate() === 31 && d.getHours() >= 12, neu = d.getMonth() === 0 && d.getDate() <= 3; if (!C) return; { const v = $("v-fokus").getBoundingClientRect(), f = $("typefeld").getBoundingClientRect(), nav = document.querySelector(".tab").getBoundingClientRect(), platz = nav.top - f.bottom > 84, oben = $("fokus-hint").getBoundingClientRect(); C.classList.toggle("da", (sil || neu) && v.width > 0); C.classList.toggle("oben", !platz); $("fokus-hint").style.visibility = (sil || neu) && !platz ? "hidden" : ""; C.style.top = (platz ? f.bottom - v.top + 16 : oben.top - v.top - 4) + "px"; } if (sil) C.textContent = "Noch " + uhr(new Date(d.getFullYear() + 1, 0, 1) - d) + " bis " + (d.getFullYear() + 1); else if (neu) C.textContent = "Dein Jahresrückblick " + (d.getFullYear() - 1); }
  function blatt() {
    const s = stand(), o = el("div"); B.textContent = ""; B.append(o); o.append(el("b", "", "Silvester mit Lumi"), el("p", "", s.an ? "20 Sekunden vor Mitternacht geht die Musik aus und dein Display an, es vibriert lange, dann zählt Lumi mit dir von 10 runter und wird dabei immer etwas lauter. Danach läuft die Musik weiter." : "Der Countdown ist aus. Dein Handy bleibt um Mitternacht still."));
    if (s.an && !s.darf) o.append(el("p", "", "Damit ich aus dem Sperrbildschirm komme, brauche ich „Über anderen Apps einblenden“ (Einstellungen → Rechte). Sonst schicke ich dir nur eine Meldung."));
    const r = el("div", "r"); r.append(el("button", "ms-pille" + (s.an ? "" : " voll"), s.an ? "Ausschalten" : "Einschalten", () => { try { A.silvesterAn(!s.an); } catch (e) {} blatt(); marke(); }), el("button", "ms-pille", "Probelauf", () => { B.classList.remove("on"); probelauf(0); }), el("button", "ms-pille", "Probe aus dem Sperrbildschirm", () => { B.classList.remove("on"); hinweis("Sperr jetzt dein Handy. In 15 Sekunden geht es los."); probelauf(15); }), el("button", "ms-pille voll", "Mein Jahresrückblick", () => { B.classList.remove("on"); if (window.JJahr) window.JJahr.auf(); })); o.append(r); B.classList.add("on");
  }
  const hinweis = (t) => { const e = $("toast"); if (!e) return; e.textContent = t; e.style.display = "block"; clearTimeout(weck); weck = setTimeout(() => (e.style.display = "none"), 6000); };
  function probelauf(sek) { try { A.silvesterProbe(sek); } catch (e) {} if (!sek) setTimeout(() => { if (!F.classList.contains("on")) los(Date.now() + 17500, true); }, 2500); }
  if (C) C.addEventListener("click", (e) => { e.stopPropagation(); if (new Date().getMonth() === 0) { if (window.JJahr) window.JJahr.auf(); } else blatt(); }); chip(); setInterval(() => { if (!document.hidden) chip(); }, 1000);
  // Ist die App um 23:59 schon offen, kommt die Bühne auch ohne den Wecker
  setInterval(() => { const s = stand(), r = s.ziel - Date.now(); if (s.an && r < 19500 && r > 0 && !document.hidden) los(s.ziel, false); }, 1000);

  // Einstellungen → Anzeige
  function marke() { const s = stand(), k = window.Lumi && window.Lumi.kleid ? window.Lumi.kleid() : true; const m = (id, v) => { const b = $(id); if (b) [...b.children].forEach((e) => e.classList.toggle("on", e.dataset.k === v)); }; m("set-kleid", k ? "1" : "0"); m("set-silv", s.an ? "1" : "0"); }
  if ($("set-kleid")) $("set-kleid").addEventListener("click", (e) => { const k = e.target.dataset.k; if (k && window.Lumi && window.Lumi.kleid) { window.Lumi.kleid(k === "1"); marke(); } });
  if ($("set-silv")) $("set-silv").addEventListener("click", (e) => { const k = e.target.dataset.k; if (k === "p") blatt(); else if (k) { try { A.silvesterAn(k === "1"); } catch (x) {} marke(); } });
  if ($("set-jahr")) $("set-jahr").addEventListener("click", () => window.JJahr && window.JJahr.auf()); marke();
  setTimeout(() => { if (!window.jarvis) return; const alt = window.jarvis.back; window.jarvis.back = function () { if (B.classList.contains("on")) { B.classList.remove("on"); return true; } return zu() || (window.JJahr && window.JJahr.zu()) || (alt ? alt.call(window.jarvis) : false); }; }, 5);
  window.JFest = { los, zu, blatt };
})();

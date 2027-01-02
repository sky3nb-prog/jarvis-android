// Lumis Garderobe: Looks mit eigenen Farben zusammenstellen, benennen, anziehen und festlegen, wann sie was trägt. Alles bleibt auf dem Gerät.
(function () {
  "use strict";
  const A = window.Android, KEY = "vector_lumi_garderobe", knopf = document.getElementById("set-garderobe"); if (!window.Lumi || !window.Lumi.garderobe) { if (knopf) knopf.closest(".srow").style.display = "none"; return; }
  const el = (t, k, x, tu) => { const e = document.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; if (tu) e.addEventListener("click", tu); return e; };
  const FARBEN = ["#f4effc", "#e23a5e", "#ff9fc4", "#ffb03a", "#ffe07a", "#5fb98c", "#59e0ea", "#3f56b8", "#8f7bff", "#3a3f52"];
  const TEILE = { "": [["jacke", "Jacke"], ["oben", "Oberteil"], ["rock", "Rock"], ["strumpf", "Strümpfe"], ["stiefel", "Stiefel"]], morgen: [["stoff", "Pulli und Hose"], ["socken", "Hausschuhe"], ["muetze", "Schlafmaske"]] };
  TEILE.regen = [["schirm", "Schirm"], ...TEILE[""]]; TEILE.kalt = [["muetze", "Mütze"], ["schal", "Schal"], ...TEILE[""]]; TEILE.sonne = [["brille", "Brille"], ["jacke", "Hemd"], ...TEILE[""].slice(1)];
  TEILE.bad = [["jacke", "Badeanzug"], ["arm", "Seiten"], ["rock", "Röckchen"], ["stiefel", "Badeschuhe"]]; TEILE.hoodie = [["jacke", "Hoodie"], ["streifen", "Streifen"], ["rock", "Rock"], ["strumpf", "Strümpfe"], ["stiefel", "Stiefel"]]; TEILE.college = [["jacke", "Jacke"], ["arm", "Ärmel"], ...TEILE[""].slice(1)]; TEILE.nacht = [["jacke", "Jacke"], ["streifen", "Leuchtlinien"], ...TEILE[""].slice(1)]; TEILE[""] = [["jacke", "Jacke"], ["streifen", "Streifen"], ...TEILE[""].slice(1)];
  const DRUCK = [["qualle", "Qualle"], ["katze", "Katze"], ["herz", "Herz"], ["ohne", "Ohne"]];
  const FEST = ["normal", "hoodie", "college", "nacht", "schlafanzug", "regen", "winter", "sommer", "baden"], MUSTER = [["monde", "Monde"], ["sterne", "Sterne"], ["herzen", "Herzen"], ["ohne", "Einfarbig"]], EXTRA = [["pfoten", "Pfoten"], ["punkte", "Punkte"], ["karos", "Karos"]], muster = () => [...MUSTER, ...EXTRA.filter((m) => window.JWelt && window.JWelt.muster().includes(m[0]))], BASIS = [["", "Normal"], ["hoodie", "Hoodie"], ["college", "College"], ["nacht", "Neon"], ["morgen", "Schlafanzug"], ["regen", "Regen"], ["kalt", "Winter"], ["sonne", "Sommer"], ["bad", "Baden"]];
  const PUNKTE = { hoodie: ["#3a3157", "#5fe3ea", "#f79abd"], college: ["#5a3fd0", "#f7f2ea", "#5fe3ea"], nacht: ["#262036", "#5fe3ea", "#7d5cff"], "": ["#f4effc", "#3a3f52", "#7d5cff"], morgen: ["#6652ab", "#63d9e4", "#ff8fbe"], regen: ["#ffd21f", "#ff7ab8", "#5fe3ea"], kalt: ["#dcd6f5", "#ff5fa6", "#ffffff"], sonne: ["#fff1dc", "#ff5fa6", "#39c3dc"], bad: ["#39c3d4", "#ff86b6", "#2b2a5c"] };
  const roh = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } };
  const sichern = (tu) => { const g = roh(); g.looks = g.looks || {}; g.regeln = g.regeln || {}; tu(g); try { localStorage.setItem(KEY, JSON.stringify(g)); } catch (e) {} namen(); };
  const namen = () => { const g = window.Lumi.garderobe(); try { A.lumiLooks(JSON.stringify(Object.keys(g.looks).filter((i) => !FEST.includes(i)).map((i) => g.looks[i].name))); } catch (e) {} };
  const G = el("div"); G.id = "garderobe"; G.setAttribute("role", "dialog"); G.setAttribute("aria-label", "Lumis Garderobe");
  const kopf = el("div", "gb-kopf"), platz = el("div", "gb-platz"), reiter = el("div", "gb-reiter"), unten = el("div", "gb-unten"); const zuK = el("button", "gb-zu", "✕", () => zu()); zuK.setAttribute("aria-label", "Garderobe schließen"); kopf.append(el("b", "", "Garderobe"), zuK); G.append(kopf, platz, reiter, unten); document.body.append(G);
  let tab = "looks", id = "normal", bild = null, teil = "", neu = false;
  const laden = (i) => { const g = window.Lumi.garderobe(), l = g.looks[i] || g.looks.normal; id = g.looks[i] ? i : "normal"; bild = JSON.parse(JSON.stringify({ name: l.name, basis: l.basis, f: l.f || {}, muster: l.muster || "" })); teil = (TEILE[bild.basis][0] || [""])[0]; neu = false; zeig(); };
  const zeig = () => window.Lumi.schau(bild);
  const chip = (t, an, tu) => { const b = el("button", "gb-chip" + (an ? " an" : ""), t, tu); b.setAttribute("aria-pressed", an ? "true" : "false"); return b; };
  const toast = (t) => { const e = document.getElementById("toast"); if (!e) return; e.textContent = t; e.style.display = "block"; clearTimeout(toast.t); toast.t = setTimeout(() => (e.style.display = "none"), 2600); };
  function malen() {
    reiter.textContent = ""; for (const [k, n] of [["looks", "Looks"], ["farben", "Farben"], ["wann", "Wann"]]) reiter.append(chip(n, tab === k, () => { tab = k; malen(); })); unten.textContent = ""; G.classList.toggle("wann", tab === "wann"); if (tab === "wann" && vorn.classList.contains("an")) vorn.click(); ({ looks, farben, wann })[tab](); unten.scrollTop = 0;
  }
  function looks() {
    const g = window.Lumi.garderobe(), r = el("div", "gb-karten");
    for (const [i, l] of Object.entries(g.looks)) { const k = el("button", "gb-karte" + (i === id && !neu ? " an" : ""), null, () => { laden(i); malen(); }); k.append(el("b", "", l.name)); const p = el("span"); const F = Object.values(l.f || {}).filter(Boolean).slice(0, 4); for (const c of F.length ? F : PUNKTE[l.basis]) { const u = el("i"); u.style.background = c; p.append(u); } k.append(p); r.append(k); }
    r.append(el("button", "gb-karte plus", "＋ Neuer Look", neuer)); unten.append(r);
    const z = el("div", "gb-zeile"); z.append(el("button", "gb-knopf voll", "Jetzt anziehen", () => { window.Lumi.tragen(id); toast(bild.name + " bleibt vier Stunden an."); }));
    if (!FEST.includes(id)) z.append(el("button", "gb-knopf", "Löschen", (e) => { const b = e.currentTarget; if (!b.dataset.ja) { b.dataset.ja = 1; b.textContent = "Wirklich löschen?"; return; } sichern((q) => { delete q.looks[id]; for (const k in q.regeln) if (q.regeln[k] === id) delete q.regeln[k]; for (const k in q.stufen || {}) q.stufen[k] = q.stufen[k].filter((i) => i !== id); }); laden("normal"); malen(); }));
    else if (Object.keys(bild.f).length || bild.muster) z.append(el("button", "gb-knopf", "Zurücksetzen", () => { sichern((q) => delete q.looks[id]); laden(id); malen(); }));
    unten.append(z);
  }
  function neuer() {
    unten.textContent = ""; const f = el("input"); f.type = "text"; f.maxLength = 18; f.placeholder = "Name, z. B. Nacht"; f.setAttribute("aria-label", "Name für den Look"); let basis = ""; const b = el("div", "gb-chips"), male = () => { b.textContent = ""; for (const [k, n] of BASIS) b.append(chip(n, basis === k, () => { basis = k; bild = { name: "", basis, f: {}, muster: "" }; zeig(); male(); })); }; male(); bild = { name: "", basis, f: {}, muster: "" }; zeig();
    const z = el("div", "gb-zeile"); z.append(el("button", "gb-knopf", "Abbrechen", () => { laden(id); malen(); }), el("button", "gb-knopf voll", "Weiter zu den Farben", () => {
      const n = f.value.trim().replace(/\s+/g, " "), g = window.Lumi.garderobe(); if (!n) { f.focus(); toast("Gib dem Look erst einen Namen."); return; } if (Object.values(g.looks).some((l) => l.name.toLowerCase() === n.toLowerCase())) { toast("Den Namen gibt es schon."); return; }
      const i = "l" + Date.now().toString(36); sichern((q) => { q.looks[i] = { name: n, basis, f: {}, muster: "" }; }); laden(i); tab = "farben"; malen(); }));
    unten.append(el("label", "", "Wie soll er heißen?"), f, el("label", "", "Womit anfangen?"), b, z);
  }
  function setzen(c) { bild.f = { ...bild.f }; if (c) bild.f[teil] = c; else delete bild.f[teil]; neu = true; zeig(); malen(); }
  function farben() {
    const t = el("div", "gb-chips"); for (const [k, n] of TEILE[bild.basis]) t.append(chip(n, teil === k, () => { teil = k; malen(); })); const f = el("div", "gb-farben"), jetzt = bild.f[teil] || "";
    const o = el("button", "gb-farbe orig" + (jetzt ? "" : " an"), "–", () => setzen("")); o.setAttribute("aria-label", "Farbe wie im Original"); f.append(o); for (const c of FARBEN) { const b = el("button", "gb-farbe" + (jetzt === c ? " an" : ""), null, () => setzen(c)); b.style.background = c; b.setAttribute("aria-label", "Farbe " + c); f.append(b); }
    const e = el("label", "gb-farbe eigen" + (jetzt && !FARBEN.includes(jetzt) ? " an" : "")), i = el("input"); i.type = "color"; i.value = jetzt || "#ff7ab8"; i.setAttribute("aria-label", "Eigene Farbe"); i.addEventListener("input", () => { bild.f = { ...bild.f, [teil]: i.value }; neu = true; zeig(); }); i.addEventListener("change", () => setzen(i.value)); e.append(i); f.append(e);
    unten.append(el("label", "", bild.name + ": welches Teil?"), t, el("label", "", "Farbe"), f);
    if (bild.basis === "hoodie" && (teil === "jacke" || teil === "streifen") || bild.basis === "bad" && teil === "jacke") { const m = el("div", "gb-chips"); for (const [k, n] of DRUCK) m.append(chip(n, (bild.muster || "qualle") === k, () => { bild.muster = k; neu = true; zeig(); malen(); })); unten.append(el("label", "", "Aufdruck"), m); }
    if (bild.basis === "morgen" && teil === "stoff") { const m = el("div", "gb-chips"); for (const [k, n] of muster()) m.append(chip(n, (bild.muster || "monde") === k, () => { bild.muster = k; neu = true; zeig(); malen(); })); unten.append(el("label", "", "Muster"), m); }
    const z = el("div", "gb-zeile"); z.append(el("button", "gb-knopf", "Überrasch mich", wuerfeln), el("button", "gb-knopf voll" + (neu ? "" : " aus"), neu ? "Speichern" : "Gespeichert", () => { if (!neu) return; sichern((q) => { q.looks[id] = { ...(FEST.includes(id) ? {} : { name: bild.name, basis: bild.basis }), f: bild.f, muster: bild.muster }; }); neu = false; malen(); toast(bild.name + " ist gespeichert."); const L = window.Lumi.motor(); if (L) L.zustand("joy"); })); unten.append(z);
  }
  /** Zwei Farben, die zusammenpassen, dazu ruhige Töne: sieht fast immer gut aus */
  function wuerfeln() {
    const z = (l) => l[Math.random() * l.length | 0], P = [["#e23a5e", "#3a3f52"], ["#ff9fc4", "#f4effc"], ["#59e0ea", "#3f56b8"], ["#8f7bff", "#ff9fc4"], ["#5fb98c", "#ffe07a"], ["#ffb03a", "#3a3f52"], ["#3f56b8", "#ffe07a"], ["#f4effc", "#59e0ea"]], [a, b] = z(P), f = {};
    TEILE[bild.basis].forEach(([k], i) => { f[k] = i % 2 ? b : a; if (Math.random() < .25 && k !== "stoff") delete f[k]; }); bild.f = f; if (bild.basis === "morgen") bild.muster = z(muster())[0]; if (bild.basis === "hoodie" || bild.basis === "bad") bild.muster = z(DRUCK.slice(0, 3))[0]; neu = true; zeig(); malen(); const L = window.Lumi.motor(); if (L) L.zustand(z(["dreh", "joy", "klatsch"]));
  }
  function wann() {
    const g = window.Lumi.garderobe(), zeile = (k, n, extra, ohne) => { const d = el("div", "gb-regel"), s = el("select"); s.setAttribute("aria-label", n); const opt = (v, t) => { const o = el("option", "", t); o.value = v; s.append(o); }; if (ohne) opt("", ohne); if (k === "fest") opt("fest", "Festtags-Schmuck"); for (const [i, l] of Object.entries(g.looks)) opt(i, l.name); s.value = g.looks[g.regeln[k]] || ["", "fest"].includes(g.regeln[k]) ? g.regeln[k] : ""; s.addEventListener("change", () => { sichern((q) => (q.regeln[k] = s.value)); if (g.looks[s.value]) { laden(s.value); } }); const t = el("div", "", n); if (extra) t.append(extra); d.append(t, s); return d; };
    const zahl = (k, min, max, vor, nach) => { const w = el("small"), v = el("b", "", String(g[k])), geh = (d) => { const q = Math.max(min, Math.min(max, window.Lumi.garderobe()[k] + d)); v.textContent = q; sichern((x) => (x[k] = q)); }; const m = el("button", "", "−", () => geh(-1)), p = el("button", "", "+", () => geh(1)); m.setAttribute("aria-label", vor + " weniger"); p.setAttribute("aria-label", vor + " mehr"); w.append(vor + " ", m, v, p, " " + nach); return w; };
    const zeit = el("span"); zeit.append(zahl("von", 0, 23, "von", "Uhr"), zahl("bis", 1, 24, "bis", "Uhr"));
    unten.append(el("p", "", "Von oben nach unten: Das Erste, das gerade passt, zieht sie an."), zeile("morgen", "Morgens", zeit, "Nichts Besonderes"), zeile("fest", "An Festtagen", null, "Nichts Besonderes"), zeile("schnee", "Wenn es schneit", null, "Nichts Besonderes"), zeile("regen", "Wenn es regnet", null, "Nichts Besonderes"));
    // Sonst nach Temperatur: pro Stufe mehrere Sachen, sie wechselt jeden Tag
    unten.append(el("h4", "", "An allen anderen Tagen"), el("p", "", "Tipp an, was sie bei welchem Wetter tragen darf. Bei mehreren Sachen wechselt sie jeden Tag."));
    for (const t of window.Lumi.stufen()) {
      const d = el("div", "gb-stufe"), n = el("div", "gb-stname"), c = el("div", "gb-chips"); n.append(el("b", "", t.n), el("small", "", t.x)); if (t.jetzt) n.append(el("i", "", "gerade"));
      for (const [i, l] of Object.entries(g.looks)) { if (i === "schlafanzug" || i === "regen") continue; const b = chip(l.name, g.stufen[t.k].includes(i), () => {
        const w = window.Lumi.garderobe().stufen[t.k], an = !w.includes(i); if (!an && w.length === 1) { toast("Eins muss sie anziehen."); return; }
        const neuL = an ? [...w, i] : w.filter((x) => x !== i); sichern((q) => { q.stufen = { ...window.Lumi.garderobe().stufen, ...(q.stufen || {}), [t.k]: neuL }; }); b.classList.toggle("an", an); b.setAttribute("aria-pressed", an ? "true" : "false"); if (an) laden(i); }); c.append(b); }
      d.append(n, c); unten.append(d);
    }
  }
  // Ansehen wie ein 3D-Modell: ein Finger dreht (auch von oben und unten), zwei Finger holen sie näher und verschieben, doppelt tippen geht an die Stelle heran
  const F = new Map(), M = () => window.Lumi.motor(), stellen = el("div", "gb-stellen"), vorn = el("button", "gb-vorn", "↺ Von vorn", () => { const L = M(); if (L) L.vorn(); zeigVorn(false); });
  const zeigVorn = (an) => { vorn.classList.toggle("an", an); vorn.tabIndex = an ? 0 : -1; if (an) hinweis.classList.remove("an"); }, hinweis = el("div", "gb-hinweis", "Drehen mit einem Finger, näher mit zweien");
  for (const [k, n] of [["kopf", "Kopf"], ["oben", "Oberkörper"], ["beine", "Beine"], ["schuhe", "Schuhe"]]) { const b = el("button", "", n, () => { const L = M(); if (!L) return; L.stelle(k); zeigVorn(true); }); b.setAttribute("aria-label", n + " nah ansehen"); stellen.append(b); }
  vorn.tabIndex = -1; platz.append(stellen, vorn, hinweis);
  let t0 = 0, weit = 0, tipp = null, paar = null; const messen = () => { const [a, b] = [...F.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(24, Math.hypot(a.x - b.x, a.y - b.y)) }; };
  platz.addEventListener("pointerdown", (e) => { const L = M(); if (!L || e.target.closest("button") || F.size > 1) return; F.set(e.pointerId, { x: e.clientX, y: e.clientY }); t0 = e.timeStamp; if (F.size === 1) weit = 0; else weit = 99; paar = F.size === 2 ? messen() : null; L.auslauf(false); try { platz.setPointerCapture(e.pointerId); } catch (q) {} });
  platz.addEventListener("pointermove", (e) => {
    const L = M(), p = F.get(e.pointerId); if (!p || !L) return; const dx = e.clientX - p.x, dy = e.clientY - p.y, r = platz.getBoundingClientRect(); p.x = e.clientX; p.y = e.clientY;
    if (F.size === 2) { const n = messen(); L.naeher(n.d / paar.d, (n.x - paar.x) / r.height, (n.y - paar.y) / r.height, (n.x - r.left - r.width * (.5 - (L.versatz || 0))) / r.height, (n.y - r.top - r.height / 2) / r.height); paar = n; zeigVorn(true); return; }
    weit += Math.abs(dx) + Math.abs(dy); if (weit < 8) return; const w = 5.2 / Math.max(260, innerWidth); L.umkreisen(dx * w, dy * w * .8, (e.timeStamp - t0) / 1000); t0 = e.timeStamp; zeigVorn(true);
  });
  const los = (e) => {
    const L = M(); if (!F.delete(e.pointerId) || !L) return; paar = null; if (F.size) return; L.auslauf(weit < 99 && e.timeStamp - t0 < 90);
    if (weit >= 8 || e.type !== "pointerup") { tipp = null; return; } const r = platz.getBoundingClientRect();
    if (tipp && e.timeStamp - tipp.t < 340 && Math.hypot(e.clientX - tipp.x, e.clientY - tipp.y) < 40) { const mx = (e.clientX - r.left - r.width * (.5 - (L.versatz || 0))) / r.height, my = (e.clientY - r.top - r.height / 2) / r.height; L.naeher(2, -mx, -my, 0, 0); zeigVorn(true); tipp = null; } else tipp = { t: e.timeStamp, x: e.clientX, y: e.clientY };
  }; platz.addEventListener("pointerup", los); platz.addEventListener("pointercancel", los);
  let gross = false; function auf(vonGross) { gross = vonGross === true; if (G.classList.contains("on")) return; if (window.JMusikScreen) window.JMusikScreen.zu(); tab = "looks"; G.classList.add("on"); F.clear(); zeigVorn(false); hinweis.classList.add("an"); setTimeout(() => hinweis.classList.remove("an"), 5000); laden(window.Lumi.traegt() || "normal"); malen(); window.Lumi.gast(platz, "idle", true); setTimeout(zeig, 1200); let n = 0; const w = setInterval(() => { if (window.Lumi.motor() || ++n > 40) { clearInterval(w); if (G.classList.contains("on")) zeig(); } }, 250); }
  function zu() { if (!G.classList.contains("on")) return false; G.classList.remove("on"); F.clear(); if (M()) M().vorn(true); window.Lumi.gast(null); window.Lumi.schau(null); window.Lumi.neuAnziehen(); if (gross) { gross = false; window.Lumi.avatar(true); } return true; }
  if (knopf) knopf.addEventListener("click", auf); namen();
  setTimeout(() => { if (!window.jarvis) return; const alt = window.jarvis.back; window.jarvis.back = function () { return zu() || (alt ? alt.call(window.jarvis) : false); }; }, 9);
  window.JGarderobe = { auf, zu, namen };
})();

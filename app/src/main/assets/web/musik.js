// Musikscreen am Handy (Steuern → Musikscreen). Plattenspieler wie am PC (pc_web/musikseite.js), Daten aus MusikPhone.kt.
// Android meldet Songwechsel sofort (von()), zusätzlich wird jede Sekunde nachgesehen, solange der Screen offen ist.
// Songtext, Liste und Interpret stehen in musikmehr.js und benutzen JMusikScreen.
(function () {
  "use strict";
  const A = window.Android, $ = (id) => document.getElementById(id), S = $("mscreen"); if (!S) return;
  const mmss = (s) => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>', PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
  let st = { leer: true }, stand = { pos: 0, dauer: 0, t: 0 }, offen = false, ziehen = false, scratch = null, ruheBis = 0, ppRuhe = 0, tick = 0, nr = 0;
  let winkel = 0, tempo = 0, welleA = 0, noteT = 0, noten = [], letzt = 0, rgb = [255, 128, 184], wach = false;
  let song = null, wartet = null, kommt = null, seitWechsel = -1e9, letzterSrc = "", vorigerSrc = "", schlange = [], platz = -1, frueher = [];
  const cover = new Map();   // Song → Bild, die letzten 40
  const gemerkt = (k, src) => { cover.delete(k); cover.set(k, src); if (cover.size > 40) cover.delete(cover.keys().next().value); };
  try { wach = localStorage.getItem("vector_musik_wach") === "1"; } catch (e) {}
  const toast = (t) => { const e = $("toast"); if (!e) return; e.textContent = t; e.style.display = "block"; clearTimeout(toast.j); toast.j = setTimeout(() => (e.style.display = "none"), 3200); };
  const klasse = (el, k, ms) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); setTimeout(() => el.classList.remove(k), ms); };
  const jetzt = () => performance.now(), da = () => !st.leer, key = (s) => (s && s.titel ? s.titel + "|" + (s.kuenstler || "") : "");
  const lies = () => { try { return JSON.parse(A.musikStand()) || { leer: true }; } catch (e) { return { leer: true }; } };
  const wachen = () => { $("ms-wach").classList.toggle("on", wach); try { A.musikWach(offen && !!st.spielt && (wach || S.classList.contains("text"))); } catch (e) {} };
  const mehr = () => window.JMusikMehr;

  // --- Lumi tanzt unter dem Plattenspieler mit. Tempo aus Deezers Angabe (BPM), sonst mittleres Tempo. ---
  let mit = true, tempoFuer = ""; try { mit = localStorage.getItem("vector_musik_lumi") !== "0"; } catch (e) {}
  const motor = () => window.Lumi && window.Lumi.motor && window.Lumi.motor();
  function lumi() {
    const will = offen && mit && window.Lumi && window.Lumi.gast && !S.classList.contains("text") && !S.classList.contains("zu") && !document.querySelector("#fest.on, #jahr.on");
    let ok = false; if (will) ok = window.Lumi.gast($("ms-lumi"), da() && st.spielt ? "tanz" : "idle"); else if ($("ms-lumi").classList.contains("lumi-gast")) window.Lumi.gast(null);
    S.classList.toggle("mitlumi", !!ok); $("ms-lu").classList.toggle("on", mit);
  }
  async function takt(s) { const k = key(s); if (!k || k === tempoFuer || !mit) return; tempoFuer = k; setzTempo(100); const t = await sucheDz(s); if (tempoFuer !== k || !t) return; const d = await dz("track/" + t.id); if (tempoFuer === k && d && d.bpm > 40) setzTempo(d.bpm); }
  let bpm = 100; function setzTempo(b) { while (b > 150) b /= 2; while (b < 72) b *= 2; bpm = b; }
  setInterval(() => { if (!S.classList.contains("mitlumi")) return; const L = motor(); if (L) L.tempo = bpm / 120; }, 500);
  $("ms-lu").addEventListener("click", () => { mit = !mit; try { localStorage.setItem("vector_musik_lumi", mit ? "1" : "0"); } catch (e) {} if (mit && window.Lumi && window.Lumi.art() === "aus") { toast("Lumi ist in den Einstellungen auf „Nur Kugel“ gestellt."); } else toast(mit ? "Lumi tanzt mit." : "Lumi tanzt nicht mehr mit. Bleibt so, bis du sie wieder anschaltest."); lumi(); if (da()) { tempoFuer = ""; takt(st); } });
  // Lumi anfassen: antippen = sie reagiert, zur Seite wischen = Drehung und neuer Tanzschritt, hoch = Sprung, runter = in die Knie
  let reihe = 0; const LU = $("ms-lumi");
  function funken(x, y, z, n) { const r = S.getBoundingClientRect(); for (let i = 0; i < n; i++) { const e = document.createElement("i"); e.className = "ms-funke"; e.textContent = z[i % z.length]; e.style.cssText = `left:${x - r.left}px;top:${y - r.top}px;--x:${Math.round((Math.random() - .5) * 190)}px;--y:${-Math.round(60 + Math.random() * 130)}px;--r:${Math.round((Math.random() - .5) * 70)}deg;font-size:${Math.round(15 + Math.random() * 15)}px;animation-delay:${Math.round(Math.random() * 90)}ms`; S.appendChild(e); setTimeout(() => e.remove(), 1250); } }
  function anfassen(e, dx, dy) {
    const L = motor(); if (!L) return; const tanzt = L.art === "tanz"; try { navigator.vibrate && navigator.vibrate(10); } catch (x) {}
    if (Math.abs(dx) > 34 && Math.abs(dx) >= Math.abs(dy)) { L.wirbel(dx > 0 ? 1 : -1); L.tanzWeiter(); funken(e.clientX, e.clientY, "♪♫", 5); return; }
    if (dy < -34) { L.zustand("spring"); funken(e.clientX, e.clientY, "✦♪", 7); return; }
    if (dy > 34) { if (tanzt) L.tanzWeiter("runter"); else L.zustand("hocke"); funken(e.clientX, e.clientY, "♫", 4); return; }
    const r = LU.getBoundingClientRect(), t = L.teil((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); if (!t) return;
    if (t === "hut") { L.hut(); funken(e.clientX, e.clientY, "✦", 5); } else if (t === "kopf") { L.streicheln(); funken(e.clientX, e.clientY, "♥", 6); }
    else { funken(e.clientX, e.clientY, "♪♫♩", 6); const A2 = tanzt ? ["", "klatsch", "", "arme", "", "zwinker"] : ["wave", "zwinker", "klatsch", "arme"]; const a = A2[reihe++ % A2.length]; if (a) L.zustand(a); else L.tanzWeiter(); }
  }
  let l0 = null; LU.addEventListener("pointerdown", (e) => { l0 = { x: e.clientX, y: e.clientY, id: e.pointerId }; try { LU.setPointerCapture(e.pointerId); } catch (x) {} });
  LU.addEventListener("pointerup", (e) => { if (!l0 || e.pointerId !== l0.id) return; const w = l0; l0 = null; anfassen(e, e.clientX - w.x, e.clientY - w.y); }); LU.addEventListener("pointercancel", () => { l0 = null; });

  // --- Netz und Bibliothek: Anfrage raus, Antwort kommt über von("antwort") ---
  const offenA = new Map(); let anr = 0;
  function frag(tu) { return new Promise((ja) => { const n = ++anr; offenA.set(n, ja); setTimeout(() => { if (offenA.delete(n)) ja({ code: 0, text: "" }); }, 22000); try { tu(n); } catch (e) { offenA.delete(n); ja({ code: 0, text: "" }); } }); }
  const hol = (url) => frag((n) => A.musikHol(n, url)), regal = (ort) => frag((n) => A.musikRegal(n, ort || ""));
  const json = async (url) => { const r = await hol(url); try { const j = JSON.parse(r.text); return j && !j.error ? j : null; } catch (e) { return null; } };
  const dz = (weg) => json("https://api.deezer.com/" + weg);
  const kern = (t) => (t || "").replace(/\s*[([][^)\]]*[)\]]/g, "").replace(/\s+-\s+(live|remaster|single|radio|album|\d{4}).*$/i, "").replace(/\s+(feat|ft)\.? .*$/i, "").trim() || (t || "").trim();
  const erster = (k) => (k || "").split(/,|;| & | feat\.? | ft\.? /i)[0].trim();
  const sucheDz = async (s) => { const f = (t, k) => dz("search?limit=1&q=" + encodeURIComponent(`artist:"${k}" track:"${t}"`)); let j = await f(s.titel, erster(s.kuenstler)); if (!j || !j.data || !j.data.length) j = await f(kern(s.titel), erster(s.kuenstler)); if (!j || !j.data || !j.data.length) { j = await dz("search?limit=5&q=" + encodeURIComponent(kern(s.titel) + " " + s.kuenstler)); const w = erster(s.kuenstler).toLowerCase(); return j && j.data && j.data.find((x) => x.artist && x.artist.name.toLowerCase().includes(w)) || null; } return j.data[0]; };

  // --- Farbe aus dem Cover: der häufigste kräftige Farbton gewinnt, nicht ein einzelner Punkt ---
  const leinenfarbe = () => { const h = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ton")) || 333) / 60, x = 1 - Math.abs(h % 2 - 1);
    const [r, g, b] = h < 1 ? [1, x, 0] : h < 2 ? [x, 1, 0] : h < 3 ? [0, 1, x] : h < 4 ? [0, x, 1] : h < 5 ? [x, 0, 1] : [1, 0, x]; return [r, g, b].map((v) => Math.round(128 + 127 * v)); };
  function farbe(f) { rgb = f; S.style.setProperty("--mac", `rgb(${f})`); S.style.setProperty("--mac-rgb", f.join(",")); S.style.setProperty("--mac-d", `rgb(${f.map((v) => Math.round(v * .5))})`); }
  function faerben(img) {
    try {
      const c = document.createElement("canvas"); c.width = c.height = 32; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0, 32, 32);
      const d = x.getImageData(0, 0, 32, 32).data, F = Array.from({ length: 18 }, () => [0, 0, 0, 0]);
      for (let k = 0; k < d.length; k += 4) { const r = d[k], g = d[k + 1], b = d[k + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 510, c2 = mx - mn; if (c2 < 45 || l < .1 || l > .93) continue;
        const h = mx === r ? ((g - b) / c2 + 6) % 6 : mx === g ? (b - r) / c2 + 2 : (r - g) / c2 + 4, w = Math.pow(c2 / 255, 1.6), f = F[Math.floor(h * 3) % 18]; f[0] += r * w; f[1] += g * w; f[2] += b * w; f[3] += w; }
      const best = F.reduce((a, b) => (b[3] > a[3] ? b : a));
      if (best[3] < 4) farbe(leinenfarbe()); else { let v = best.slice(0, 3).map((q) => q / best[3]); const m = 245 / Math.max(1, ...v); v = v.map((q) => q * m);
        const hell = (.3 * v[0] + .59 * v[1] + .11 * v[2]), a = hell < 125 ? (125 - hell) / (255 - hell) : 0; farbe(v.map((q) => Math.min(255, Math.round(q + (255 - q) * a)))); }   // dunkles Blau/Rot aufhellen, sonst unlesbar
      // Hintergrund: einmal klein weichgezeichnet statt jedes Bild neu (das hat am Handy geruckelt)
      const w = document.createElement("canvas"); w.width = w.height = 40; const y = w.getContext("2d"); y.filter = "blur(4px) saturate(1.5) brightness(.55)"; y.drawImage(img, -4, -4, 48, 48); $("ms-amb").style.backgroundImage = `url("${w.toDataURL("image/jpeg", .8)}")`; $("ms-amb").classList.add("da");
    } catch (e) { farbe(leinenfarbe()); }
  }

  // --- Karussell: links voriger, Mitte jetzt, rechts nächster. Nach dem Wechsel tauschen die drei nur die Rollen, es wird nichts neu geladen. ---
  const C = $("ms-covw"), D = $("ms-dreher"); let K = [$("ms-k0"), $("ms-k1"), $("ms-k2")], fertig = null;
  function fuell(el, src) {
    if (el.dataset.src === (src || "")) return; el.dataset.src = src || ""; const img = el.querySelector("img");
    if (!src) { img.style.opacity = 0; el.classList.remove("hat"); return; }
    const n = new Image(); if (!src.startsWith("data:")) n.crossOrigin = "anonymous"; n.src = src;
    const rein = () => { if (el.dataset.src !== src) return; if (!src.startsWith("data:")) img.crossOrigin = "anonymous"; img.src = src; img.style.opacity = 1; el.classList.add("hat"); if (el === K[1]) mitte(n, src); };
    (n.decode ? n.decode() : Promise.reject()).then(rein, () => { n.complete && n.naturalWidth ? rein() : (n.onload = rein); });
  }
  function mitte(img, src) { $("ms-label").src = src; faerben(img); }
  const weite = () => S.clientWidth * .98;
  function setz(dx) { const w = weite(); K.forEach((el, i) => { const x = dx + (i - 1) * w, q = Math.min(1, Math.abs(x) / w); el.style.transform = `translate3d(${x}px,0,0) rotate(${(x / w * 7).toFixed(2)}deg) scale(${(1 - q * .12).toFixed(3)})`; }); }
  function ruhig() { K.forEach((el, i) => { el.style.transition = ""; el.style.transform = i === 1 ? "" : `translate3d(${(i - 1) * weite()}px,0,0)`; }); D.classList.remove("wischt"); }
  function gleite(ziel, dann) {
    if (fertig) fertig();
    const z = ziel * weite(); D.classList.add("wischt"); noten = []; void C.offsetWidth; K.forEach((el) => { el.style.transition = "transform .3s cubic-bezier(.22,.8,.3,1)"; }); setz(z);
    let tot = false; const u = setTimeout(() => fertig && fertig(), 310);
    fertig = () => { if (tot) return; tot = true; clearTimeout(u); fertig = null;
      if (ziel < 0) K = [K[1], K[2], K[0]]; else if (ziel > 0) K = [K[2], K[0], K[1]];
      ruhig(); if (dann) dann(); };
  }
  function text(s) { for (const i of ["ms-titel", "ms-kuen", "ms-album"]) klasse($(i), "neu-t", 720); $("ms-titel").textContent = s.titel || ""; $("ms-kn-t").textContent = s.kuenstler || ""; $("ms-album").textContent = s.album || ""; }

  // Nachbarn: aus Deezers Warteschlange, sonst der zuletzt gehörte Song
  function nachbar(r) { if (platz >= 0 && schlange[platz + r]) return schlange[platz + r]; return r < 0 && frueher.length ? frueher[frueher.length - 1] : null; }
  async function bildZu(s) { if (!s) return ""; const k = key(s); if (cover.has(k)) return cover.get(k); if (s.ico) return s.ico; if (s.sucht) return ""; s.sucht = true; const t = await sucheDz(s), u = t && t.album && (t.album.cover_big || t.album.cover_medium) || ""; if (u) s.ico = u; return u; }
  function nachbarn() { for (const r of [-1, 1]) { const n = nachbar(r), el = K[r + 1]; const k = key(n); if (el.dataset.k === k && (el.dataset.src || !k)) continue; el.dataset.k = k; fuell(el, n ? cover.get(k) || n.ico || "" : ""); if (n && !el.dataset.src) bildZu(n).then((u) => { if (u && K[r + 1] === el && el.dataset.k === k) fuell(el, u); }); } }
  function ladeSchlange() { let o = {}; try { o = st.schlange ? JSON.parse(A.musikSchlange()) : {}; } catch (e) {} schlange = o.l || []; ortet(); if (mehr()) mehr().schlange(o.titel || "", schlange); }
  function ortet() { platz = schlange.findIndex((x) => x.q === st.aktiv); if (platz < 0 || (da() && kern(schlange[platz].titel).toLowerCase() !== kern(st.titel).toLowerCase())) { const p = schlange.findIndex((x) => da() && x.titel === st.titel); if (p >= 0) platz = p; else if (platz >= 0 && da()) platz = -1; } }

  /** Weiter oder zurück: Bild und Text laufen sofort los, Deezer kommt nach. Meldet es keinen neuen Song, geht alles zurück. */
  function wechsel(r) {
    const n = nachbar(r), alt = wartet ? wartet.alt : song;
    if (n) fuell(K[r + 1], cover.get(key(n)) || n.ico || ""); else fuell(K[r + 1], "");
    let ok = false; try { ok = n && n.q !== undefined && platz >= 0 ? A.musikSpiel(JSON.stringify({ art: "q", wert: String(n.q) })) : A.musikCtl(r > 0 ? "next" : "prev", 0); } catch (e) {}
    if (platz >= 0 && schlange[platz + r]) platz += r;
    wartet = { alt, seit: jetzt(), r, ziel: n ? key(n) : "" }; ppRuhe = jetzt() + 1500; ruheBis = 0; stand = { pos: 0, dauer: 0, t: jetzt() };
    if (n) text(n);
    gleite(-r, () => { mitteSetzen(); nachbarn(); });
    for (const ms of [120, 300, 600, 1000, 1700, 2700]) setTimeout(holen, ms);
  }
  // Nach dem Tausch der Rollen gilt das neue mittlere Bild auch für Etikett und Farben
  function mitteSetzen() { const el = K[1], img = el.querySelector("img"); if (el.dataset.src && el.classList.contains("hat")) mitte(img, el.dataset.src); }

  function ctl(was, wert) {
    if (was === "next" || was === "prev") { if (da()) return wechsel(was === "next" ? 1 : -1); }
    if (was === "play" && da()) { stand = { ...stand, pos: stand.pos + (st.spielt ? (jetzt() - stand.t) / 1000 : 0), t: jetzt() }; }
    let ok = false; try { ok = A.musikCtl(was, wert || 0); } catch (e) {}
    if (was === "app") { if (!ok) toast("Keine Musik-App gefunden."); return; }
    if (was === "play" && da()) { st = { ...st, spielt: !st.spielt }; ppRuhe = jetzt() + 900; knoepfe(); }
    if (was === "seek") { ruheBis = jetzt() + 1200; stand = { ...stand, pos: wert, t: jetzt() }; }   // die App meldet kurz noch die alte Stelle
    setTimeout(holen, 250); setTimeout(holen, 950);
  }
  function knoepfe() {
    const an = da() && !!st.spielt; S.classList.toggle("spielt", an);
    const i = String(an); if ($("ms-pp").dataset.i !== i) { $("ms-pp").innerHTML = an ? PAUSE : PLAY; $("ms-pp").dataset.i = i; klasse($("ms-pp"), "pop", 360); }
    $("ms-platte").classList.toggle("raus", an); $("ms-platte").classList.toggle("halb", da() && !an); if (!an) $("ms-arm").style.setProperty("--arm", "-9deg"); wachen(); lumi(); if (window.JMusikHerz) window.JMusikHerz.stand(st);
  }
  const bitteCover = () => { try { A.musikCover(); } catch (e) {} };
  function neuerSong() {   // Song hat gewechselt: song steht schon auf dem neuen
    seitWechsel = jetzt(); vorigerSrc = letzterSrc; ruheBis = 0; bitteCover(); setTimeout(bitteCover, 700); setTimeout(bitteCover, 1800); if (mehr()) mehr().song(st); takt(st);
  }
  function zeigFremd() {   // von selbst weitergelaufen oder in Deezer gewechselt
    if (!kommt) return; clearTimeout(kommt.u); const s = kommt.s; kommt = null; const k = key(s); fuell(K[2], cover.get(k) || ""); K[2].dataset.k = k; text(s); gleite(-1, () => { mitteSetzen(); fuell(K[1], cover.get(k) || K[1].dataset.src || ""); nachbarn(); });
  }
  function holen() {
    if (!offen) return;
    const neu = lies(), z = jetzt(); if (z < ppRuhe && !neu.leer && da()) neu.spielt = st.spielt; const altSchl = st.schlange, altAktiv = st.aktiv; st = neu; const k = key(st);
    if (st.schlange !== altSchl) ladeSchlange(); else if (st.aktiv !== altAktiv && !wartet) { ortet(); if (mehr()) mehr().schlange(null, schlange); }
    knoepfe();
    const zu = st.zugriff === false; $("ms-app").textContent = da() ? st.app || "" : ""; $("ms-kuen").classList.toggle("tipp", da() && !!st.kuenstler); S.classList.toggle("zu", zu); S.classList.toggle("nix", !da());
    $("ms-oeffnen").textContent = zu ? "Zugriff erlauben" : (da() && st.app ? st.app : "Deezer");
    if (!da()) { if (wartet && z - wartet.seit < 2600) return; wartet = null; if (song !== "") { song = ""; for (const el of K) fuell(el, ""); $("ms-label").removeAttribute("src"); $("ms-amb").classList.remove("da"); farbe(leinenfarbe()); if (mehr()) mehr().song(null); }
      $("ms-titel").textContent = zu ? "Ich sehe deine Musik noch nicht" : "Gerade läuft nichts"; $("ms-kn-t").textContent = zu ? "Dafür brauche ich den Benachrichtigungszugriff." : "Starte einen Song, dann legt sie auf."; $("ms-album").textContent = ""; stand = { pos: 0, dauer: 0, t: z }; return; }
    if (wartet) {
      if (wartet.ziel && k !== wartet.ziel && k !== wartet.alt && z - wartet.seit < 1500) return;   // schnell mehrmals gewischt: Deezer meldet noch die Songs dazwischen
      if (k !== wartet.alt) { const w = wartet; wartet = null; if (song) merkFrueher(w); song = k; ortet(); neuerSong(); if (w.ziel === k) $("ms-album").textContent = st.album || ""; if (w.ziel !== k) { text(st); K[1].dataset.k = k; fuell(K[1], cover.get(k) || (w.ziel ? "" : K[1].dataset.src)); } nachbarn(); }
      else if (z - wartet.seit < 2600) return;   // Deezer ist noch beim alten Song
      else { const w = wartet; wartet = null; ortet(); fuell(K[w.r > 0 ? 0 : 2], cover.get(k) || letzterSrc); text(st); gleite(w.r, () => { mitteSetzen(); nachbarn(); }); }
    } else if (k !== song) {
      const erst = !song; if (song) merkFrueher({ alt: song }); song = k; ortet(); neuerSong();
      if (erst) { text(st); K[1].dataset.k = k; fuell(K[1], cover.get(k) || ""); nachbarn(); }
      else { if (kommt) clearTimeout(kommt.u); kommt = { s: { ...st }, u: setTimeout(zeigFremd, cover.has(k) ? 0 : 450) }; }
    } else if (!kommt && $("ms-titel").textContent !== st.titel) text(st);
    if (!ziehen && !scratch && jetzt() > ruheBis) { const alt = stand.pos + (st.spielt ? (z - stand.t) / 1000 : 0), p = st.pos || 0;
      stand = { pos: Math.abs(alt - p) < .35 && stand.dauer === st.dauer ? alt : p, dauer: st.dauer || 0, t: z }; }   // kleine Abweichungen nicht ruckeln lassen
  }
  function merkFrueher(w) { const [t, ...r] = (w.alt || "").split("|"); if (!t) return; if (w.r < 0) { frueher.pop(); return; } frueher.push({ titel: t, kuenstler: r.join("|") }); if (frueher.length > 30) frueher.shift(); }

  /** Meldungen aus der App: neu (Android sagt, es hat sich was getan), cover, antwort (Netz, Bibliothek) */
  function von(art, d) {
    if (art === "antwort") { const f = offenA.get(d.nr); if (f) { offenA.delete(d.nr); f(d); } return; }
    if (!offen) return;
    if (art === "neu") { if (d.liste) { st = { ...st, schlange: -1 }; } holen(); if (d.song) bitteCover(); return; }
    if (art === "cover") { const k = key(d); if (!k || k !== song) return;
      const alt = jetzt() - seitWechsel; if (d.src && d.src === vorigerSrc && (alt < 600 || (alt < 2600 && K[1].dataset.src && K[1].dataset.src !== d.src))) return;   // noch das Bild vom Song davor
      if (!d.src) return; gemerkt(k, d.src); letzterSrc = d.src; if (wartet) return;   // in der Mitte steht schon der nächste Song
      if (kommt && key(kommt.s) === k) zeigFremd(); else if (!fertig) fuell(K[1], d.src); else setTimeout(() => { if (song === k && !wartet) fuell(K[1], d.src); }, 330); }
  }

  function leinwand(c) { const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const x = c.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); return [x, w, h]; }
  const wo = () => { const an = da() && st.spielt && !ziehen && !scratch && !wartet; return Math.min(stand.dauer || 1e9, stand.pos + (an ? (jetzt() - stand.t) / 1000 : 0)); };
  const setzText = (el, t) => { if (el.dataset.t !== t) { el.dataset.t = t; el.textContent = t; } };
  function bild(t, n) {
    if (!offen || n !== nr) return; requestAnimationFrame((q) => bild(q, n));
    if (document.hidden) { letzt = t; return; }
    const dt = Math.min(.05, (t - letzt) / 1000); letzt = t; const an = da() && st.spielt, z = jetzt(), T = S.classList.contains("text");
    if (scratch) stand.t = z;
    const pos = stand.dauer ? wo() : 0, p = stand.dauer > 0 ? pos / stand.dauer : 0;
    tempo += ((an && !scratch ? 200 : 0) - tempo) * Math.min(1, dt * (an ? 2.6 : 1.7)); winkel = (winkel + tempo * dt) % 360;
    if (!T) { $("ms-rille").style.transform = `rotate(${winkel}deg)`; if (an) $("ms-arm").style.setProperty("--arm", (9 + p * 17 + (scratch ? Math.sin(z / 30) * .5 : 0)).toFixed(2) + "deg"); }
    $("ms-kn").style.left = p * 100 + "%"; setzText($("ms-pos"), mmss(pos)); setzText($("ms-dauer"), stand.dauer > 0 ? mmss(stand.dauer) : "–:––");
    welleA += ((an && !ziehen ? 6 : 0) - welleA) * Math.min(1, dt * 5);
    const [x, w, h] = leinwand($("ms-welle")), m = h / 2, bis = p * w; x.lineCap = "round"; x.lineWidth = 6;
    x.strokeStyle = "rgba(255,255,255,.2)"; x.beginPath(); x.moveTo(Math.min(w - 3, bis + 3), m); x.lineTo(w - 3, m); x.stroke();
    x.strokeStyle = `rgb(${rgb})`; x.beginPath(); for (let q = 3; q <= Math.max(3, bis); q += 3) x.lineTo(q, m + Math.sin(q / 9 - z / 260) * welleA * Math.max(0, Math.min(1, (bis - q) / 26, q / 20))); x.stroke();
    if (T) { if (mehr()) mehr().lauf(pos, an); if (noten.length) { noten = []; leinwand($("ms-noten")); } return; }
    if (an && !D.classList.contains("wischt") && (noteT -= dt) < 0) { noteT = .6 + Math.random() * .7; noten.push({ x: .5 + Math.random() * .2, y: .52, l: 0, d: 2.6 + Math.random(), s: 16 + Math.random() * 13, z: "♪♫♩"[Math.floor(Math.random() * 3)], w: Math.random() * 6 }); }
    if (noten.length || $("ms-noten").dataset.v) { const [c, nw, nh] = leinwand($("ms-noten")); $("ms-noten").dataset.v = noten.length ? "1" : ""; noten = noten.filter((o) => (o.l += dt) < o.d);
      for (const o of noten) { const q = o.l / o.d; c.save(); c.globalAlpha = Math.sin(Math.min(1, q * 1.05) * Math.PI) * .95; c.translate((o.x + Math.sin(o.w + q * 5) * .025) * nw, (o.y - q * .5) * nh); c.rotate(Math.sin(o.w + q * 6) * .35); c.fillStyle = `rgb(${rgb})`; c.font = `700 ${o.s * Math.min(1, .3 + q * 5)}px sans-serif`; c.fillText(o.z, 0, 0); c.restore(); } }
  }

  // Zeitleiste und Platte: ziehen = spulen (eine Umdrehung = 8 Sekunden)
  const L = $("ms-leiste"), anteil = (e) => { const r = L.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); };
  const spul = (e) => { const a = anteil(e); $("ms-blase").style.left = a * 100 + "%"; $("ms-blase").textContent = mmss(a * stand.dauer); stand = { ...stand, pos: a * stand.dauer, t: jetzt() }; };
  const darf = () => stand.dauer > 0 && st.spulen !== false;
  L.addEventListener("pointerdown", (e) => { if (!darf()) return; ziehen = true; L.classList.add("zieht"); L.setPointerCapture(e.pointerId); spul(e); });
  L.addEventListener("pointermove", (e) => { if (ziehen) spul(e); });
  const los = (gilt) => () => { if (!ziehen) return; ziehen = false; L.classList.remove("zieht"); if (gilt) ctl("seek", stand.pos); else holen(); };
  L.addEventListener("pointerup", los(true)); L.addEventListener("pointercancel", los(false));
  const P = $("ms-platte"), wink = (e) => { const r = P.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); };
  P.addEventListener("pointerdown", (e) => { if (!darf()) return; P.setPointerCapture(e.pointerId); scratch = { w: wink(e), pos: wo(), weg: 0 }; });
  P.addEventListener("pointermove", (e) => { if (!scratch) return; const w = wink(e); let d = w - scratch.w; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; scratch.w = w; scratch.weg += Math.abs(d); winkel += d * 180 / Math.PI;
    scratch.pos = Math.max(0, Math.min(stand.dauer, scratch.pos + d / (2 * Math.PI) * 8)); stand = { ...stand, pos: scratch.pos, t: jetzt() }; });
  const ende = () => { if (!scratch) return; const s = scratch; scratch = null; stand = { ...stand, pos: s.pos, t: jetzt() }; if (s.weg > .06) ctl("seek", s.pos); };
  P.addEventListener("pointerup", ende); P.addEventListener("pointercancel", ende);
  // Über Cover oder Songtitel wischen: alles hängt am Finger, daneben schaut schon das nächste Cover rein. Cover antippen = Play/Pause
  let w0 = null; const TE = $("ms-texte");
  const schrift = (dx, weich) => { TE.style.transition = weich ? "transform .25s ease-out,opacity .25s" : ""; TE.style.transform = dx ? `translateX(${dx}px)` : ""; TE.style.opacity = dx ? String(Math.max(.15, 1 - Math.abs(dx) / weite() * 1.6)) : ""; };
  function wischbar(el, tippen) {
    el.addEventListener("pointerdown", (e) => { if (!da() || w0) return; if (fertig) fertig(); if (kommt) zeigFremd(), fertig && fertig(); w0 = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, t: jetzt(), v: 0, lx: e.clientX, an: false }; nachbarn(); });
    el.addEventListener("pointermove", (e) => { if (!w0 || e.pointerId !== w0.id) return; w0.dx = e.clientX - w0.x; const z = jetzt(); if (z - w0.t > 8) { w0.v = w0.v * .4 + (e.clientX - w0.lx) / (z - w0.t) * .6; w0.lx = e.clientX; w0.t = z; } if (!w0.an && Math.abs(w0.dx) > 8) { w0.an = true; noten = []; D.classList.add("wischt"); try { el.setPointerCapture(e.pointerId); } catch (x) {} } if (w0.an) { setz(w0.dx); schrift(w0.dx * .8); } });
    const aus = (gilt) => (e) => { if (!w0 || e.pointerId !== w0.id) return; const w = w0; w0 = null; if (!w.an) { if (gilt && tippen && Math.abs(e.clientY - w.y) < 12) ctl("play"); return; } gewischt = jetzt(); if (jetzt() - w.t > 90) w.v = 0; const g = weite();
      if (gilt && (Math.abs(w.dx) > g * .26 || (Math.abs(w.v) > .45 && Math.abs(w.dx) > 24 && w.v * w.dx > 0))) { schrift(0); try { navigator.vibrate && navigator.vibrate(8); } catch (x) {} wechsel(w.dx < 0 ? 1 : -1); } else { schrift(0, true); gleite(0); } };
    el.addEventListener("pointerup", aus(true)); el.addEventListener("pointercancel", aus(false));
  }
  let gewischt = -1e9; wischbar(C, true); wischbar(TE, false); TE.addEventListener("click", (e) => { if (jetzt() - gewischt < 400) { e.stopPropagation(); e.preventDefault(); } }, true);   // nach dem Wischen nicht noch den Interpreten öffnen
  $("ms-prev").addEventListener("click", () => { klasse($("ms-prev"), "stups", 360); ctl("prev"); }); $("ms-pp").addEventListener("click", () => ctl("play")); $("ms-next").addEventListener("click", () => { klasse($("ms-next"), "stups", 360); ctl("next"); });
  $("ms-oeffnen").addEventListener("click", () => { if (st.zugriff === false) { try { A.askMedia(); } catch (e) {} } else ctl("app"); });
  $("ms-wach").addEventListener("click", () => { wach = !wach; try { localStorage.setItem("vector_musik_wach", wach ? "1" : "0"); } catch (e) {} wachen(); toast(wach ? "Bildschirm bleibt an, solange Musik läuft." : "Bildschirm geht wieder normal aus."); });
  // Wischen soll nicht die Seite dahinter wechseln
  for (const t of ["touchstart", "touchmove", "touchend"]) S.addEventListener(t, (e) => e.stopPropagation(), { passive: true });

  function auf() { if (offen) return; offen = true; S.classList.add("on"); song = null; wartet = null; kommt = null; st = { leer: true }; ruhig(); if (!K[1].dataset.src) farbe(leinenfarbe()); try { A.musikHoren(true); } catch (e) {} holen(); clearInterval(tick); tick = setInterval(() => { if (!document.hidden) holen(); }, 1000); letzt = jetzt(); const n = ++nr; requestAnimationFrame((t) => bild(t, n)); }
  function zu() { if (!offen) return false; if (mehr() && mehr().zurueck()) return true; offen = false; clearInterval(tick); if (kommt) { clearTimeout(kommt.u); kommt = null; } if (fertig) fertig(); S.classList.remove("on"); lumi(); noten = []; try { A.musikHoren(false); } catch (e) {} wachen(); knopf(); return true; }
  $("ms-x").addEventListener("click", zu); $("h-musik").addEventListener("click", auf);
  setTimeout(() => { if (!window.jarvis) return; const alt = window.jarvis.back; window.jarvis.back = function () { return zu() || (alt ? alt.call(window.jarvis) : false); }; }, 0);

  function knopf() { const s = lies(), an = !s.leer; $("h-musik-t").textContent = an ? s.titel + (s.kuenstler ? " · " + s.kuenstler : "") : "Plattenspieler, Songtext und Liste"; document.querySelector(".ms-mini").classList.toggle("an", an && !!s.spielt); }
  const v = $("v-steuern"); let kt = 0;
  new MutationObserver(() => { const da2 = v.classList.contains("active"); if (da2 && !kt) { knopf(); kt = setInterval(() => { if (!offen && !document.hidden) knopf(); }, 4000); } else if (!da2 && kt) { clearInterval(kt); kt = 0; document.querySelector(".ms-mini").classList.remove("an"); } }).observe(v, { attributes: true, attributeFilter: ["class"] });
  window.JMusikScreen = { auf, zu, lumi, von, ctl, toast, wachen, json, hol, dz, regal, sucheDz, kern, erster, mmss, stand: () => st, wo, liste: () => schlange, platz: () => platz,
    spiel: (d) => { try { return A.musikSpiel(JSON.stringify(d)); } catch (e) { return false; } } };
})();

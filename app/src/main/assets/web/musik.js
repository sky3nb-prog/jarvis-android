// Musikscreen am Handy (Steuern → Musikscreen). Plattenspieler wie am PC (pc_web/musikseite.js), Daten aus MusikPhone.kt.
// Fragt nur nach, solange der Screen offen ist. Auf der Seite Steuern zeigt der Knopf, was gerade läuft.
(function () {
  "use strict";
  const A = window.Android, $ = (id) => document.getElementById(id), S = $("mscreen"); if (!S) return;
  const mmss = (s) => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>', PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
  let st = { leer: true }, stand = { pos: 0, dauer: 0, t: 0 }, offen = false, ziehen = false, scratch = null, song = null, coverFuer = null, coverMal = 0, ruheBis = 0, tick = 0, nr = 0;
  let winkel = 0, tempo = 0, welleA = 0, noteT = 0, noten = [], letzt = 0, rgb = [255, 128, 184], wach = false;
  try { wach = localStorage.getItem("vector_musik_wach") === "1"; } catch (e) {}
  const toast = (t) => { const e = $("toast"); if (!e) return; e.textContent = t; e.style.display = "block"; clearTimeout(toast.j); toast.j = setTimeout(() => (e.style.display = "none"), 3200); };
  const klasse = (el, k, ms) => { el.classList.remove(k); void el.offsetWidth; el.classList.add(k); setTimeout(() => el.classList.remove(k), ms); };
  const jetzt = () => performance.now(), da = () => !st.leer;
  const lies = () => { try { return JSON.parse(A.musikStand()) || { leer: true }; } catch (e) { return { leer: true }; } };
  const wachen = () => { $("ms-wach").classList.toggle("on", wach); try { A.musikWach(offen && wach && !!st.spielt); } catch (e) {} };

  function ctl(was, wert) {
    let ok = false; try { ok = A.musikCtl(was, wert || 0); } catch (e) {}
    if (was === "app") { if (!ok) toast("Keine Musik-App gefunden."); return; }
    if (was === "seek") ruheBis = jetzt() + 1200;   // die App meldet kurz noch die alte Stelle
    setTimeout(holen, 220); setTimeout(holen, 900);
  }
  const leinenfarbe = () => { const h = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ton")) || 333) / 60, x = 1 - Math.abs(h % 2 - 1);
    const [r, g, b] = h < 1 ? [1, x, 0] : h < 2 ? [x, 1, 0] : h < 3 ? [0, 1, x] : h < 4 ? [0, x, 1] : h < 5 ? [x, 0, 1] : [1, 0, x]; return [r, g, b].map((v) => Math.round(128 + 127 * v)); };
  function farbe(f) { rgb = f; S.style.setProperty("--mac", `rgb(${f})`); S.style.setProperty("--mac-rgb", f.join(",")); S.style.setProperty("--mac-d", `rgb(${f.map((v) => Math.round(v * .5))})`); }
  function cover(src) {
    const img = $("ms-img");
    if (!src) { img.style.opacity = 0; img.removeAttribute("src"); $("ms-label").removeAttribute("src"); $("ms-ph").style.display = ""; $("ms-amb").classList.remove("da"); farbe(leinenfarbe()); return; }
    img.onload = () => { img.style.opacity = 1; $("ms-ph").style.display = "none";
      try { const c = document.createElement("canvas"); c.width = c.height = 24; const x = c.getContext("2d"); x.drawImage(img, 0, 0, 24, 24);
        const d = x.getImageData(0, 0, 24, 24).data; let best = null, bw = 0;
        for (let k = 0; k < d.length; k += 4) { const r = d[k], g = d[k + 1], b = d[k + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 510, s = mx === mn ? 0 : (mx - mn) / (255 - Math.abs(mx + mn - 255));
          const w = s * s * (l > .12 && l < .9 ? 1 - Math.abs(l - .55) : 0); if (w > bw) { bw = w; best = [r, g, b]; } }
        if (!best || bw < .05) return farbe(leinenfarbe());
        const m = 245 / Math.max(1, ...best); farbe(best.map((v) => Math.min(255, Math.round(v * m))));
      } catch (e) { farbe(leinenfarbe()); } };
    img.src = src; $("ms-label").src = src; $("ms-amb").style.backgroundImage = `url("${src}")`; $("ms-amb").classList.add("da");
  }
  function holen() {
    if (!offen) return;
    st = lies(); const key = da() ? st.titel + "|" + st.kuenstler : "";
    if (key && song && key !== song) { klasse($("ms-covw"), "neu", 780); for (const i of ["ms-titel", "ms-kuen", "ms-album"]) klasse($(i), "neu-t", 720); }
    if (key !== coverFuer) { coverFuer = key; coverMal = 0; }
    if (key && coverMal < 6) { let c = ""; try { c = A.musikCover(); } catch (e) {} coverMal++; if (c !== $("ms-img").getAttribute("src") && (c || coverMal > 2)) cover(c); if (c && coverMal > 1) coverMal = 6; }   // manche Apps reichen das Cover nach
    if (!key && song !== key) cover("");
    song = key;
    S.classList.toggle("spielt", da() && !!st.spielt);
    const zu = st.zugriff === false;
    $("ms-titel").textContent = da() ? st.titel : zu ? "Ich sehe deine Musik noch nicht" : "Gerade läuft nichts";
    $("ms-kuen").textContent = da() ? st.kuenstler || "" : zu ? "Dafür brauche ich den Benachrichtigungszugriff." : "Starte einen Song, dann legt sie auf.";
    $("ms-album").textContent = da() ? st.album || "" : ""; $("ms-app").textContent = da() ? st.app || "" : "";
    $("ms-oeffnen").textContent = zu ? "Zugriff erlauben" : (da() && st.app ? st.app : "Deezer") + " öffnen";
    const i = String(!!st.spielt); if ($("ms-pp").dataset.i !== i) { $("ms-pp").innerHTML = st.spielt ? PAUSE : PLAY; $("ms-pp").dataset.i = i; klasse($("ms-pp"), "pop", 360); }
    if (!ziehen && !scratch && (jetzt() > ruheBis || !da())) { const alt = stand.pos + (st.spielt ? (jetzt() - stand.t) / 1000 : 0), neu = da() ? st.pos || 0 : 0;
      stand = { pos: Math.abs(alt - neu) < .6 && stand.dauer === st.dauer ? alt : neu, dauer: da() ? st.dauer || 0 : 0, t: jetzt() }; }   // kleine Abweichungen nicht ruckeln lassen
    $("ms-platte").classList.toggle("raus", da() && !!st.spielt); $("ms-platte").classList.toggle("halb", da() && !st.spielt);
    if (!da() || !st.spielt) $("ms-arm").style.setProperty("--arm", "-9deg");
    wachen();
  }
  function leinwand(c) { const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const x = c.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); return [x, w, h]; }
  function bild(t, n) {
    if (!offen || n !== nr) return; requestAnimationFrame((q) => bild(q, n));
    if (document.hidden) { letzt = t; return; }
    const dt = Math.min(.05, (t - letzt) / 1000); letzt = t; const an = da() && st.spielt, z = jetzt();
    if (scratch) stand.t = z;
    const pos = Math.min(stand.dauer || 0, stand.pos + (an && !ziehen && !scratch ? (z - stand.t) / 1000 : 0)), p = stand.dauer > 0 ? pos / stand.dauer : 0;
    tempo += ((an && !scratch ? 200 : 0) - tempo) * Math.min(1, dt * (an ? 2.6 : 1.7)); winkel = (winkel + tempo * dt) % 360; $("ms-rille").style.transform = `rotate(${winkel}deg)`;
    if (an) $("ms-arm").style.setProperty("--arm", (9 + p * 17 + (scratch ? Math.sin(z / 30) * .5 : 0)).toFixed(2) + "deg");
    $("ms-kn").style.left = p * 100 + "%"; $("ms-pos").textContent = mmss(pos); $("ms-dauer").textContent = stand.dauer > 0 ? mmss(stand.dauer) : "–:––";
    welleA += ((an && !ziehen ? 6 : 0) - welleA) * Math.min(1, dt * 5);
    const [x, w, h] = leinwand($("ms-welle")), m = h / 2, bis = p * w; x.lineCap = "round"; x.lineWidth = 6;
    x.strokeStyle = "rgba(255,255,255,.2)"; x.beginPath(); x.moveTo(Math.min(w - 3, bis + 3), m); x.lineTo(w - 3, m); x.stroke();
    x.strokeStyle = `rgb(${rgb})`; x.beginPath(); for (let q = 3; q <= Math.max(3, bis); q += 3) x.lineTo(q, m + Math.sin(q / 9 - z / 260) * welleA * Math.max(0, Math.min(1, (bis - q) / 26, q / 20))); x.stroke();
    if (an && (noteT -= dt) < 0) { noteT = .6 + Math.random() * .7; noten.push({ x: .5 + Math.random() * .2, y: .52, l: 0, d: 2.6 + Math.random(), s: 16 + Math.random() * 13, z: "♪♫♩"[Math.floor(Math.random() * 3)], w: Math.random() * 6 }); }
    if (noten.length || $("ms-noten").dataset.v) { const [c, nw, nh] = leinwand($("ms-noten")); $("ms-noten").dataset.v = noten.length ? "1" : ""; noten = noten.filter((o) => (o.l += dt) < o.d);
      for (const o of noten) { const q = o.l / o.d; c.save(); c.globalAlpha = Math.sin(Math.min(1, q * 1.05) * Math.PI) * .95; c.translate((o.x + Math.sin(o.w + q * 5) * .025) * nw, (o.y - q * .5) * nh); c.rotate(Math.sin(o.w + q * 6) * .35); c.fillStyle = `rgb(${rgb})`; c.font = `700 ${o.s * Math.min(1, .3 + q * 5)}px sans-serif`; c.fillText(o.z, 0, 0); c.restore(); } }
  }

  // Zeitleiste und Platte: ziehen = spulen (eine Umdrehung = 8 Sekunden)
  const L = $("ms-leiste"), anteil = (e) => { const r = L.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); };
  const setz = (e) => { const a = anteil(e); $("ms-blase").style.left = a * 100 + "%"; $("ms-blase").textContent = mmss(a * stand.dauer); stand = { ...stand, pos: a * stand.dauer, t: jetzt() }; };
  const darf = () => stand.dauer > 0 && st.spulen !== false;
  L.addEventListener("pointerdown", (e) => { if (!darf()) return; ziehen = true; L.classList.add("zieht"); L.setPointerCapture(e.pointerId); setz(e); });
  L.addEventListener("pointermove", (e) => { if (ziehen) setz(e); });
  const los = (gilt) => () => { if (!ziehen) return; ziehen = false; L.classList.remove("zieht"); if (gilt) ctl("seek", stand.pos); else holen(); };
  L.addEventListener("pointerup", los(true)); L.addEventListener("pointercancel", los(false));
  const P = $("ms-platte"), wink = (e) => { const r = P.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); };
  P.addEventListener("pointerdown", (e) => { if (!darf()) return; P.setPointerCapture(e.pointerId); scratch = { w: wink(e), pos: stand.pos + (st.spielt ? (jetzt() - stand.t) / 1000 : 0), weg: 0 }; });
  P.addEventListener("pointermove", (e) => { if (!scratch) return; const w = wink(e); let d = w - scratch.w; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; scratch.w = w; scratch.weg += Math.abs(d); winkel += d * 180 / Math.PI;
    scratch.pos = Math.max(0, Math.min(stand.dauer, scratch.pos + d / (2 * Math.PI) * 8)); stand = { ...stand, pos: scratch.pos, t: jetzt() }; });
  const ende = () => { if (!scratch) return; const s = scratch; scratch = null; stand = { ...stand, pos: s.pos, t: jetzt() }; if (s.weg > .06) ctl("seek", s.pos); };
  P.addEventListener("pointerup", ende); P.addEventListener("pointercancel", ende);
  // Übers Cover wischen = nächster oder voriger Song, antippen = Play/Pause
  let wx = null; const C = $("ms-covw"); C.style.touchAction = "none";
  C.addEventListener("pointerdown", (e) => { wx = e.clientX; C.setPointerCapture(e.pointerId); });
  C.addEventListener("pointerup", (e) => { if (wx === null) return; const d = e.clientX - wx; wx = null; if (Math.abs(d) > 45) ctl(d < 0 ? "next" : "prev"); else if (Math.abs(d) < 12) ctl("play"); }); C.addEventListener("pointercancel", () => { wx = null; });
  $("ms-prev").addEventListener("click", () => { klasse($("ms-prev"), "stups", 360); ctl("prev"); }); $("ms-pp").addEventListener("click", () => ctl("play")); $("ms-next").addEventListener("click", () => { klasse($("ms-next"), "stups", 360); ctl("next"); });
  $("ms-oeffnen").addEventListener("click", () => { if (st.zugriff === false) { try { A.askMedia(); } catch (e) {} } else ctl("app"); });
  $("ms-wach").addEventListener("click", () => { wach = !wach; try { localStorage.setItem("vector_musik_wach", wach ? "1" : "0"); } catch (e) {} wachen(); toast(wach ? "Bildschirm bleibt an, solange Musik läuft." : "Bildschirm geht wieder normal aus."); });
  // Wischen soll nicht die Seite dahinter wechseln
  for (const t of ["touchstart", "touchmove", "touchend"]) S.addEventListener(t, (e) => e.stopPropagation(), { passive: true });

  function auf() { if (offen) return; offen = true; S.classList.add("on"); song = null; coverFuer = null; if (!$("ms-img").getAttribute("src")) farbe(leinenfarbe()); holen(); clearInterval(tick); tick = setInterval(() => { if (!document.hidden) holen(); }, 1000); letzt = jetzt(); const n = ++nr; requestAnimationFrame((t) => bild(t, n)); }
  function zu() { if (!offen) return false; offen = false; clearInterval(tick); S.classList.remove("on"); noten = []; wachen(); knopf(); return true; }
  $("ms-x").addEventListener("click", zu); $("h-musik").addEventListener("click", auf);
  setTimeout(() => { if (!window.jarvis) return; const alt = window.jarvis.back; window.jarvis.back = function () { return zu() || (alt ? alt.call(window.jarvis) : false); }; }, 0);

  function knopf() { const s = lies(), an = !s.leer; $("h-musik-t").textContent = an ? s.titel + (s.kuenstler ? " · " + s.kuenstler : "") : "Plattenspieler mit Cover und Steuerung"; document.querySelector(".ms-mini").classList.toggle("an", an && !!s.spielt); }
  const v = $("v-steuern"); let kt = 0;
  new MutationObserver(() => { const da2 = v.classList.contains("active"); if (da2 && !kt) { knopf(); kt = setInterval(() => { if (!offen && !document.hidden) knopf(); }, 4000); } else if (!da2 && kt) { clearInterval(kt); kt = 0; document.querySelector(".ms-mini").classList.remove("an"); } }).observe(v, { attributes: true, attributeFilter: ["class"] });
  window.JMusikScreen = { auf, zu };
})();

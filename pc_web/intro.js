// Intro-Song (27.12.): der Song, der zu Vector gehört. Läuft bei der großen Start-Animation, und zwar so,
// dass der Drop genau auf der Zündung liegt. Eine Datei für Handy und PC.
//   Quellen: "klang" = Vectors eigener Sound (hier im Code erzeugt), "deezer" = 30-Sekunden-Vorschau (wird jedes Mal frisch
//   gestreamt, nicht gespeichert), "datei" = eigener Song (22 Sekunden rund um den Drop werden auf dem Gerät abgelegt).
//   JIntro.start({test, titel}) -> {zeit(), takt(), aus(sek)}   ·   JIntro.open()
(function () {
  const PCV = !!window.PC, A = PCV ? null : (window.Android || null);
  const IMP = () => (window.JBoot && window.JBoot.ZUENDUNG) || 2.9;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const roh = (b64) => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; };

  // ---------- Verbindung: Handy über die Brücke (Antwort kommt als Ereignis), PC über den lokalen Server ----------
  const wartend = {};
  const ereignis = (name, los, ms) => new Promise((ok) => { const z = setTimeout(() => { delete wartend[name]; ok(null); }, ms || 15000); wartend[name] = (d) => { clearTimeout(z); delete wartend[name]; ok(d); }; try { los(); } catch (e) { clearTimeout(z); delete wartend[name]; ok(null); } });
  const vor = window.jarvis && window.jarvis.onEvent;
  if (A && window.jarvis) window.jarvis.onEvent = function (t, d) {
    if (typeof t === "string" && t.startsWith("intro_")) { if (t === "intro_neu") { if (ov.classList.contains("on")) laden(); return; } if (wartend[t]) wartend[t](d); return; }
    return vor && vor.call(window.jarvis, t, d);
  };
  const jget = (u) => fetch(u).then((r) => r.json()).catch(() => null);
  const jpost = (u, b) => fetch(u, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }).then((r) => r.json()).catch(() => null);
  const api = PCV ? {
    stand: () => jget("/api/intro"), setze: (o) => jpost("/api/intro_set", o), suche: (q) => jget("/api/intro_suche?q=" + encodeURIComponent(q)).then((d) => (d && d.treffer) || []),
    audio: () => fetch("/introsong").then((r) => (r.ok ? r.arrayBuffer() : null)).catch(() => null), waehle: () => jpost("/api/intro_waehlen", {}), datei: (b64, o) => jpost("/api/intro_datei", Object.assign({ b64 }, o)),
    lokal: (ab, dauer) => jpost("/api/intro_lokal", { ab, dauer }),
  } : {
    stand: async () => { try { return JSON.parse(A.introStand()); } catch (e) { return null; } }, setze: async (o) => { try { return JSON.parse(A.introSetze(JSON.stringify(o))); } catch (e) { return null; } },
    suche: (q) => ereignis("intro_treffer", () => A.introSuche(q)).then((d) => (d && d.treffer) || []), audio: () => ereignis("intro_da", () => A.introHole(), 9000).then((d) => { if (!d || !d.ok) return null; const b = A.introDaten(); return b ? roh(b) : null; }),
    waehle: () => ereignis("intro_wahl", () => A.introWaehle(), 30000), datei: async (b64, o) => { try { return JSON.parse(A.introDatei(b64, JSON.stringify(o))); } catch (e) { return null; } },
  };

  // ---------- Vectors eigener Klang: komplett selbst erzeugt, 11 Sekunden, Drop bei der Zündung -------------------
  let klangBuf = null;
  function klang() {
    if (klangBuf) return Promise.resolve(klangBuf);
    const R = 44100, L = 11, Z = IMP(), c = new OfflineAudioContext(2, R * L, R), out = c.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 5;
    const m = c.createGain(); m.gain.value = .85; m.connect(out); out.connect(c.destination);
    const nb = c.createBuffer(1, R * 3, R), nd = nb.getChannelData(0); let s = 1234; for (let i = 0; i < nd.length; i++) { s = (s * 16807) % 2147483647; nd[i] = s / 1073741823.5 - 1; }
    // Hall: kurzes, dunkler werdendes Rauschen
    const hb = c.createBuffer(2, R * 2.2, R); for (let k = 0; k < 2; k++) { const d = hb.getChannelData(k); let lp = 0; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; const q = i / d.length; lp += ((s / 1073741823.5 - 1) - lp) * (.7 - q * .6); d[i] = lp * Math.pow(1 - q, 2.6); } }
    const hall = c.createConvolver(); hall.buffer = hb; const hg = c.createGain(); hg.gain.value = .42; hall.connect(hg); hg.connect(m);
    const huell = (g, pkt) => pkt.forEach(([t, v, art]) => (art === "e" ? g.exponentialRampToValueAtTime(Math.max(v, .0001), t) : art === "l" ? g.linearRampToValueAtTime(v, t) : g.setValueAtTime(v, t)));
    const ton = (typ, f, t, d, v, ziel, ende) => { const o = c.createOscillator(), g = c.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t); if (ende) o.frequency.exponentialRampToValueAtTime(ende, t + d); huell(g.gain, [[t, 0], [t + Math.min(.012, d / 4), v, "l"], [t + d, .0001, "e"]]); o.connect(g); (ziel || [m]).forEach((z) => g.connect(z)); o.start(t); o.stop(t + d + .02); return o; };
    const rauschen = (t, d, typ, f0, f1, q, v0, v1, ziel) => { const n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); n.buffer = nb; n.loop = true; f.type = typ; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(Math.max(v0, .0001), t); g.gain.exponentialRampToValueAtTime(Math.max(v1, .0001), t + d); n.connect(f); f.connect(g); (ziel || [m]).forEach((z) => g.connect(z)); n.start(t); n.stop(t + d); };
    // Anflug: Sog, steigender Ton, Platten klicken immer schneller ein
    rauschen(0, Z - .06, "bandpass", 160, 5200, 1.1, .004, .5, [m, hall]); ton("sawtooth", 36.7, 0, Z, .16, [m], 73.4); ton("sine", 220, .6, Z - .65, .07, [hall], 880);
    for (let t = .45, k = 0; t < Z - .08; k++) { const u = t / Z; ton("square", 900 + (k * 377 % 1500), t, .025, .05 + .05 * u, [m, hall]); ton("sine", 95 + 40 * u, t, .07, .22 * u, [m], 50); t += .24 * Math.pow(1 - u, 1.1) + .035; }
    // Zündung: tiefer Schlag, Metall, Druckwelle
    ton("sine", 118, Z, 2.4, 1.0, [m], 29); ton("triangle", 58, Z, .5, .7, [m], 40); rauschen(Z, 1.6, "lowpass", 7800, 130, .6, .85, .001, [m, hall]);
    [311, 466, 740, 1175, 1760].forEach((f, i) => ton("sine", f * 1.007, Z, 2.2 - i * .3, .07, [hall, m]));
    // Danach: Moll-Fläche, pumpender Bass, Glockenmelodie (eigene Folge)
    const pump = c.createGain(); pump.gain.value = 0; pump.connect(m); pump.connect(hall); const beat = 60 / 112;
    for (let t = Z + .02, i = 0; t < L - .6; t += beat, i++) { huell(pump.gain, [[t, .16], [t + beat * .8, .62, "l"]]); if (i) { ton("sine", 105, t, .3, .8, [m], 38); if (i % 2) rauschen(t, .16, "highpass", 1900, 3600, .7, .22, .001, [m, hall]); } rauschen(t + beat / 2, .045, "highpass", 7000, 9000, .7, .11, .001); }
    const flaeche = c.createBiquadFilter(); flaeche.type = "lowpass"; flaeche.Q.value = 3; flaeche.frequency.setValueAtTime(260, Z); flaeche.frequency.exponentialRampToValueAtTime(2600, Z + 4.5); flaeche.connect(pump);
    [[0, [73.4, 146.8, 220, 261.6, 349.2]], [4, [58.3, 116.5, 233.1, 293.7, 349.2]], [8, [87.3, 174.6, 220, 261.6, 392]], [12, [65.4, 130.8, 196, 293.7, 329.6]]].forEach(([b0, ch]) => { const t = Z + b0 * beat; if (t > L - .5) return; const d = Math.min(4 * beat, L - t);
      ch.forEach((f, i) => [-.6, .6].forEach((v) => { const o = c.createOscillator(), g = c.createGain(); o.type = "sawtooth"; o.frequency.value = f; o.detune.value = v * 14; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(i ? .075 : .15, t + .05); g.gain.setValueAtTime(i ? .075 : .15, t + d - .06); g.gain.linearRampToValueAtTime(0, t + d); o.connect(g); g.connect(flaeche); o.start(t); o.stop(t + d); }));
      [0, .75, 1.5, 2, 2.75, 3.5].forEach((q, i) => ton("sine", ch[[4, 2, 3, 4, 3, 2][i]] * 4, t + q * beat, .5, .09, [m, hall])); });
    out.connect(c.destination);
    return c.startRendering().then((b) => { const f = R * .8, n = b.length; for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = Math.tanh(d[i] * .95) * .97; for (let i = 0; i < f; i++) d[n - 1 - i] *= i / f; } return (klangBuf = b); });
  }

  // ---------- Song verstehen: Lautstärke-Verlauf, Bass-Schläge, Drop ---------------------------------------------
  const HZ = 50;
  function verlauf(b) {
    const n = Math.floor(b.duration * HZ), st = b.sampleRate / HZ, L = b.getChannelData(0), voll = new Float32Array(n), bass = new Float32Array(n), a = 1 - Math.exp(-2 * Math.PI * 150 * 4 / b.sampleRate); let lp = 0;
    for (let i = 0; i < n; i++) { let s = 0, q = 0, c = 0; for (let j = (i * st) | 0, e = Math.min(L.length, ((i + 1) * st) | 0); j < e; j += 4) { const v = L[j]; lp += (v - lp) * a; s += v * v; q += lp * lp; c++; } voll[i] = Math.sqrt(s / (c || 1)); bass[i] = Math.sqrt(q / (c || 1)); }
    const norm = (x) => { const o = Float32Array.from(x).sort(), p = o[Math.floor(o.length * .97)] || 1e-6; for (let i = 0; i < x.length; i++) x[i] = Math.min(1.2, x[i] / p); return x; };
    return { voll: norm(voll), bass: norm(bass) };
  }
  /** Der Drop: wo es im Schnitt der nächsten 1,6 s am meisten lauter und bassiger wird als in den 2 s davor. */
  function einsatz(v, dauer) {
    const n = v.voll.length, x = new Float32Array(n + 1); for (let i = 0; i < n; i++) x[i + 1] = x[i] + v.voll[i] * .5 + v.bass[i];
    const mi = (a, b) => (x[Math.min(n, b)] - x[Math.max(0, a)]) / Math.max(1, Math.min(n, b) - Math.max(0, a));
    let best = -9, wo = Math.min(IMP(), dauer / 2);
    for (let i = Math.round(1.2 * HZ); i < n - 3 * HZ; i++) { const sprung = mi(i, i + 1.6 * HZ) - mi(i - 2 * HZ, i - 2) + .35 * (mi(i, i + 8) - mi(i - 8, i)) + (i / HZ >= IMP() ? .06 : 0); if (sprung > best) { best = sprung; wo = i / HZ; } }
    return wo;
  }
  const dekodier = (ab) => new OfflineAudioContext(2, 1, 32000).decodeAudioData(ab);

  // ---------- Abspielen zur Animation ------------------------------------------------------------------------------
  let aktiv = null;
  function start(o) {
    o = o || {}; const t0 = performance.now(), h = { zeit: () => null, takt: () => 0, aus() { h.tot = true; }, tot: false };
    (async () => {
      const c = await api.stand(); if (h.tot || !c || (!c.an && !o.test) || (c.sperre && !o.test)) return;
      let buf = null, name = "", eigenerKlang = false;
      if (c.quelle !== "klang") { const ab = await api.audio(); if (ab) { buf = await dekodier(ab).catch(() => null); name = [c.titel, c.kuenstler].filter(Boolean).join(" – "); } }
      if (!buf) { buf = await klang(); name = ""; eigenerKlang = true; }            // kein Internet? Dann sein eigener Klang.
      if (h.tot) return;
      const v = verlauf(buf), dr = eigenerKlang ? IMP() : (c.einsatz != null && c.einsatz >= 0 ? c.einsatz : einsatz(v, buf.duration));
      const ctx = new (window.AudioContext || window.webkitAudioContext)(), g = ctx.createGain(), q = ctx.createBufferSource(); q.buffer = buf; q.connect(g); g.connect(ctx.destination);
      if (ctx.state !== "running") { ctx.resume().catch(() => {}); await new Promise((r) => setTimeout(r, 180)); }
      const T = (performance.now() - t0) / 1000 + .04, ab = dr - IMP() + T;      // Stelle im Song, die zur Animationszeit T gehört
      const pegel = Math.pow(Math.max(0, Math.min(100, c.laut == null ? 60 : c.laut)) / 100, 1.6);
      if (ctx.state !== "running" && api.lokal) {                // Fenster darf (noch) keinen Ton: PC spielt ihn selbst ab
        api.lokal(Math.max(0, ab), 9); const p0 = performance.now(); h.takt = () => schlag(v, ab + (performance.now() - p0) / 1000); h.aus = () => { h.tot = true; }; ctx.close(); if (name && o.titel) o.titel(name); return;
      }
      if (ab >= buf.duration - 1) { ctx.close(); return; }
      const w = ctx.currentTime + .04, warte = Math.max(0, -ab); g.gain.setValueAtTime(0, w + warte); g.gain.linearRampToValueAtTime(pegel, w + warte + (T > .4 ? .25 : .05)); q.start(w + warte, Math.max(0, ab));
      const lat = ctx.outputLatency || ctx.baseLatency || 0, jetzt = () => ctx.currentTime - lat - w;
      h.zeit = () => (ctx.state === "running" ? T + jetzt() : null); h.takt = () => schlag(v, ab + jetzt());
      h.aus = (s) => { if (h.tot) return; h.tot = true; s = s || 1; const n = ctx.currentTime; try { g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + s); q.stop(n + s + .05); } catch (e) {} setTimeout(() => ctx.close().catch(() => {}), s * 1000 + 300); if (aktiv === h) aktiv = null; };
      aktiv = h; if (name && o.titel) o.titel(name);
    })().catch((e) => console.warn("Intro:", e));
    return h;
  }
  function schlag(v, t) { const i = Math.floor(t * HZ); if (i < 2 || i >= v.bass.length) return 0; let m = 0, n = 0; for (let k = Math.max(0, i - 18); k < i; k++) { m += v.bass[k]; n++; } return Math.max(0, Math.min(1, (v.bass[i] - m / n * .75) * 1.5)) * .8 + v.voll[i] * .15; }

  // ---------- Seite „Intro-Song“ -------------------------------------------------------------------------------------
  const css = document.createElement("style");
  css.textContent = `
#intro-ov{position:fixed;inset:0;z-index:10006;display:none;justify-content:center;font-family:system-ui,"Segoe UI",sans-serif;color:hsl(var(--tonH,300) 32% 84%);
 background:radial-gradient(110% 55% at 50% -5%,hsl(var(--tonT,264) 50% 21% / .75),transparent 70%),hsl(calc(var(--tonT,264) - 4) 40% 2%)}
#intro-ov.on{display:flex}
#intro-ov .w{width:100%;max-width:560px;overflow-y:auto;padding:16px 16px calc(28px + env(safe-area-inset-bottom));box-sizing:border-box;scrollbar-width:none}
#intro-ov .hd{display:flex;align-items:center;margin-bottom:12px}#intro-ov .hd b{flex:1;font:800 14px/1 system-ui;letter-spacing:.2em;color:hsl(calc(var(--ton2,185) - 1) 79% 72%)}
#intro-ov button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;font:700 14px/1.2 system-ui;transition:transform .12s}#intro-ov button:active{transform:scale(.96)}
#intro-ov .x{width:36px;height:36px;border-radius:50%;border:1px solid hsl(var(--ton,333) 88% 30%);line-height:34px}
#intro-ov .k{border-radius:18px;padding:14px;margin-bottom:11px;border:1px solid hsl(var(--ton,333) 88% 73% / .17);background:linear-gradient(165deg,hsl(var(--ton,333) 88% 63% / .14),rgba(0,0,0,.35))}
#intro-ov .akt{display:flex;gap:13px;align-items:center}#intro-ov .cov{width:72px;height:72px;border-radius:13px;background:#150d22 center/cover;flex:none;display:flex;align-items:center;justify-content:center;font-size:30px;box-shadow:0 6px 20px rgba(0,0,0,.45)}
#intro-ov .akt b{display:block;font-size:17px;color:#faeffa;line-height:1.25}#intro-ov small{display:block;font-size:12.5px;line-height:1.45;color:hsl(var(--tonH,300) 25% 63%);margin-top:3px}
#intro-ov .rei{display:flex;gap:8px;margin-top:11px}#intro-ov .b{flex:1;padding:12px 8px;border-radius:13px;border:1px solid hsl(var(--ton,333) 88% 32%);color:hsl(var(--ton,333) 60% 82%)}
#intro-ov .b.ok{background:hsl(calc(var(--ton,333) + 1) 88% 63%);color:#0d0715;border-color:transparent}
#intro-ov canvas{display:block;width:100%;height:58px;margin-top:12px;border-radius:10px;background:rgba(0,0,0,.35);touch-action:none;cursor:ew-resize}
#intro-ov .z{display:flex;align-items:center;gap:12px;padding:9px 0}#intro-ov .z>div:first-child{flex:1;font-size:14.5px}
#intro-ov .s{width:46px;height:27px;border-radius:99px;background:rgba(255,255,255,.13);position:relative;flex:none;cursor:pointer}#intro-ov .s::after{content:"";position:absolute;top:3px;left:3px;width:21px;height:21px;border-radius:50%;background:#fff;transition:transform .2s}
#intro-ov .s.on{background:hsl(calc(var(--ton,333) + 1) 88% 63%)}#intro-ov .s.on::after{transform:translateX(19px)}
#intro-ov input[type=range]{flex:1.2;accent-color:hsl(calc(var(--ton,333) + 1) 88% 65%)}
#intro-ov input[type=text]{flex:1;min-width:0;font-size:16px;padding:12px;border-radius:12px;border:1px solid hsl(161 69% 32%);background:rgba(0,0,0,.45);color:#faeffa;outline:none;box-sizing:border-box}
#intro-ov .t{display:flex;align-items:center;gap:11px;padding:8px 4px;border-top:1px solid hsl(var(--ton,333) 88% 73% / .1);cursor:pointer}#intro-ov .t .cov{width:44px;height:44px;border-radius:9px;font-size:18px}#intro-ov .t div:last-child{min-width:0}#intro-ov .t b{display:block;font-size:14.5px;color:#faeffa;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#intro-ov .c{display:flex;gap:6px;flex:none}#intro-ov .c button{padding:8px 11px;border-radius:99px;font-size:12.5px;border:1px solid hsl(var(--ton,333) 88% 30%)}#intro-ov .c button.on{background:hsl(var(--ton,333) 88% 80%);color:#0d0715}
#intro-ov .m{min-height:18px;font-size:13px;color:#ffd27a;margin-top:9px;line-height:1.4}`;
  document.head.appendChild(css);
  const ov = document.createElement("div"); ov.id = "intro-ov"; document.body.appendChild(ov);
  let S = null, buf = null, wel = null, dr = 0, vork = null, datei = null;
  const $ = (s) => ov.querySelector(s), meld = (t) => { const m = $(".m"); if (m) m.textContent = t || ""; };
  const stopp = () => { if (vork) { try { vork.q.stop(); vork.c.close(); } catch (e) {} vork = null; const b = $("#in-hoer"); if (b) b.textContent = "▶ Anhören"; } };

  async function laden() { stopp(); S = (await api.stand()) || { an: true, quelle: "klang", laut: 60 }; datei = null; male(); welle(); }
  function male() {
    const e = S.quelle === "klang", t = e ? "Vectors eigener Klang" : S.titel || "Eigener Song", show = (() => { try { return localStorage.getItem("boot_show") || "klug"; } catch (x) { return "klug"; } })();
    ov.innerHTML = `<div class="w"><div class="hd"><b>INTRO-SONG</b><button class="x" id="in-x">✕</button></div>
      <div class="k"><div class="akt"><div class="cov" ${!e && S.cover ? `style="background-image:url('${esc(S.cover)}')"` : ""}>${e ? "◉" : S.cover ? "" : "♪"}</div><div><b>${esc(t)}</b><small>${esc(e ? "Extra für ihn gebaut – läuft auch ohne Internet" : S.kuenstler || (S.quelle === "datei" ? "Eigene Datei" : ""))}${S.grund && !e ? `<br>„${esc(S.grund)}“` : ""}</small></div></div>
        <canvas id="in-w"></canvas><small id="in-wt">Der helle Strich ist der Drop: Genau da zündet die Animation. Zum Verschieben antippen.</small>
        <div class="rei"><button class="b" id="in-hoer">▶ Anhören</button><button class="b ok" id="in-test">Mit Animation</button></div><div class="m">${S.sperre && S.an ? "Gerade stumm: " + esc(S.sperre) + "." : ""}</div></div>
      <div class="k"><div class="rei" style="margin:0"><button class="b ok" id="in-wahl">✦ Vector aussuchen lassen</button></div>
        <div class="rei"><input type="text" id="in-q" placeholder="Song oder Künstler suchen" autocomplete="off"><button class="b" id="in-los" style="flex:0 0 auto;padding:12px 15px">Suchen</button></div><div id="in-tr"></div>
        <div class="rei"><button class="b" id="in-dat">Eigene Datei</button><button class="b" id="in-kl">Sein eigener Klang</button></div><input type="file" id="in-f" accept="audio/*" hidden></div>
      <div class="k"><div class="z"><div>Intro-Song an</div><div class="s${S.an ? " on" : ""}" id="in-an"></div></div>
        <div class="z"><div>Lautstärke</div><input type="range" id="in-l" min="5" max="100" value="${S.laut == null ? 60 : S.laut}"></div>
        ${PCV ? "" : `<div class="z"><div>Auch bei Vibration<small>Sonst nur, wenn der Klingelton an ist</small></div><div class="s${S.vib ? " on" : ""}" id="in-vib"></div></div>
        <div class="z"><div>Start-Animation<small>Klug: große Show höchstens alle 4 Stunden, sonst nur 2 Sekunden</small></div><div class="c" id="in-sh">${[["klug", "Klug"], ["immer", "Immer groß"], ["kurz", "Kurz"]].map(([k, n]) => `<button data-s="${k}" class="${k === show ? "on" : ""}">${n}</button>`).join("")}</div></div>`}
        <small>Der Song läuft nur zur großen Show. Er bleibt still ${PCV ? "zwischen 22 und 7 Uhr und wenn schon Musik läuft" : "im Schulmodus, bei Lautlos, zwischen 22 und 7 Uhr und wenn schon Musik läuft"}.</small></div></div>`;
    const klick = (id, f) => $(id) && $(id).addEventListener("click", f);
    klick("#in-x", zu); klick("#in-hoer", hoeren); klick("#in-test", async () => { await merk({}); zu(); setTimeout(() => window.JBoot && JBoot.play({ voll: true, test: true }), 150); });
    klick("#in-an", (x) => { x.target.classList.toggle("on"); merk({ an: x.target.classList.contains("on") }); }); klick("#in-vib", (x) => { x.target.classList.toggle("on"); merk({ vib: x.target.classList.contains("on") }); });
    $("#in-l").addEventListener("change", (x) => merk({ laut: +x.target.value }));
    $("#in-l").addEventListener("input", (x) => { if (vork) vork.g.gain.value = Math.pow(x.target.value / 100, 1.6); });
    ov.querySelectorAll("#in-sh button").forEach((b) => b.addEventListener("click", () => { try { localStorage.setItem("boot_show", b.dataset.s); } catch (x) {} ov.querySelectorAll("#in-sh button").forEach((c) => c.classList.toggle("on", c === b)); }));
    klick("#in-kl", async () => { S = (await api.setze({ quelle: "klang" })) || S; laden(); });
    klick("#in-wahl", async () => { meld("Er hört in sich hinein …"); const r = await api.waehle(); if (r && r.ok) { await laden(); hoeren(); } else meld((r && r.text) || "Er konnte sich gerade nicht entscheiden. Nochmal?"); });
    const such = async () => { const q = $("#in-q").value.trim(); if (!q) return; $("#in-tr").innerHTML = "<small>Suche …</small>"; const tr = await api.suche(q);
      $("#in-tr").innerHTML = tr.length ? tr.map((x, i) => `<div class="t" data-i="${i}"><div class="cov" style="background-image:url('${esc(x.cover)}')"></div><div><b>${esc(x.titel)}</b><small>${esc(x.kuenstler)}</small></div></div>`).join("") : "<small>Nichts gefunden.</small>";
      $("#in-tr").querySelectorAll(".t").forEach((e) => e.addEventListener("click", async () => { const x = tr[+e.dataset.i]; S = (await api.setze({ quelle: "deezer", id: x.id, titel: x.titel, kuenstler: x.kuenstler, cover: x.cover, einsatz: -1, grund: "" })) || S; await laden(); hoeren(); })); };
    klick("#in-los", such); $("#in-q").addEventListener("keydown", (x) => { x.stopPropagation(); if (x.key === "Enter") such(); });
    klick("#in-dat", () => $("#in-f").click()); $("#in-f").addEventListener("change", (x) => x.target.files[0] && eigene(x.target.files[0]));
    const cv = $("#in-w"), zieh = (x) => { if (!buf || S.quelle === "klang") return; const r = cv.getBoundingClientRect(); dr = Math.max(.2, Math.min(buf.duration - 1, (x.clientX - r.left) / r.width * buf.duration)); strich(); };
    cv.addEventListener("pointerdown", (x) => { cv.setPointerCapture(x.pointerId); zieh(x); }); cv.addEventListener("pointermove", (x) => { if (x.buttons) zieh(x); });
    cv.addEventListener("pointerup", async () => { if (!buf || S.quelle === "klang") return; if (datei) await speichern(); else merk({ einsatz: Math.round(dr * 100) / 100 }); hoeren(); });
  }
  const merk = async (o) => { const r = await api.setze(o); if (r) S = r; };
  async function welle() {
    buf = null; try { if (S.quelle === "klang") buf = await klang(); else { const ab = await api.audio(); if (ab) buf = await dekodier(ab); } } catch (e) {}
    if (!buf) { meld("Den Song kann ich gerade nicht laden. Kein Internet?"); return; }
    wel = verlauf(buf); dr = S.quelle === "klang" ? IMP() : S.einsatz != null && S.einsatz >= 0 ? S.einsatz : einsatz(wel, buf.duration); strich();
  }
  function strich() {
    const cv = $("#in-w"); if (!cv || !wel) return; const d = Math.min(2, devicePixelRatio || 1), W = cv.width = cv.clientWidth * d, H = cv.height = cv.clientHeight * d, g = cv.getContext("2d"), n = Math.floor(W / (3 * d)), ton = getComputedStyle(document.documentElement).getPropertyValue("--ton") || 160;
    for (let i = 0; i < n; i++) { const k = Math.floor(i / n * wel.voll.length), h = Math.max(1, wel.voll[k] / 1.2 * H * .9), nach = i / n * buf.duration >= dr; g.fillStyle = nach ? `hsl(${ton} 80% ${45 + wel.bass[k] * 25}%)` : `hsl(${ton} 35% 30%)`; g.fillRect(i * 3 * d, (H - h) / 2, 2 * d, h); }
    const x = dr / buf.duration * W; g.fillStyle = "#faeffa"; g.shadowColor = "#7de6f0"; g.shadowBlur = 8 * d; g.fillRect(x - d, 0, 2 * d, H);
  }
  async function hoeren() {
    if (vork) { stopp(); return; } if (!buf) return;
    const c = new (window.AudioContext || window.webkitAudioContext)(), q = c.createBufferSource(), g = c.createGain(); q.buffer = buf; g.gain.value = Math.pow((S.laut == null ? 60 : S.laut) / 100, 1.6); q.connect(g); g.connect(c.destination);
    const ab = Math.max(0, dr - IMP()); q.start(0, ab, 10); vork = { q, c, g }; const mein = vork; q.onended = () => { if (vork === mein) stopp(); }; $("#in-hoer").textContent = "■ Stopp";
  }
  async function eigene(f) {
    if (f.size > 60e6) { meld("Die Datei ist zu groß (höchstens 60 MB)."); return; }
    meld("Suche den Drop …"); try { buf = await dekodier(await f.arrayBuffer()); } catch (e) { meld("Das Format kann ich nicht lesen. MP3, M4A, WAV oder OGG gehen."); return; }
    datei = { name: f.name.replace(/\.[^.]+$/, ""), voll: buf }; wel = verlauf(buf); dr = einsatz(wel, buf.duration); await speichern(); hoeren();
  }
  /** Nur 22 Sekunden rund um den Drop behalten – klein und sofort geladen. */
  async function speichern() {
    const v = datei.voll, R = v.sampleRate, von = Math.max(0, dr - 6), len = Math.min(22, v.duration - von), n = Math.floor(len * R), a = Math.floor(von * R), l = v.getChannelData(0), r = v.numberOfChannels > 1 ? v.getChannelData(1) : l;
    const w = new DataView(new ArrayBuffer(44 + n * 4)), txt = (o, s) => [...s].forEach((c, i) => w.setUint8(o + i, c.charCodeAt(0)));
    txt(0, "RIFF"); w.setUint32(4, 36 + n * 4, true); txt(8, "WAVEfmt "); w.setUint32(16, 16, true); w.setUint16(20, 1, true); w.setUint16(22, 2, true); w.setUint32(24, R, true); w.setUint32(28, R * 4, true); w.setUint16(32, 4, true); w.setUint16(34, 16, true); txt(36, "data"); w.setUint32(40, n * 4, true);
    for (let i = 0; i < n; i++) { w.setInt16(44 + i * 4, Math.max(-1, Math.min(1, l[a + i] || 0)) * 32767, true); w.setInt16(46 + i * 4, Math.max(-1, Math.min(1, r[a + i] || 0)) * 32767, true); }
    const url = await new Promise((ok) => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(new Blob([w.buffer])); });
    const r2 = await api.datei(url.slice(url.indexOf(",") + 1), { titel: datei.name, einsatz: Math.round((dr - von) * 100) / 100 }), d2 = datei, b2 = buf, dr2 = dr;
    if (!r2) { meld("Speichern ging gerade nicht."); return; }
    S = r2; male(); datei = d2; buf = b2; dr = dr2; wel = verlauf(buf); strich(); meld("Gespeichert.");
  }
  function open() { ov.classList.add("on"); laden(); }
  function zu() { stopp(); ov.classList.remove("on"); }
  ov.addEventListener("keydown", (e) => { if (e.key === "Escape") zu(); });
  window.JIntro = { start, open, zu, _test: { klang, verlauf, einsatz } };
  document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest("#set-intro")) open(); });
  const back = window.jarvis && window.jarvis.back;
  if (A && window.jarvis) window.jarvis.back = function () { if (ov.classList.contains("on")) { zu(); return true; } return back ? back.call(window.jarvis) : false; };
})();

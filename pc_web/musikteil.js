// Dein Musik-Overlay als Baustein: zeichnet es genau so, wie es in den Einstellungen → Musik gebaut ist.
// Benutzt vom Overlay-Fenster (musik_mini.html) und von der Live-Vorschau in den Einstellungen.
//   const t = MusikTeil.neu(element, cfg, { steuern: (was, wert) => …, vorschau: false })
//   t.cfg(cfg)  t.state(state)  t.cover(src)  t.groesse() -> {w, h}   t.weg()
(function () {
  const FEST = { lumi: [255, 128, 184], teal: [36, 194, 143], blau: [60, 155, 255], orchidee: [218, 112, 214], violett: [139, 92, 255], magenta: [255, 61, 168] };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mmss = (s) => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

  function hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0; const l = (mx + mn) / 2;
    if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6; }
    return [h, s, l];
  }
  function rgb(h, s, l) {
    if (!s) return [l, l, l].map((v) => Math.round(v * 255));
    const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    const f = (t) => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map((v) => Math.round(v * 255));
  }
  // Kräftigste gut sichtbare Farbe aus dem Cover
  const coverCache = {};
  function coverFarbe(src, fertig) {
    if (!src) return fertig(null);
    const k = src.length + ":" + src.slice(-40);
    if (k in coverCache) return fertig(coverCache[k]);
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement("canvas"); c.width = c.height = 32;
        const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(img, 0, 0, 32, 32);
        const d = x.getImageData(0, 0, 32, 32).data, ei = {};
        for (let i = 0; i < d.length; i += 4) {
          const [h, s, l] = hsl(d[i], d[i + 1], d[i + 2]); if (l < .12 || l > .92) continue;
          const b = Math.round(h * 24) % 24, w = s * s * (1 - Math.abs(l - .55)), e = ei[b] || (ei[b] = { w: 0, h: 0, s: 0 });
          e.w += w; e.h += h * w; e.s += s * w;
        }
        let best = null; for (const b in ei) if (!best || ei[b].w > best.w) best = ei[b];
        coverCache[k] = best && best.w > .4 ? rgb(best.h / best.w, Math.min(1, Math.max(.55, best.s / best.w)), .62) : null;
      } catch (e) { coverCache[k] = null; }
      fertig(coverCache[k]);
    };
    img.onerror = () => fertig(null);
    img.src = src;
  }

  const CSS = `
  .mt{--s:1;--ac:rgb(255,128,184);--ac-rgb:255,128,184;--ac2:#f9a2c9;--tief:#0c0714;--r:1;position:relative;box-sizing:border-box;color:#f0e8f0;
    font-family:"Segoe UI Variable Text","Segoe UI",system-ui,sans-serif;user-select:none;overflow:hidden;transition:background .8s,border-color .8s}
  .mt *{box-sizing:border-box}
  .mt.bg-dunkel{background:linear-gradient(90deg,var(--tief),#060d0c 75%)}
  .mt.bg-farbe{background:linear-gradient(120deg,rgba(var(--ac-rgb),.55),var(--tief) 85%)}
  .mt.bg-ohne{background:transparent}
  .mt.bg-ohne .mt-t,.mt.bg-ohne .mt-a,.mt.bg-ohne .mt-z{text-shadow:0 1px 3px #000,0 0 8px #000}
  .mt.leuchten:not(.bg-ohne){border:calc(1px * var(--s)) solid rgba(var(--ac-rgb),.55);box-shadow:inset 0 0 calc(18px * var(--s)) rgba(var(--ac-rgb),.18)}
  .mt:not(.leuchten):not(.bg-ohne){border:1px solid rgba(255,255,255,.08)}
  .mt.f-fett .mt-t{font-weight:800}.mt.f-schmal .mt-t{font-weight:500;letter-spacing:.01em}.mt.f-schmal{font-stretch:condensed}
  .mt-cov{position:relative;flex:none;overflow:hidden;background:#120c1a;box-shadow:0 0 0 calc(1.5px * var(--s)) rgba(var(--ac-rgb),.5)}
  .mt-cov img{width:100%;height:100%;object-fit:cover;display:block}
  .mt-cov .ph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--ac);font-size:calc(18px * var(--s))}
  .mt.platte .mt-cov{border-radius:50%!important}
  .mt.platte.spielt .mt-cov{animation:mtdreh 14s linear infinite}
  .mt.platte .mt-cov::after{content:"";position:absolute;left:50%;top:50%;width:18%;height:18%;transform:translate(-50%,-50%);border-radius:50%;background:#060d0c;box-shadow:0 0 0 2px rgba(var(--ac-rgb),.6)}
  @keyframes mtdreh{to{transform:rotate(360deg)}}
  .mt-txt{min-width:0;display:flex;flex-direction:column;justify-content:center;gap:calc(1px * var(--s))}
  .mt-t{font-size:calc(14px * var(--s));font-weight:650;white-space:nowrap;overflow:hidden}
  .mt-t span{display:inline-block;padding-right:calc(30px * var(--s))}
  .mt-t.lauf{-webkit-mask-image:linear-gradient(90deg,#000 85%,transparent)}
  .mt-t.lauf span{animation:mtlauf var(--dur,12s) linear infinite}
  @keyframes mtlauf{0%,12%{transform:translateX(0)}88%,100%{transform:translateX(var(--weg))}}
  .mt-t:not(.lauf){text-overflow:ellipsis}
  .mt-a{font-size:calc(12px * var(--s));color:var(--ac2);opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .mt-z{font-size:calc(10.5px * var(--s));color:#9b87a0;font-variant-numeric:tabular-nums;white-space:nowrap}
  .mt-r{position:relative;flex:none;display:flex;align-items:center;justify-content:center}
  .mt-eq{display:flex;align-items:center;gap:calc(3px * var(--s));height:55%;transition:opacity .25s}
  .mt-eq i{width:calc(3px * var(--s));border-radius:2px;background:var(--ac);height:15%;transition:height .12s}
  .mt-kn{display:flex;align-items:center;justify-content:center;gap:calc(2px * var(--s));transition:opacity .2s}
  .mt.kn-hover .mt-kn{position:absolute;inset:0;opacity:0;pointer-events:none}
  .mt.kn-hover:hover .mt-kn{opacity:1;pointer-events:auto}
  .mt.kn-hover:hover .mt-eq{opacity:0}
  .mt.kn-nie .mt-kn{display:none}
  .mt-kn button{width:calc(28px * var(--s));height:calc(28px * var(--s));border:0;border-radius:50%;background:transparent;color:#f0e8f0;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
  .mt-kn button:hover{background:rgba(var(--ac-rgb),.22)}
  .mt-kn button.pp{width:calc(32px * var(--s));height:calc(32px * var(--s));background:var(--ac);color:#0c0714}
  .mt-kn svg{width:calc(15px * var(--s));height:calc(15px * var(--s));fill:currentColor}
  .mt-bar{position:absolute;bottom:calc(3px * var(--s));height:calc(2px * var(--s));border-radius:2px;background:rgba(var(--ac-rgb),.18);overflow:hidden}
  .mt-bar b{display:block;height:100%;width:0;background:var(--ac)}
  .mt.leer .mt-eq,.mt.leer .mt-bar{opacity:0}
  .mt.welle:not(.v-leiste) .mt-bar{height:calc(9px * var(--s));bottom:calc(1px * var(--s));background:linear-gradient(rgba(var(--ac-rgb),.25),rgba(var(--ac-rgb),.25)) center/100% calc(2px * var(--s)) no-repeat}
  .mt.welle.v-karte .mt-bar{bottom:auto}
  .mt.welle:not(.v-leiste) .mt-bar b{-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='9'%3E%3Cpath d='M-8 4.5q4-6 8 0t8 0 8 0 8 0 8 0 8 0' fill='none' stroke='%23000' stroke-width='2.4'/%3E%3C/svg%3E") 0 50%/32px 9px repeat-x;animation:mtwelle 1.5s linear infinite}
  @keyframes mtwelle{to{-webkit-mask-position:32px 50%}}
  .mt.neu .mt-cov{animation:mtrein .55s cubic-bezier(.2,1.6,.4,1)}.mt.neu .mt-t,.mt.neu .mt-a{animation:mtroll .4s ease-out backwards}.mt.neu .mt-a{animation-delay:.06s}
  @keyframes mtrein{from{transform:scale(.1) rotate(-200deg)}}@keyframes mtroll{from{transform:translateY(13px);opacity:0}}
  .mt.spiel .mt-kn button{transition:transform .28s cubic-bezier(.2,1.6,.4,1)}.mt.spiel .mt-kn button:hover{transform:scale(1.13)}.mt.spiel .mt-kn button:active{transform:scale(.8)}
  /* Vorlagen */
  .mt.v-pille{display:flex;align-items:center;gap:calc(10px * var(--s));height:calc(64px * var(--s));padding:0 calc(10px * var(--s)) 0 calc(8px * var(--s));border-radius:calc(32px * var(--s) * var(--r))}
  .mt.v-pille .mt-cov{width:calc(48px * var(--s));height:calc(48px * var(--s));border-radius:calc(24px * var(--s) * var(--r))}
  .mt.v-pille .mt-txt{flex:1}.mt.v-pille .mt-r{width:calc(96px * var(--s));height:100%}
  .mt.v-pille .mt-bar{left:calc(32px * var(--s));right:calc(32px * var(--s))}
  .mt.v-leiste{display:flex;align-items:center;gap:calc(8px * var(--s));height:calc(34px * var(--s));padding:0 calc(8px * var(--s)) 0 calc(4px * var(--s));border-radius:calc(10px * var(--s) * var(--r))}
  .mt.v-leiste .mt-cov{width:calc(26px * var(--s));height:calc(26px * var(--s));border-radius:calc(6px * var(--s) * var(--r))}
  .mt.v-leiste .mt-txt{flex:1;flex-direction:row;align-items:baseline;gap:calc(6px * var(--s))}
  .mt.v-leiste .mt-t{font-size:calc(12.5px * var(--s));flex:0 1 auto;max-width:68%}.mt.v-leiste .mt-a{font-size:calc(11.5px * var(--s));flex:0 10 auto}
  .mt.v-leiste .mt-a::before{content:"· ";color:#9b87a0}
  .mt.v-leiste .mt-r{height:100%}.mt.v-leiste .mt-eq{width:calc(40px * var(--s))}
  .mt.v-leiste .mt-kn button{width:calc(24px * var(--s));height:calc(24px * var(--s))}.mt.v-leiste .mt-kn button.pp{width:calc(26px * var(--s));height:calc(26px * var(--s))}
  .mt.v-leiste .mt-bar{left:0;right:0;bottom:0;border-radius:0}
  .mt.v-karte{display:flex;flex-direction:column;gap:calc(8px * var(--s));padding:calc(12px * var(--s));border-radius:calc(20px * var(--s) * var(--r))}
  .mt.v-karte .mt-cov{width:100%;aspect-ratio:1;border-radius:calc(14px * var(--s) * var(--r))}
  .mt.v-karte.platte .mt-cov{width:78%;margin:0 auto}
  .mt.v-karte .mt-txt{text-align:center;align-items:center}.mt.v-karte .mt-t{font-size:calc(15px * var(--s));max-width:100%}
  .mt.v-karte .mt-r{height:calc(40px * var(--s))}
  .mt.v-karte.kn-hover .mt-kn{background:transparent}
  .mt.v-karte .mt-bar{position:relative;bottom:auto;height:calc(3px * var(--s))}
  .mt.v-cover{width:calc(76px * var(--s));height:calc(76px * var(--s));border-radius:calc(38px * var(--s) * var(--r));padding:calc(6px * var(--s))}
  .mt.v-cover .mt-cov{width:100%;height:100%;border-radius:calc(32px * var(--s) * var(--r))}
  .mt.v-cover .mt-txt,.mt.v-cover .mt-eq,.mt.v-cover .mt-bar{display:none}
  .mt.v-cover .mt-r{position:absolute;inset:0}.mt.v-cover .mt-kn{position:absolute;inset:0;background:rgba(12,7,20,.6);border-radius:inherit}
  .mt.v-cover .mt-ring{position:absolute;inset:0;pointer-events:none}
  .mt.v-text{display:flex;align-items:center;gap:calc(8px * var(--s));height:calc(30px * var(--s));padding:0 calc(10px * var(--s));border-radius:calc(15px * var(--s) * var(--r))}
  .mt.v-text .mt-cov{display:none}.mt.v-text .mt-note{color:var(--ac);font-size:calc(14px * var(--s))}
  .mt.v-text .mt-txt{flex:1;flex-direction:row;align-items:baseline;gap:calc(6px * var(--s))}
  .mt.v-text .mt-t{font-size:calc(13px * var(--s));flex:0 1 auto;max-width:68%}.mt.v-text .mt-a{font-size:calc(12px * var(--s));flex:0 10 auto}.mt.v-text .mt-a::before{content:"– ";color:#9b87a0}
  .mt.v-text .mt-eq,.mt.v-text .mt-bar{display:none}
  .mt.v-text .mt-kn button{width:calc(22px * var(--s));height:calc(22px * var(--s))}.mt.v-text .mt-kn button.pp{width:calc(24px * var(--s));height:calc(24px * var(--s))}
  .mt-note{display:none}.mt.v-text .mt-note{display:block}
  `;
  let cssDrin = false;
  function css() { if (cssDrin) return; cssDrin = true; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); }

  const I = {
    prev: '<svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5l11 7-11 7z"/></svg>',
  };

  function neu(host, cfg0, opt) {
    css(); opt = opt || {};
    let neuBis = 0, C = Object.assign({}, cfg0), st = { leer: true }, coverSrc = null, coverRGB = null, stand = { pos: 0, dauer: 0, t: performance.now() };
    const el = document.createElement("div"); host.appendChild(el);
    el.innerHTML = `<div class="mt-cov"><div class="ph">♪</div><img alt="" style="display:none"></div>
      <span class="mt-note">♪</span>
      <div class="mt-txt"><div class="mt-t"><span>–</span></div><div class="mt-a"></div><div class="mt-z"></div></div>
      <div class="mt-r"><div class="mt-eq"></div><div class="mt-kn"><button data-w="prev" title="Zurück">${I.prev}</button><button class="pp" data-w="play" title="Play/Pause">${I.play}</button><button data-w="next" title="Weiter">${I.next}</button></div></div>
      <div class="mt-bar"><b></b></div>
      <svg class="mt-ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="3"/><circle class="rg" cx="50" cy="50" r="48" fill="none" stroke="var(--ac)" stroke-width="3" stroke-linecap="round" stroke-dasharray="301.6" stroke-dashoffset="301.6" transform="rotate(-90 50 50)"/></svg>`;
    const q = (s) => el.querySelector(s);
    const bars = []; for (let i = 0; i < 9; i++) { const b = document.createElement("i"); q(".mt-eq").appendChild(b); bars.push(b); }
    el.querySelectorAll(".mt-kn button").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); opt.steuern && opt.steuern(b.dataset.w); }));
    if (opt.ziehen) [".mt-cov", ".mt-txt", ".mt-note"].forEach((s) => q(s).classList.add("pywebview-drag-region"));

    function farbe() {
      const f = C.farbe === "cover" ? (coverRGB || FEST.lumi) : (FEST[C.farbe] || FEST.lumi);
      const [h, s] = hsl(...f);
      el.style.setProperty("--ac", `rgb(${f})`); el.style.setProperty("--ac-rgb", f.join(","));
      el.style.setProperty("--ac2", `rgb(${rgb(h, Math.min(1, s), .8)})`); el.style.setProperty("--tief", `rgb(${rgb(h, Math.min(1, s * .9), .07)})`);
    }
    function aufbau() {
      const sk = (C.groesse || 100) / 100;
      el.style.setProperty("--s", sk); el.style.setProperty("--r", (C.ecken == null ? 100 : C.ecken) / 100);
      el.className = ["mt", "v-" + (C.vorlage || "pille"), "bg-" + (C.hintergrund || "dunkel"), "kn-" + (C.knoepfe || "hover"), "f-" + (C.schrift || "normal"),
        C.leuchten ? "leuchten" : "", C.drehen && (C.vorlage === "pille" || C.vorlage === "cover" || C.vorlage === "karte") ? "platte" : "",
        st.spielt && !st.leer ? "spielt" : "", C.welle !== false && st.spielt && !st.leer ? "welle" : "", C.spielereien !== false ? "spiel" : "", neuBis > performance.now() ? "neu" : "", st.leer ? "leer" : ""].filter(Boolean).join(" ");
      const v = C.vorlage || "pille";
      const breit = { pille: C.breite || 360, leiste: (C.breite || 360) * .95, karte: Math.min(320, Math.max(170, (C.breite || 360) * .6)), cover: null, text: C.breite || 360 }[v];
      el.style.width = breit ? (breit * sk) + "px" : "";
      q(".mt-cov").style.display = C.cover === false && v !== "cover" ? "none" : "";
      q(".mt-t").style.display = C.titel === false ? "none" : "";
      q(".mt-a").style.display = C.kuenstler === false ? "none" : "";
      q(".mt-bar").style.display = C.fortschritt === false ? "none" : "";
      q(".mt-ring").style.display = v === "cover" && C.fortschritt !== false ? "" : "none";
      q(".mt-eq").style.display = C.equalizer === false || C.knoepfe === "immer" ? "none" : "";
      q(".mt-r").style.display = (C.equalizer === false || C.knoepfe === "immer") && C.knoepfe === "nie" ? "none" : "";
      texte(); farbe();
      requestAnimationFrame(lauftext);
    }
    function texte() {
      const leer = st.leer || st.ok === false;
      q(".mt-t span").textContent = st.ok === false ? "Medien nicht verfügbar" : leer ? "Gerade läuft nichts" : st.titel;
      const a = [];
      if (!leer) { if (C.kuenstler !== false && st.kuenstler) a.push(st.kuenstler); if (C.album && st.album) a.push(st.album); if (C.app && st.app) a.push(st.app); }
      q(".mt-a").textContent = leer ? (st.fehler || "") : a.join(" · ");
      q(".mt-a").style.display = (leer ? !st.fehler : !a.length) ? "none" : "";
      q(".mt-kn .pp").innerHTML = st.spielt ? I.pause : I.play;
      el.title = leer ? "" : (st.titel || "") + (st.kuenstler ? " – " + st.kuenstler : "");
    }
    function lauftext() {
      const box = q(".mt-t"), sp = q(".mt-t span");
      box.classList.remove("lauf");
      if (C.laufschrift === false) return;
      const zuviel = sp.scrollWidth - box.clientWidth;
      if (zuviel > 4) { box.style.setProperty("--weg", -(zuviel + 24) + "px"); box.style.setProperty("--dur", Math.max(8, zuviel / 18) + "s"); box.classList.add("lauf"); }
    }
    let tick = 0, lauf = true;
    function schleife() {
      if (!lauf) return;
      tick++;
      const spielt = st.spielt && !st.leer;
      for (let i = 0; i < bars.length; i++) {
        const v = spielt ? (.5 + .5 * Math.sin(tick * .13 + i * .9)) * (.45 + .55 * Math.abs(Math.sin(tick * .05 + i * 1.7))) : 0;
        bars[i].style.height = (14 + v * 86) + "%";
      }
      const pos = Math.min(stand.dauer || 0, stand.pos + (spielt ? (performance.now() - stand.t) / 1000 : 0));
      const p = stand.dauer > 0 ? pos / stand.dauer : 0;
      q(".mt-bar b").style.width = p * 100 + "%";
      q(".mt-ring .rg").setAttribute("stroke-dashoffset", (301.6 * (1 - p)).toFixed(1));
      q(".mt-z").textContent = C.zeit && stand.dauer > 0 && !st.leer ? `${mmss(pos)} / ${mmss(stand.dauer)}` : "";
      q(".mt-z").style.display = C.zeit && !st.leer ? "" : "none";
      setTimeout(() => requestAnimationFrame(schleife), 70);
    }
    schleife();
    aufbau();
    const t = {
      el,
      cfg(c) { C = Object.assign({}, c); aufbau(); },
      state(s) {
        const alt = st.titel; st = s || { leer: true };
        if (alt && !st.leer && alt !== st.titel && C.spielereien !== false) { neuBis = performance.now() + 700; setTimeout(() => el.classList.remove("neu"), 720); }
        if (!st.leer || st.ok === false) stand = { pos: st.pos || 0, dauer: st.dauer || 0, t: performance.now() };
        aufbau(); if (alt !== st.titel) requestAnimationFrame(lauftext);
      },
      cover(src) {
        coverSrc = src; const img = q(".mt-cov img");
        if (src) { img.onload = () => { img.style.display = ""; q(".mt-cov .ph").style.display = "none"; }; img.src = src; }
        else { img.style.display = "none"; q(".mt-cov .ph").style.display = ""; }
        coverFarbe(src, (c) => { coverRGB = c; farbe(); });
      },
      groesse() { return { w: Math.ceil(el.offsetWidth), h: Math.ceil(el.offsetHeight) }; },
      weg() { lauf = false; el.remove(); },
    };
    return t;
  }
  window.MusikTeil = { neu, FEST };
})();

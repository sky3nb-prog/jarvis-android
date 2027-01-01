// Lumi-Start 3D (28.12.) – EINE Datei für PC-HUD und App, ohne Ton. Alles läuft auf der Grafikkarte (WebGL2):
//   Scan     – ein Lichtstreifen zeichnet den Bauplan der Hülle als Drahtgitter, die Visier-Ringe fahren aus
//   Rüstung  – 320 Metallplatten schießen heran, klappen über ihrem Platz um und rasten von unten nach oben ein (echter Zähler)
//   Zündung  – Kern geht an, Druckwelle, Visier rastet ein, die Hülle fährt mechanisch auf und zeigt sein Netz
//   Bereit   – Systemcheck und Infos
//   Abflug   – die Kamera fliegt durch die offene Hülle in die Oberfläche
// Kurzfassung (rund 2 s), wenn die große Show erst vor Kurzem lief. Tippen, Esc oder Enter überspringt.
// Einstiegspunkte: JBoot.play({voll:true}) · JBoot.pending / JBoot.running
(function () {
  const PCV = !!window.PC, A = PCV ? null : (window.Android || null);   // am PC gibt es window.Android nur als Brücke
  const VC = window.VectorColors || { tealLight: "#FFB3D3", tealMid: "#F0428C", tealDark: "#5B1A5E", blueLight: "#8CEAF2", blueMid: "#1FB9C6", alarm: "#EF9F27" };
  const rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`; };
  const RGB = { tealLight: rgb(VC.tealLight), tealMid: rgb(VC.tealMid), blueMid: rgb(VC.blueMid) };
  const wenigerBewegung = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };

  const css = document.createElement("style");
  css.textContent = `
  #bootfx{position:fixed;inset:0;z-index:200;overflow:hidden;font-family:"Segoe UI",system-ui,sans-serif;perspective:900px;contain:strict}
  #bootfx .grund{position:absolute;inset:0;background:#000;transition:opacity .55s ease}
  #bootfx canvas{position:absolute;inset:0;width:100%;height:100%}
  #bootfx.out{pointer-events:none}
  #bootfx.out .grund{opacity:0}
  #bootfx .bt{position:absolute;left:0;right:0;text-align:center;transform-style:preserve-3d;will-change:transform,opacity}
  #bootfx .title{font-size:min(5.4vh,8vw);letter-spacing:.42em;padding-left:.42em;font-weight:700;color:#f1fffa;text-shadow:0 0 18px rgba(${RGB.tealMid},.8)}
  #bootfx .title span{display:inline-block;min-width:.72em;opacity:0;transform:scale(1.5);transition:transform .28s cubic-bezier(.2,.9,.25,1),opacity .1s linear}
  #bootfx .title span.v{opacity:1;transform:none}
  #bootfx .title span.s{color:${VC.tealLight}}
  #bootfx .ecke{position:absolute;font:600 10px/1.35 Consolas,"Roboto Mono",monospace;letter-spacing:.1em;color:${VC.blueLight};opacity:0;transition:opacity .3s;white-space:nowrap}
  #bootfx .ecke.v{opacity:.95}#bootfx .ecke b{display:block;font-size:13px;color:#faeffa;letter-spacing:.04em;font-weight:600}
  #bootfx .sub{font-size:min(1.8vh,2.9vw);letter-spacing:.3em;color:#f783b7;opacity:0;clip-path:inset(0 50%);transition:opacity .3s,clip-path .55s cubic-bezier(.3,.8,.2,1)}
  #bootfx .mean{font:600 min(1.6vh,2.75vw)/1 Consolas,monospace;letter-spacing:.14em;color:${VC.tealMid};opacity:0;clip-path:inset(0 50%);transition:opacity .3s,clip-path .7s cubic-bezier(.3,.8,.2,1)}
  #bootfx .mean span{display:inline-block;margin:0 .35em;opacity:0;transform:translateY(.6em);transition:opacity .25s,transform .4s cubic-bezier(.2,.9,.25,1)}#bootfx .mean span.v{opacity:1;transform:none}
  #bootfx .mean b{color:${VC.tealLight};font-weight:700}
  #bootfx .bt.v{opacity:1;transform:none;clip-path:inset(0)}
  #bootfx .lade{font:700 min(1.7vh,3.1vw)/1 Consolas,monospace;letter-spacing:.24em;color:${VC.tealLight};transition:opacity .2s}
  #bootfx .lade em{font-style:normal;color:#fff}
  #bootfx .lade i{display:block;width:min(46vw,260px);height:2px;margin:11px auto 0;background:rgba(${RGB.tealMid},.25);overflow:hidden}
  #bootfx .lade i::after{content:"";display:block;height:100%;background:linear-gradient(90deg,${VC.tealMid},#eafff7);transform:scaleX(var(--p,0));transform-origin:0 50%}
  #bootfx .sys{position:absolute;font-size:min(1.8vh,3.2vw);transform-style:preserve-3d}
  #bootfx .sys h4{margin:0 0 8px;font-size:.78em;letter-spacing:.3em;color:${VC.blueLight};font-weight:700;opacity:0;transition:opacity .4s}
  #bootfx .sys h4.v{opacity:1}
  #bootfx .row{display:flex;align-items:center;gap:10px;padding:4px 0;border-bottom:1px solid rgba(${RGB.tealMid},.14);opacity:0;transform:translate3d(44px,0,0);transition:opacity .22s,transform .38s cubic-bezier(.2,.9,.25,1)}
  #bootfx .row.v{opacity:1;transform:none}
  #bootfx .row i{flex:0 0 9px;height:9px;border-radius:50%;background:#442f49}
  #bootfx .row.g i{background:#7de6f0;box-shadow:0 0 10px #7de6f0}#bootfx .row.r i{background:${VC.alarm};box-shadow:0 0 10px ${VC.alarm}}
  #bootfx .row b{font-weight:600;color:#cdeedf;flex:1;text-align:left}#bootfx .row small{color:${VC.blueLight};font-size:.85em}
  #bootfx .skip{position:absolute;right:16px;bottom:12px;font-size:11px;color:#603e69;letter-spacing:.1em}
  #bootfx .rail{position:absolute;left:0;right:0;bottom:7%;display:flex;justify-content:center;gap:min(1.6vw,14px);transform-style:preserve-3d}
  #bootfx .inf{min-width:min(26vw,150px);padding:9px 13px 10px;border-radius:4px;background:linear-gradient(rgba(${RGB.tealLight},.1),rgba(${RGB.tealLight},.02));border-left:2px solid ${VC.tealMid};
    opacity:0;transform:translate3d(0,22px,0);transition:opacity .25s,transform .42s cubic-bezier(.2,.9,.25,1);will-change:transform,opacity}
  #bootfx .inf.v{opacity:1;transform:none}
  #bootfx .inf small{display:block;font:700 9px Consolas,monospace;letter-spacing:.18em;color:${VC.blueLight}}
  #bootfx .inf b{display:block;margin-top:3px;font-size:min(2.3vh,4.2vw);font-weight:600;color:${VC.tealLight}}
  #bootfx .weg{transition:opacity .22s,transform .45s cubic-bezier(.5,0,.9,.4)!important;opacity:0!important;transform:scale(1.18)!important}
  .bootin{animation:bootin .55s cubic-bezier(.22,1,.36,1) both}
  @keyframes bootin{from{opacity:0;transform:translate3d(0,26px,0) scale(.97)}to{opacity:1;transform:none}}
  .bootin-top{animation:bootintop .45s cubic-bezier(.22,1,.36,1) both}
  @keyframes bootintop{from{opacity:0;transform:translate3d(0,-24px,0)}to{opacity:1;transform:none}}`;
  document.head.appendChild(css);

  const api = { running: false, pending: false };
  const IMP = 2.9;             // Sekunde der Zündung
  const ENDE = 6.6;            // große Show: Abflug

  function sphereCenter() {
    for (const sel of ["#f-sph", "#sphere-fokus", ".pv.on .sph", ".view.active .sphere-wrap"]) {
      const s = document.querySelector(sel);
      if (s) { const r = s.getBoundingClientRect(); if (r.width > 20) return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 }; }
    }
    return { x: innerWidth / 2, y: innerHeight * .42, r: Math.min(innerWidth, innerHeight) * .22 };
  }
  async function status() {
    try {
      if (A && A.sysCheck) return (JSON.parse(A.sysCheck(false)).items || []);
      const r = await fetch("/api/syscheck"); return ((await r.json()).items || []);
    } catch (e) { return []; }
  }

  // ================= Geometrie =================================================================================
  // Jede Ecke: Mitte(3) lokal(3) Normale(3) Zufall(4) Kantenabstand(3) Art(1) = 17 Werte
  function rnd(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  const V3 = {
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  };
  let GEO = null;
  function geometrie() {
    if (GEO) return GEO;
    const r = rnd(4711), D = [], teile = {};
    const tri = (c, z, art, a, b, d, e) => {   // Dreieck um Mitte c; e = welche Kanten leuchten (gegenüber Ecke 0,1,2)
      const n = V3.norm(V3.cross(V3.sub(b, a), V3.sub(d, a)));
      [a, b, d].forEach((p, i) => { const l = V3.sub(p, c), k = [0, 0, 0]; k[i] = 1; for (let j = 0; j < 3; j++) if (!e[j]) k[j] += 9;
        D.push(c[0], c[1], c[2], l[0], l[1], l[2], n[0], n[1], n[2], z[0], z[1], z[2], z[3], k[0], k[1], k[2], art); });
    };
    const quad = (c, z, art, p0, p1, p2, p3) => { tri(c, z, art, p0, p1, p2, [1, 0, 1]); tri(c, z, art, p0, p2, p3, [1, 1, 0]); };
    // 1) Panzerhülle: Ikosaeder zweimal geteilt = 320 dicke Platten
    const f = (1 + Math.sqrt(5)) / 2;
    let P = [[-1, f, 0], [1, f, 0], [-1, -f, 0], [1, -f, 0], [0, -1, f], [0, 1, f], [0, -1, -f], [0, 1, -f], [f, 0, -1], [f, 0, 1], [-f, 0, -1], [-f, 0, 1]].map(V3.norm);
    let F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]].map((t) => t.map((i) => P[i]));
    for (let s = 0; s < 2; s++) F = F.flatMap(([a, b, c]) => { const m = (x, y) => V3.norm(V3.add(x, y)); const ab = m(a, b), bc = m(b, c), ca = m(c, a); return [[a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]]; });
    teile.huelle = [0, 0];
    for (const [a, b, c] of F) {
      const m = V3.mul(V3.add(V3.add(a, b), c), 1 / 3), z = [r(), r(), r(), r()], art = r() < .12 ? 1 : 0;
      const dick = .045 + r() * .05, inset = .87, h = r() < .3 ? 1.035 : 1;
      const o = [a, b, c].map((p) => V3.mul(V3.add(m, V3.mul(V3.sub(p, m), inset)), h)), u = o.map((p) => V3.mul(p, 1 - dick / h));
      const mm = V3.mul(m, h);
      tri(mm, z, art, o[0], o[1], o[2], [1, 1, 1]); tri(mm, z, art, u[0], u[2], u[1], [1, 1, 1]);
      for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; quad(mm, z, art, o[i], u[i], u[j], o[j]); }
    }
    teile.huelle[1] = D.length / 17;
    // 2) Drei Ringe aus Blöcken (Kardanringe), jeder mit Lücken und Akzentblöcken
    teile.ringe = [];
    [[1.42, 84, .035, .10], [1.72, 60, .05, .05], [2.06, 108, .028, .13]].forEach(([R, N, dick, breit], k) => {
      const von = D.length / 17;
      for (let i = 0; i < N; i++) {
        if (k === 0 && i % 21 > 17) continue; if (k === 1 && i % 5 === 4) continue; if (k === 2 && (i % 27 > 20)) continue;
        const a0 = i / N * 6.2832, a1 = (i + .8) / N * 6.2832, z = [r(), r(), r(), r()], art = (k === 1 && i % 5 === 0) || (k === 2 && i % 27 === 0) ? 1 : 0;
        const q = (a, rad, y) => [Math.cos(a) * rad, y, Math.sin(a) * rad], b2 = breit * (k === 2 && i % 3 ? .35 : 1);
        const c = q((a0 + a1) / 2, R, 0), e = [q(a0, R - dick, -b2), q(a1, R - dick, -b2), q(a1, R + dick, -b2), q(a0, R + dick, -b2), q(a0, R - dick, b2), q(a1, R - dick, b2), q(a1, R + dick, b2), q(a0, R + dick, b2)];
        [[3, 2, 6, 7], [1, 0, 4, 5], [4, 7, 6, 5], [0, 1, 2, 3], [0, 3, 7, 4], [2, 1, 5, 6]].forEach((s) => quad(c, z, art, e[s[0]], e[s[1]], e[s[2]], e[s[3]]));
      }
      teile.ringe.push([von, D.length / 17 - von]);
    });
    // 3) Tunnel: Sternenstreifen und Lichtringe als Linien: x,y,z, Ende(0/1), Farbe
    const L = [];
    for (let i = 0; i < 420; i++) { const a = r() * 6.2832, d = 1.6 + Math.pow(r(), .7) * 7, x = Math.cos(a) * d, y = Math.sin(a) * d, z = r() * 40, k = r() < .14 ? 1 : 0; L.push(x, y, z, 0, k, x, y, z, 1, k, x * 1.004, y * 1.004, z, 0, k, x * 1.004, y * 1.004, z, 1, k); }
    // 4) Funken: Richtung, Zufall
    const S = []; for (let i = 0; i < 1100; i++) { const u = r() * 2 - 1, a = r() * 6.2832, q = Math.sqrt(1 - u * u); S.push(Math.cos(a) * q, u, Math.sin(a) * q, r(), r(), r()); }
    return (GEO = { D: new Float32Array(D), teile, L: new Float32Array(L), S: new Float32Array(S) });
  }

  // ================= Shader ====================================================================================
  const KOPF = `#version 300 es
  precision highp float;
  uniform float uT, uX, uBeat, uDist, uF, uAsp; uniform vec2 uOff; uniform mat3 uCam;
  vec4 schirm(vec3 p){ float zc = uDist - p.z; return vec4(p.x*uF/uAsp + uOff.x*zc, p.y*uF + uOff.y*zc, zc*1.00334 - .20033, zc); }
  mat3 dreh(vec3 a, float w){ float c=cos(w), s=sin(w), t=1.-c; return mat3(t*a.x*a.x+c, t*a.x*a.y+s*a.z, t*a.x*a.z-s*a.y, t*a.x*a.y-s*a.z, t*a.y*a.y+c, t*a.y*a.z+s*a.x, t*a.x*a.z+s*a.y, t*a.y*a.z-s*a.x, t*a.z*a.z+c); }
  `;
  // Platten und Blöcke: gerader Anflug entlang der eigenen Achse, am Scharnier umklappen, einrasten. Von unten nach oben.
  const VS_TEIL = KOPF + `
  layout(location=0) in vec3 aC; layout(location=1) in vec3 aL; layout(location=2) in vec3 aN; layout(location=3) in vec4 aR; layout(location=4) in vec3 aE; layout(location=5) in float aK;
  uniform mat3 uG; uniform float uAb, uDauer, uSpalt, uKern, uArt, uBand, uHolo;
  out vec3 vN, vP, vE; out float vK, vDock, vR, vY, vM;
  void main(){
    vec3 dir = normalize(aC);
    float ord = uArt < .5 ? (aC.y * .5 + .5) * .8 + aR.x * .2 : fract(atan(aC.z, aC.x) / 6.2832 + .5) * .8;
    float t0 = uAb + ord * 1.35, k = uHolo > .5 ? 1. : clamp((uT - t0) / uDauer, 0., 1.);
    float flug = 1. - pow(1. - clamp(k / .74, 0., 1.), 3.), ein = smoothstep(.70, 1., k), klapp = 1. - smoothstep(.38, .88, k);
    vec3 tang = normalize(cross(dir, abs(dir.y) > .95 ? vec3(1.,0.,0.) : vec3(0.,1.,0.)));
    float ab = mix(5. + 6. * aR.y, .34, flug) * (1. - ein) - sin(ein * 3.1416) * .035;
    float seite = mod(floor((aC.y + 1.) * 3.5), 2.) * 2. - 1.;                                // Bänder der Hülle drehen gegeneinander
    mat3 band = uArt < .5 ? dreh(vec3(0.,1.,0.), seite * uBand) : mat3(1.);
    float sp = uSpalt * (1. + .12 * seite), luke = uArt < .5 ? step(.52, aR.y) * uSpalt * 5.2 : 0.;   // jede zweite Platte geht wie eine Luke auf
    mat3 M = uG * band * dreh(vec3(0.,1.,0.), (1. - flug) * .55), tau = M * dreh(tang, klapp * 2.1 + luke + uX * (1.2 + 2. * aR.w));
    vec3 raus = normalize(uG * dir + (aR.yzw - .5) * .3 + vec3(0.,0.,.35)); float x2 = uX * uX;
    vec3 p = M * (aC + dir * (ab + sp)) + raus * (x2 * (7. + 9. * aR.x) + uX * .8) + tau * aL * smoothstep(0., .12, k);
    p = uCam * p; vP = p; vN = uCam * (tau * aN); vE = aE; vK = aK; vR = aR.x; vM = aR.z; vY = aC.y + aL.y;
    vDock = k >= 1. ? exp(-(uT - t0 - uDauer) * 6.) : 0.;
    gl_Position = schirm(p);
    if (k <= 0.) gl_Position = vec4(2., 2., 2., 1.);
  }`;
  const FS_TEIL = `#version 300 es
  precision highp float; in vec3 vN, vP, vE; in float vK, vDock, vR, vY, vM; out vec4 o;
  uniform vec3 uCol, uHot, uAkz; uniform float uT, uKern, uBeat, uDist, uX, uHolo, uScan;
  void main(){
    float e = min(vE.x, min(vE.y, vE.z)), w = fwidth(e) + 1e-5, kante = 1. - smoothstep(.7, 1.9, e / w);
    if (uHolo > .5) {                                                                                      // Bauplan: nur Kanten, unter dem Lichtstreifen
      float d = uScan - vY; if (d < 0.) discard; float tief = smoothstep(-1.2, 1.2, vP.z) * .8 + .2;
      o = vec4((uCol * .34 * kante * tief * (.25 + .75 * exp(-d * 1.4)) + uHot * exp(-d * 15.) * (kante * .9 + .05)) * uHolo, 1.); return; }
    vec3 n = normalize(vN), v = normalize(vec3(0.,0.,uDist) - vP); if (dot(n, v) < 0.) n = -n;
    float rim = pow(1. - max(dot(n, v), 0.), 3.);
    vec3 f = reflect(-v, n);                                                                               // Metall spiegelt ein gedachtes Studio: Lichtdecke, zwei Leuchtstreifen
    float decke = smoothstep(.35, .95, f.y), st = smoothstep(.10, .0, abs(f.x - .52)) * smoothstep(-.4, .1, f.y) + .7 * smoothstep(.07, .0, abs(f.x + .68)) * smoothstep(-.6, 0., f.y);
    float key = max(dot(n, normalize(vec3(-.5, .8, .6))), 0.);
    vec3 metall = mix(vec3(.10,.135,.15), vec3(.30,.36,.37), step(.74, vM));
    vec3 c = metall * (.05 + .42 * key + .9 * decke) + vec3(.75,.95,.95) * st * .75 + uCol * rim * .35;
    float d2 = dot(vP, vP); c += uHot * uKern * max(dot(n, -normalize(vP)), 0.) * .8 / (.35 + d2);          // Licht vom Kern
    float schein = exp(-e * 30.), puls = .5 + .5 * sin(uT * 3. - vP.y * 5. + vR * 3.);
    vec3 kc = mix(uCol, uAkz, vK);
    c += kc * (kante * (.10 + .20 * puls + .16 * uKern + .5 * uBeat) + schein * (.03 + .15 * uBeat));
    c += kc * vK * (.18 + .5 * uBeat) + uHot * vDock * (1.4 * kante + .5 * schein + .16);
    c *= smoothstep(26., 9., uDist - vP.z);                                                                // weit weg = dunkel
    o = vec4(c, 1.);
  }`;
  // Visier: Ringe, Teilstriche, Suchstrahl und Klammern rund um den Kern
  const VS_HUD = `#version 300 es
  const vec2 Q[4] = vec2[4](vec2(-1.,-1.),vec2(1.,-1.),vec2(-1.,1.),vec2(1.,1.)); uniform vec2 uC, uS; out vec2 vP; void main(){ vec2 q = Q[gl_VertexID]; vP = q * 1.5; gl_Position = vec4(uC + vP * uS, 0., 1.); }`;
  const FS_HUD = `#version 300 es
  precision highp float; in vec2 vP; out vec4 o; uniform vec3 uCol, uHot, uAkz; uniform float uT, uAuf, uNach, uHell; float px;
  float li(float d, float w){ return 1. - smoothstep(w, w + px * 1.4, abs(d)); }
  float bog(float r, float a, float R, float w, float n, float voll, float dr){ float s = fract(a * n + dr); return li(r - R, w) * step(s, voll); }
  float zieh(float a, float t0){ return step(fract(a + .25), clamp((uAuf - t0) / .5, 0., 1.)); }
  void main(){
    float r = length(vP), a = atan(vP.y, vP.x) / 6.28318 + .5; px = fwidth(vP.x); vec3 c = vec3(0.);
    c += uCol * 1.2 * bog(r, a, .70, .003, 3., .72, uT * .10) * zieh(a, 0.);
    c += uCol * .75 * bog(r, a, .755, .012, 2., .20, -uT * .17) * zieh(a, .1);
    float i = floor(a * 120.), tk = abs(fract(a * 120.) - .5), pw = px / max(r, .1) * 19.1, lang = mod(i, 10.) < .5 ? .055 : .024;
    c += (uCol + .15) * (1. - smoothstep(.07, .07 + pw, tk)) * step(.815, r) * step(r, .815 + lang) * zieh(a, .2) * .8;
    c += uCol * bog(r, a, .905, .0025, 1., .88, uT * .05) * zieh(1. - a, .3);
    c += uAkz * .9 * bog(r, a, .905, .008, 1., .06, uT * .05 + .1) * zieh(a, .4);
    c += uCol * .8 * bog(r, a, .965, .007, 24., .55, -uT * .5) * step(fract(a * 2. - uT * .03), .34) * zieh(a, .45);
    float s = fract(a - uT * .32); c += uCol * pow(s, 14.) * .30 * step(.70, r) * step(r, .965) * smoothstep(.5, 1., uAuf);
    float zu = 1. - pow(1. - clamp((uAuf - .55) / .45, 0., 1.), 3.), b = mix(1.45, 1.03, zu) + .05 * exp(-uNach * 7.) * step(0., uNach); vec2 q = abs(vP);   // Klammern schnappen zu
    c += mix(uCol, uHot, .55) * li(max(q.x, q.y) - b, .0045) * step(b * .80, min(q.x, q.y)) * zu;
    c += uCol * li(q.y, .002) * step(1.0, q.x) * step(q.x, 1.0 + .16 * zu);
    c *= 1. + 2.2 * exp(-max(uNach, 0.) * 5.) * step(0., uNach);
    o = vec4(c * uHell, 1.); }`;
  // Tunnel
  const VS_LIN = KOPF + `layout(location=0) in vec3 aP; layout(location=1) in float aEn; layout(location=2) in float aK; uniform float uWeg, uLang; out float vA; out float vK;
  void main(){ float z = mod(aP.z + uWeg, 40.) - aEn * uLang; vec3 p = vec3(aP.xy, z - 34.); vec4 q = schirm(p); gl_Position = q;
    vA = smoothstep(-34., -14., p.z) * (1. - aEn * .8) * smoothstep(0.3, 1.6, q.w); vK = aK; if (q.w < .12) gl_Position = vec4(2.,2.,2.,1.); }`;
  const FS_LIN = `#version 300 es
  precision highp float; in float vA, vK; out vec4 o; uniform vec3 uCol, uAkz; uniform float uHell; void main(){ o = vec4(mix(uCol, uAkz, vK) * vA * uHell, 1.); }`;
  // Sein echtes Netz (gleiche Daten wie die Kugel der Oberfläche): webt sich aus dem Raum zusammen
  const VS_NETZ = KOPF + `layout(location=0) in vec3 aPos; layout(location=1) in vec3 aP; uniform float uWeb, uGr; out float vB, vA;
  void main(){ float a = uT * aP.x * 1.6; vec3 p = vec3(aPos.x*cos(a)+aPos.z*sin(a), aPos.y, -aPos.x*sin(a)+aPos.z*cos(a));
    float h = fract(sin(dot(floor(aPos*3.), vec3(12.9,78.2,37.7)))*43758.5), e = clamp((uWeb - h*.55)/.45, 0., 1.); e = 1. - pow(1.-e, 3.);
    p *= 1. + sin(length(aPos)*14. - uT*3.)*.012*abs(aP.z) + uBeat*.07;
    p = dreh(vec3(0.,1.,0.), (1.-e)*3.) * p * mix(3.4 + h*2., 1., e) * uGr; p = uCam * p;
    vB = aP.y * e * (.15 + .85*pow(clamp((p.z/uGr+1.25)/2.5,0.,1.),1.5)); vA = step(aP.z, -.0001); gl_Position = schirm(p); }`;
  const FS_NETZ = `#version 300 es
  precision highp float; in float vB, vA; out vec4 o; uniform vec3 uCol, uAkz; uniform float uHell; void main(){ o = vec4(mix(uCol, uAkz, vA) * vB * uHell, 1.); }`;
  // Funken: vor der Zündung ziehen sie sich zum Kern, danach fliegen sie weg
  const VS_FUNK = KOPF + `layout(location=0) in vec3 aD; layout(location=1) in vec3 aR; uniform float uImp, uPx; out float vA, vK;
  void main(){ float t = uT - uImp; vec3 p; float a;
    if (t < 0.) { float u = fract(aR.x + uT * (.22 + aR.y*.3)), k = 1.-u; p = dreh(vec3(0.,1.,0.), u*4.) * aD * (.25 + 7.5*k*k); a = smoothstep(0.,.25,u) * smoothstep(-2.4,-1.,t) * .8; }
    else { float w = 1.-exp(-t*(1.1+aR.y*1.6)); p = aD * w * (2.2 + 7.*aR.x); p.y -= t*t*.12; a = exp(-t*(.7+aR.z*1.4)) * 1.5; }
    p = uCam * p; gl_Position = schirm(p); gl_PointSize = clamp(uPx * (.010 + .022*aR.z) / gl_Position.w * uF, 1., 16.); vA = a; vK = step(.82, aR.y); }`;
  const FS_FUNK = `#version 300 es
  precision highp float; in float vA, vK; out vec4 o; uniform vec3 uHot, uAkz; void main(){ float d = length(gl_PointCoord-.5); o = vec4(mix(uHot, uAkz, vK) * vA * smoothstep(.5, .0, d), 1.); }`;
  const VS_Q = `#version 300 es
  const vec2 Q[4] = vec2[4](vec2(-1.,-1.),vec2(1.,-1.),vec2(-1.,1.),vec2(1.,1.)); out vec2 vU; void main(){ vec2 q = Q[gl_VertexID]; vU = q*.5+.5; gl_Position = vec4(q,0.,1.); }`;
  const FS_KLEIN = `#version 300 es
  precision mediump float; in vec2 vU; out vec4 o; uniform sampler2D uA; uniform vec2 uPx; void main(){ vec3 c = (texture(uA,vU+uPx*vec2(-1.,-1.))+texture(uA,vU+uPx*vec2(1.,-1.))+texture(uA,vU+uPx*vec2(-1.,1.))+texture(uA,vU+uPx*vec2(1.,1.))).rgb*.25; float h = max(c.r,max(c.g,c.b)); o = vec4(c*smoothstep(.16,.75,h),1.); }`;
  const FS_WEICH = `#version 300 es
  precision mediump float; in vec2 vU; out vec4 o; uniform sampler2D uA; uniform vec2 uD; void main(){ vec3 c = texture(uA,vU).rgb*.227; c += (texture(uA,vU+uD*1.38).rgb+texture(uA,vU-uD*1.38).rgb)*.316; c += (texture(uA,vU+uD*3.23).rgb+texture(uA,vU-uD*3.23).rgb)*.070; o = vec4(c,1.); }`;
  // Endbild: Druckwelle bricht das Bild, Farbsaum beim Knall, Kernleuchten mit Lichtstreifen
  const FS_END = `#version 300 es
  precision highp float; in vec2 vU; out vec4 o; uniform sampler2D uA, uB; uniform vec2 uC; uniform float uAsp, uWelle, uKraft, uKern, uBlitz, uGrund; uniform vec3 uHot, uCol;
  void main(){
    vec2 d = (vU - uC) * vec2(uAsp, 1.); float r = length(d); vec2 ri = d / max(r, 1e-4) / vec2(uAsp, 1.);
    float b = exp(-pow((r - uWelle) * 13., 2.)) * uKraft; vec2 v = vU - ri * b * .055; float s = .0035 * (uBlitz + b * 1.6);
    vec3 c = vec3(texture(uA, v + ri*s).r, texture(uA, v).g, texture(uA, v - ri*s).b) + texture(uB, v).rgb * 1.35;
    c += uHot * b * .22;
    c += uHot * exp(-r*r*260.) * uKern * 1.2 + uCol * exp(-r*r*34.) * uKern * .4 + (uCol + uHot * .35) * exp(-r*r*14.) * uBlitz * .75;
    c += (uHot*.7+uCol) * exp(-abs(d.y)*90.) * exp(-abs(d.x)*(3.2 - 1.6*uBlitz)) * (uBlitz*1.2 + uKern*.12);
    c *= 1. - .32 * smoothstep(.45, 1.1, r); c = c * (1. + c * .35) / (1. + c * .85) * 1.18;
    o = vec4(c, max(uGrund, clamp(max(c.r, max(c.g, c.b)) * 1.3, 0., 1.)));
  }`;

  const AB = .38, DAUER = .95;   // wann die erste Platte losfliegt, wie lange jede braucht
  function buehne(cv, C) {
    const gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: "high-performance" });
    if (!gl) return null;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const paare = { teil: [VS_TEIL, FS_TEIL], lin: [VS_LIN, FS_LIN], netz: [VS_NETZ, FS_NETZ], funk: [VS_FUNK, FS_FUNK], hud: [VS_HUD, FS_HUD], klein: [VS_Q, FS_KLEIN], weich: [VS_Q, FS_WEICH], end: [VS_Q, FS_END] }, PR = {};
    // erst alle abschicken, dann prüfen: so übersetzt der Treiber parallel statt nacheinander
    for (const k in paare) { const p = gl.createProgram(), a = sh(gl.VERTEX_SHADER, paare[k][0]), b = sh(gl.FRAGMENT_SHADER, paare[k][1]); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p); PR[k] = { p, a, b }; }
    for (const k in PR) { const { p, a, b } = PR[k]; if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(k + ": " + (gl.getShaderInfoLog(a) || gl.getShaderInfoLog(b) || gl.getProgramInfoLog(p)));
      const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const m = gl.getActiveUniform(p, i).name; u[m] = gl.getUniformLocation(p, m); } PR[k].u = u; }
    const G = geometrie();
    const vao = (daten, stride, felder) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, daten, gl.STATIC_DRAW);
      let o = 0; felder.forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, stride * 4, o * 4); o += n; }); gl.bindVertexArray(null); return v; };
    const vT = vao(G.D, 17, [3, 3, 3, 4, 3, 1]), vL = vao(G.L, 5, [3, 1, 1]), vS = vao(G.S, 6, [3, 3]);
    const netz = window.Sphere3D && Sphere3D.netz ? Sphere3D.netz() : null, vN = netz ? vao(netz, 6, [3, 3]) : null, nN = netz ? netz.length / 6 : 0;
    const leer = gl.createVertexArray();
    let W = 0, H = 0, ms = null, fT = null, fB = null, fC = null, qual = 1;
    const tex = (w, h) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h);
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h }; };
    const frei = (o) => { if (o) { gl.deleteTexture(o.t); gl.deleteFramebuffer(o.f); } };
    function groesse() {
      const w0 = innerWidth, h0 = innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
      const k = Math.min(dpr, Math.sqrt((A ? 1.7e6 : 2.6e6) / (w0 * h0))) * qual;   // nie mehr Pixel als nötig
      const w = Math.max(2, Math.round(w0 * k)), h = Math.max(2, Math.round(h0 * k)); if (w === W && h === H) return;
      cv.width = W = w; cv.height = H = h; frei(fT); frei(fB); frei(fC); if (ms) { gl.deleteFramebuffer(ms.f); gl.deleteRenderbuffer(ms.c); gl.deleteRenderbuffer(ms.d); }
      fT = tex(W, H); fB = tex(Math.max(1, W >> 2), Math.max(1, H >> 2)); fC = tex(fB.w, fB.h);
      const n = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)), rb = (fmt) => { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, fmt, W, H); return r; };
      ms = { f: gl.createFramebuffer(), c: rb(gl.RGBA8), d: rb(gl.DEPTH_COMPONENT16) };
      gl.bindFramebuffer(gl.FRAMEBUFFER, ms.f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, ms.c); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, ms.d);
    }
    const hx = (h) => { const n = parseInt(h.slice(1), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
    const COL = hx(VC.tealMid), HOT = [.46, 1, .84], AKZ = window.Sphere3D && Sphere3D.akzent ? Sphere3D.akzent() : [.77, .36, 1];
    // Spaltenweise 3x3: Drehung um X, dann Y, dann Z
    const rot = (x, y, z) => { const a = Math.cos(x), b = Math.sin(x), c = Math.cos(y), d = Math.sin(y), e = Math.cos(z), f = Math.sin(z);
      return new Float32Array([c * e, c * f, -d, b * d * e - a * f, b * d * f + a * e, b * c, a * d * e + b * f, a * d * f - b * e, a * c]); };
    const quad = () => { gl.bindVertexArray(leer); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
    const D1 = 5.2;
    function male(t, x, beat, ruhe) {   // t = Zeit, x = Abflug 0..1, beat = 0..1
      groesse();
      const asp = W / H, nach = Math.max(0, t - IMP), an = t >= IMP ? 1 : 0;
      const kern = an ? Math.min(1, nach * 4) * (.6 + .08 * Math.sin(t * 2.2) + beat * .4) * (1 - x) : Math.pow(Math.max(0, (t - 1.2) / 1.7), 2) * .35;
      const blitz = an ? Math.exp(-nach * 3.4) : 0;
      // Kamera: fliegt heran, kippt dabei, wackelt kurz beim Knall
      const a = Math.min(1, t / IMP), e = 1 - Math.pow(1 - a, 3), rk = ruhe ? 0 : blitz * .05;
      const dist = D1 + (1 - e) * 5.5 - blitz * .3 - x * .6;
      const f = D1 * 2 * C.s / innerHeight * (1 + (1 - e) * .9);          // C.s = Hüllen-Radius in Pixeln
      const netz = .7 + (.5875 * C.r / C.s * dist / D1 - .7) * x * x * (3 - 2 * x);   // am Ende genau so groß wie die Kugel der Oberfläche
      const offx = (C.x / innerWidth * 2 - 1) * e + rk * Math.sin(t * 71), offy = (1 - C.y / innerHeight * 2) * e + rk * Math.cos(t * 83);
      const cam = rot(.42 * (1 - e) + .14 + Math.sin(t * .5) * .05, (1 - e) * 1.1 + Math.sin(t * .35) * .16, (1 - e) * -.22);
      const gleich = (P) => { gl.useProgram(P.p); const u = P.u; u.uT && gl.uniform1f(u.uT, t); u.uX && gl.uniform1f(u.uX, x); u.uBeat && gl.uniform1f(u.uBeat, beat); u.uDist && gl.uniform1f(u.uDist, dist); u.uF && gl.uniform1f(u.uF, f); u.uAsp && gl.uniform1f(u.uAsp, asp);
        u.uOff && gl.uniform2f(u.uOff, offx, offy); u.uCam && gl.uniformMatrix3fv(u.uCam, false, cam); u.uCol && gl.uniform3fv(u.uCol, COL); u.uHot && gl.uniform3fv(u.uHot, HOT); u.uAkz && gl.uniform3fv(u.uAkz, AKZ); return u; };
      gl.bindFramebuffer(gl.FRAMEBUFFER, ms.f); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clearDepth(1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      let u;
      // Visier liegt hinter dem Kern
      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false);
      u = gleich(PR.hud); gl.bindVertexArray(leer); const hr = C.h * (1 + x * x * 2.4 - blitz * .03); gl.uniform2f(u.uC, offx, offy); gl.uniform2f(u.uS, hr * 2 / innerWidth, hr * 2 / innerHeight);
      gl.uniform1f(u.uAuf, Math.min(1, t / 1.9)); gl.uniform1f(u.uNach, an ? nach : -1); gl.uniform1f(u.uHell, .8 * (1 - x) * (1 - x)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true);
      // Platten + Ringe (undurchsichtig, mit Tiefe)
      u = gleich(PR.teil); gl.bindVertexArray(vT); gl.uniform1f(u.uKern, kern); gl.uniform1f(u.uHolo, 0); gl.uniform1f(u.uArt, 0);
      // Nach der Zündung fährt die Hülle in zwei Rucken auf und die Bänder drehen gegeneinander
      const ruck = (z, d) => { const q = Math.max(0, Math.min(1, (nach - z) / d)); return 1 - Math.pow(1 - q, 4); };
      const spalt = an ? .07 * ruck(.05, .3) + .13 * ruck(.6, .5) : 0; gl.uniform1f(u.uBand, an ? .2 * ruck(.3, .4) + .3 * ruck(1.2, .5) : 0);
      gl.uniform1f(u.uSpalt, spalt); gl.uniform1f(u.uAb, AB); gl.uniform1f(u.uDauer, DAUER); const GH = rot(0, t * .26, 0); gl.uniformMatrix3fv(u.uG, false, GH);
      gl.drawArrays(gl.TRIANGLES, G.teile.huelle[0], G.teile.huelle[1]);
      const dr = t * .55; gl.uniform1f(u.uSpalt, 0); gl.uniform1f(u.uArt, 1);
      // zwei Ringe, die sich nach der Zündung in eine Ebene einregeln
      const ei = an ? ruck(.2, .9) : 0; [rot(.5 + (1 - ei) * (.7 + dr * .5), dr * .5, .1), rot(.5 + (1 - ei) * 1.2, dr * -.7, .1 - (1 - ei) * .9)].forEach((m, i) => {
        gl.uniform1f(u.uAb, .5 + i * .2); gl.uniformMatrix3fv(u.uG, false, m); gl.drawArrays(gl.TRIANGLES, G.teile.ringe[i][0], G.teile.ringe[i][1]); });
      // Licht (additiv, liest die Tiefe)
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false);
      if (t < 2.5) { u = gleich(PR.teil); gl.uniform1f(u.uHolo, .51 + .49 * Math.max(0, 1 - Math.max(0, t - 1.5))); gl.uniform1f(u.uArt, 0); gl.uniform1f(u.uSpalt, 0); gl.uniform1f(u.uBand, 0); gl.uniform1f(u.uScan, -1.15 + 2.4 * Math.min(1, Math.max(0, t - .12) / 1.05));
        gl.uniformMatrix3fv(u.uG, false, GH); gl.drawArrays(gl.TRIANGLES, G.teile.huelle[0], G.teile.huelle[1]); }
      const tempo = Math.max(0, 1 - a * .85), weg = 46 * (1 - Math.pow(1 - a, 2)) + t * 1.2 + x * 14;
      u = gleich(PR.lin); gl.bindVertexArray(vL); gl.uniform1f(u.uWeg, weg); gl.uniform1f(u.uLang, .15 + tempo * 3.4 + x * 5); gl.uniform1f(u.uHell, (.22 + tempo * 1.1 + x * 1.6) * Math.min(1, t * 4) * (1 - x)); gl.drawArrays(gl.LINES, 0, G.L.length / 5);
      if (vN && t > IMP - .75) { u = gleich(PR.netz); gl.bindVertexArray(vN); gl.uniform1f(u.uWeb, Math.min(1, (t - IMP + .75) / 1.25)); gl.uniform1f(u.uGr, netz); gl.uniform1f(u.uHell, (.5 + beat * .5) * (1 - x * .6)); gl.drawArrays(gl.LINES, 0, nN); }
      u = gleich(PR.funk); gl.bindVertexArray(vS); gl.uniform1f(u.uImp, IMP); gl.uniform1f(u.uPx, H); gl.drawArrays(gl.POINTS, 0, G.S.length / 6);
      gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, ms.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fT.f); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
      // Leuchten
      gl.activeTexture(gl.TEXTURE0); gl.useProgram(PR.klein.p); gl.bindFramebuffer(gl.FRAMEBUFFER, fB.f); gl.viewport(0, 0, fB.w, fB.h); gl.bindTexture(gl.TEXTURE_2D, fT.t); gl.uniform2f(PR.klein.u.uPx, 1.2 / W, 1.2 / H); quad();
      gl.useProgram(PR.weich.p); for (let i = 0; i < 2; i++) { gl.bindFramebuffer(gl.FRAMEBUFFER, fC.f); gl.bindTexture(gl.TEXTURE_2D, fB.t); gl.uniform2f(PR.weich.u.uD, (1 + i * 1.6) / fB.w, 0); quad();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fB.f); gl.bindTexture(gl.TEXTURE_2D, fC.t); gl.uniform2f(PR.weich.u.uD, 0, (1 + i * 1.6) / fB.h); quad(); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); const K = PR.end.u; gl.useProgram(PR.end.p);
      gl.uniform1i(K.uA, 0); gl.uniform1i(K.uB, 1); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, fB.t); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, fT.t);
      gl.uniform2f(K.uC, offx * .5 + .5, offy * .5 + .5); gl.uniform1f(K.uAsp, asp); gl.uniform1f(K.uWelle, nach * 1.35); gl.uniform1f(K.uKraft, an ? Math.exp(-nach * 1.9) : 0); gl.uniform1f(K.uKern, kern); gl.uniform1f(K.uBlitz, blitz);
      gl.uniform1f(K.uGrund, x > 0 ? 0 : 1); gl.uniform3fv(K.uHot, HOT); gl.uniform3fv(K.uCol, COL); quad();
    }
    return { male, sparsamer() { if (qual > .5) { qual *= .72; return true; } return false; }, weg() { const l = gl.getExtension("WEBGL_lose_context"); if (l) l.loseContext(); } };
  }

  // ================= Infos beim Start (Auswahl: Einstellungen -> Anzeige -> Infos beim Start) =====================
  const BOOT_INFOS = "vector_boot_infos";
  function infoWerte() {
    const now = new Date(), p = (n) => String(n).padStart(2, "0");
    return {
      uhrzeit: ["UHRZEIT", p(now.getHours()) + ":" + p(now.getMinutes())],
      datum: ["DATUM", now.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" })],
      wochentag: ["TAG", now.toLocaleDateString("de-DE", { weekday: "long" })],
      skills: ["SKILLS", String((window.JarvisBrain && window.JarvisBrain.learned && window.JarvisBrain.learned.length) || 0)],
      status: ["STATUS", "BEREIT"],
      kalenderwoche: ["WOCHE", "KW " + Math.ceil((((now - new Date(now.getFullYear(), 0, 1)) / 86400000) + 1) / 7)],
    };
  }
  function infoListe(narrow) {
    const werte = infoWerte(); let wahl = null;
    try { wahl = JSON.parse(localStorage.getItem(BOOT_INFOS) || "null"); } catch (e) {}
    if (!Array.isArray(wahl) || !wahl.length) wahl = ["uhrzeit", "datum", "skills", "status"];
    const out = [];
    wahl.forEach((e) => {
      if (typeof e === "string") { if (werte[e]) out.push(werte[e]); return; }
      if (e && e.l) out.push([String(e.l).toUpperCase(), String(e.v == null ? "" : e.v)]);
    });
    return out.slice(0, narrow ? 2 : 4);
  }

  // ================= Ablauf =====================================================================================
  const ZULETZT = "boot_voll_t", ART = "boot_show";   // ART: klug (Standard), immer, kurz
  function vollNoetig() {
    let art = "klug", t = 0; try { art = localStorage.getItem(ART) || "klug"; t = +localStorage.getItem(ZULETZT) || 0; } catch (e) {}
    if (art === "immer") return true; if (art === "kurz") return false;
    return Date.now() - t > 4 * 3600e3;
  }

  function play(o) {
    if (api.running) return; api.running = true; o = o || {};
    const ruhe = wenigerBewegung(), voll = o.voll != null ? o.voll : vollNoetig() && !ruhe, narrow = innerWidth < 700;
    if (voll) try { localStorage.setItem(ZULETZT, String(Date.now())); } catch (e) {}
    const box = document.createElement("div"); box.id = "bootfx";
    box.innerHTML = '<div class="grund"></div><canvas class="bg"></canvas><div class="ecke" data-e="p">PLATTEN<b></b></div><div class="ecke" data-e="w" style="text-align:right">DREHUNG<b></b></div><div class="bt lade"></div><div class="bt title"></div>' +
      (voll ? '<div class="bt mean"></div><div class="bt sub">LIGHT UP MY IMAGINATION</div><div class="sys"><h4>SYSTEMSTATUS</h4><div class="rows"></div></div><div class="rail"></div><div class="skip">Tippen = überspringen</div>' : "");
    document.body.appendChild(box);
    const $ = (s) => box.querySelector(s), C = sphereCenter(), H = innerHeight;
    C.s = Math.min(C.r * .62, Math.min(innerWidth, innerHeight) * .27); C.h = Math.min(C.s * 2.35, innerWidth * .5 / 1.12, C.y / 1.12);   // C.h = Radius vom Visier
    let bild = null; try { bild = buehne($("canvas.bg"), C); } catch (e) { console.warn("Start-Animation:", e); }
    const ty = Math.min(H - (voll ? (narrow ? 290 : 190) : 130), C.y + Math.max(C.s * 1.62, C.h * 1.12));
    box.querySelectorAll(".ecke").forEach((e) => { const k = C.h * .99; e.style.top = C.y + k * .985 - 30 + "px"; if (e.dataset.e === "p") e.style.left = C.x - k + 8 + "px"; else e.style.right = innerWidth - C.x - k + 8 + "px"; });
    $(".title").style.top = ty + "px"; $(".lade").style.top = ty + 6 + "px";
    $(".title").innerHTML = [..."LUMI"].map((c) => `<span>${c}</span>`).join("");
    const ZEICHEN = "01<>/#=+ΔΣ", ecke = (k, v) => { const b = box.querySelector(`.ecke[data-e=${k}] b`); if (b) b.textContent = v; };
    const entziffern = (s) => { const c = s.textContent; s.classList.add("v", "s"); let n = 0; const z = setInterval(() => { if (++n > 6) { clearInterval(z); s.textContent = c; s.classList.remove("s"); } else s.textContent = ZEICHEN[(Math.random() * ZEICHEN.length) | 0]; }, 38); };
    const warte = []; const um = (t, f) => warte.push({ t, f });      // Ereignisse hängen an der Animationszeit, nicht an der Uhr
    um(IMP - .08, () => { $(".lade").style.opacity = 0; });
    [...$(".title").children].forEach((s, i) => um(IMP - .04 + i * .05, () => entziffern(s)));
    um(voll ? .5 : 0, () => box.querySelectorAll(".ecke").forEach((e) => e.classList.add("v")));
    let beat = 0;
    if (voll) {
      $(".mean").style.top = ty + Math.min(H * .07, 56) + "px"; $(".sub").style.top = ty + Math.min(H * .1, 80) + "px";   // Wofür L.U.M.I. steht, darunter ihr Spruch
      $(".mean").innerHTML = ["Listens", "Understands", "Manages", "Inspires"].map((w) => `<span><b>${w[0]}</b>${w.slice(1).toUpperCase()}</span>`).join(" ");
      um(IMP + .35, () => $(".mean").classList.add("v")); [...$(".mean").children].forEach((s, i) => um(IMP + .4 + i * .2, () => s.classList.add("v"))); um(IMP + 1.3, () => $(".sub").classList.add("v"));
      const sys = $(".sys"); Object.assign(sys.style, narrow ? { left: "9vw", right: "9vw", top: ty + Math.min(H * .1, 80) + 40 + "px" } : { right: "4vw", top: "16vh", width: "min(28vw,400px)" });
      um(IMP + .6, () => $(".sys h4").classList.add("v"));
      status().then((items) => {
        items = items.filter((i) => i.ok !== null).slice(0, narrow ? 4 : 9);
        if (!items.length) items = [{ name: "Kern", ok: true }, { name: "Gedächtnis", ok: true }, { name: "Sprache", ok: true }];
        items.forEach((it, k) => um(IMP + .7 + k * (narrow ? .16 : .11), () => {
          const e = document.createElement("div"); e.className = "row"; e.innerHTML = "<i></i><b></b><small>prüfe …</small>"; e.querySelector("b").textContent = it.name;
          $(".rows").appendChild(e); void e.offsetWidth; e.classList.add("v");
          setTimeout(() => { e.classList.add(it.ok ? "g" : "r"); e.querySelector("small").textContent = it.ok ? "OK" : "prüfen"; }, 300);
        }));
      });
      infoListe(narrow).forEach((d, i) => {
        const e = document.createElement("div"); e.className = "inf"; e.innerHTML = "<small></small><b></b>"; e.children[0].textContent = d[0]; e.children[1].textContent = d[1];
        $(".rail").appendChild(e);
        um(IMP + 1.25 + i * .16, () => e.classList.add("v"));
      });
    }
    // Kurzfassung steigt mitten im Anflug ein
    let t = voll ? 0 : 1.45, letzt = 0, x = 0, ab = false, fertig = false, langsam = 0, bilder = 0, pz = -1;
    const plan = voll ? ENDE : IMP + .75;
    const N = 320, docks = Array.from(geometrieDocks()).sort((a, b) => a - b);
    function geometrieDocks() { const D = geometrie().D, out = []; for (let i = 0; i < N; i++) out.push(AB + DAUER + ((D[i * 24 * 17 + 1] * .5 + .5) * .8 + D[i * 24 * 17 + 9] * .2) * 1.35); return out; }
    function frame(jetzt) {
      if (fertig) return;
      if (!letzt) letzt = jetzt;
      const roh = (jetzt - letzt) / 1000, dt = Math.min(.05, roh); letzt = jetzt; bilder++;
      // Schafft das Gerät keine ~45 Bilder/s, wird die Auflösung gesenkt statt dass es ruckelt
      if (bilder > 4 && roh > .023) { if (++langsam > 5 && bild) { langsam = 0; bild.sparsamer(); } } else if (langsam > 0) langsam -= .5;
      t += dt * (voll ? 1 : 1.25);
      beat = t > IMP && voll ? .22 * Math.exp(-((t - IMP) % 1.1) * 5) : 0;
      if (ab) x = Math.min(1, x + dt / .85);
      for (let i = warte.length - 1; i >= 0; i--) if (t >= warte[i].t && !ab) { const w = warte[i]; warte.splice(i, 1); w.f(); }
      if (t < IMP) { let n = 0; while (n < N && docks[n] <= t) n++; ecke("p", String(n).padStart(3, "0") + " / 320"); ecke("w", (t * .26 * 57.3).toFixed(1) + "°"); const p = Math.round(n / N * 100); if (p !== pz) { pz = p; const l = $(".lade"); l.innerHTML = `${p < 2 ? "BAUPLAN" : p < 99 ? "RÜSTUNG SCHLIESST" : "KERN ZÜNDET"} <em>${p} %</em><i></i>`; l.style.setProperty("--p", p / 100); } }
      if (bild) try { bild.male(t, x, beat, ruhe); } catch (e) { bild = null; }
      if (!ab && t >= plan) schluss();
      if (ab && x >= 1) { fertig = true; if (bild) bild.weg(); box.remove(); return; }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    function schluss() {
      if (ab) return; ab = true;
      box.classList.add("out"); [...box.querySelectorAll(".bt,.sys,.rail,.skip,.ecke")].forEach((e) => e.classList.add("weg"));
      const top = document.querySelector(".top, .view.active .topbar"); if (top) { top.classList.remove("bootin-top"); void top.offsetWidth; top.classList.add("bootin-top"); }
      // Die Oberfläche fährt ein, Teil für Teil. Die Kugel bleibt stehen: sie IST der Kern aus der Animation.
      const teile = [...document.querySelectorAll(document.body.classList.contains("jw-on") ? "#jbrett .jw, #typebar, .tabs" : ".pv.on > *, #typebar, .view.active > *, .tabs")]
        .filter((e) => e.offsetParent !== null && !e.matches(".topbar, .sph, .sphere-wrap") && !e.querySelector("canvas.sphere, #sphere-fokus")).slice(0, 14);
      teile.forEach((e, i) => { e.style.animationDelay = (.12 + i * .045) + "s"; e.classList.remove("bootin"); void e.offsetWidth; e.classList.add("bootin");
        setTimeout(() => { e.classList.remove("bootin"); e.style.animationDelay = ""; }, 1100 + i * 50); });
      if (!A) try { fetch("/api/boot_done", { method: "POST", body: JSON.stringify({ bad: box.querySelectorAll(".row.r").length }) }); } catch (e) {}
      setTimeout(() => { fertig = true; box.remove(); api.running = false; api.pending = false; }, 1300);
      removeEventListener("keydown", key);
    }
    const key = (e) => { if (e.key === "Escape" || e.key === " " || e.key === "Enter") schluss(); };
    addEventListener("keydown", key); box.addEventListener("click", () => schluss());
    setTimeout(() => schluss(), (voll ? ENDE + 2.5 : 5) * 1000);   // Sicherheitsnetz, falls das Zeichnen steht
    if (o.pruef) o.pruef({ setze(tt, xx, bt) { fertig = true; if (bild) bild.male(tt, xx || 0, bt || 0, false); } });
  }
  api.play = play;
  window.JBoot = api;
  if (window.VectorFX) window.VectorFX.playBootSequence = play;
  if (A) {   // App: bei jedem Start (abschaltbar unter Einstellungen → Anzeige)
    let on = true; try { on = localStorage.getItem("boot_anim") !== "0"; } catch (e) {}
    if (on) { api.pending = true; requestAnimationFrame(() => play()); }
  } else {   // PC: Server sagt einmal "boot", sonst auf Zuruf/Test
    // Beim echten Start die große Show; öffnest du das HUD nur mal eben, reicht die kurze. „boot“ auf Zuruf kommt über hud.js.
    fetch("/api/boot_pending").then((r) => r.json()).then((d) => { if (d && (d.boot || d.an)) play({ voll: !!d.boot }); }).catch(() => {});
  }
})();

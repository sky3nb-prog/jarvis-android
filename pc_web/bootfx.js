// Vector-Start 3D (27.12.) – EINE Datei für PC-HUD und App. Alles läuft auf der Grafikkarte (WebGL2):
//   Flug     – Sternen-Tunnel, Lichtringe rasen vorbei
//   Aufbau   – 320 Panzerplatten und drei Ringe aus Blöcken fliegen von überall herein und docken an (echter Zähler)
//   Zündung  – sein eigenes Leiterbahn-Netz webt sich in der Mitte zusammen, Druckwelle, Buchstaben knallen aus der Tiefe
//   Bereit   – Systemcheck, Infos fliegen ein; mit Intro-Song (intro.js) pumpt alles im Takt, der Drop liegt genau auf der Zündung
//   Abflug   – die Hülle fliegt an der Kamera vorbei auseinander und gibt die Oberfläche frei
// Kurzfassung (rund 2 s), wenn die große Show erst vor Kurzem lief. Tippen, Esc oder Enter überspringt.
// Einstiegspunkte: JBoot.play({voll:true}) · JBoot.pending / JBoot.running
(function () {
  const PCV = !!window.PC, A = PCV ? null : (window.Android || null);   // am PC gibt es window.Android nur als Brücke
  const VC = window.VectorColors || { tealLight: "#9FE1CB", tealMid: "#1D9E75", tealDark: "#085041", blueLight: "#85B7EB", blueMid: "#378ADD", alarm: "#EF9F27" };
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
  #bootfx .title{font-size:min(5.4vh,8vw);letter-spacing:.42em;padding-left:.42em;font-weight:700;color:#eafff7;text-shadow:0 0 22px rgba(${RGB.tealMid},.95)}
  #bootfx .title span{display:inline-block;opacity:0;transform:translate3d(var(--sx),var(--sy),720px) rotateX(var(--rx)) rotateY(var(--ry));transition:transform .5s cubic-bezier(.12,.9,.2,1.06),opacity .16s linear}
  #bootfx .title span.v{opacity:1;transform:none}
  #bootfx .sub{font-size:min(1.9vh,3vw);letter-spacing:.32em;color:#6fd0b4;opacity:0;transform:translateZ(-160px);transition:opacity .5s,transform .6s cubic-bezier(.2,.9,.3,1)}
  #bootfx .mean{font:600 min(1.45vh,2.35vw)/1 Consolas,monospace;letter-spacing:.2em;color:${VC.tealMid};opacity:0;transform:translateZ(-160px);transition:opacity .6s,transform .7s cubic-bezier(.2,.9,.3,1)}
  #bootfx .mean b{color:${VC.tealLight};font-weight:700}
  #bootfx .bt.v{opacity:1;transform:none}
  #bootfx .lade{font:700 min(1.7vh,3.1vw)/1 Consolas,monospace;letter-spacing:.24em;color:${VC.tealLight};transition:opacity .2s}
  #bootfx .lade em{font-style:normal;color:#fff}
  #bootfx .lade i{display:block;width:min(46vw,260px);height:2px;margin:11px auto 0;background:rgba(${RGB.tealMid},.25);overflow:hidden}
  #bootfx .lade i::after{content:"";display:block;height:100%;background:linear-gradient(90deg,${VC.tealMid},#eafff7);transform:scaleX(var(--p,0));transform-origin:0 50%}
  #bootfx .sys{position:absolute;font-size:min(1.8vh,3.2vw);transform-style:preserve-3d}
  #bootfx .sys h4{margin:0 0 8px;font-size:.78em;letter-spacing:.3em;color:${VC.blueLight};font-weight:700;opacity:0;transition:opacity .4s}
  #bootfx .sys h4.v{opacity:1}
  #bootfx .row{display:flex;align-items:center;gap:10px;padding:4px 0;border-bottom:1px solid rgba(${RGB.tealMid},.14);opacity:0;transform:translate3d(90px,0,-260px) rotateY(-62deg);transform-origin:100% 50%;transition:opacity .3s,transform .5s cubic-bezier(.16,.9,.25,1.04)}
  #bootfx .row.v{opacity:1;transform:none}
  #bootfx .row i{flex:0 0 9px;height:9px;border-radius:50%;background:#2e4a44}
  #bootfx .row.g i{background:#6effcd;box-shadow:0 0 10px #6effcd}#bootfx .row.r i{background:${VC.alarm};box-shadow:0 0 10px ${VC.alarm}}
  #bootfx .row b{font-weight:600;color:#cdeedf;flex:1;text-align:left}#bootfx .row small{color:${VC.blueLight};font-size:.85em}
  #bootfx .skip{position:absolute;right:16px;bottom:12px;font-size:11px;color:#3d6a5e;letter-spacing:.1em}
  #bootfx .song{position:absolute;left:16px;bottom:12px;font-size:11px;color:#6fa595;letter-spacing:.04em;max-width:60vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0;transition:opacity .6s}
  #bootfx .song.v{opacity:1}
  #bootfx .rail{position:absolute;left:0;right:0;bottom:7%;display:flex;justify-content:center;gap:min(1.6vw,14px);transform-style:preserve-3d}
  #bootfx .inf{min-width:min(26vw,150px);padding:9px 13px 10px;border-radius:12px;background:rgba(6,20,17,.88);border:1px solid rgba(${RGB.tealLight},.28);
    opacity:0;transform:translate3d(var(--fx),var(--fy),540px) rotateX(var(--fr)) rotateY(var(--fs));transition:opacity .25s,transform .85s cubic-bezier(.13,.88,.22,1.03);will-change:transform,opacity}
  #bootfx .inf.v{opacity:1;transform:none}
  #bootfx .inf small{display:block;font:700 9px Consolas,monospace;letter-spacing:.18em;color:${VC.blueLight}}
  #bootfx .inf b{display:block;margin-top:3px;font-size:min(2.3vh,4.2vw);font-weight:600;color:${VC.tealLight}}
  #bootfx .weg{transition:opacity .22s,transform .45s cubic-bezier(.5,0,.9,.4)!important;opacity:0!important;transform:translateZ(420px)!important}
  .bootin{animation:bootin .75s cubic-bezier(.14,.9,.24,1.02) both;transform-origin:50% 100%}
  @keyframes bootin{from{opacity:0;transform:perspective(900px) translate3d(0,46px,-420px) rotateX(-34deg)}to{opacity:1;transform:perspective(900px)}}
  .bootin-top{animation:bootintop .6s cubic-bezier(.2,.9,.3,1) both}
  @keyframes bootintop{from{opacity:0;transform:perspective(700px) translateY(-46px) rotateX(60deg)}to{opacity:1;transform:perspective(700px)}}`;
  document.head.appendChild(css);

  const api = { running: false, pending: false };
  const IMP = 2.9;             // Sekunde der Zündung – darauf legt intro.js auch den Drop des Songs
  const ENDE = 7.3;            // große Show: Abflug
  api.ZUENDUNG = IMP;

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
    for (let i = 0; i < 900; i++) { const a = r() * 6.2832, d = .8 + Math.pow(r(), .7) * 7, x = Math.cos(a) * d, y = Math.sin(a) * d, z = r() * 40, k = r() < .14 ? 1 : 0; L.push(x, y, z, 0, k, x, y, z, 1, k, x * 1.004, y * 1.004, z, 0, k, x * 1.004, y * 1.004, z, 1, k); }
    for (let i = 0; i < 14; i++) for (let l = 0; l < 3; l++) { const R = 4.1 + l * .06, z = i / 14 * 40, k = i % 4 === 0 ? 1 : 0;
      for (let s = 0; s < 6; s++) { if ((s + i) % 6 === 5) continue; const a = s * 1.0472 + i * .26, b = a + 1.0472; L.push(Math.cos(a) * R, Math.sin(a) * R, z, 0, k, Math.cos(b) * R, Math.sin(b) * R, z, 0, k); } }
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
  // Platten und Blöcke: Anflug auf einer Spirale mit Taumeln, Andocken, am Ende Abflug Richtung Kamera
  const VS_TEIL = KOPF + `
  layout(location=0) in vec3 aC; layout(location=1) in vec3 aL; layout(location=2) in vec3 aN; layout(location=3) in vec4 aR; layout(location=4) in vec3 aE; layout(location=5) in float aK;
  uniform mat3 uG; uniform float uAb, uDauer, uSpalt, uKern;
  out vec3 vN, vP, vE; out float vK, vDock, vR;
  void main(){
    float t0 = uAb + aR.x * 1.15, k = clamp((uT - t0) / uDauer, 0., 1.);
    float e = 1. - pow(1. - k, 3.2);
    vec3 dir = normalize(aC);
    vec3 fern = normalize(vec3(aR.y - .5, aR.z - .5, aR.w * .9 - .15)) * (9. + 8. * aR.y);
    float rest = 1. - e;
    mat3 sp = dreh(vec3(0.,1.,0.), rest * (2.2 + 2.4 * aR.w));
    vec3 achse = normalize(aR.yzw - .5 + .001);
    float welle = sin(uT * 2.2 + aC.y * 4. + aR.x * 6.) * .012 * uKern;
    vec3 ziel = uG * (aC + dir * (uSpalt * (.6 + aR.y * .8) + welle + uBeat * .10 * aR.z));
    float x2 = uX * uX;
    mat3 tau = dreh(achse, rest * (7. + 6. * aR.z) + uX * (3. + 9. * aR.w));
    vec3 raus = normalize(ziel + (aR.yzw - .5) * .9 + vec3(0.,0.,.35));
    vec3 p = sp * mix(fern, ziel, e) + raus * (x2 * (7. + 11. * aR.x) + uX * 1.2) + tau * (uG * aL) * mix(1.6, 1., e);
    p = uCam * p; vP = p; vN = uCam * (tau * (uG * aN)); vE = aE; vK = aK; vR = aR.x;
    vDock = k >= 1. ? exp(-(uT - t0 - uDauer) * 5.) : 0.;
    gl_Position = schirm(p);
    if (k <= 0.) gl_Position = vec4(2., 2., 2., 1.);
  }`;
  const FS_TEIL = `#version 300 es
  precision highp float; in vec3 vN, vP, vE; in float vK, vDock, vR; out vec4 o;
  uniform vec3 uCol, uHot, uAkz; uniform float uT, uKern, uBeat, uDist, uX;
  void main(){
    vec3 n = normalize(vN), v = normalize(vec3(0.,0.,uDist) - vP); if (dot(n, v) < 0.) n = -n;
    float rim = pow(1. - max(dot(n, v), 0.), 3.);
    float key = max(dot(n, normalize(vec3(-.5, .8, .6))), 0.), key2 = max(dot(n, normalize(vec3(.8, -.3, .4))), 0.);
    vec3 h = normalize(v + normalize(vec3(-.5, .8, .6))); float spec = pow(max(dot(n, h), 0.), 42.);
    vec3 c = vec3(.006,.013,.016) + vec3(.035,.062,.066) * key + vec3(.008,.018,.045) * key2 + vec3(.6,.95,.88) * spec * .8 + uCol * rim * .5;
    float d2 = dot(vP, vP); c += uHot * uKern * max(dot(n, -normalize(vP)), 0.) * .55 / (.35 + d2);          // Licht vom Kern
    float e = min(vE.x, min(vE.y, vE.z)), w = fwidth(e) + 1e-5;
    float kante = 1. - smoothstep(.7, 1.9, e / w), schein = exp(-e * 30.);
    float puls = .5 + .5 * sin(uT * 3. - vP.y * 5. + vR * 3.);
    vec3 kc = mix(uCol, uAkz, vK);
    c += kc * (kante * (.42 + .7 * puls + .8 * uBeat) + schein * (.10 + .3 * uBeat));
    c += kc * vK * (.16 + .7 * uBeat) + uHot * vDock * (1.1 * kante + .22);
    c *= smoothstep(26., 9., uDist - vP.z);                                                                // weit weg = dunkel
    o = vec4(c, 1.);
  }`;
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
    c += uHot * exp(-r*r*260.) * uKern * 1.2 + uCol * exp(-r*r*34.) * uKern * .4 + (uCol + uHot * .35) * exp(-r*r*9.) * uBlitz * 1.1;
    c += (uHot*.7+uCol) * exp(-abs(d.y)*90.) * exp(-abs(d.x)*(3.2 - 1.6*uBlitz)) * (uBlitz*1.2 + uKern*.12);
    c *= 1. - .32 * smoothstep(.45, 1.1, r); c = c * (1. + c * .35) / (1. + c * .85) * 1.18;
    o = vec4(c, max(uGrund, clamp(max(c.r, max(c.g, c.b)) * 1.3, 0., 1.)));
  }`;

  function buehne(cv, C) {
    const gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: "high-performance" });
    if (!gl) return null;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const paare = { teil: [VS_TEIL, FS_TEIL], lin: [VS_LIN, FS_LIN], netz: [VS_NETZ, FS_NETZ], funk: [VS_FUNK, FS_FUNK], klein: [VS_Q, FS_KLEIN], weich: [VS_Q, FS_WEICH], end: [VS_Q, FS_END] }, PR = {};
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
      const cam = rot(.34 * (1 - e) + .16 + Math.sin(t * .5) * .06, (1 - e) * 1.5 + Math.sin(t * .35) * .22, (1 - e) * .5);
      const gleich = (P) => { gl.useProgram(P.p); const u = P.u; u.uT && gl.uniform1f(u.uT, t); u.uX && gl.uniform1f(u.uX, x); u.uBeat && gl.uniform1f(u.uBeat, beat); u.uDist && gl.uniform1f(u.uDist, dist); u.uF && gl.uniform1f(u.uF, f); u.uAsp && gl.uniform1f(u.uAsp, asp);
        u.uOff && gl.uniform2f(u.uOff, offx, offy); u.uCam && gl.uniformMatrix3fv(u.uCam, false, cam); u.uCol && gl.uniform3fv(u.uCol, COL); u.uHot && gl.uniform3fv(u.uHot, HOT); u.uAkz && gl.uniform3fv(u.uAkz, AKZ); return u; };
      gl.bindFramebuffer(gl.FRAMEBUFFER, ms.f); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clearDepth(1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
      // Platten + Ringe (undurchsichtig, mit Tiefe)
      let u = gleich(PR.teil); gl.bindVertexArray(vT); gl.uniform1f(u.uKern, kern);
      const spalt = an ? .16 * Math.min(1, nach * 1.6) + .02 * Math.sin(t * 1.4) : 0;
      gl.uniform1f(u.uSpalt, spalt); gl.uniform1f(u.uAb, .3); gl.uniform1f(u.uDauer, 1.35); gl.uniformMatrix3fv(u.uG, false, rot(0, t * .32, 0));
      gl.drawArrays(gl.TRIANGLES, G.teile.huelle[0], G.teile.huelle[1]);
      const dr = t * .7 + nach * .5; gl.uniform1f(u.uSpalt, 0);
      [rot(.5 + dr * .9, dr * .4, 0), rot(1.35, dr * -1.1, .5 + dr * .3), rot(.15 + Math.sin(dr * .4) * .3, dr * .8, -.35)].forEach((m, i) => {
        gl.uniform1f(u.uAb, .15 + i * .25); gl.uniformMatrix3fv(u.uG, false, m); gl.drawArrays(gl.TRIANGLES, G.teile.ringe[i][0], G.teile.ringe[i][1]); });
      // Licht (additiv, liest die Tiefe)
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false);
      const tempo = Math.max(0, 1 - a * .85), weg = 46 * (1 - Math.pow(1 - a, 2)) + t * 1.2 + x * 14;
      u = gleich(PR.lin); gl.bindVertexArray(vL); gl.uniform1f(u.uWeg, weg); gl.uniform1f(u.uLang, .15 + tempo * 3.4 + x * 5); gl.uniform1f(u.uHell, (.22 + tempo * 2.4 + beat * .6) * Math.min(1, t * 4) * (1 - x)); gl.drawArrays(gl.LINES, 0, G.L.length / 5);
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
    box.innerHTML = '<div class="grund"></div><canvas class="bg"></canvas><div class="bt lade"></div><div class="bt title"></div>' +
      (voll ? '<div class="bt sub">PERSÖNLICHER ASSISTENT · ONLINE</div><div class="bt mean"></div><div class="sys"><h4>SYSTEMSTATUS</h4><div class="rows"></div></div><div class="rail"></div><div class="song"></div><div class="skip">Tippen = überspringen</div>' : "");
    document.body.appendChild(box);
    const $ = (s) => box.querySelector(s), C = sphereCenter(), H = innerHeight;
    C.s = Math.min(C.r * .62, Math.min(innerWidth, innerHeight) * .27);
    let bild = null; try { bild = buehne($("canvas.bg"), C); } catch (e) { console.warn("Start-Animation:", e); }
    const ty = Math.min(H - (voll ? (narrow ? 290 : 190) : 130), C.y + C.s * 1.62);
    $(".title").style.top = ty + "px"; $(".lade").style.top = ty + 6 + "px";
    $(".title").innerHTML = [..."VECTOR"].map((c, i) => `<span style="--sx:${(i - 2.5) * 90}px;--sy:${(i % 2 ? 1 : -1) * 160}px;--rx:${(i % 2 ? 1 : -1) * 80}deg;--ry:${(i - 2.5) * 40}deg">${c}</span>`).join("");
    const warte = []; const um = (t, f) => warte.push({ t, f });      // Ereignisse hängen an der Animationszeit, nicht an der Uhr
    um(IMP - .08, () => { $(".lade").style.opacity = 0; });
    [...$(".title").children].forEach((s, i) => um(IMP - .04 + i * .055, () => s.classList.add("v")));
    let beat = null, musik = null;
    if (voll) {
      $(".sub").style.top = ty + Math.min(H * .068, 54) + "px"; $(".mean").style.top = ty + Math.min(H * .1, 80) + "px";
      $(".mean").innerHTML = ["Very", "Efficient", "Companion", "That", "Organizes", "Reality"].map((w) => `<b>${w[0]}</b>${w.slice(1).toUpperCase()}`).join(" ");
      um(IMP + .5, () => $(".sub").classList.add("v")); um(IMP + .75, () => $(".mean").classList.add("v"));
      const sys = $(".sys"); Object.assign(sys.style, narrow ? { left: "9vw", right: "9vw", top: ty + Math.min(H * .1, 80) + 30 + "px" } : { right: "4vw", top: "16vh", width: "min(28vw,400px)" });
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
        const l = i % 2 ? 1 : -1; e.style.cssText = `--fx:${l * 70}vw;--fy:${i % 4 > 1 ? 40 : -60}vh;--fr:${l * 70}deg;--fs:${l * -85}deg`; $(".rail").appendChild(e);
        um(IMP + 1.25 + i * .16, () => e.classList.add("v"));
      });
      if (window.JIntro && o.ton !== false) musik = window.JIntro.start({ test: !!o.test, titel(t) { if (t) { $(".song").textContent = "♪ " + t; $(".song").classList.add("v"); } } });
    }
    // Kurzfassung steigt mitten im Anflug ein
    let t = voll ? 0 : 1.45, letzt = 0, x = 0, ab = false, fertig = false, langsam = 0, bilder = 0, pz = -1;
    const plan = voll ? ENDE : IMP + .75;
    const N = 320, docks = Array.from(geometrieDocks()).sort((a, b) => a - b);
    function geometrieDocks() { const D = geometrie().D, out = []; for (let i = 0; i < N; i++) out.push(1.65 + D[i * 24 * 17 + 9] * 1.15); return out; }
    function frame(jetzt) {
      if (fertig) return;
      if (!letzt) letzt = jetzt;
      const roh = (jetzt - letzt) / 1000, dt = Math.min(.05, roh); letzt = jetzt; bilder++;
      // Schafft das Gerät keine ~45 Bilder/s, wird die Auflösung gesenkt statt dass es ruckelt
      if (bilder > 4 && roh > .023) { if (++langsam > 5 && bild) { langsam = 0; bild.sparsamer(); } } else if (langsam > 0) langsam -= .5;
      // Mit Musik folgt das Bild der Musik-Uhr, damit der Drop genau auf der Zündung sitzt
      const m = musik && musik.zeit ? musik.zeit() : null;
      t = m != null && !ab && Math.abs(m - t) < 1.5 ? t + dt + (m - t - dt) * .12 : t + dt * (voll ? 1 : 1.25);
      beat = musik && musik.takt ? musik.takt() : 0;
      if (ab) x = Math.min(1, x + dt / .85);
      for (let i = warte.length - 1; i >= 0; i--) if (t >= warte[i].t && !ab) { const w = warte[i]; warte.splice(i, 1); w.f(); }
      if (t < IMP) { let n = 0; while (n < N && docks[n] <= t + (IMP - .1 - docks[N - 1])) n++; const p = Math.round(n / N * 100); if (p !== pz) { pz = p; const l = $(".lade"); l.innerHTML = `BAUE MICH ZUSAMMEN <em>${p} %</em><i></i>`; l.style.setProperty("--p", p / 100); } }
      if (bild) try { bild.male(t, x, beat, ruhe); } catch (e) { bild = null; }
      if (!ab && t >= plan) schluss();
      if (ab && x >= 1) { fertig = true; if (bild) bild.weg(); box.remove(); return; }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    function schluss(uebersprungen) {
      if (ab) return; ab = true;
      box.classList.add("out"); [...box.querySelectorAll(".bt,.sys,.rail,.skip,.song")].forEach((e) => e.classList.add("weg"));
      if (musik) musik.aus(uebersprungen ? .5 : 2.6);
      const top = document.querySelector(".top, .view.active .topbar"); if (top) { top.classList.remove("bootin-top"); void top.offsetWidth; top.classList.add("bootin-top"); }
      // Die Oberfläche klappt in 3D auf, Teil für Teil. Die Kugel bleibt stehen: sie IST der Kern aus der Animation.
      const teile = [...document.querySelectorAll(document.body.classList.contains("jw-on") ? "#jbrett .jw, #typebar, .tabs" : ".pv.on > *, #typebar, .view.active > *, .tabs")]
        .filter((e) => e.offsetParent !== null && !e.matches(".topbar, .sph, .sphere-wrap") && !e.querySelector("canvas.sphere, #sphere-fokus")).slice(0, 14);
      teile.forEach((e, i) => { e.style.animationDelay = (.12 + i * .045) + "s"; e.classList.remove("bootin"); void e.offsetWidth; e.classList.add("bootin");
        setTimeout(() => { e.classList.remove("bootin"); e.style.animationDelay = ""; }, 1100 + i * 50); });
      if (!A) try { fetch("/api/boot_done", { method: "POST", body: JSON.stringify({ bad: box.querySelectorAll(".row.r").length }) }); } catch (e) {}
      setTimeout(() => { fertig = true; box.remove(); api.running = false; api.pending = false; }, 1300);
      removeEventListener("keydown", key);
    }
    const key = (e) => { if (e.key === "Escape" || e.key === " " || e.key === "Enter") schluss(true); };
    addEventListener("keydown", key); box.addEventListener("click", () => schluss(true));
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

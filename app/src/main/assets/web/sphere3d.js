// Echte 3D-Kugel für Jarvis: Leiterbahn-Netz auf mehreren Schalen, innerer Kern, Ringband, dreht sich, wabert und
// atmet mit der Stimme. WebGL mit Leucht-Effekt (Bloom). Gleiche Schnittstelle wie die alte 2D-Kugel:
//   new Sphere3D(canvas, seed);  s.state = "speaking"; s.level = 0..1; s.power = true/false; s.draw(dt)
(function () {
  function rnd(seed) { let s = seed % 2147483647 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  const D2R = Math.PI / 180;

  // ---------------- Geometrie --------------------------------------------------------------------------------
  // Jeder Punkt: x,y,z, Drehgeschwindigkeit, Helligkeit, Wabern
  function buildGeometry(seed) {
    const r = rnd(seed * 7919 + 13), V = [];
    const seg = (a, b, spin, br, wob) => { V.push(a[0], a[1], a[2], spin, br, wob, b[0], b[1], b[2], spin, br, wob); };
    const sph = (lat, lon, rad) => {
      const la = lat * D2R, lo = lon * D2R;
      return [Math.cos(la) * Math.sin(lo) * rad, Math.sin(la) * rad, Math.cos(la) * Math.cos(lo) * rad];
    };
    // Leiterbahn: Zufallsweg in 45°-Schritten auf einer Kugelschale, mit kleinen Zickzacks und Abzweigen
    const DIRS = [[0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1]];
    function trace(lat, lon, rad, steps, stepDeg, latMin, latMax, spin, br, wob, preferLon) {
      let d = preferLon ? (r() < .5 ? 0 : 4) : (r() * 8) | 0;
      const wig = r() < .55 ? stepDeg * (.18 + r() * .2) : 0; let flip = 1;
      let p = sph(lat, lon, rad);
      for (let i = 0; i < steps; i++) {
        const t = r();
        if (t < .18) d = (d + (r() < .5 ? 1 : 7)) % 8;
        else if (t < .26) d = (d + (r() < .5 ? 2 : 6)) % 8;
        if (preferLon && t > .9) d = r() < .5 ? 0 : 4;
        const s = stepDeg * (r() < .25 ? .45 : 1);
        let nl = lat + DIRS[d][0] * s, nlon = lon + DIRS[d][1] * s / Math.max(.35, Math.cos(lat * D2R));
        if (nl > latMax || nl < latMin) { d = (d + 4) % 8; continue; }
        const q = sph(nl, nlon, rad);
        if (wig) {   // feines Zickzack wie bei Leiterbahnen
          flip = -flip; const ml = (lat + nl) / 2 + DIRS[d][1] * wig * flip, mo = (lon + nlon) / 2 - DIRS[d][0] * wig * flip;
          const m = sph(ml, mo, rad); seg(p, m, spin, br, wob); seg(m, q, spin, br, wob);
        } else seg(p, q, spin, br, wob);
        p = q; lat = nl; lon = nlon;
        if (r() < .04 && steps - i > 6) trace(lat, lon, rad, (steps - i) >> 1, stepDeg, latMin, latMax, spin, br * .8, wob, preferLon);
      }
      // kleines Endstück (wie ein Lötpunkt)
      const a = sph(lat + .6, lon, rad), b = sph(lat - .6, lon, rad), c = sph(lat, lon + .6, rad), e = sph(lat, lon - .6, rad);
      seg(a, c, spin, br * 1.3, wob); seg(c, b, spin, br * 1.3, wob); seg(b, e, spin, br * 1.3, wob); seg(e, a, spin, br * 1.3, wob);
    }
    const asinLat = () => Math.asin(r() * 2 - 1) / D2R;
    // 1) Hauptschale – dichtes Netz
    for (let k = 0; k < 520; k++) trace(asinLat() * .9, r() * 360, .9 + r() * .05, 8 + (r() * 26 | 0), 1.4, -78, 78, .22, .55 + r() * .35, 1, false);
    // 2) Zweite, leicht größere Schale, gegenläufig, dünner
    for (let k = 0; k < 160; k++) trace(asinLat(), r() * 360, 1.0 + r() * .03, 6 + (r() * 18 | 0), 1.8, -80, 80, -.12, .35 + r() * .25, 1.4, false);
    // 3) Bruchstückhafte Kappen oben und unten (äußere Bänder)
    for (let k = 0; k < 140; k++) {
      const top = r() < .5, la = (top ? 1 : -1) * (58 + r() * 14);
      trace(la, r() * 360, 1.1 + r() * .06, 10 + (r() * 22 | 0), 1.7, top ? 52 : -76, top ? 76 : -52, .3, .5 + r() * .4, 1.6, true);
    }
    // 4) Innerer Kern: kleine, dichte Kugel, dreht sich schneller – das ist sein Gehirn, deshalb in der Akzentfarbe
    //    (negatives Wabern = Akzent-Markierung für den Shader)
    for (let k = 0; k < 260; k++) trace(asinLat(), r() * 360, .38 + r() * .1, 6 + (r() * 14 | 0), 3.2, -88, 88, .7, .7 + r() * .3, -.6, false);
    // Kern-Breitenkreise (konzentrische Ringe)
    for (let k = 0; k < 14; k++) {
      const rad = .3 + k * .018, la = -60 + k * 9;
      let prev = null;
      for (let lo = 0; lo <= 360; lo += 6) { const q = sph(la, lo, rad); if (prev && r() > .15) seg(prev, q, .9, .55, -.5); prev = q; }
    }
    // 5) Äquator-Ringband: viele parallele Linien, leicht gekippt, eigene Drehung
    const tilt = 8 * D2R;
    for (let k = 0; k < 46; k++) {
      const rad = 1.03 + r() * .2, la0 = (r() - .5) * 5, a0 = r() * 360, len = 60 + r() * 280;
      let prev = null;
      for (let a = a0; a < a0 + len; a += 2.5) {
        let [x, y, z] = sph(la0 + Math.sin(a * .2 + k) * .6, a, rad);
        const y2 = y * Math.cos(tilt) - x * Math.sin(tilt), x2 = x * Math.cos(tilt) + y * Math.sin(tilt);
        const q = [x2, y2, z];
        if (prev && r() > .06) seg(prev, q, .45, .7 + r() * .4, k % 3 === 0 ? -2 : 2); prev = q;   // jede dritte Linie im Akzent
      }
    }
    // 6) Diagonaler Lichtstrahl durch den Kern
    const bdir = [Math.sin(-28 * D2R), Math.cos(-28 * D2R), .25];
    for (let k = 0; k < 7; k++) {
      const o = (r() - .5) * .03, len = .75 + r() * .2;
      seg([-bdir[0] * len + o, -bdir[1] * len, -bdir[2] * len], [bdir[0] * len + o, bdir[1] * len + o, bdir[2] * len], .05, 1.6, -.2);
    }
    return new Float32Array(V);
  }

  // Schneller Start (27.12.): alle Kugeln teilen sich EIN Netz – einmal gerechnet statt für jede Seite neu.
  let NETZ = null;
  const geometrie = () => NETZ || (NETZ = buildGeometry(3));

  // ---------------- Shader -----------------------------------------------------------------------------------
  const VS_LINES = `
  attribute vec3 aPos; attribute vec3 aP;   // aP: Drehung, Helligkeit, Wabern
  uniform float uT, uLevel, uAspect, uBreath, uTiltX;
  varying float vB; varying float vA; varying float vX;   // vX: links Rosa, rechts Türkis (wie Lumis Haare). vA: 1 = Akzentfarbe (Kern, Lichtstrahl, Teil des Ringbands)
  // weiches 3D-Rauschen (billig)
  float n3(vec3 p){ return sin(p.x*2.1+uT*1.3)*sin(p.y*2.7-uT*1.1)*sin(p.z*2.3+uT*.9); }
  void main(){
    float a = uT * aP.x;
    vec3 p = aPos;
    p = vec3(p.x*cos(a)+p.z*sin(a), p.y, -p.x*sin(a)+p.z*cos(a));
    float w = n3(p*1.7) * (0.035 + uLevel*0.09) * abs(aP.z);       // Wabern
    w += sin(length(aPos)*14.0 - uT*3.0) * 0.012 * abs(aP.z);         // Welle, die nach außen läuft
    p *= (1.0 + w) * uBreath;
    float c = cos(uTiltX), s = sin(uTiltX);
    p = vec3(p.x, p.y*c - p.z*s, p.y*s + p.z*c);
    float zc = 3.2 - p.z;                                              // Kamera
    gl_Position = vec4(p.x*1.88/zc/uAspect, p.y*1.88/zc, 0.0, 1.0);
    float depth = clamp((p.z + 1.25) / 2.5, 0.0, 1.0);
    vB = aP.y * (0.12 + 0.88*pow(depth, 1.6));
    vA = step(aP.z, -0.0001);
    vX = smoothstep(-0.22, 0.22, p.x);
  }`;
  const FS_LINES = `precision mediump float; varying float vB; varying float vA; varying float vX; uniform vec3 uCol, uCol2, uCol3;
  void main(){ gl_FragColor = vec4(mix(mix(uCol, uCol3, vX), uCol2, vA) * vB, 1.0); }`;
  const VS_QUAD = `attribute vec2 aQ; varying vec2 vUv; void main(){ vUv = aQ*.5+.5; gl_Position = vec4(aQ,0.,1.); }`;
  const FS_COPY = `precision mediump float; varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uPx;
  void main(){ vec4 c = texture2D(uTex,vUv+uPx*vec2(-1.,-1.))+texture2D(uTex,vUv+uPx*vec2(1.,-1.))+texture2D(uTex,vUv+uPx*vec2(-1.,1.))+texture2D(uTex,vUv+uPx*vec2(1.,1.)); gl_FragColor = c*.25; }`;
  const FS_BLUR = `precision mediump float; varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uDir;
  void main(){ vec4 c = texture2D(uTex,vUv)*.227;
    c += (texture2D(uTex,vUv+uDir*1.38)+texture2D(uTex,vUv-uDir*1.38))*.316;
    c += (texture2D(uTex,vUv+uDir*3.23)+texture2D(uTex,vUv-uDir*3.23))*.070; gl_FragColor = c; }`;
  const FS_COMP = `precision mediump float; varying vec2 vUv; uniform sampler2D uBase, uBloom; uniform float uAspect, uCore, uT;
  uniform vec3 uCol, uHot;
  void main(){
    vec3 c = texture2D(uBase,vUv).rgb + texture2D(uBloom,vUv).rgb*1.2;
    vec2 d = (vUv-.5)*vec2(uAspect,1.);
    float r = length(d);
    float core = exp(-r*r*78.0) * uCore + exp(-r*r*13.0) * uCore * .16;         // leuchtender Kern (enger gefasst)
    float halo = exp(-r*r*4.2) * .055 * uCore;
    c += uHot * core + uCol * halo;
    c = 1.0 - exp(-c*1.05);                                                      // weiches Abregeln
    float edge = 1.0 - smoothstep(0.40, 0.52, r);                                // zum Rand hin sauber auf Null
    c *= edge;
    float a = clamp(max(c.r, max(c.g, c.b)) * 1.15, 0.0, 1.0) * edge;
    gl_FragColor = vec4(c, a);
  }`;

  function sh(gl, type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
  function prog(gl, vs, fs) { const p = gl.createProgram(); gl.attachShader(p, sh(gl, gl.VERTEX_SHADER, vs));
    gl.attachShader(p, sh(gl, gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(p, i).name; u[nm] = gl.getUniformLocation(p, nm); }
    return { p, u }; }
  function fbo(gl, w, h) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR));
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { f, t, w, h }; }

  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  // Vector-Farbschema (siehe VectorColors weiter unten): Hauptfarbe der Kugel ist Teal/Petrol statt des alten Golds.
  function hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; }
  const GOLD = hex2rgb("#F0428C"), TUERKIS = hex2rgb("#1FB9C6"), HOT = hex2rgb("#FFB3D3"), GREY = [0.3, 0.37, 0.37], GREY_HOT = [0.42, 0.5, 0.48];
  // Akzentfarbe (Einstellungen -> Anzeige -> Akzentfarbe). Umstellen über window.VectorAccent.set("#C45CFF").
  const ACCENTS = { orchidee: "#C45CFF", violett: "#8B5CF6", magenta: "#FF4D9D" };
  const ACC_KEY = "vector_akzent";
  let ACC_HEX = ACCENTS.orchidee;
  try { const v = localStorage.getItem(ACC_KEY); if (v && /^#[0-9a-f]{6}$/i.test(v)) ACC_HEX = v; } catch (e) {}
  let ACC = hex2rgb(ACC_HEX);
  const ACC_GREY = [0.34, 0.3, 0.4];

  // Kommt das Gerät nicht hinterher, wird die Kugel etwas gröber gerechnet statt zu ruckeln.
  let guete = 1, taktS = 0, taktN = 0;
  function takt(ms) {   // Abstand zwischen zwei Bildern
    if (ms > 200) return;
    taktS += ms; if (++taktN < 90) return;
    if (taktS / taktN > 23 && guete > .55) guete *= .82;
    taktS = taktN = 0;
  }

  class Sphere3D {
    constructor(canvas, seed) {
      this.c = canvas; this.t = Math.random() * 20; this.level = 0; this.state = "idle"; this.power = true;
      this.pw = 1; this.speed = 1;
      if (!this.kontext(canvas)) throw new Error("kein WebGL");
      try { this.bauen(); } catch (e) { if (!this.gl.isContextLost()) throw e; this.verloren(); }
    }
    /** Grafik-Verbindung holen. Bricht sie später ab (Android räumt sie weg, Grafiktreiber stürzt ab), kommt die Kugel von selbst zurück. */
    kontext(canvas) {
      const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: false, powerPreference: "high-performance" });
      if (!gl) return false;
      this.c = canvas; this.gl = gl;
      canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); if (this.c === canvas) this.verloren(); });
      canvas.addEventListener("webglcontextrestored", () => { if (this.c === canvas) this.zurueck(); });
      return true;
    }
    verloren() { this.weg = performance.now(); this.c.style.visibility = "hidden"; }   // sonst zeigt Android dort ein weißes Feld
    zurueck() { try { this.bauen(); this.weg = 0; this.c.style.visibility = ""; } catch (e) { this.weg = performance.now(); } }
    /** Kommt die alte Fläche nicht wieder: eine frische einsetzen. Geht 3D gar nicht mehr, übernimmt die flache Kugel. */
    neueFlaeche() {
      this.weg = performance.now(); this.versuche = (this.versuche || 0) + 1;
      const alt = this.c, neu = alt.cloneNode(false); neu.style.visibility = ""; alt.replaceWith(neu);
      if (this.kontext(neu)) { if (this.gl.isContextLost()) this.verloren(); else this.zurueck(); return; }
      this.c = neu;
      const flach = window.JarvisGfx && window.JarvisGfx.Sphere;
      if (this.versuche >= 3 && flach) { this.ersatz = new flach(neu, 3); this.weg = 0; }
    }
    bauen() {
      const gl = this.gl;
      this.pl = prog(gl, VS_LINES, FS_LINES); this.pc = prog(gl, VS_QUAD, FS_COPY);
      this.pb = prog(gl, VS_QUAD, FS_BLUR); this.pk = prog(gl, VS_QUAD, FS_COMP);
      const geo = geometrie(); this.n = geo.length / 6;
      this.vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.vb); gl.bufferData(gl.ARRAY_BUFFER, geo, gl.STATIC_DRAW);
      this.qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.qb);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      this.W = 0; this.fA = this.fB = this.fC = null;
    }
    resize() {
      const dpr = Math.min(2, window.devicePixelRatio || 1) * guete;
      const w = Math.round(this.c.clientWidth * dpr), h = Math.round(this.c.clientHeight * dpr);
      if (!w || !h) return false;
      if (w !== this.W || h !== this.H) {
        this.c.width = this.W = w; this.c.height = this.H = h; const gl = this.gl;
        for (const f of [this.fA, this.fB, this.fC]) if (f) { gl.deleteFramebuffer(f.f); gl.deleteTexture(f.t); }   // sonst sammelt sich Grafikspeicher an
        this.fA = fbo(gl, w, h);
        const bw = Math.max(1, w >> 2), bh = Math.max(1, h >> 2);
        this.fB = fbo(gl, bw, bh); this.fC = fbo(gl, bw, bh);
      }
      return true;
    }
    quad(P) { const gl = this.gl, l = gl.getAttribLocation(P.p, "aQ");
      gl.bindBuffer(gl.ARRAY_BUFFER, this.qb); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disableVertexAttribArray(l); }
    draw(dt) {
      if (this.ersatz) { this.ersatz.state = this.state; this.ersatz.level = this.level; this.t += dt; this.ersatz.draw(dt); return; }
      if (this.weg) { this.t += dt; if (performance.now() - this.weg > 2500) this.neueFlaeche(); return; }
      if (!this.resize()) return;
      const gl = this.gl, W = this.W, H = this.H, asp = W / H;
      // Zustand weich überblenden
      this.pw += ((this.power ? 1 : 0) - this.pw) * Math.min(1, dt * 3);
      const tgt = !this.power ? .25 : this.state === "speaking" ? 2.0 : this.state === "listening" ? 1.5 : this.state === "thinking" ? 2.6 : 1;
      this.speed += (tgt - this.speed) * Math.min(1, dt * 2);
      this.t += dt * this.speed;
      const lv = this.level * this.pw;
      const breath = (1 + .03 * Math.sin(this.t * 1.5) + lv * .08) * (.92 + .08 * this.pw);
      const col = mix(GREY, GOLD, this.pw), hot = mix(GREY_HOT, HOT, this.pw);
      const col2 = mix(ACC_GREY, ACC, this.pw), col3 = mix(GREY, TUERKIS, this.pw);
      const coreHot = mix(hot, mix(ACC, [1, 1, 1], .35), .6);   // Kernleuchten nimmt die Akzentfarbe auf
      const bright = .62 + .38 * this.pw;

      // 1) Linien in Textur A
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.fA.f); gl.viewport(0, 0, W, H);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      const L = this.pl; gl.useProgram(L.p);
      gl.uniform1f(L.u.uT, this.t); gl.uniform1f(L.u.uLevel, lv); gl.uniform1f(L.u.uAspect, asp);
      gl.uniform1f(L.u.uBreath, breath); gl.uniform1f(L.u.uTiltX, .32 + .08 * Math.sin(this.t * .37));
      gl.uniform3fv(L.u.uCol, col.map((v) => v * bright * (.85 + lv * .5)));
      gl.uniform3fv(L.u.uCol3, col3.map((v) => v * bright * (.85 + lv * .5)));
      gl.uniform3fv(L.u.uCol2, col2.map((v) => v * bright * (.95 + lv * .6)));
      gl.bindBuffer(gl.ARRAY_BUFFER, this.vb);
      const a0 = gl.getAttribLocation(L.p, "aPos"), a1 = gl.getAttribLocation(L.p, "aP");
      gl.enableVertexAttribArray(a0); gl.enableVertexAttribArray(a1);
      gl.vertexAttribPointer(a0, 3, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(a1, 3, gl.FLOAT, false, 24, 12);
      gl.drawArrays(gl.LINES, 0, this.n);
      gl.disableVertexAttribArray(a0); gl.disableVertexAttribArray(a1);
      gl.disable(gl.BLEND);

      // 2) Verkleinern + weichzeichnen (Leuchten)
      gl.useProgram(this.pc.p); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fB.f); gl.viewport(0, 0, this.fB.w, this.fB.h);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.fA.t);
      gl.uniform1i(this.pc.u.uTex, 0); gl.uniform2f(this.pc.u.uPx, 1.5 / W, 1.5 / H); this.quad(this.pc);
      gl.useProgram(this.pb.p); gl.uniform1i(this.pb.u.uTex, 0);
      for (let i = 0; i < 2; i++) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.fC.f); gl.bindTexture(gl.TEXTURE_2D, this.fB.t);
        gl.uniform2f(this.pb.u.uDir, (1 + i) / this.fB.w, 0); this.quad(this.pb);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.fB.f); gl.bindTexture(gl.TEXTURE_2D, this.fC.t);
        gl.uniform2f(this.pb.u.uDir, 0, (1 + i) / this.fB.h); this.quad(this.pb);
      }

      // 3) Zusammensetzen auf den Bildschirm
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      const K = this.pk; gl.useProgram(K.p);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.fA.t); gl.uniform1i(K.u.uBase, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.fB.t); gl.uniform1i(K.u.uBloom, 1);
      gl.uniform1f(K.u.uAspect, asp); gl.uniform1f(K.u.uT, this.t);
      const pulse = .34 + .08 * Math.sin(this.t * 2.2) + lv * .5;   // gedämpft: er war vorher überbelichtet
      gl.uniform1f(K.u.uCore, pulse * (.15 + .85 * this.pw));
      gl.uniform3fv(K.u.uCol, col); gl.uniform3fv(K.u.uHot, coreHot);
      this.quad(K);
      gl.activeTexture(gl.TEXTURE0);
    }
  }
  Sphere3D.netz = geometrie;   // die Start-Animation webt genau dieses Netz zusammen
  Sphere3D.akzent = () => ACC;
  Sphere3D.takt = takt;
  window.Sphere3D = Sphere3D;

  /** Akzentfarbe in die CSS-Variablen schreiben: Grundton, helle Variante und ein RGB-Tripel zum Leuchten. */
  function akzentVars(h) {
    const n = parseInt(h.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const hell = (v) => Math.round(v + (255 - v) * 0.34);
    const st = document.documentElement.style;
    st.setProperty("--akzent", h);
    st.setProperty("--akzent-l", "#" + [hell(r), hell(g), hell(b)].map((v) => v.toString(16).padStart(2, "0")).join(""));
    st.setProperty("--akzent-rgb", r + "," + g + "," + b);
  }

  window.VectorAccent = {
    names: Object.keys(ACCENTS), hexOf: (n) => ACCENTS[n] || n,
    get: () => ACC_HEX,
    set(v) { const h = ACCENTS[v] || v; if (!/^#[0-9a-f]{6}$/i.test(h)) return ACC_HEX;
             ACC_HEX = h; ACC = hex2rgb(h);
             try { localStorage.setItem(ACC_KEY, h); } catch (e) {}
             akzentVars(h); VectorColors.akzent = h;
             try { if (window.VectorAccent && window.VectorAccent.onSave) window.VectorAccent.onSave(h); } catch (e) {}
             return ACC_HEX; },
  };

  // ---------------- Vector-Bausteine ---------------------------------------------------------------------------
  // Gemeinsames Farbschema fürs ganze HUD (Boot, HUD-Kugel, Kacheln, Alarme, Login). Eine Stelle für alle Hex-Werte.
  const VectorColors = {
    tealLight: "#FFB3D3", tealMid: "#F0428C", tealDark: "#5B1A5E", tealDarkest: "#24103F",   // Namen geblieben, Farben von Lumi. Hauptfarbe: Hochfahren, Ring, Core
    blueLight: "#8CEAF2", blueMid: "#1FB9C6", blueDark: "#0C5C66",                           // Akzent: Datenkacheln, zweiter Ring
    alarm: "#EF9F27",                                                                         // Alarme/wichtige Hinweise
  };

  // Kleine, wiederverwendbare Bausteine-Sammlung für Ring-/Kachel-Effekte, die überall im HUD aufgerufen werden
  // können (Boot nutzt Sphere3D+bootfx.js direkt, der Rest läuft hier als leichte DOM/CSS-Overlays):
  //   VectorFX.playThinkingPulse() / .stop()   – dezenter Puls, während Jarvis/Vector verarbeitet
  //   VectorFX.flyInDataTile(wert, einheit, opts) – Zahl+Einheit fliegt als Kachel rein (z. B. Wetter, Tankstand)
  //   VectorFX.playAlertPulse(opts)            – kurzer Ring-Puls in der Alarmfarbe
  //   VectorFX.playLoginWaitRing(opts)         – "wartet auf Bestätigung"-Ring für den Login
  //   VectorFX.vectorRing(opts)                – der gemeinsame Baustein, auf dem alle vier oben aufbauen
  const VectorFX = (function () {
    let styleEl = null;
    function ensureCss() {
      if (styleEl) return;
      styleEl = document.createElement("style");
      styleEl.textContent = `
      .vfx-wrap{position:fixed;z-index:9000;pointer-events:none;transform:translate(-50%,-50%)}
      .vfx-ring{position:absolute;left:50%;top:50%;border-radius:50%;box-sizing:border-box;transform:translate(-50%,-50%) scale(.6);opacity:0}
      .vfx-wrap.vfx-pulse .vfx-ring{animation:vfxPulse var(--vd,1.6s) ease-in-out infinite}
      .vfx-wrap.vfx-sweep .vfx-ring{animation:vfxSweep var(--vd,1.4s) linear infinite}
      .vfx-wrap.vfx-once .vfx-ring{animation:vfxOnce var(--vd,.9s) cubic-bezier(.2,.9,.3,1) forwards}
      @keyframes vfxPulse{0%{transform:translate(-50%,-50%) scale(.62);opacity:.9}70%{transform:translate(-50%,-50%) scale(1.18);opacity:0}100%{transform:translate(-50%,-50%) scale(1.18);opacity:0}}
      @keyframes vfxSweep{0%{transform:translate(-50%,-50%) scale(1) rotate(0deg)}100%{transform:translate(-50%,-50%) scale(1) rotate(360deg)}}
      @keyframes vfxOnce{0%{transform:translate(-50%,-50%) scale(.3);opacity:0}30%{opacity:1}100%{transform:translate(-50%,-50%) scale(1);opacity:0}}
      .vfx-tile{position:fixed;z-index:9000;padding:10px 20px;border-radius:14px;text-align:center;font-family:"Segoe UI",system-ui,sans-serif;
        pointer-events:none;opacity:0;transform:translate(-50%,8px) scale(.85);filter:blur(2px);
        transition:opacity .35s ease,transform .4s cubic-bezier(.2,1.4,.4,1),filter .35s ease;
        background:rgba(20,11,38,.72);border:1px solid rgba(140,234,242,.45);box-shadow:0 0 22px rgba(31,185,198,.35)}
      .vfx-tile.v{opacity:1;transform:translate(-50%,0) scale(1);filter:none}
      .vfx-tile.out{opacity:0;transform:translate(-50%,-10px) scale(.92);filter:blur(2px)}
      .vfx-tile b{display:block;font-size:26px;font-weight:700;color:${VectorColors.blueLight};text-shadow:0 0 14px ${VectorColors.blueMid}}
      .vfx-tile small{display:block;margin-top:2px;font-size:11px;letter-spacing:.18em;color:${VectorColors.blueLight};opacity:.8}`;
      document.head.appendChild(styleEl);
    }
    function center() {
      for (const sel of ["#f-sph", "#sphere-fokus", ".pv.on .sph", ".view.active .sphere-wrap"]) {
        const s = document.querySelector(sel);
        if (s) { const r = s.getBoundingClientRect(); if (r.width > 20) return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 }; }
      }
      return { x: innerWidth / 2, y: innerHeight * .42, r: Math.min(innerWidth, innerHeight) * .22 };
    }

    // Der gemeinsame Baustein: ein oder mehrere Ringe, die pulsieren/rotieren/einmal aufblitzen, in frei wählbarer
    // Farbe und Größe. Alle anderen Bausteine (Denkt-nach, Alarm, Login) sind nur vorbelegte Aufrufe hiervon.
    function vectorRing(opts) {
      opts = Object.assign({
        color: VectorColors.tealMid, x: null, y: null, size: null, thickness: 3,
        mode: "pulse",      // "pulse" (dezenter Dauer-Puls), "sweep" (drehender Ring), "once" (einmaliger Blitz)
        rings: 2, speed: 1.6, hold: 0, label: "",
      }, opts || {});
      ensureCss();
      const c = center();
      const size = opts.size || c.r * 1.9;
      const x = opts.x != null ? opts.x : c.x, y = opts.y != null ? opts.y : c.y;
      const wrap = document.createElement("div");
      wrap.className = "vfx-wrap vfx-" + opts.mode;
      wrap.style.left = x + "px"; wrap.style.top = y + "px"; wrap.style.width = size + "px"; wrap.style.height = size + "px";
      wrap.style.setProperty("--vd", opts.speed + "s");
      let html = "";
      for (let i = 0; i < opts.rings; i++) {
        const grow = 1 - i * .16, delay = (opts.mode === "pulse") ? (i * opts.speed / opts.rings) : 0;
        html += `<div class="vfx-ring" style="width:${Math.round(size * grow)}px;height:${Math.round(size * grow)}px;` +
          `border:${opts.thickness}px solid ${opts.color};box-shadow:0 0 ${18 + i * 6}px ${opts.color};animation-delay:${delay}s"></div>`;
      }
      wrap.innerHTML = html;
      document.body.appendChild(wrap);
      const ctrl = { el: wrap, stop() { wrap.remove(); } };
      if (opts.hold > 0) setTimeout(() => ctrl.stop(), opts.hold);
      return ctrl;
    }

    // 2) "Denkt nach" – dezenter Puls in der Teal-Hauptfarbe, solange Jarvis/Vector noch verarbeitet.
    let thinking = null;
    function playThinkingPulse(opts) {
      stopThinkingPulse();
      thinking = vectorRing(Object.assign({ color: VectorColors.tealMid, mode: "pulse", rings: 2, thickness: 2, speed: 1.7 }, opts));
      return thinking;
    }
    function stopThinkingPulse() { if (thinking) { thinking.stop(); thinking = null; } }

    // 3) Zahlen-Antwort-Kachel – fliegt mit Zahl + Einheit in Blau-Akzentfarbe rein, z. B. flyInDataTile(17, "°C")
    function flyInDataTile(value, unit, opts) {
      ensureCss();
      opts = Object.assign({ x: innerWidth / 2, y: innerHeight * .18, hold: 2200, label: "" }, opts || {});
      const el = document.createElement("div"); el.className = "vfx-tile";
      el.style.left = opts.x + "px"; el.style.top = opts.y + "px";
      el.innerHTML = `<b>${value}${unit ? " " + unit : ""}</b>${opts.label ? `<small>${opts.label}</small>` : ""}`;
      document.body.appendChild(el);
      requestAnimationFrame(() => el.classList.add("v"));
      setTimeout(() => { el.classList.remove("v"); el.classList.add("out"); setTimeout(() => el.remove(), 400); }, opts.hold);
      return el;
    }

    // 4) Alarm-Puls – kurzer, deutlich abweichender Ring-Puls in der Signalfarbe (Amber)
    function playAlertPulse(opts) {
      return vectorRing(Object.assign({ color: VectorColors.alarm, mode: "once", rings: 3, thickness: 4, speed: .55, hold: 1700 }, opts));
    }

    // 5) Login-Bestätigungs-Ring – "wartet auf Bestätigung" für den (separat gebauten) OAuth-Login
    function playLoginWaitRing(opts) {
      return vectorRing(Object.assign({ color: VectorColors.blueMid, mode: "sweep", rings: 1, thickness: 3, speed: 2.2, size: 120 }, opts));
    }

    return { vectorRing, playThinkingPulse, stopThinkingPulse, flyInDataTile, playAlertPulse, playLoginWaitRing };
  })();

  try { akzentVars(ACC_HEX); } catch (e) {}
  VectorColors.akzent = ACC_HEX;
  window.VectorColors = VectorColors;
  window.VectorFX = VectorFX;
})();

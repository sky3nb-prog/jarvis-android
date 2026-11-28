// Zweiter Hintergrund: Datenbahnen. Statt eines gewachsenen Strangs laufen Lichtbahnen aus allen
// Richtungen auf Vector zu – alles, was er weiß, fließt sichtbar in die Kugel. Redet er, wird es mehr
// und schneller; ist er aus, bleibt es grau stehen.
// Gleiche Schnittstelle wie Strand, damit hud.js einfach das eine gegen das andere tauschen kann:
//   const b = new Bahnen(canvas, pages, opts); b.offset = seite; b.level = 0..1; b.power = true/false;
//   b.target = () => ({x, y, r});  b.reach("musik");  b.draw(dt)
(function () {
  function rnd(seed) { let s = seed || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

  class Bahnen {
    constructor(canvas, pages, opts) {
      this.opts = opts || {};
      this.c = canvas; this.g = canvas.getContext("2d");
      this.pages = pages || 4;
      this.offset = 0; this.level = 0; this.power = true; this.pw = 1; this.t = 0; this.W = 0;
      this.target = null;
      this.pakete = []; this.rufe = []; this.bahnen = []; this.arme = []; this._armZeit = 4 + Math.random() * 6;
    }

    /** Vector greift nach einer Quelle: ein beschriftetes Paket kommt auf der nächsten Bahn herein. */
    reach(kind) {
      const LBL = { videos: "VIDEOS", musik: "MUSIK", web: "WEB", kalender: "KALENDER", lage: "LAGE", wetter: "WETTER" };
      this.rufe.push({ kind, label: LBL[kind] || String(kind).toUpperCase(), t: 0, bahn: (Math.random() * this.bahnen.length) | 0 });
    }

    /** Bahnen einmal anlegen: Startpunkte über das ganze Panorama verteilt, Ziel ist die Kugel. */
    _bauen(W, H) {
      const r = rnd(20260101), n = Math.max(10, Math.round(W / 150));
      this.bahnen = [];
      for (let i = 0; i < n; i++) {
        const seite = i % 2 ? 1 : -1;                       // von links oder von rechts herein
        this.bahnen.push({
          px: (r() * (this.pages + .6) - .3),               // Startseite im Panorama
          py: .08 + r() * .84,                              // Starthöhe
          seite,
          bogen: (.25 + r() * .75) * seite,                 // wie stark die Bahn schwingt
          dicke: .6 + r() * 1.5,
          tempo: .22 + r() * .4,
          phase: r(),
          knoten: Array.from({ length: 4 + ((r() * 4) | 0) }, () => ({ t: .06 + r() * .9, gr: .8 + r() * 1.6,
            ph: r() * 6.3, v: (r() < .5 ? -1 : 1) * (.006 + r() * .022) })),
        });
      }
      this.W = W; this.H = H;
    }

    /** Punkt auf einer Bahn: quadratische Kurve vom Rand zur Kugel. */
    _punkt(b, t, W, H, T) {
      const sx = (b.px - this.offset) * W, sy = b.py * H;
      const zx = T.x - Math.cos(0) * 0, zy = T.y;
      const mx = (sx + zx) / 2 - (zy - sy) * b.bogen * .5;
      const my = (sy + zy) / 2 + (zx - sx) * b.bogen * .5;
      const u = 1 - t;
      return [u * u * sx + 2 * u * t * mx + t * t * zx,
              u * u * sy + 2 * u * t * my + t * t * zy];
    }

    draw(dt) {
      const cv = this.c, d = Math.min(2, devicePixelRatio || 1);
      const W = cv.clientWidth, H = cv.clientHeight;
      if (cv.width !== W * d || cv.height !== H * d) { cv.width = W * d; cv.height = H * d; }
      const g = this.g;
      g.setTransform(d, 0, 0, d, 0, 0);
      g.clearRect(0, 0, W, H);
      if (this.W !== W || this.H !== H || !this.bahnen.length) this._bauen(W, H);

      this.t += dt;
      this.pw += ((this.power ? 1 : 0) - this.pw) * Math.min(1, dt * 3);
      const T = (this.target && this.target()) || { x: W / 2, y: H * .42, r: Math.min(W, H) * .2 };
      const busy = this.level, warm = this.pw;

      const akz = (getComputedStyle(document.documentElement).getPropertyValue("--akzent") || "#C45CFF").trim();
      const grund = warm > .5 ? "159,225,203" : "165,175,185";

      // 1) Die Bahnen selbst
      g.lineCap = "round";
      for (const b of this.bahnen) {
        const sx = (b.px - this.offset) * W;
        if (sx < -W * .8 || sx > W * 1.8) continue;
        g.beginPath();
        const N = 26;
        for (let i = 0; i <= N; i++) {
          const p = this._punkt(b, i / N, W, H, T);
          i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]);
        }
        const [ex, ey] = this._punkt(b, 1, W, H, T);
        const grad = g.createLinearGradient(sx, b.py * H, ex, ey);
        grad.addColorStop(0, `rgba(${grund},0)`);
        grad.addColorStop(.5, `rgba(${grund},${(.10 + .14 * warm).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${grund},${(.26 + .30 * warm).toFixed(3)})`);
        g.strokeStyle = grad; g.lineWidth = b.dicke; g.stroke();
      }

      // 1b) Leuchtende Knotenpunkte auf den Bahnen – atmen langsam
      g.globalCompositeOperation = "lighter";
      for (const b of this.bahnen) {
        const sx = (b.px - this.offset) * W;
        if (sx < -W * .8 || sx > W * 1.8) continue;
        for (const k of b.knoten) {
          k.t += k.v * dt * (.5 + warm);            // die Punkte wandern langsam die Bahn entlang
          if (k.t > .97) k.t = .04; else if (k.t < .03) k.t = .96;
          const [x, y] = this._punkt(b, k.t, W, H, T);
          const puls = .55 + .45 * Math.sin(this.t * 1.1 + k.ph);
          const a2 = (.18 + .3 * k.t) * warm * puls;
          const rr = k.gr * (1.6 + .5 * puls);
          const gl = g.createRadialGradient(x, y, 0, x, y, rr * 5);
          gl.addColorStop(0, `rgba(${grund},${(a2 * .9).toFixed(3)})`);
          gl.addColorStop(1, `rgba(${grund},0)`);
          g.fillStyle = gl; g.beginPath(); g.arc(x, y, rr * 5, 0, 7); g.fill();
          g.fillStyle = `rgba(${grund},${Math.min(1, a2 * 2.4).toFixed(3)})`;
          g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill();
        }
      }
      g.globalCompositeOperation = "source-over";

      // 2) Pakete darauf – mehr und schneller, wenn er arbeitet
      const rate = this.power ? (7 + busy * 26) : 0;
      this._soll = (this._soll || 0) + dt * rate;
      while (this._soll >= 1) {
        this._soll -= 1;
        const b = this.bahnen[(Math.random() * this.bahnen.length) | 0];
        if (b) this.pakete.push({ b, t: 0, v: b.tempo * (.7 + Math.random() * .8) * (1 + busy), hell: .5 + Math.random() * .5 });
      }
      g.globalCompositeOperation = "lighter";
      for (let i = this.pakete.length - 1; i >= 0; i--) {
        const p = this.pakete[i];
        p.t += dt * p.v * (.5 + warm * 1.1);
        if (p.t >= 1) { this.pakete.splice(i, 1); continue; }
        const [x, y] = this._punkt(p.b, p.t, W, H, T);
        const [x0, y0] = this._punkt(p.b, Math.max(0, p.t - .06), W, H, T);
        const nah = Math.min(1, p.t * 1.4);
        const a = p.hell * warm * (.45 + .55 * nah) * 1.5;
        const gr = g.createLinearGradient(x0, y0, x, y);
        gr.addColorStop(0, `rgba(${grund},0)`);
        gr.addColorStop(1, `rgba(${grund},${a.toFixed(3)})`);
        g.strokeStyle = gr; g.lineWidth = 1.4 + p.hell * 1.6;
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke();
        g.fillStyle = `rgba(${grund},${(a * .9).toFixed(3)})`;
        g.beginPath(); g.arc(x, y, 1.1 + p.hell, 0, 7); g.fill();
      }

      // 3) Ab und zu wächst irgendwo ein Arm heraus, tastet sich zur Kugel und verblasst wieder
      this._armZeit -= dt * (this.power ? 1 : 0);
      if (this._armZeit <= 0) {
        this._armZeit = 5 + Math.random() * 11;
        const b0 = this.bahnen[(Math.random() * this.bahnen.length) | 0];
        if (b0) this.arme.push({ b: b0, t: 0, len: .18 + Math.random() * .3, ab: Math.random() * .5,
                                 seed: Math.random() * 10, dauer: 3.5 + Math.random() * 3 });
      }
      for (let i = this.arme.length - 1; i >= 0; i--) {
        const a2 = this.arme[i];
        a2.t += dt / a2.dauer;
        if (a2.t >= 1) { this.arme.splice(i, 1); continue; }
        const auf = Math.min(1, a2.t * 2.4), weg = Math.max(0, (a2.t - .6) / .4);
        const A = (1 - weg) * warm * .5;
        if (A <= .01) continue;
        g.strokeStyle = `rgba(${grund},${A.toFixed(3)})`;
        g.lineWidth = 1.1;
        const N2 = 16;
        g.beginPath();
        for (let k = 0; k <= N2; k++) {
          const u = a2.ab + (a2.len * auf) * (k / N2);
          const p0 = this._punkt(a2.b, Math.min(1, u), W, H, T);
          const s2 = Math.sin(k * .8 + a2.seed + this.t * .6) * 9 * (1 - k / N2);
          k ? g.lineTo(p0[0] + s2, p0[1] - s2) : g.moveTo(p0[0] + s2, p0[1] - s2);
        }
        g.stroke();
        const sp = this._punkt(a2.b, Math.min(1, a2.ab + a2.len * auf), W, H, T);
        g.fillStyle = `rgba(${grund},${(A * 1.2).toFixed(3)})`;
        g.beginPath(); g.arc(sp[0], sp[1], 1.6, 0, 7); g.fill();
      }

      // 4) Angeforderte Quellen: beschriftetes Paket in der Akzentfarbe
      for (let i = this.rufe.length - 1; i >= 0; i--) {
        const r = this.rufe[i];
        r.t += dt * .5;
        if (r.t >= 1) { this.rufe.splice(i, 1); continue; }
        const b = this.bahnen[r.bahn % this.bahnen.length]; if (!b) { this.rufe.splice(i, 1); continue; }
        const [x, y] = this._punkt(b, r.t, W, H, T);
        const a = Math.sin(Math.min(1, r.t * 1.2) * Math.PI) * warm;
        g.fillStyle = akz; g.globalAlpha = a;
        g.beginPath(); g.arc(x, y, 3.2, 0, 7); g.fill();
        g.font = "600 10px Consolas, monospace"; g.textAlign = "center";
        g.fillText(r.label, x, y - 9);
        g.globalAlpha = 1;
      }

      // 5) Sanfter Schein dort, wo alles ankommt
      if (warm > .05) {
        const gl = g.createRadialGradient(T.x, T.y, 0, T.x, T.y, T.r * 2.2);
        gl.addColorStop(0, `rgba(${grund},${(.07 * warm * (.6 + busy * .8)).toFixed(3)})`);
        gl.addColorStop(1, `rgba(${grund},0)`);
        g.fillStyle = gl; g.beginPath(); g.arc(T.x, T.y, T.r * 2.2, 0, 7); g.fill();
      }
      g.globalCompositeOperation = "source-over";
    }
  }
  window.Bahnen = Bahnen;
})();

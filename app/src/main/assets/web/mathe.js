/* Mathe richtig darstellen (Wunsch 09.12., „gerade machen wir Strahlensätze“):
   - JMathe.text(t): Text -> HTML mit echten Bruchstrichen (3/4), Hochzahlen (x^2), Wurzeln (Wurzel(2), √(x+1)), Mal-Punkt, ≤ ≥ ≠ ≈.
     Vorsichtig: „und/oder“ bleibt Text – ein Bruch braucht eine Zahl oder einen einzelnen Buchstaben.
   - JMathe.figur(f): Geometrie-Figur aus einfachen Daten als SVG (Punkte, Strecken, Strahlen, Beschriftungen, Parallelen).
     So kann das Modell eine Strahlensatz-Figur liefern, ohne selbst zu zeichnen.
   Ohne Abhängigkeiten, funktioniert offline und beim Drucken. */
(() => {
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const css = document.createElement("style");
  css.textContent = `
.m-fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 .12em;line-height:1.05;font-size:.92em}
.m-fr>span:first-child{border-bottom:1.5px solid currentColor;padding:0 .18em .06em}
.m-fr>span:last-child{padding:.06em .18em 0}
.m-sq{white-space:nowrap}.m-sq>span{border-top:1.5px solid currentColor;padding:0 .1em;margin-left:.02em}
.m-fig{color:hsl(160 60% 88%);display:block;width:100%;max-width:420px;margin:10px auto 4px;background:rgba(255,255,255,.03);border-radius:12px}
.m-fig text{font:600 13px system-ui,sans-serif}
.m-figt{text-align:center;font-size:12.5px;opacity:.7;margin-bottom:8px}`;
  document.head.appendChild(css);

  // Ein „Atom“ für Brüche: Zahl (auch mit Komma), einzelner Buchstabe (mit Zahl davor: 3x), oder etwas in Klammern
  // … oder Strecken in Großbuchstaben wie ZA, A'B' (Strahlensätze) – kleine Wörter wie „und/oder“ bleiben Text
  const ATOM = String.raw`(?:\([^()]{1,40}\)|-?\d+(?:[.,]\d+)?[a-zA-Z]?(?:\^\d+)?|[A-Z]'?[A-Z]'?|[a-zA-Z](?:\^\d+)?)`;
  const BRUCH = new RegExp(`(^|[\\s=(+\\-−·*:<>≤≥,;])(${ATOM})\\s?\\/\\s?(${ATOM})(?=$|[\\s=)+\\-−·*:<>≤≥.,;!?])`, "g");
  const ohneKlammer = (s) => (/^\(.*\)$/.test(s) ? s.slice(1, -1) : s);

  function text(t) {
    if (t == null || t === "") return "";
    let h = esc(t);
    // Wurzeln: Wurzel(…), sqrt(…), √(…), √12
    h = h.replace(/(?:Wurzel|wurzel|sqrt|√)\s*\(([^()]{1,40})\)/g, (m, a) => `<span class="m-sq">√<span>${a}</span></span>`);
    h = h.replace(/√(\d+(?:[.,]\d+)?)/g, (m, a) => `<span class="m-sq">√<span>${a}</span></span>`);
    // Hochzahlen: x^2, 10^(-3), cm^2
    h = h.replace(/\^\(([^()]{1,20})\)/g, "<sup>$1</sup>").replace(/\^(-?[\w.,]{1,6})/g, "<sup>$1</sup>");
    // Brüche (zweimal, falls zwei direkt hintereinander stehen)
    for (let i = 0; i < 2; i++) h = h.replace(BRUCH, (m, vor, a, b) => {
      // Datum (12/2025) und Uhrzeit-artiges nicht anfassen
      if (/^\d{1,2}$/.test(a) && /^\d{4}$/.test(b)) return m;
      return `${vor}<span class="m-fr"><span>${ohneKlammer(a)}</span><span>${ohneKlammer(b)}</span></span>`;
    });
    h = h.replace(/(\d|\))\s?\*\s?(?=[\d(a-zA-Z])/g, "$1 · ").replace(/&lt;=/g, "≤").replace(/&gt;=/g, "≥").replace(/!=/g, "≠").replace(/~=/g, "≈");
    return h.replace(/\n/g, "<br>");
  }

  /**
   * Figur: { punkte: {"Z":[0,0], "A":[4,0], …}, strecken: [["Z","A"], …], strahlen: [["Z","B"], …] (über B hinaus verlängert),
   *          beschriftung: [{von:"Z", bis:"A", text:"4 cm"}], parallel: [["A","C"], ["B","D"]], gestrichelt: [["A","C"]], titel: "…" }
   * Koordinaten frei (y nach oben), werden eingepasst.
   */
  function geo(f, opt) {
    if (!f.punkte) return "";
    const farbe = (opt && opt.farbe) || "currentColor", label = (opt && opt.label) || "#9ad8ff", akzent = (opt && opt.akzent) || "#ffb347";
    const P = {}; Object.entries(f.punkte).forEach(([k, v]) => { if (Array.isArray(v) && v.length >= 2 && isFinite(+v[0]) && isFinite(+v[1])) P[k] = [+v[0], +v[1]]; });
    const namen = Object.keys(P); if (namen.length < 2) return "";
    const W = 360, H = 250, R = 30;
    // Strahlen über den Endpunkt hinaus verlängern (vor dem Einpassen, damit sie ins Bild passen)
    const strahlen = (f.strahlen || []).filter((s) => P[s[0]] && P[s[1]]).map(([a, b]) => {
      const [x1, y1] = P[a], [x2, y2] = P[b]; return [[x1, y1], [x2 + (x2 - x1) * 0.25, y2 + (y2 - y1) * 0.25]];
    });
    const alle = namen.map((n) => P[n]).concat(...strahlen);
    const xs = alle.map((p) => p[0]), ys = alle.map((p) => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const k = Math.min((W - 2 * R) / Math.max(1e-6, maxX - minX), (H - 2 * R) / Math.max(1e-6, maxY - minY));
    const ox = (W - (maxX - minX) * k) / 2, oy = (H - (maxY - minY) * k) / 2;
    const T = ([x, y]) => [ox + (x - minX) * k, H - (oy + (y - minY) * k)];
    const linie = (a, b, extra) => { const [x1, y1] = T(a), [x2, y2] = T(b); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${farbe}" stroke-width="2" stroke-linecap="round"${extra || ""}/>`; };
    let svg = "";
    // Flächen leicht gefüllt (Dreieck, Viereck …)
    (f.flaechen || []).forEach((fl) => { const pts = (fl.punkte || fl).filter((n) => P[n]); if (pts.length >= 3) svg += `<polygon points="${pts.map((n) => T(P[n]).map((v) => v.toFixed(1)).join(",")).join(" ")}" fill="${akzent}" fill-opacity=".13" stroke="none"/>`; });
    // Kreise: {"mitte":"M","r":2}
    (f.kreise || []).filter((c) => P[c.mitte] && +c.r > 0).forEach((c) => { const [x, y] = T(P[c.mitte]); svg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(+c.r * k).toFixed(1)}" fill="none" stroke="${farbe}" stroke-width="2"/>`; });
    // Winkel: {"punkt":"B","von":"A","bis":"C","text":"40°","recht":false}
    (f.winkel || []).filter((w) => P[w.punkt] && P[w.von] && P[w.bis]).forEach((w) => {
      const [cx, cy] = T(P[w.punkt]), [ax, ay] = T(P[w.von]), [bx, by] = T(P[w.bis]);
      let a1 = Math.atan2(ay - cy, ax - cx), a2 = Math.atan2(by - cy, bx - cx); let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const r = 22, pt = (a, rr) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
      if (w.recht) { const p1 = pt(a1, 13), p3 = pt(a2, 13), p2 = [p1[0] + p3[0] - cx, p1[1] + p3[1] - cy]; svg += `<polyline points="${[p1, p2, p3].map((q) => q.map((v) => v.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${akzent}" stroke-width="1.8"/><circle cx="${((cx + p2[0]) / 2).toFixed(1)}" cy="${((cy + p2[1]) / 2).toFixed(1)}" r="1.6" fill="${akzent}"/>`; }
      else { const [sx, sy] = pt(a1, r), [ex, ey] = pt(a1 + d, r); svg += `<path d="M${sx.toFixed(1)},${sy.toFixed(1)} A${r},${r} 0 0 ${d > 0 ? 1 : 0} ${ex.toFixed(1)},${ey.toFixed(1)}" fill="none" stroke="${akzent}" stroke-width="1.8"/>`; }
      if (w.text) { const [tx, ty] = pt(a1 + d / 2, r + 14); svg += `<text x="${tx.toFixed(1)}" y="${(ty + 4).toFixed(1)}" text-anchor="middle" fill="${akzent}" font-size="12">${esc(w.text)}</text>`; }
    });
    const gestr = new Set((f.gestrichelt || []).map((s) => s.join("-")));
    strahlen.forEach(([a, b]) => { svg += linie(a, b, ' opacity=".55"'); });
    (f.strecken || []).filter((s) => P[s[0]] && P[s[1]]).forEach(([a, b]) => { svg += linie(P[a], P[b], gestr.has(a + "-" + b) ? ' stroke-dasharray="6 5"' : ""); });
    // Parallelen markieren (kleine Pfeilspitzen in der Mitte)
    (f.parallel || []).filter((s) => P[s[0]] && P[s[1]]).forEach(([a, b]) => {
      const [x1, y1] = T(P[a]), [x2, y2] = T(P[b]); const mx = x1 + (x2 - x1) * 0.3, my = y1 + (y2 - y1) * 0.3;
      const ang = Math.atan2(y2 - y1, x2 - x1), s = 7;
      const p1 = [mx - s * Math.cos(ang - 0.5), my - s * Math.sin(ang - 0.5)], p2 = [mx - s * Math.cos(ang + 0.5), my - s * Math.sin(ang + 0.5)];
      svg += `<polyline points="${p1.join(",")} ${mx},${my} ${p2.join(",")}" fill="none" stroke="${akzent}" stroke-width="2"/>`;
    });
    // Streckenbeschriftung, leicht neben die Strecke versetzt – auf die Seite, die von der Figurmitte wegzeigt
    const mi = [namen.reduce((a, n) => a + T(P[n])[0], 0) / namen.length, namen.reduce((a, n) => a + T(P[n])[1], 0) / namen.length];
    (f.beschriftung || []).filter((b) => P[b.von] && P[b.bis]).forEach((b) => {
      const [x1, y1] = T(P[b.von]), [x2, y2] = T(P[b.bis]); const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      const ang = Math.atan2(y2 - y1, x2 - x1); let nx = -Math.sin(ang) * 14, ny = Math.cos(ang) * 14;
      if ((mx + nx - mi[0]) ** 2 + (my + ny - mi[1]) ** 2 < (mx - nx - mi[0]) ** 2 + (my - ny - mi[1]) ** 2) { nx = -nx; ny = -ny; }   // nach außen
      svg += `<text x="${(mx + nx).toFixed(1)}" y="${(my + ny + 4).toFixed(1)}" text-anchor="middle" fill="${label}">${esc(b.text)}</text>`;
    });
    // Punkte mit Namen
    const mitte = [namen.reduce((s, n) => s + T(P[n])[0], 0) / namen.length, namen.reduce((s, n) => s + T(P[n])[1], 0) / namen.length];
    namen.forEach((n) => {
      const [x, y] = T(P[n]); let dx = x - mitte[0], dy = y - mitte[1]; const l = Math.hypot(dx, dy) || 1; dx = dx / l * 14; dy = dy / l * 14;
      svg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="${farbe}"/><text x="${(x + dx).toFixed(1)}" y="${(y + dy + 4).toFixed(1)}" text-anchor="middle" fill="${farbe}">${esc(n)}</text>`;
    });
    return `<svg class="m-fig" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>${f.titel ? `<div class="m-figt">${text(f.titel)}</div>` : ""}`;
  }


  // ---- kleiner, sicherer Term-Rechner (kein eval – CSP): + - * / ^, Klammern, Wurzel/sqrt, sin cos tan (Grad), abs, pi, e ----
  function term(src) {
    const t = String(src).toLowerCase().replace(/\s+/g, "").replace(/,/g, ".").replace(/·|×/g, "*").replace(/−/g, "-").replace(/²/g, "^2").replace(/³/g, "^3").replace(/wurzel/g, "sqrt").replace(/^(y|f\(x\))=/, "");
    let i = 0;
    const num = () => { const m = /^\d+(\.\d+)?|^\.\d+/.exec(t.slice(i)); if (!m) return null; i += m[0].length; const v = +m[0]; return () => v; };
    const F = { sqrt: Math.sqrt, abs: Math.abs, sin: (v) => Math.sin(v * Math.PI / 180), cos: (v) => Math.cos(v * Math.PI / 180), tan: (v) => Math.tan(v * Math.PI / 180), ln: Math.log, log: Math.log10 };
    function prim() {
      if (t[i] === "(") { i++; const e = add(); if (t[i] !== ")") throw 0; i++; return e; }
      if (t[i] === "x") { i++; return (x) => x; }
      for (const n of Object.keys(F)) if (t.startsWith(n, i)) { i += n.length; const a = prim(); return (x) => F[n](a(x)); }
      if (t.startsWith("pi", i)) { i += 2; return () => Math.PI; }
      if (t[i] === "e" && !/[a-z]/.test(t[i + 1] || "")) { i++; return () => Math.E; }
      const n = num(); if (n) return n; throw 0;
    }
    function pot() { const b = prim(); if (t[i] === "^") { i++; const e = unar(); return (x) => Math.pow(b(x), e(x)); } return b; }
    function unar() { if (t[i] === "-") { i++; const a = unar(); return (x) => -a(x); } if (t[i] === "+") { i++; return unar(); } return pot(); }
    function mul() { let a = unar(); for (;;) { if (t[i] === "*" || t[i] === "/") { const o = t[i++], b = unar(), l = a; a = o === "*" ? (x) => l(x) * b(x) : (x) => l(x) / b(x); }
      else if (t[i] && /[x(0-9a-z]/.test(t[i])) { const b = unar(), l = a; a = (x) => l(x) * b(x); } else return a; } }   // 2x, 3(x+1)
    function add() { let a = mul(); while (t[i] === "+" || t[i] === "-") { const o = t[i++], b = mul(), l = a; a = o === "+" ? (x) => l(x) + b(x) : (x) => l(x) - b(x); } return a; }
    try { const f = add(); return i === t.length ? f : null; } catch (e) { return null; }
  }

  const FARBEN = ["#6fe3b0", "#ffb347", "#9ad8ff", "#ff8a9a", "#c79bff", "#e7e36f"];
  const svgBox = (W, H, inner, titel) => `<svg class="m-fig" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>${titel ? `<div class="m-figt">${text(titel)}</div>` : ""}`;
  const schoen = (v) => { const r = Math.round(v * 100) / 100; return String(r).replace(".", ","); };
  function schritt(spanne) { const roh = spanne / 8, p = Math.pow(10, Math.floor(Math.log10(roh))); return [1, 2, 5, 10].map((m) => m * p).find((s) => s >= roh) || p * 10; }

  // Koordinatensystem mit Funktionsgraphen: {"art":"graph","x":[-4,4],"y":[-2,6],"funktionen":[{"term":"0.5x^2-1","name":"f"}],"punkte":{"S":[0,-1]},"geraden":[["A","B"]]}
  function graph(f, opt) {
    const farbe = (opt && opt.farbe) || "currentColor", druck = !!(opt && opt.farbe);
    const W = 360, H = 260, R = 26;
    const fn = (f.funktionen || []).map((g, n) => ({ g, f: term(g.term || g), n })).filter((g) => g.f);
    const P = {}; Object.entries(f.punkte || {}).forEach(([k, v]) => { if (Array.isArray(v) && isFinite(+v[0]) && isFinite(+v[1])) P[k] = [+v[0], +v[1]]; });
    let [x0, x1] = Array.isArray(f.x) && f.x.length === 2 ? f.x.map(Number) : [-5, 5];
    if (!(x1 > x0)) [x0, x1] = [-5, 5];
    let y0, y1;
    if (Array.isArray(f.y) && f.y.length === 2 && +f.y[1] > +f.y[0]) [y0, y1] = f.y.map(Number);
    else {
      const ys = Object.values(P).map((p) => p[1]);
      fn.forEach((g) => { for (let k = 0; k <= 60; k++) { const v = g.f(x0 + (x1 - x0) * k / 60); if (isFinite(v) && Math.abs(v) < 1e4) ys.push(v); } });
      y0 = Math.min(0, ...ys); y1 = Math.max(0, ...ys); if (y1 - y0 < 1) { y0 -= 1; y1 += 1; } const pad = (y1 - y0) * 0.08; y0 -= pad; y1 += pad;
    }
    const sx = (W - 2 * R) / (x1 - x0), sy = (H - 2 * R) / (y1 - y0);
    const X = (x) => R + (x - x0) * sx, Y = (y) => H - R - (y - y0) * sy;
    let svg = "";
    const gx = schritt(x1 - x0), gy = schritt(y1 - y0);
    for (let v = Math.ceil(x0 / gx) * gx; v <= x1 + 1e-9; v += gx) { svg += `<line x1="${X(v).toFixed(1)}" y1="${R}" x2="${X(v).toFixed(1)}" y2="${H - R}" stroke="${farbe}" stroke-opacity=".12"/>`; if (Math.abs(v) > 1e-9) svg += `<text x="${X(v).toFixed(1)}" y="${(Math.min(H - R, Math.max(R, Y(0))) + 14).toFixed(1)}" text-anchor="middle" font-size="10" fill="${farbe}" opacity=".7">${schoen(v)}</text>`; }
    for (let v = Math.ceil(y0 / gy) * gy; v <= y1 + 1e-9; v += gy) { svg += `<line x1="${R}" y1="${Y(v).toFixed(1)}" x2="${W - R}" y2="${Y(v).toFixed(1)}" stroke="${farbe}" stroke-opacity=".12"/>`; if (Math.abs(v) > 1e-9) svg += `<text x="${(Math.min(W - R, Math.max(R, X(0))) - 5).toFixed(1)}" y="${(Y(v) + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="${farbe}" opacity=".7">${schoen(v)}</text>`; }
    const ax = Math.min(W - R, Math.max(R, X(0))), ay = Math.min(H - R, Math.max(R, Y(0)));
    svg += `<line x1="${R - 6}" y1="${ay}" x2="${W - R + 8}" y2="${ay}" stroke="${farbe}" stroke-width="1.5"/><polygon points="${W - R + 12},${ay} ${W - R + 4},${ay - 4} ${W - R + 4},${ay + 4}" fill="${farbe}"/><text x="${W - R + 8}" y="${ay - 7}" font-size="12" fill="${farbe}">x</text>`;
    svg += `<line x1="${ax}" y1="${H - R + 6}" x2="${ax}" y2="${R - 8}" stroke="${farbe}" stroke-width="1.5"/><polygon points="${ax},${R - 12} ${ax - 4},${R - 4} ${ax + 4},${R - 4}" fill="${farbe}"/><text x="${ax + 7}" y="${R - 6}" font-size="12" fill="${farbe}">y</text>`;
    svg += `<defs><clipPath id="gc"><rect x="${R}" y="${R}" width="${W - 2 * R}" height="${H - 2 * R}"/></clipPath></defs>`;
    fn.forEach((g) => {
      const c = druck ? farbe : (g.g.farbe || FARBEN[g.n % FARBEN.length]); let d = "", stift = false, last = null;
      for (let k = 0; k <= 240; k++) { const x = x0 + (x1 - x0) * k / 240, y = g.f(x);
        if (!isFinite(y) || Math.abs(y - (y0 + y1) / 2) > (y1 - y0) * 4) { stift = false; continue; }
        d += (stift ? "L" : "M") + X(x).toFixed(1) + "," + Y(y).toFixed(1); stift = true; last = [x, y]; }
      svg += `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.4" clip-path="url(#gc)"${druck && g.n ? ` stroke-dasharray="${g.n * 4 + 3} 4"` : ""}/>`;
      // Name am rechten Rand
      let lx = x1 - (x1 - x0) * 0.06, ly = g.f(lx); if (!isFinite(ly) || ly > y1 || ly < y0) { for (let k = 0.9; k > 0.1; k -= 0.05) { lx = x0 + (x1 - x0) * k; ly = g.f(lx); if (isFinite(ly) && ly < y1 && ly > y0) break; } }
      if (isFinite(ly) && ly <= y1 && ly >= y0) svg += `<text x="${X(lx).toFixed(1)}" y="${(Y(ly) - 8).toFixed(1)}" text-anchor="end" font-size="12.5" font-weight="700" fill="${c}">${esc(g.g.name || "")}</text>`;
    });
    (f.geraden || []).filter((s) => P[s[0]] && P[s[1]]).forEach(([a, b]) => { svg += `<line x1="${X(P[a][0]).toFixed(1)}" y1="${Y(P[a][1]).toFixed(1)}" x2="${X(P[b][0]).toFixed(1)}" y2="${Y(P[b][1]).toFixed(1)}" stroke="${farbe}" stroke-width="2"/>`; });
    Object.entries(P).forEach(([n, [x, y]]) => { if (x < x0 || x > x1 || y < y0 || y > y1) return; svg += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="3.6" fill="${druck ? farbe : "#ffd27a"}"/><text x="${(X(x) + 7).toFixed(1)}" y="${(Y(y) - 7).toFixed(1)}" font-size="12" fill="${druck ? farbe : "#ffd27a"}">${esc(n)}</text>`; });
    return svgBox(W, H, svg, f.titel);
  }

  // Zahlenstrahl: {"art":"zahlenstrahl","von":-3,"bis":3,"schritt":1,"marken":[{"wert":0.5,"text":"1/2"}],"bereiche":[{"von":-1,"bis":2,"text":"Lösung"}]}
  function zahlenstrahl(f, opt) {
    const farbe = (opt && opt.farbe) || "currentColor", akz = (opt && opt.akzent) || "#ffb347";
    const a = +f.von, b = +f.bis; if (!(b > a)) return "";
    const W = 360, H = 100, R = 22, X = (v) => R + (v - a) * (W - 2 * R) / (b - a), st = +f.schritt > 0 ? +f.schritt : schritt(b - a);
    let svg = `<line x1="${R - 8}" y1="50" x2="${W - R + 10}" y2="50" stroke="${farbe}" stroke-width="2"/><polygon points="${W - R + 14},50 ${W - R + 6},46 ${W - R + 6},54" fill="${farbe}"/>`;
    (f.bereiche || []).forEach((r) => { const v = Math.max(a, +r.von), w = Math.min(b, +r.bis); if (!(w > v)) return; svg += `<rect x="${X(v).toFixed(1)}" y="44" width="${(X(w) - X(v)).toFixed(1)}" height="12" rx="3" fill="${akz}" fill-opacity=".35"/>${r.text ? `<text x="${((X(v) + X(w)) / 2).toFixed(1)}" y="92" text-anchor="middle" font-size="11" fill="${akz}">${esc(r.text)}</text>` : ""}`; });
    for (let v = Math.ceil(a / st) * st; v <= b + 1e-9; v += st) svg += `<line x1="${X(v).toFixed(1)}" y1="44" x2="${X(v).toFixed(1)}" y2="56" stroke="${farbe}" stroke-width="1.5"/><text x="${X(v).toFixed(1)}" y="70" text-anchor="middle" font-size="11" fill="${farbe}" opacity=".8">${schoen(v)}</text>`;
    (f.marken || []).filter((m) => +m.wert >= a && +m.wert <= b).forEach((m) => { const x = X(+m.wert); svg += `<circle cx="${x.toFixed(1)}" cy="50" r="5" fill="${akz}"/><text x="${x.toFixed(1)}" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="${akz}">${esc(m.text != null ? m.text : schoen(+m.wert))}</text>`; });
    return svgBox(W, H, svg, f.titel);
  }

  // Zeitstrahl (Geschichte, Bio, Lebensläufe): {"art":"zeitstrahl","ereignisse":[{"wann":"1789","text":"Französische Revolution"}]}
  function zeitstrahl(f, opt) {
    const e = (f.ereignisse || []).slice(0, 12); if (!e.length) return "";
    const farbe = (opt && opt.farbe) || "currentColor", akz = (opt && opt.akzent) || "#ffb347";
    const zeile = 46, H = e.length * zeile + 14, W = 360;
    let svg = `<line x1="74" y1="8" x2="74" y2="${H - 8}" stroke="${farbe}" stroke-opacity=".5" stroke-width="2"/>`;
    e.forEach((x, n) => { const y = 24 + n * zeile;
      svg += `<circle cx="74" cy="${y}" r="5.5" fill="${akz}"/><text x="62" y="${y + 4}" text-anchor="end" font-size="12.5" font-weight="700" fill="${akz}">${esc(x.wann)}</text>`;
      const w = String(x.text || ""), teile = w.length > 38 ? [w.slice(0, w.lastIndexOf(" ", 38) > 10 ? w.lastIndexOf(" ", 38) : 38), w.slice(w.lastIndexOf(" ", 38) > 10 ? w.lastIndexOf(" ", 38) + 1 : 38).slice(0, 40)] : [w];
      teile.forEach((t, k) => { svg += `<text x="88" y="${y + 4 + k * 15}" font-size="12.5" fill="${farbe}">${esc(t)}</text>`; }); });
    return svgBox(W, H, svg, f.titel);
  }

  // Balkendiagramm: {"art":"balken","werte":[{"text":"2019","wert":12}],"einheit":"%"}
  function balken(f, opt) {
    const w = (f.werte || []).filter((v) => isFinite(+v.wert)).slice(0, 10); if (!w.length) return "";
    const farbe = (opt && opt.farbe) || "currentColor", druck = !!(opt && opt.farbe);
    const W = 360, H = 220, R = 30, max = Math.max(0, ...w.map((v) => +v.wert)), min = Math.min(0, ...w.map((v) => +v.wert)), sp = (max - min) || 1;
    const Y = (v) => H - R - (v - min) * (H - 2 * R - 10) / sp, bw = (W - 2 * R) / w.length;
    let svg = `<line x1="${R}" y1="${Y(0).toFixed(1)}" x2="${W - 10}" y2="${Y(0).toFixed(1)}" stroke="${farbe}" stroke-width="1.5"/>`;
    w.forEach((v, n) => { const x = R + n * bw + bw * 0.15, y = Y(Math.max(0, +v.wert)), h = Math.abs(Y(+v.wert) - Y(0)), c = druck ? farbe : FARBEN[n % FARBEN.length];
      svg += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw * 0.7).toFixed(1)}" height="${Math.max(1, h).toFixed(1)}" rx="3" fill="${c}" fill-opacity="${druck ? ".25" : ".85"}" stroke="${druck ? farbe : "none"}"/>`;
      svg += `<text x="${(x + bw * 0.35).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${farbe}">${schoen(+v.wert)}${esc(f.einheit || "")}</text>`;
      svg += `<text x="${(x + bw * 0.35).toFixed(1)}" y="${H - R + 15}" text-anchor="middle" font-size="10.5" fill="${farbe}" opacity=".8">${esc(String(v.text || "").slice(0, 12))}</text>`; });
    return svgBox(W, H, svg, f.titel);
  }

  // Kreisdiagramm (Anteile, Prozent, Brüche): {"art":"kreis","werte":[{"text":"rot","wert":3}]}
  function kreisdia(f, opt) {
    const w = (f.werte || []).filter((v) => +v.wert > 0).slice(0, 8); if (!w.length) return "";
    const farbe = (opt && opt.farbe) || "currentColor", druck = !!(opt && opt.farbe), sum = w.reduce((s, v) => s + +v.wert, 0);
    const W = 360, H = 200, cx = 100, cy = 100, r = 80; let a = -Math.PI / 2, svg = "";
    w.forEach((v, n) => { const d = 2 * Math.PI * +v.wert / sum, c = druck ? "none" : FARBEN[n % FARBEN.length];
      const p = (t) => [cx + r * Math.cos(t), cy + r * Math.sin(t)], [x1, y1] = p(a), [x2, y2] = p(a + d);
      svg += w.length === 1 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" stroke="${farbe}" stroke-width="1.5"/>`
        : `<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${d > Math.PI ? 1 : 0} 1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${c}" fill-opacity=".85" stroke="${druck ? farbe : "#0008"}" stroke-width="1.5"/>`;
      if (druck) { const [tx, ty] = [cx + r * .62 * Math.cos(a + d / 2), cy + r * .62 * Math.sin(a + d / 2)]; svg += `<text x="${tx.toFixed(1)}" y="${(ty + 4).toFixed(1)}" text-anchor="middle" font-size="11" fill="${farbe}">${n + 1}</text>`; }
      svg += `<rect x="200" y="${22 + n * 22}" width="12" height="12" rx="2" fill="${druck ? "none" : c}" stroke="${druck ? farbe : "none"}"/><text x="218" y="${32 + n * 22}" font-size="12" fill="${farbe}">${druck ? (n + 1) + ": " : ""}${esc(String(v.text || "").slice(0, 16))} · ${schoen(+v.wert / sum * 100)} %</text>`;
      a += d; });
    return svgBox(W, H, svg, f.titel);
  }

  // Ablauf / Schema (Bio-Kreisläufe, Rechenwege, Satzbau, Ursache → Folge): {"art":"ablauf","schritte":["…","…"],"kreis":false}
  function ablauf(f, opt) {
    const s = (f.schritte || []).map(String).slice(0, 8); if (!s.length) return "";
    const farbe = (opt && opt.farbe) || "currentColor", akz = (opt && opt.akzent) || "#ffb347";
    const W = 360, bh = 34, gap = 18, H = s.length * (bh + gap) - gap + 12 + (f.kreis ? 16 : 0);
    let svg = "";
    s.forEach((t, n) => { const y = 6 + n * (bh + gap);
      svg += `<rect x="40" y="${y}" width="${W - 80}" height="${bh}" rx="10" fill="${akz}" fill-opacity=".1" stroke="${akz}" stroke-opacity=".7"/><text x="${W / 2}" y="${y + bh / 2 + 4.5}" text-anchor="middle" font-size="12.5" fill="${farbe}">${esc(t.length > 44 ? t.slice(0, 43) + "…" : t)}</text>`;
      if (n < s.length - 1) svg += `<line x1="${W / 2}" y1="${y + bh + 2}" x2="${W / 2}" y2="${y + bh + gap - 4}" stroke="${akz}" stroke-width="2"/><polygon points="${W / 2},${y + bh + gap - 1} ${W / 2 - 5},${y + bh + gap - 8} ${W / 2 + 5},${y + bh + gap - 8}" fill="${akz}"/>`; });
    if (f.kreis && s.length > 1) { const yl = 6 + (s.length - 1) * (bh + gap) + bh / 2, y0 = 6 + bh / 2; svg += `<path d="M${W - 40},${yl} H${W - 18} V${y0} H${W - 34}" fill="none" stroke="${akz}" stroke-width="2"/><polygon points="${W - 40},${y0} ${W - 33},${y0 - 5} ${W - 33},${y0 + 5}" fill="${akz}"/>`; }
    return svgBox(W, H, svg, f.titel);
  }

  function figur(f, opt) {
    if (!f || typeof f !== "object") return "";
    try {
      switch (f.art) {
        case "graph": return graph(f, opt);
        case "zahlenstrahl": return zahlenstrahl(f, opt);
        case "zeitstrahl": return zeitstrahl(f, opt);
        case "balken": return balken(f, opt);
        case "kreis": return kreisdia(f, opt);
        case "ablauf": return ablauf(f, opt);
        default: return geo(f, opt);
      }
    } catch (e) { return ""; }
  }

  window.JMathe = { text, figur, esc, term };
})();

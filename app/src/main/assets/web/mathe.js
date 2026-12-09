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
  function figur(f, opt) {
    if (!f || typeof f !== "object" || !f.punkte) return "";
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

  window.JMathe = { text, figur, esc };
})();

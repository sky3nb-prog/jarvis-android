// Das Overlay-Fenster: zeichnet dein Musik-Overlay und sagt dem Fenster, wie groß es ist und ob es gezeigt werden will.
(function () {
  const api = (f, ...a) => { try { return window.pywebview && window.pywebview.api[f](...a); } catch (e) {} };
  let C = (window.PC.get("musik_cfg") || {}).cfg || {};
  let st = window.PC.get("musik") || { leer: true };
  const teil = MusikTeil.neu(document.getElementById("buehne"), C, { ziehen: true, steuern: (w) => window.PC.post("musik_ctl", { was: w }) });
  teil.state(st);
  try { teil.cover((window.PC.get("musik_cover") || {}).src); } catch (e) {}

  // Größe ans Fenster melden
  let letzt = "";
  function melden(zwingen) {
    const g = teil.groesse(), r = parseFloat(getComputedStyle(teil.el).borderTopLeftRadius) || 0;
    const k = g.w + "x" + g.h + "@" + devicePixelRatio + "r" + r + "i" + innerWidth + "x" + innerHeight;
    if (k !== letzt || zwingen) { letzt = k; api("groesse", g.w, g.h, devicePixelRatio, r, innerWidth, innerHeight); }
  }
  // Zeigen oder nicht (der Rest – Vollbild, Programme – entscheidet das Fenster selbst)
  let wechselBis = 0, pauseSeit = 0, hover = false, letzterTitel = st.titel;
  document.addEventListener("mouseenter", () => { hover = true; });
  document.addEventListener("mouseleave", () => { hover = false; });
  let leerSeit = 0;
  function will() {
    if (!C.an || st.ok === false) return false;
    if (st.leer) { if (!leerSeit) leerSeit = Date.now(); if (Date.now() - leerSeit > 3000) return false; }
    else leerSeit = 0;
    if (hover) return true;
    const jetzt = Date.now();
    if (C.zeigen === "wechsel") return jetzt < wechselBis;
    if (C.zeigen === "spielt" && !st.spielt) return false;
    if (!st.spielt && C.pause_ausblenden_sek > 0 && pauseSeit && jetzt - pauseSeit > C.pause_ausblenden_sek * 1000) return false;
    return true;
  }
  let warSpielt = st.spielt, leerKurz = 0;
  function neuerStand(s) {
    s = s || { leer: true };
    if (s.leer && !st.leer && st.titel) { leerKurz = leerKurz || Date.now(); if (Date.now() - leerKurz < 3000) return; }
    leerKurz = 0;
    st = s;
    if (st.titel !== letzterTitel || st.spielt !== warSpielt) wechselBis = Date.now() + (C.wechsel_sek || 6) * 1000;
    if (!st.spielt && warSpielt) pauseSeit = Date.now();
    if (st.spielt) pauseSeit = 0;
    letzterTitel = st.titel; warSpielt = st.spielt;
    teil.state(st);
    setTimeout(melden, 60);
  }
  const ev = new EventSource("/events");
  ev.onmessage = (m) => {
    try {
      const o = JSON.parse(m.data);
      if (o.type === "musik") neuerStand(o.data);
      else if (o.type === "musik_cover") teil.cover(o.data.src);
      else if (o.type === "musik_cfg") { C = o.data || C; teil.cfg(C); api("einstellungen", C); setTimeout(() => melden(true), 60); }
    } catch (e) {}
  };
  window.addEventListener("pywebviewready", () => { api("einstellungen", C); melden(true); });
  setInterval(() => { melden(); api("zeigen", will()); }, 400);
})();

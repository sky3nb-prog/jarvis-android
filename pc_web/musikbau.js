// Einstellungen → Musik: dein Musik-Overlay zusammenbauen. Speichert sofort (musik_overlay.json am PC),
// das Overlay am Bildschirm ändert sich live mit.
(function () {
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let C = {}, STD = {}, host = null, vorschau = null, speichernT = 0, offen = {};

  const VORLAGEN = [
    ["pille", "Pille", "Rund, Cover links – der Klassiker"],
    ["karte", "Karte", "Großes Cover, Text drunter"],
    ["leiste", "Leiste", "Schmal und flach"],
    ["cover", "Nur Cover", "Rundes Cover mit Zeitring"],
    ["text", "Nur Text", "♪ Titel – Künstler"],
  ];
  const FARBEN = [["cover", "Aus dem Cover"], ["lumi", "Lumi"], ["teal", "Teal"], ["blau", "Blau"], ["orchidee", "Orchidee"], ["violett", "Violett"], ["magenta", "Magenta"]];
  const ORTE = [["oben-links", "↖"], ["oben-mitte", "↑"], ["oben-rechts", "↗"], ["unten-links", "↙"], ["unten-mitte", "↓"], ["unten-rechts", "↘"]];

  const sw = (k, l, h) => `<div class="mb-row" data-sw="${k}"><div>${esc(l)}${h ? `<small>${esc(h)}</small>` : ""}</div><div class="sw${C[k] ? " on" : ""}"></div></div>`;
  const rng = (k, l, lo, hi, u, h, step) => `<div class="mb-f"><label>${esc(l)}<b data-out="${k}">${fmt(k, C[k], u)}</b></label><input type="range" class="jr" data-r="${k}" data-u="${u || ""}" min="${lo}" max="${hi}" step="${step || 1}" value="${C[k]}">${h ? `<small>${esc(h)}</small>` : ""}</div>`;
  const seg = (k, l, opts, h) => `<div class="mb-f"><label>${esc(l)}</label><div class="mb-seg">${opts.map(([v, n]) => `<span data-seg="${k}" data-v="${v}" class="${C[k] === v ? "on" : ""}">${esc(n)}</span>`).join("")}</div>${h ? `<small>${esc(h)}</small>` : ""}</div>`;
  const txt = (k, l, ph, h) => `<div class="mb-f"><label>${esc(l)}</label><input data-tx="${k}" value="${esc(C[k] || "")}" placeholder="${esc(ph || "")}">${h ? `<small>${esc(h)}</small>` : ""}</div>`;
  function fmt(k, v, u) {
    if (k === "pause_ausblenden_sek" && !+v) return "nie";
    return v + (u || "");
  }

  function abschnitt(id, titel, inhalt, auf) {
    const o = id in offen ? offen[id] : auf;
    return `<div class="mb-ab${o ? " auf" : ""}" data-ab="${id}"><h4>${titel}</h4><div class="mb-in">${inhalt}</div></div>`;
  }

  function zeichnen() {
    const ortFrei = C.ort === "frei";
    host.innerHTML = `
      <div class="mb-kopf">
        <div class="mb-an" data-sw="an"><div class="sw${C.an ? " on" : ""}"></div><b>${C.an ? "Overlay ist an" : "Overlay ist aus"}</b></div>
        <span class="mb-st" id="mb-st"></span>
        <button class="ps-btn" id="mb-zurueck">Auf Standard</button>
      </div>
      <div class="mb-vorschau">
        <div class="mb-schirm" id="mb-schirm"><div class="mb-task"></div><div class="mb-mini" id="mb-mini"></div></div>
        <div class="mb-echt"><div class="mb-echt-l">ECHTE GRÖSSE</div><div id="mb-teil"></div></div>
      </div>
      ${abschnitt("vorlage", "Vorlage", `<div class="mb-vorl">${VORLAGEN.map(([v, n, h]) =>
        `<div class="mb-v${C.vorlage === v ? " on" : ""}" data-vorl="${v}"><i class="mb-vi mb-vi-${v}"></i><b>${n}</b><small>${h}</small></div>`).join("")}</div>`, true)}
      ${abschnitt("inhalt", "Was drauf ist", `<div class="mb-2">
        ${sw("cover", "Cover")}${sw("titel", "Titel")}${sw("kuenstler", "Künstler")}${sw("album", "Album")}
        ${sw("app", "App-Name", "z. B. Deezer")}${sw("fortschritt", "Fortschritt", "Linie bzw. Ring ums Cover")}
        ${sw("zeit", "Zeit", "1:23 / 3:40")}${sw("equalizer", "Equalizer", "Balken, solange Musik läuft")}
        ${sw("laufschrift", "Laufschrift", "Langer Titel läuft durch")}${sw("drehen", "Cover dreht sich", "Wie eine Schallplatte")}
        ${sw("welle", "Fortschritt als Welle", "Schlängelt sich, solange Musik läuft")}${sw("spielereien", "Kleine Bewegungen", "Songwechsel, Klick, Reinhüpfen")}</div>
        ${seg("knoepfe", "Steuerknöpfe (zurück · play · weiter)", [["hover", "Bei Maus drüber"], ["immer", "Immer"], ["nie", "Nie"]])}`, true)}
      ${abschnitt("look", "Aussehen", `
        <div class="mb-f"><label>Farbe</label><div class="mb-farben">${FARBEN.map(([v, n]) =>
          `<span class="mb-fa${C.farbe === v ? " on" : ""}" data-farbe="${v}"><i style="${v === "cover" ? "background:conic-gradient(#ff5d7a,#ffbd4a,#43e08f,#3c9bff,#b06bff,#ff5d7a)" : `background:rgb(${MusikTeil.FEST[v]})`}"></i>${n}</span>`).join("")}</div></div>
        ${seg("hintergrund", "Hintergrund", [["dunkel", "Dunkel"], ["farbe", "Farbig"], ["ohne", "Ohne (nur Schrift)"]])}
        <div class="mb-2">${rng("groesse", "Größe", 60, 180, " %")}${rng("breite", "Breite", 200, 700, " px", "Bei Pille, Leiste und Text")}
        ${rng("ecken", "Runde Ecken", 0, 100, " %")}${rng("deckkraft", "Deckkraft", 30, 100, " %", "Weniger = durchsichtig")}</div>
        ${sw("leuchten", "Farbiger Rand")}
        ${seg("schrift", "Schrift", [["normal", "Normal"], ["fett", "Fett"], ["schmal", "Schmal"]])}`, false)}
      ${abschnitt("ort", "Wo es sitzt", `
        <div class="mb-ortz"><div class="mb-orte">${ORTE.map(([v, p]) => `<span data-ort="${v}" class="${C.ort === v ? "on" : ""}">${p}</span>`).join("")}</div>
        <div><div class="mb-frei${ortFrei ? " on" : ""}" data-ort="frei">✥ Frei – wo ich es hinziehe</div>
        <small class="mb-k">Zum Verschieben am Bildschirm einfach am Cover oder am Text ziehen – dann steht es automatisch auf „Frei“.</small></div></div>
        ${rng("abstand", "Abstand zum Rand", 0, 200, " px")}`, false)}
      ${abschnitt("verhalten", "Wie es sich verhält", `
        ${seg("zeigen", "Wann es da ist", [["immer", "Immer, wenn Musik da ist"], ["spielt", "Nur wenn Musik spielt"], ["wechsel", "Nur kurz beim neuen Song"]])}
        <div class="mb-2">${rng("wechsel_sek", "So lange beim Songwechsel", 2, 30, " s")}${rng("pause_ausblenden_sek", "Bei Pause ausblenden nach", 0, 600, " s", "", 5)}</div>
        <div class="mb-2">${sw("vordergrund", "Immer im Vordergrund", "Über allen Fenstern, auch über Spielen im Fenstermodus")}
        ${sw("vollbild_aus", "Weg bei Vollbild", "Spiele und Videos im Vollbild")}
        ${sw("deezer_vorne_aus", "Weg, wenn Deezer vorne ist", "Da siehst du es ja eh")}
        ${sw("durchklickbar", "Durchklickbar", "Die Maus geht hindurch – dann aber keine Knöpfe und kein Verschieben")}
        ${sw("nur_deezer", "Nur Deezer", "YouTube & Co. ignorieren")}</div>
        <div class="mb-2">${txt("nur_bei", "Nur zeigen, wenn eins davon vorne ist", "z. B. eurotrucks2, discord", "Programmnamen mit Komma. Leer = überall.")}
        ${txt("nie_bei", "Nie zeigen, wenn eins davon vorne ist", "z. B. obs64, photoshop", "Programmnamen mit Komma.")}</div>`, false)}
    `;
    verdrahten();
    vorschauBauen();
  }

  function verdrahten() {
    const q = (s) => host.querySelectorAll(s);
    q("[data-sw]").forEach((r) => r.addEventListener("click", () => setz(r.dataset.sw, !C[r.dataset.sw], true)));
    q("[data-r]").forEach((e) => {
      const male = () => e.style.setProperty("--p", ((e.value - e.min) / (e.max - e.min) * 100) + "%");
      male();
      e.addEventListener("input", () => { male(); const o = host.querySelector(`[data-out="${e.dataset.r}"]`); if (o) o.textContent = fmt(e.dataset.r, e.value, e.dataset.u); setz(e.dataset.r, +e.value); });
    });
    q("[data-seg]").forEach((e) => e.addEventListener("click", () => setz(e.dataset.seg, e.dataset.v, true)));
    q("[data-tx]").forEach((e) => e.addEventListener("input", () => setz(e.dataset.tx, e.value)));
    q("[data-vorl]").forEach((e) => e.addEventListener("click", () => setz("vorlage", e.dataset.vorl, true)));
    q("[data-farbe]").forEach((e) => e.addEventListener("click", () => setz("farbe", e.dataset.farbe, true)));
    q("[data-ort]").forEach((e) => e.addEventListener("click", () => setz("ort", e.dataset.ort, true)));
    q(".mb-ab > h4").forEach((h) => h.addEventListener("click", () => { const a = h.parentElement; a.classList.toggle("auf"); offen[a.dataset.ab] = a.classList.contains("auf"); }));
    host.querySelector("#mb-zurueck").addEventListener("click", () => {
      window.PC.post("musik_cfg", { zurueck: true }).then((r) => r && r.json()).then((r) => { if (r && r.cfg) { C = r.cfg; zeichnen(); status("✓ Zurückgesetzt"); } });
    });
  }

  let teil = null, mini = null;
  function vorschauBauen() {
    if (teil) teil.weg(); if (mini) mini.weg();
    teil = MusikTeil.neu(host.querySelector("#mb-teil"), C, { steuern: (w) => window.PC.post("musik_ctl", { was: w }) });
    mini = MusikTeil.neu(host.querySelector("#mb-mini"), C, {});
    const st = window.PC.get("musik") || { leer: true };
    const vor = st.leer ? { ok: true, leer: false, titel: "Beispiel-Song mit etwas längerem Titel", kuenstler: "Künstler", album: "Album", app: "Deezer", spielt: true, pos: 52, dauer: 214 } : st;
    teil.state(vor); mini.state(vor);
    const cv = (window.PC.get("musik_cover") || {}).src; teil.cover(cv); mini.cover(cv);
    vorschau = { teil, mini };
    ortMalen();
  }
  // Mini-Bildschirm: zeigt, wo das Overlay sitzt
  function ortMalen() {
    const s = host.querySelector("#mb-schirm"), m = host.querySelector("#mb-mini");
    if (!s || !m) return;
    const sw_ = s.clientWidth, sh = s.clientHeight - 10, faktor = sw_ / 1600;   // Bildschirm etwa wie Full HD (etwas größer, damit man es erkennt)
    m.style.transform = `scale(${faktor})`; m.style.transformOrigin = "0 0";
    requestAnimationFrame(() => {
      const g = mini.groesse(), w = g.w * faktor, h = g.h * faktor, a = (C.abstand || 0) * faktor;
      let x, y;
      if (C.ort === "frei" && C.x != null) { x = C.x * sw_ / (screen.width * devicePixelRatio || 1920); y = C.y * sh / (screen.height * devicePixelRatio || 1080); }
      else {
        const [senk, waag] = (C.ort || "oben-mitte").split("-");
        x = waag === "links" ? a : waag === "rechts" ? sw_ - w - a : (sw_ - w) / 2;
        y = senk === "oben" ? a : sh - h - a;
      }
      m.style.left = Math.max(0, Math.min(sw_ - w, x)) + "px"; m.style.top = Math.max(0, Math.min(sh - h, y)) + "px";
      m.style.opacity = C.an ? (C.deckkraft || 100) / 100 : .25;
    });
  }

  let neuZeichnen = false;
  function setz(k, v, ganz) {
    C[k] = v;
    if (ganz) neuZeichnen = true;
    if (neuZeichnen) { neuZeichnen = false; const sc = host.closest(".ps-body"); const y = sc ? sc.scrollTop : 0; zeichnen(); if (sc) sc.scrollTop = y; }
    else if (vorschau) { vorschau.teil.cfg(C); vorschau.mini.cfg(C); ortMalen(); }
    clearTimeout(speichernT);
    speichernT = setTimeout(() => {
      window.PC.post("musik_cfg", { cfg: C }).then((r) => r && r.json()).then((r) => { if (r && r.cfg) { C = Object.assign(C, { x: r.cfg.x, y: r.cfg.y }); status("✓ Gespeichert"); } });
    }, 250);
  }
  function status(t) { const e = host && host.querySelector("#mb-st"); if (e) { e.textContent = t; clearTimeout(status.t); status.t = setTimeout(() => { e.textContent = ""; }, 1800); } }

  window.JMusikBau = {
    mount(el) {
      host = el;
      const r = window.PC.get("musik_cfg") || {};
      C = r.cfg || {}; STD = r.std || {};
      zeichnen();
    },
    // Ereignisse vom PC (über hud.js → JMusik)
    ev(type, d) {
      if (!host || !document.body.contains(host) || !vorschau) return;
      if (type === "musik" && !d.leer) { vorschau.teil.state(d); vorschau.mini.state(d); }
      else if (type === "musik_cover") { vorschau.teil.cover(d.src); vorschau.mini.cover(d.src); }
      else if (type === "musik_cfg" && d && (d.ort !== C.ort || d.x !== C.x || d.y !== C.y)) {   // am Bildschirm verschoben
        C.ort = d.ort; C.x = d.x; C.y = d.y;
        host.querySelectorAll("[data-ort]").forEach((e) => e.classList.toggle("on", e.dataset.ort === C.ort));
        ortMalen();
      }
    },
  };
})();

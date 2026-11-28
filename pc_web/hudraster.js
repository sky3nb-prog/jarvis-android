// Die Widgets des modularen HUD. Sie sehen aus wie im abgenommenen Entwurf und zeigen echte Daten:
// jedes Widget bringt die Kennungen mit, in die hud.js, handy.js und lage.js ohnehin schreiben
// (#i-temp, #ph-title, #e-kmh ...). Dadurch ist nichts nachgebaut – es läuft alles weiter wie vorher,
// nur eben in hübsch und frei anzuordnen.
// Knöpfe, an denen schon Handler hängen (Schnellstart, Handy-Kacheln), werden nicht neu verdrahtet:
// ein Klick auf die neue Kachel löst den Klick auf dem alten Knopf aus (data-klick).
// Die Mechanik steckt in raster.js, das Aussehen in widgets.css.
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const R = window.JRaster;
  if (!R || !$("jbrett")) return;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const kopf = (t) => '<div class="wt">' + t + "<s></s></div>";

  // --- Die Widgets -----------------------------------------------------------------------------
  // t: Name im Katalog, w/h: Standardgröße, min: kleinste Größe, seiten: wo es angeboten wird.
  // holt: übernimmt ein vorhandenes Element (Kugel, Karte) statt es nachzubauen.
  const T = {
    // ---------- überall ----------
    kugel_f: { t: "Vector", w: 6, h: 8, min: [3, 4], klasse: "jw-kugel", seiten: ["fokus"],
      holt: ["#f-sph", "#f-name", "#f-state"], kugelbau: true },
    kugel_i: { t: "Vector", w: 6, h: 7, min: [3, 4], klasse: "jw-kugel", seiten: ["info"],
      holt: ["#i-sph", "#i-name", "#i-state"], kugelbau: true },
    kugel_s: { t: "Vector", w: 4, h: 5, min: [3, 3], klasse: "jw-kugel", seiten: ["steuern"],
      holt: ["#s-sph", "#s-name", "#s-state"], kugelbau: true },
    kugel_l: { t: "Vector", w: 4, h: 4, min: [2, 2], klasse: "jw-kugel", seiten: ["lage"],
      holt: ["#l-sph"], flaeche: true },

    gespraech: { t: "Gespräch", w: 8, h: 3, min: [3, 2], breit: true, seiten: ["fokus", "info", "steuern"], bau: () =>
      kopf("GESPRÄCH") + '<div class="talk">' +
      '<div class="bl"><span class="who du">DU</span><p id="f-you">–</p></div>' +
      '<div class="bl"><span class="who ve">VECTOR</span><p id="f-jar">Bereit, wenn du es bist.</p></div></div>' },

    uhr: { t: "Uhrzeit", w: 4, h: 2, min: [2, 2], seiten: ["info", "fokus", "steuern"], bau: () =>
      kopf("HEUTE") + '<div class="gross" id="i-clock">--:--</div><div class="mut" id="i-date">–</div>' },

    wetter: { t: "Wetter", w: 4, h: 2, min: [2, 2], live: true, seiten: ["info", "fokus"], bau: () =>
      kopf('<span id="i-city">WETTER</span>') + '<div class="gross" id="i-temp">–°</div>' +
      '<div class="z"><span>gefühlt</span><b id="i-feel">–</b></div>' +
      '<div class="mehr"><div class="z"><span>Regen</span><b id="i-rain">–</b></div></div>' },

    system: { t: "PC-System", w: 4, h: 2, min: [2, 2], seiten: ["info", "fokus", "steuern"], bau: () =>
      kopf("SYSTEM") + '<div class="z"><span>CPU</span><b id="i-cpu">–</b></div>' +
      '<div class="z"><span>GPU</span><b id="i-gpu">–</b></div>' +
      '<div class="z"><span>RAM</span><b id="i-ram">–</b></div>' },

    gputemp: { t: "GPU-Last", w: 4, h: 2, min: [2, 2], seiten: ["info", "fokus", "steuern"], bau: () =>
      kopf("GRAFIKKARTE") + '<div class="gross" data-gpu-gross>–</div><div class="mut" data-gpu-mut>–</div>' },

    handy: { t: "Dein Handy", w: 4, h: 2, min: [2, 2], live: true, seiten: ["info", "fokus", "steuern"], bau: () =>
      kopf("DEIN HANDY") + '<div class="mut" id="i-handy">–</div>' },

    termine: { t: "Termine", w: 4, h: 3, min: [2, 2], live: true, seiten: ["info", "fokus", "steuern"], bau: () =>
      kopf("TERMINE") + '<div class="liste" id="i-termine">–</div>' },

    fuerdich: { t: "Für dich", w: 4, h: 3, min: [2, 2], live: true, seiten: ["info", "fokus"], bau: () =>
      kopf("FÜR DICH") + '<div class="mut" id="info-fuer">–</div>' },

    lage: { t: "Lage", w: 4, h: 2, min: [2, 2], seiten: ["info", "fokus", "steuern"], bau: () =>
      kopf("LAGE") + '<div class="mut" id="info-lage">Klick auf LAGE oder frag „Wie ist die Lage?“</div>' },

    verlauf: { t: "Verlauf", w: 4, h: 3, min: [2, 2], seiten: ["info", "fokus", "steuern"], bau: () =>
      kopf("ZULETZT") + '<div class="liste" id="i-log">–</div>' },

    schnell: { t: "Schnellstart", w: 8, h: 2, min: [3, 1], breit: true, seiten: ["info", "fokus", "steuern"],
      holt: ["#qb"], fliess: true },

    // ---------- Steuern ----------
    musik: { t: "Läuft gerade", w: 8, h: 2, min: [3, 2], breit: true, live: true, seiten: ["steuern", "fokus", "info"], bau: () =>
      kopf("LÄUFT AM HANDY") +
      '<div style="display:flex;align-items:stretch;gap:10px;height:calc(100% - 20px)">' +
      '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;min-width:0">' +
      '<div style="font-size:clamp(11px,1.1vw,14px);color:#e4fff3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" id="ph-title">–</div>' +
      '<div class="mut" id="ph-artist">nichts läuft</div></div>' +
      '<div class="eq" data-eq style="flex:1.2"></div></div>' },

    steuern: { t: "Handy steuern", w: 8, h: 4, min: [3, 2], breit: true, seiten: ["steuern", "fokus"], bau: () =>
      kopf("HANDY STEUERN") + '<div class="kach" data-kach></div>' },

    phbar: { t: "Handy-Status", w: 8, h: 2, min: [3, 1], breit: true, seiten: ["steuern"], holt: ["#ph-bar"], fliess: true },
    phcmd: { t: "Befehl ans Handy", w: 4, h: 2, min: [3, 1], seiten: ["steuern"], holt: [".st-cmd"], kopf: "BEFEHL ANS HANDY" },

    // ---------- Lage ----------
    globus: { t: "Globus und Karte", w: 8, h: 6, min: [4, 3], breit: true, klasse: "jw-karte", seiten: ["lage"],
      holt: ["#lmap", "#lorb", ".lhud", "#ltgt"], flaeche: true },
    lagetop: { t: "Überschrift und Filter", w: 6, h: 2, min: [3, 1], seiten: ["lage"], holt: ["#ltop"], fliess: true },

    lagezahl: { t: "Lage-Zähler", w: 4, h: 2, min: [2, 2], seiten: ["lage", "info", "fokus"], bau: () =>
      kopf("LAGE") + '<div class="gross" data-lz>–</div>' +
      '<div class="mut">Brennpunkte · <b data-lznah style="color:var(--akzent-l,#D98BFF)">–</b></div>' },

    lagefilter: { t: "Lage-Filter", w: 4, h: 2, min: [3, 1], seiten: ["lage"], bau: () =>
      kopf("WAS ZEIGEN") + '<div class="filt">' +
      ['<span data-m="stadt">IN DER NÄHE</span>', '<span data-m="fuer">FÜR DICH</span>',
       '<span class="on" data-m="welt">WELT</span>', '<span data-m="orte">ORTE</span>'].join("") + "</div>" },

    lagenah: { t: "In deiner Nähe", w: 4, h: 4, min: [3, 2], live: true, seiten: ["lage", "info", "fokus"], bau: () =>
      kopf("IN DEINER NÄHE") + '<div class="liste" data-meld="nah">–</div>' },

    lageliste: { t: "Lage-Meldungen", w: 4, h: 6, min: [3, 3], seiten: ["lage"], bau: () =>
      kopf("WAS SONST LÄUFT") + '<div class="liste" data-meld="rest">–</div>' },

    lagevector: { t: "Seine Einschätzung", w: 6, h: 3, min: [3, 2], breit: true, live: true, seiten: ["lage", "info"], bau: () =>
      kopf("VECTOR · LAGE") + '<div class="mut" id="ljartxt">holt die Lage …</div>' },

    lageorte: { t: "Deine Orte", w: 4, h: 2, min: [3, 1], seiten: ["lage"], holt: ["#lorte"], fliess: true },

    // ---------- weitere ----------
    gemerkt: { t: "Er hat gemerkt", w: 4, h: 3, min: [3, 2], seiten: ["fokus", "info"], bau: () =>
      kopf("ER HAT GEMERKT") + '<div class="mut" id="s-jar">–</div>' },

    schule: { t: "Schule morgen", w: 4, h: 3, min: [3, 2], seiten: ["info", "fokus"], bau: () =>
      kopf("SCHULE MORGEN") + '<div class="liste" data-schule>–</div>' },

    discord: { t: "Discord", w: 4, h: 3, min: [2, 2], seiten: ["fokus", "info", "steuern"], bau: () =>
      kopf("DISCORD") + '<div class="z"><span>im Kanal</span><b data-dcn>–</b></div><div class="ava" data-dcava></div>' },

    erinner: { t: "Erinnerungen", w: 4, h: 3, min: [2, 2], seiten: ["info", "fokus", "steuern"], bau: () =>
      kopf("ERINNERUNGEN") + '<div class="liste" data-erin>–</div>' },

    lautst: { t: "Lautstärke", w: 4, h: 3, min: [3, 2], seiten: ["steuern"], holt: ["#ph-vol"], kopf: "LAUTSTÄRKE AM HANDY" },
    phter: { t: "Termine am Handy", w: 4, h: 3, min: [3, 2], seiten: ["steuern"], holt: ["#ph-ter"], kopf: "NÄCHSTE TERMINE AM HANDY" },

    // ---------- ETS2 ----------
    ets2karte: { t: "ETS2 Karte", w: 8, h: 5, min: [3, 2], breit: true, klasse: "jw-karte", seiten: ["fokus", "info", "lage", "steuern"],
      holt: ["#i-ets2"], flaeche: true },
    ets2tacho: { t: "ETS2 Tacho", w: 4, h: 3, min: [2, 2], live: true, seiten: ["fokus", "info", "steuern"], bau: () =>
      kopf("GESCHWINDIGKEIT") +
      '<div style="display:flex;align-items:baseline;gap:5px"><div class="gross" style="font-size:clamp(22px,3vw,42px)" id="e-kmh">–</div><span class="mut">km/h</span></div>' +
      '<div class="mut" id="e-head">–</div>' },
    ets2tank: { t: "ETS2 Tank", w: 4, h: 3, min: [2, 2], seiten: ["fokus", "info", "steuern"], bau: () =>
      kopf("TANK") + '<div class="gross" id="e-tank">–</div><div class="bar"><u data-tankbar style="width:0%;background:#ffa03c"></u></div>' },
    ets2job: { t: "ETS2 Auftrag", w: 8, h: 4, min: [3, 2], breit: true, seiten: ["fokus", "info", "steuern"], bau: () =>
      kopf("AUFTRAG") + '<div style="font-size:clamp(11px,1.1vw,14px);color:#e4fff3" id="e-job">–</div>' +
      '<div class="z" style="margin-top:4px"><span>Ziel</span><b id="e-ziel">–</b></div>' +
      '<div class="z"><span>Lohn</span><b id="e-lohn">–</b></div>' },
    ets2schad: { t: "ETS2 Schaden", w: 4, h: 2, min: [2, 2], seiten: ["fokus", "info", "steuern"], bau: () =>
      kopf("SCHADEN") + '<div class="z"><span>Zugmaschine</span><b data-schad>–</b></div>' },
    ets2ruhe: { t: "ETS2 Ruhezeit", w: 4, h: 2, min: [2, 2], live: true, seiten: ["fokus", "info", "steuern"], bau: () =>
      kopf("SCHLAFEN IN") + '<div class="gross" id="e-ruhe">–</div>' },
  };

  // --- Anmelden ---------------------------------------------------------------------------------
  Object.keys(T).forEach((id) => {
    const d = T[id];
    R.registriere(id, {
      t: d.t, w: d.w, h: d.h, min: d.min, seiten: d.seiten, ohneTitel: true,
      klasse: ((d.klasse || "") + (d.bau ? " jw-neu" : "") + (d.live ? " jw-live" : "")).trim(),
      holt: d.holt,
      bau(inhalt, box) {
        if (d.bau) { inhalt.innerHTML = d.bau(box); nachbauen(inhalt, box); return; }
        if (d.kugelbau) {   // Kugel füllt das Widget, Name und Zustand liegen darüber – wie im Entwurf
          const k = [...inhalt.children];
          if (k[0]) k[0].classList.add("jw-flaeche");
          if (k[1]) k[1].classList.add("nam");
          if (k[2]) k[2].classList.add("zust");
          return;
        }
        if (d.kopf) inhalt.insertAdjacentHTML("afterbegin", kopf(d.kopf));
        if (d.fliess || d.kopf) [...inhalt.children].forEach((k) => k.classList.add("jw-fliess"));
        if (d.flaeche) [...inhalt.children].forEach((k) => k.classList.add("jw-flaeche"));
      },
    });
  });

  // --- Was nach dem Bauen noch zu tun ist ---------------------------------------------------------
  const KACHELN = [["☎", "Anrufen", '[data-ask="call"]'], ["◷", "Wecker", '[data-ask="wecker"]'],
    ["▦", "Termin", '[data-ask="termin"]'], ["✉", "WhatsApp", '[data-ask="whatsapp"]'],
    ["➜", "Route", '[data-ask="route"]'], ["☀", "Lampe", "#ph-lampe"], ["🔕", "Lautlos", "#ph-laut"],
    ["◎", "Finden", '[data-ctl*="finden"]'], ["⇪", "Lied rüber", '[data-op="media"]']];

  function nachbauen(inhalt, box) {
    const ka = inhalt.querySelector("[data-kach]");
    if (ka) {
      const sp = Math.max(2, Math.min(6, Math.floor((box.w || 8) / 1.7)));
      const ze = Math.max(1, Math.min(4, Math.floor(((box.h || 4) - 0.6) / 1.1)));
      ka.style.gridTemplateColumns = "repeat(" + sp + ",1fr)";
      ka.style.gridTemplateRows = "repeat(" + ze + ",1fr)";
      ka.innerHTML = KACHELN.slice(0, sp * ze).map((a) =>
        '<div class="kch" data-klick=\'' + a[2] + '\'><i>' + a[0] + "</i>" + esc(a[1]) + "</div>").join("");
    }
    const eq = inhalt.querySelector("[data-eq]");
    if (eq) eq.innerHTML = "<i></i>".repeat(Math.max(5, Math.min(26, Math.round((box.w || 8) * 2.2))));
  }

  // Klick auf eine neue Kachel löst den Klick auf dem alten Knopf aus – alle Handler bleiben gültig
  $("jbrett").addEventListener("click", (e) => {
    const k = e.target.closest("[data-klick]"); if (!k) return;
    const ziel = document.querySelector(k.dataset.klick) || (window.JRasterLager && window.JRasterLager(k.dataset.klick));
    if (ziel) ziel.click();
  });

  // --- Leben: Balken, Zahlen, die das HUD nicht selbst schreibt -----------------------------------
  let pegel = 0;
  function leben() {
    const reden = document.body.dataset.state === "speaking" || /spricht|antwortet/i.test(($("f-state") || {}).textContent || "");
    pegel += ((reden ? 1 : .18) - pegel) * .12;
    document.querySelectorAll("#jbrett .eq i").forEach((b, i) => {
      const v = (Math.sin(performance.now() / 180 + i * .7) * .5 + .5) * pegel + Math.random() * .12 * pegel;
      b.style.height = Math.max(6, v * 100) + "%";
    });
    // GPU-Zahl aus der System-Zeile ableiten, damit das Widget nicht leer bleibt
    const gpu = ($("i-gpu") || {}).textContent || "";
    document.querySelectorAll("#jbrett [data-gpu-gross]").forEach((e) => {
      const m = gpu.match(/([\d.,]+)\s*°/); e.textContent = m ? m[1] + "°" : (gpu.split("·")[0] || "–").trim();
    });
    document.querySelectorAll("#jbrett [data-gpu-mut]").forEach((e) => (e.textContent = gpu || "–"));
    const t = ($("e-tank") || {}).textContent || "";
    const mt = t.match(/([\d.,]+)\s*%/);
    document.querySelectorAll("#jbrett [data-tankbar]").forEach((e) => (e.style.width = (mt ? mt[1].replace(",", ".") : 0) + "%"));
    lageSpiegeln();
    requestAnimationFrame(leben);
  }

  // Die Lage-Karten, die lage.js füllt, als Meldungen im Entwurfs-Aussehen zeigen.
  // Antippen öffnet den ganzen Bericht – Text und Farbe kommen aus derselben Karte.
  let lageStand = "";
  function lageSpiegeln() {
    const lc = document.querySelector("#lcards, [data-jwid=lcards]");
    const ziele = document.querySelectorAll("#jbrett [data-meld]");
    const zaehler = document.querySelectorAll("#jbrett [data-lz]");
    if (!lc || (!ziele.length && !zaehler.length)) return;
    const stand = lc.innerHTML.length + "|" + lc.children.length;
    if (stand === lageStand) return;
    lageStand = stand;
    const stadt = ((document.querySelector("#seg-stadt, [data-jwid=seg-stadt]") || {}).textContent || "").trim();
    const karten = [...lc.querySelectorAll(".lcd")].map((c) => {
      const k = (c.querySelector(".k") || {}).textContent || "";
      return { art: k.split("·")[0].trim() || "MELDUNG", ort: (k.split("·")[1] || "").trim(),
               titel: (c.querySelector(".t") || {}).textContent || "",
               warum: (c.querySelector(".w") || {}).textContent || "",
               text: (c.querySelector(".x") || {}).textContent || "",
               farbe: (c.style.getPropertyValue("--c") || "#2a6b57").trim(),
               nah: !!stadt && k.toUpperCase().indexOf(stadt.toUpperCase()) >= 0 };
    });
    const nah = karten.filter((k) => k.nah), rest = karten.filter((k) => !k.nah);
    const html = (l) => l.length ? l.map((m, i) =>
      '<div class="meld' + (m.nah ? " nah" : "") + '" style="--f:' + esc(m.farbe) + '" data-ber="' + i + '">' +
      "<u>" + esc(m.art) + (m.nah ? " · NAH" : "") + "</u><b>" + esc(m.titel) + "</b>" +
      '<span class="qu">' + esc(m.ort || m.warum || "") + "</span></div>").join("")
      : '<div class="mut">Gerade keine Meldungen.</div>';
    ziele.forEach((z) => {
      const l = z.dataset.meld === "nah" ? nah : rest;
      z.innerHTML = html(l);
      z._meld = l;
    });
    zaehler.forEach((e) => (e.textContent = karten.length || "–"));
    document.querySelectorAll("#jbrett [data-lznah]").forEach((e) => (e.textContent = nah.length + " betreffen dich"));
  }
  requestAnimationFrame(leben);

  // Ab und zu hebt er ein Widget kurz hervor – das, bei dem sich gerade etwas getan hat,
  // sonst ein zufälliges. Nur ein kurzes Aufleuchten, nichts Aufdringliches.
  let zuletztGehoben = 0;
  const merker = new Map();
  setInterval(() => {
    const alle = [...document.querySelectorAll("#jbrett .jw:not(.jw-kugel)")];
    if (!alle.length || document.hidden) return;
    let neu = null;
    for (const w of alle) {                       // hat sich bei einem der Text geändert?
      const t = (w.textContent || "").slice(0, 400);
      if (merker.has(w) && merker.get(w) !== t) neu = w;
      merker.set(w, t);
    }
    const jetzt = Date.now();
    if (!neu && jetzt - zuletztGehoben < 14000) return;
    const ziel = neu || alle[(Math.random() * alle.length) | 0];
    if (!ziel) return;
    zuletztGehoben = jetzt;
    ziel.classList.remove("jw-hebt"); void ziel.offsetWidth; ziel.classList.add("jw-hebt");
    setTimeout(() => ziel.classList.remove("jw-hebt"), 2700);
  }, 4000);

  // --- Meldungen groß öffnen ----------------------------------------------------------------------
  const ber = document.createElement("div"); ber.id = "jbericht"; document.body.appendChild(ber);
  ber.addEventListener("click", (e) => { if (e.target === ber || e.target.closest("[data-zu]")) ber.classList.remove("auf"); });
  function bericht(d) {
    ber.style.setProperty("--f", d.farbe || "#9FE1CB");
    ber.innerHTML = '<div class="bx"><div class="art">' + esc(d.art || "MELDUNG") + "</div><h3>" + esc(d.titel) + "</h3>" +
      '<div class="qz">' + esc(d.quelle || "") + (d.wann ? " · " + esc(d.wann) : "") + "</div>" +
      "<p>" + esc(d.text || "Kein weiterer Text vorhanden.") + "</p>" +
      '<div class="btn"><span class="pri" data-vor>▶ Vorlesen</span>' +
      (d.url ? '<span data-browser>Im Browser öffnen</span>' : "") +
      '<span data-zu>Schließen</span></div></div>';
    ber.querySelector("[data-vor]").addEventListener("click", () => {
      try { window.PC.post("cmd", { text: "lies mir vor: " + d.titel + ". " + (d.text || "") }); } catch (x) {}
      ber.classList.remove("auf");
    });
    const b = ber.querySelector("[data-browser]");
    if (b) b.addEventListener("click", () => {
      try { window.PC.post("cmd", { text: "öffne die Seite " + d.url }); } catch (x) {}
      ber.classList.remove("auf");
    });
    ber.classList.add("auf");
  }
  // Eine Meldung antippen: der ganze Bericht geht auf
  document.addEventListener("click", (e) => {
    const m = e.target.closest("#jbrett .meld");
    if (!m) return;
    const box = m.closest("[data-meld]");
    const d = box && box._meld && box._meld[+m.dataset.ber];
    if (d) bericht({ art: d.art, titel: d.titel, quelle: d.ort, wann: d.warum, text: d.text, farbe: d.farbe });
  });
  // Auch die Karten auf der Lage-Seite selbst: antippen öffnet den ganzen Bericht
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".lcd");
    if (!c || e.target.closest("#jbrett") || e.target.closest(".fb")) return;
    const k = (c.querySelector(".k") || {}).textContent || "MELDUNG";
    const titel = (c.querySelector(".t") || {}).textContent || "";
    if (!titel) return;
    bericht({ art: k.split("·")[0].trim(),
      quelle: (c.dataset.quelle || (k.split("·")[1] || "")).trim(),
      titel, wann: (c.querySelector(".w") || {}).textContent || "",
      text: (c.querySelector(".x") || {}).textContent || "",
      url: c.dataset.link || "",
      farbe: (c.style.getPropertyValue("--c") || "#9FE1CB").trim() });
  });

  // Lage-Filter: schaltet die echte Leiste mit
  document.addEventListener("click", (e) => {
    const f = e.target.closest("#jbrett .filt span[data-m]");
    if (!f) return;
    f.parentNode.querySelectorAll("span").forEach((x) => x.classList.toggle("on", x === f));
    const echt = document.querySelector('#ltop .seg span[data-m="' + f.dataset.m + '"]') ||
                 (window.JRasterLager && window.JRasterLager('.seg span[data-m="' + f.dataset.m + '"]'));
    if (echt) echt.click();
    lageStand = "";
  });
  window.JBericht = bericht;

  let S_WIDGETS = "";
  try { S_WIDGETS = (window.PC.get("settings") || {}).hud_widgets || ""; } catch (e) {}

  // --- Automatische Anordnung ----------------------------------------------------------------------
  // Du sagst nur, WAS du sehen willst – wohin es kommt, rechnet er aus. Wenige Widgets werden groß,
  // viele werden kleiner. Die Kugel sitzt immer mittig, Breites legt sich unter sie.
  const SP = 16, ZE = 12;
  function autoAnordnen(ids) {
    ids = (ids || []).filter((i) => T[i]);
    if (!ids.length) return [];
    const kugel = ids.find((i) => (T[i].klasse || "").indexOf("jw-kugel") >= 0);
    const rest = ids.filter((i) => i !== kugel);
    const breit = rest.filter((i) => T[i].breit);
    const schmal = rest.filter((i) => !T[i].breit);
    const raus = [];

    // Unten quer: breite Widgets
    let unten = 0;
    if (breit.length) unten = breit.length <= 2 ? 3 : breit.length <= 4 ? 6 : 8;
    const obenH = ZE - unten;

    if (!kugel) {
      // Ohne Kugel: alles gleichmäßig über die Fläche
      const spalten = Math.min(4, Math.max(1, Math.ceil(Math.sqrt(schmal.length))));
      const breiteJe = Math.floor(SP / spalten);
      const proSp = Math.ceil(schmal.length / spalten) || 1;
      const hoeheJe = Math.max(2, Math.floor(obenH / proSp));
      schmal.forEach((id, i) => {
        const sp = i % spalten, ze = Math.floor(i / spalten);
        raus.push([id, sp * breiteJe, Math.min(obenH - hoeheJe, ze * hoeheJe), breiteJe, hoeheJe]);
      });
    } else {
      const seite = schmal.length <= 4 ? 4 : schmal.length <= 8 ? 4 : 5;   // Spalten links und rechts
      const kx = seite, kw = SP - 2 * seite;
      raus.push([kugel, kx, 0, kw, obenH]);
      const links = schmal.slice(0, Math.ceil(schmal.length / 2));
      const rechts = schmal.slice(Math.ceil(schmal.length / 2));
      // Jedes Widget bekommt die Hoehe, die es braucht – nicht einfach die Spalte durch die Anzahl.
      // Wetter mit zwei Zeilen wird dadurch nicht mehr halbseitengross.
      [[links, 0], [rechts, SP - seite]].forEach(([liste, x]) => {
        if (!liste.length) return;
        const will = liste.map((id) => Math.max(2, T[id].h || 2));
        const summe = will.reduce((a2, b2) => a2 + b2, 0);
        let hs = will;
        if (summe > obenH) {                       // zu viel: gleichmaessig stauchen, mindestens 2
          const f = obenH / summe;
          hs = will.map((h) => Math.max(2, Math.round(h * f)));
          let ueber = hs.reduce((a2, b2) => a2 + b2, 0) - obenH;
          for (let i = hs.length - 1; i >= 0 && ueber > 0; i--) {
            const weg = Math.min(ueber, hs[i] - 2);
            hs[i] -= weg; ueber -= weg;
          }
        } else if (summe < obenH) {                 // Platz uebrig: nur das letzte waechst mit
          hs = will.slice(); hs[hs.length - 1] += obenH - summe;
        }
        let y = 0;
        liste.forEach((id, i) => { raus.push([id, x, y, seite, hs[i]]); y += hs[i]; });
      });
    }

    // Die breiten unten nebeneinander, wenn es zwei sind, sonst untereinander
    if (breit.length) {
      if (breit.length === 1) raus.push([breit[0], 0, obenH, SP, unten]);
      else {
        const proZeile = 2, h = Math.max(2, Math.floor(unten / Math.ceil(breit.length / proZeile)));
        const bw = Math.floor(SP / proZeile);
        breit.forEach((id, i) => {
          const sp = i % proZeile, ze = Math.floor(i / proZeile);
          raus.push([id, sp * bw, Math.min(ZE - h, obenH + ze * h), bw, h]);
        });
      }
    }
    return raus;
  }

  // Was auf welcher Seite gezeigt wird – das stellst du in den Einstellungen ein
  const AUSWAHL = {
    fokus:   ["uhr", "wetter", "system", "verlauf", "kugel_f", "termine", "handy", "fuerdich", "gespraech"],
    info:    ["uhr", "wetter", "system", "kugel_i", "termine", "fuerdich", "lage", "schnell"],
    lage:    ["lagezahl", "lagefilter", "lagenah", "globus", "lageliste", "lagevector"],
    steuern: ["kugel_s", "lautst", "phter", "musik", "steuern"],
  };

  // --- Auslieferungs-Anordnung ---------------------------------------------------------------------
  // Die Auslieferungs-Anordnung rechnet sich aus der Auswahl – für jeden Modus dieselbe Rechnung,
  // nur mit anderen Widgets.
  const MODUS_EXTRA = {
    gaming:  { fokus: ["system", "gputemp", "discord", "kugel_f", "fuerdich", "handy", "musik"] },
    ets2:    { fokus: ["ets2tacho", "ets2tank", "ets2ruhe", "ets2schad", "kugel_f", "wetter", "handy", "ets2karte"] },
    schule:  { fokus: ["uhr", "schule", "termine", "kugel_f", "handy", "wetter", "gespraech"] },
  };
  function auswahl(modus, seite) {
    let eigen = null;
    try {
      const p = JSON.parse(S_WIDGETS || "{}");
      eigen = (p[modus] && p[modus][seite]) || (p.normal && p.normal[seite]) || null;
    } catch (e) {}
    return eigen || (MODUS_EXTRA[modus] && MODUS_EXTRA[modus][seite]) || AUSWAHL[seite] || [];
  }
  const STD = { pc: {} };
  ["normal", "gaming", "ets2", "schule"].forEach((m) => {
    STD.pc[m] = {};
    ["fokus", "info", "lage", "steuern"].forEach((se) => { STD.pc[m][se] = autoAnordnen(auswahl(m, se)); });
  });
  R.standard(STD);

  // --- An- und Abschalten ---------------------------------------------------------------------------
  let an = false;
  function schalter(v) {
    an = !!v;
    R.edit(false);
    seiteSetzen(window.JHudCur ? window.JHudCur() : "fokus");
    if (an) R.modus((window.JModi && window.JModi.aktuell && window.JModi.aktuell()) || "normal");
  }

  // Das Verschieben von Hand ist ausgeblendet – die Anordnung rechnet er selbst.
  // Der Code dafür bleibt in raster.js liegen, falls wir ihn wieder hervorholen wollen.
  window.JRasterNachMalen = () => {};

  // Lage und Steuern bleiben so, wie sie waren – da war der alte Aufbau besser.
  // Nur Fokus und Info laufen über die Widgets.
  const MIT_RASTER = ["fokus", "info"];
  // Auch ohne Raster gilt deine Auswahl: die alten Karten, die du abgewählt hast, bleiben weg.
  const KLASSISCH = {
    uhr: "#k-heute", wetter: "#k-wetter", system: "#k-system", handy: "#k-handy",
    termine: "#k-termine", fuerdich: "#info-fuer-card", lage: "#k-lage", verlauf: "#k-verlauf",
    schnell: "#qb", gespraech: "#f-talk", ets2karte: "#i-ets2",
  };
  function klassischAnwenden(seite) {
    const modus = (window.JModi && window.JModi.aktuell && window.JModi.aktuell()) || "normal";
    const drin = auswahl(modus, seite);
    Object.keys(KLASSISCH).forEach((id) => {
      const el = document.querySelector(KLASSISCH[id]);
      if (!el || !T[id]) return;
      const gehoert = (T[id].seiten || []).indexOf(seite) >= 0;
      if (!gehoert) { el.style.removeProperty("display"); return; }
      if (drin.indexOf(id) >= 0) el.style.removeProperty("display");
      else el.style.display = "none";
    });
  }

  function seiteSetzen(m) {
    const mit = an && MIT_RASTER.indexOf(m) >= 0;
    if (mit) { R.an(true); R.seite(m); } else { R.an(false); klassischAnwenden(m); }
    dispatchEvent(new Event("resize"));     // Kugelgröße und Hintergrund neu vermessen
  }
  const altMode = window.JHudMode;
  window.JHudMode = (m, save) => { const r = altMode ? altMode(m, save) : undefined; seiteSetzen(m); return r; };
  new MutationObserver(() => seiteSetzen(document.body.dataset.mode || "fokus"))
    .observe(document.body, { attributes: true, attributeFilter: ["data-mode"] });

  R.start({ board: $("jbrett"), raster: $("jraster"), ghost: $("jgeist"), geraet: "pc",
            seite: "fokus", modus: "normal" });

  let S = {}; try { S = window.PC.get("settings") || {}; } catch (e) {}
  schalter(!!S.hud_raster);
  // Für die Auswahlliste in den Einstellungen: was es pro Seite gibt und was voreingestellt ist
  window.JWidgetListe = () => {
    const raus = { fokus: [], info: [], lage: [], steuern: [] };
    Object.keys(T).forEach((id) => {
      (T[id].seiten || []).forEach((se) => { if (raus[se]) raus[se].push([id, T[id].t]); });
    });
    Object.keys(raus).forEach((se) => raus[se].sort((a, b) => a[1].localeCompare(b[1], "de")));
    return raus;
  };
  window.JWidgetStandard = (modus, seite) =>
    (MODUS_EXTRA[modus] && MODUS_EXTRA[modus][seite]) || AUSWAHL[seite] || [];
  window.JHudRaster = { an: schalter, edit: (v) => R.edit(v) };
})();

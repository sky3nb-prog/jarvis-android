// Jarvis Handy-App – Oberfläche (Etappe 1: Kugel, Design, Reden mit Jarvis, Wetter/Uhr)
(function () {
  const $ = (id) => document.getElementById(id);
  const A = window.Android || null;   // Brücke zur App (Kotlin)
  const { Sphere, Rings } = window.JarvisGfx;

  // Echte 3D-Kugel (WebGL); falls das Handy kein WebGL kann, die alte flache Kugel
  const mkSphere = (c, seed) => { try { return new window.Sphere3D(c, seed); } catch (e) { return new Sphere(c, seed); } };
  // Schneller Start (27.12.): jede Seite bekommt ihre Kugel erst, wenn man sie zum ersten Mal sieht.
  const spheres = {}, brains = {}, kugelStand = { state: "idle", power: true };
  function kugel(v) {
    if (spheres[v] || !["fokus", "info", "steuern"].includes(v)) return spheres[v];
    const s = spheres[v] = mkSphere(document.querySelector(`#sphere-${v} canvas`), 3);
    s.state = kugelStand.state; s.power = kugelStand.power; if (!s.power) s.pw = 0;
    const c = document.querySelector(`#sphere-${v} canvas.brain`);
    if (c && window.JarvisBrain && s.gl) brains[v] = new window.JarvisBrain(c, s);
    return s;
  }
  kugel("fokus");
  let powerOn = true;
  // Hintergrund: der gewachsene Strang oder die Datenbahnen, die auf ihn zulaufen (Anzeige -> Hintergrund)
  const BG_KEY = "vector_hud_bg";
  const bgArt = () => { try { return localStorage.getItem(BG_KEY) || "strang"; } catch (e) { return "strang"; } };
  /** Wo steht seine Kugel gerade auf dem Bildschirm? (CSS-Pixel – gilt auch im Raster, wo sie im Widget sitzt) */
  function kugelZiel() {
    for (const id of ["sphere-" + view, "sphere-fokus", "sphere-info", "sphere-steuern"]) {
      const el = document.getElementById(id); if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 20 && r.bottom > 0 && r.top < innerHeight) return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width * .42 };
    }
    return null;
  }
  function bgBauen() {
    const K = (bgArt() === "bahnen" && window.Bahnen) ? window.Bahnen : window.Strand;
    const b = new K($("strand"), 4);
    b.target = kugelZiel;
    return b;
  }
  let strand = bgBauen();
  window.JHintergrund = {
    art: bgArt,
    setzen(a) {
      try { localStorage.setItem(BG_KEY, a); } catch (e) {}
      const alt = strand;
      strand = bgBauen();
      strand.offset = alt.offset; strand.level = alt.level; strand.power = alt.power;
    },
  };
  let strandTarget = 0, dragging = false;
  const rings = new Rings(document.querySelector("#sphere-info canvas.rings"));
  let view = "fokus", talking = false, level = 0, target = 0;

  // --- Tabs ---
  const ORDER = ["zentrum", "fokus", "info", "lage", "steuern"];   // Kontrollzentrum (zentrum.js) liegt links neben Fokus
  const platzNr = (v) => Math.max(0, ORDER.indexOf(v) - 1);   // der Hintergrund hat vier Seiten, links bleibt er stehen
  const tabs = (v) => document.querySelectorAll(".tab").forEach((e) => e.classList.toggle("on", e.dataset.v === (v === "zentrum" ? "fokus" : v)));
  const el = (v) => $("v-" + v);
  // Solange etwas gleitet, ruht alles Teure: keine Glas-Unschärfe (glas.css, html.wischt), Kugel und Netz halten kurz still
  let gleitet = false, gleitT = 0;
  const gleiten = (an) => { clearTimeout(gleitT); if (an !== gleitet) { gleitet = an; document.documentElement.classList.toggle("wischt", an); } };
  function mark(v) {
    gleiten(false);
    view = v; strandTarget = platzNr(v); dragging = false;
    if (v === "lage" && window.JLage) window.JLage.shown();
    if (window.JSteuern && (v === "steuern" || v === "info")) window.JSteuern.refresh(v === "steuern");
    document.querySelectorAll(".view").forEach((e) => { e.classList.toggle("active", e.id === "v-" + v); e.classList.remove("peek", "slide"); e.style.transform = ""; });
    tabs(v); if (v === "zentrum" && window.JZentrum) window.JZentrum.malen();
    document.querySelectorAll("#dots i").forEach((d, i) => d.classList.toggle("on", ORDER[i] === v));
  }
  // Seitenwechsel (28.12.): gleitet mit dem Finger und federt weich aus; die Seite, die geht, tritt einen Schritt zurück
  const wand = (x) => { const u = Math.min(1, Math.abs(x / window.innerWidth)); return `translate3d(${x.toFixed(1)}px,0,0) scale(${(1 - u * .07).toFixed(4)})`; };
  // Inhalte der neuen Seite klappen kurz nacheinander auf
  function aufklappen(b) {
    [...b.children].filter((e) => e.offsetParent !== null && !e.matches(".topbar, .sphere-wrap, #lmap, #lorb, .lhud")).slice(0, 9).forEach((e, i) => {
      e.style.setProperty("--ad", i * 34 + "ms"); e.classList.remove("auf3"); void e.offsetWidth; e.classList.add("auf3"); setTimeout(() => e.classList.remove("auf3"), 700 + i * 34); });
  }
  // Seite wechseln, mit Gleiten in die richtige Richtung
  function show(v, fromDx) {
    if (v === view) { mark(v); return; }
    const a = el(view), b = el(v), W = window.innerWidth, dir = ORDER.indexOf(v) > ORDER.indexOf(view) ? 1 : -1;
    const dx = fromDx || 0;
    gleiten(true);
    b.classList.add("peek"); b.style.transform = wand(dir * W + dx);
    a.style.transform = wand(dx);
    void b.offsetWidth;
    a.classList.add("slide"); b.classList.add("slide");
    a.style.transform = wand(-dir * W); b.style.transform = wand(0);
    if (!dx) aufklappen(b);
    view = v;   // die neue Kugel läuft schon während des Gleitens
    strandTarget = platzNr(v); dragging = false;   // Karte und PC-Stand holt mark() erst, wenn die Seite steht – sonst stockt das Gleiten
    tabs(v); if (v === "zentrum" && window.JZentrum) window.JZentrum.malen();
    document.querySelectorAll("#dots i").forEach((d, i) => d.classList.toggle("on", ORDER[i] === v));
    setTimeout(() => { if (view === v) mark(v); }, 540);
  }
  document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => show(t.dataset.v)));
  // Screens von außen umschalten (Modi nutzen das: ein Modus kann den Bildschirm festhalten).
  // Gleiche Namen wie am PC, damit modi.js auf beiden Geräten dieselbe Datei bleibt.
  window.show = show;
  window.JHudSet = (v) => { if (ORDER.includes(v)) show(v); };
  window.JHudCur = () => view;

  // --- Wischen zwischen Fokus / Info / Lage / Steuern ---
  (function swipe() {
    let x0 = 0, y0 = 0, t0 = 0, dx = 0, mode = 0, nb = null, dir = 0, bild = 0, W = window.innerWidth, spur = [];   // mode: 0 offen, 1 waagrecht, 2 senkrecht
    const app = $("app");
    app.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1 || $("settings").classList.contains("on") || e.target.closest("nav") || e.target.closest("input[type=range], .mix")) { mode = 2; return; }
      if (view === "lage" && window.JLage && !window.JLage.swipeOk(e.target, e.touches[0].clientX)) { mode = 2; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = performance.now(); dx = 0; mode = 0; nb = null; W = window.innerWidth; spur = [];
    }, { passive: true });
    app.addEventListener("touchmove", (e) => {
      if (mode === 2) return;
      const mx = e.touches[0].clientX - x0, my = e.touches[0].clientY - y0;
      if (mode === 0) {
        if (Math.abs(mx) < 12 && Math.abs(my) < 12) return;
        mode = Math.abs(mx) > Math.abs(my) * 1.2 ? 1 : 2;
        if (mode === 2) return;
        x0 += Math.sign(mx) * 12;   // ab hier zählt der Finger, sonst springt die Seite beim Losziehen
        gleiten(true);
      }
      spur.push([performance.now(), e.touches[0].clientX]); if (spur.length > 6) spur.shift();
      fx = e.touches[0].clientX; if (!bild) bild = requestAnimationFrame(ziehen);   // höchstens einmal pro Bild
    }, { passive: true });
    let fx = 0;
    function ziehen() {
      bild = 0; if (mode !== 1) return;
      const i = ORDER.indexOf(view), mx = fx - x0;
      dir = mx < 0 ? 1 : -1;
      const nv = ORDER[i + dir];
      dx = nv ? mx : mx * 0.3;   // am Rand nur ein bisschen nachgeben
      const cur = el(view);
      cur.classList.add("dragging"); cur.style.transform = wand(dx);
      dragging = true; strand.offset = Math.max(0, i - 1 - dx / W);
      const nEl = nv ? el(nv) : null;
      if (nb && nb !== nEl) { nb.classList.remove("peek", "dragging"); nb.style.transform = ""; }
      nb = nEl;
      if (nb) { nb.classList.add("peek", "dragging"); nb.style.transform = wand(dx + dir * W); }
    }
    const end = () => {
      if (mode !== 1) { mode = 0; return; }
      if (bild) { cancelAnimationFrame(bild); ziehen(); }
      mode = 0;
      // Schwung der letzten Millisekunden zählt, nicht der Schnitt: kurzes Schnippen reicht, Zurückziehen bricht ab
      const a = spur[0], z = spur[spur.length - 1], vx = z && z[0] > a[0] && performance.now() - z[0] < 90 ? (z[1] - a[1]) / (z[0] - a[0]) : 0, hin = vx * -dir;
      const i = ORDER.indexOf(view), nv = ORDER[i + dir];
      document.querySelectorAll(".view").forEach((e) => e.classList.remove("dragging"));
      dragging = false;
      if (nv && (hin > 0.35 || (Math.abs(dx) > W * 0.3 && hin > -0.2))) show(nv, dx);
      else {   // zurückschnappen
        const cur = el(view); cur.classList.add("slide"); cur.style.transform = wand(0);
        if (nb) { nb.classList.add("slide"); nb.style.transform = wand(dir * W); }
        const keep = view; setTimeout(() => { if (view === keep) mark(keep); }, 540);
      }
      nb = null;
    };
    app.addEventListener("touchend", end); app.addEventListener("touchcancel", end);
  })();

  // --- Reden ---
  function toggleTalk() {
    if (A) A.toggleTalk(); else toast("Nur in der App verfügbar.");
  }
  $("callbtn").addEventListener("click", toggleTalk);
  // Das Schreibfeld ist immer zu sehen (30.12.): erst wird die Kugel kleiner, dann der Text zum Scrollen. Mit offener Tastatur
  // bleiben nur Gespräch und Schreibfeld stehen, sonst wäre auf dem halben Bildschirm kein Platz mehr.
  let hoch = 0, breit = 0;
  function platz() {
    if (innerWidth !== breit) { breit = innerWidth; hoch = 0; } hoch = Math.max(hoch, innerHeight);
    const v = $("v-fokus"), k = $("sphere-fokus"), t = $("talkbox"), tb = $("typefeld");
    const tippt = document.activeElement === $("tb-in") && innerHeight < hoch * .78; document.body.classList.toggle("tippt", tippt);
    if (!v.classList.contains("active") || document.body.classList.contains("jw-on")) { t.style.maxHeight = ""; return; }
    k.style.width = k.style.height = t.style.maxHeight = "";
    const zuviel = () => tb.getBoundingClientRect().bottom + (tippt ? 4 - innerHeight : 6 - Math.min($("dots").getBoundingClientRect().top - 2, v.getBoundingClientRect().bottom));
    let z = zuviel(); if (z <= 1) return;
    if (!tippt) { k.style.width = k.style.height = Math.max(Math.min(110, innerWidth * .3), Math.min(k.offsetWidth, Math.max(innerWidth * .42, k.offsetWidth - z))) + "px"; z = zuviel(); }
    if (z > 1) { t.style.maxHeight = Math.max(76, t.offsetHeight - z) + "px"; z = zuviel(); }
    if (z > 1 && !tippt) k.style.width = k.style.height = Math.max(70, k.offsetWidth - z) + "px";
  }
  // Neue Antwort: ihr Anfang steht oben im Kasten, nicht die Mitte vom letzten Mal
  function anfang() { platz(); const t = $("talkbox"), z = $("last-jar").parentElement, hin = z.getBoundingClientRect().top - t.getBoundingClientRect().top + t.scrollTop - 8;
    t.scrollTop = t.scrollHeight > t.clientHeight + 4 ? hin : 0; }
  { let warte = 0; const bald = () => { if (!warte) warte = requestAnimationFrame(() => { warte = 0; platz(); }); };
    new MutationObserver(bald).observe($("talkbox"), { childList: true, characterData: true, subtree: true }); window.addEventListener("resize", bald);
    if (window.ResizeObserver) { const o = new ResizeObserver(bald); for (const i of ["v-fokus", "typefeld", "nav"]) if ($(i)) o.observe($(i)); }   // Leisten bekommen ihre Höhe erst nach dem Start: sonst bleibt das Schreibfeld angeschnitten
    $("tb-in").addEventListener("focus", bald); $("tb-in").addEventListener("blur", () => setTimeout(bald, 60)); }
  let curState = "ended", getippt = false;
  document.querySelectorAll(".sphere-wrap").forEach((w) => w.addEventListener("click", () => {
    if (view !== "fokus") show("fokus");
    if (window.Lumi && document.body.classList.contains("lumi-hier")) window.Lumi.tippen();
    else if (A && curState === "speaking") A.interrupt(); else toggleTalk();  // spricht sie: nur unterbrechen
  }));

  if (window.Lumi) { // Lumi antippen = reden oder unterbrechen. Hört sie schon zu, bleibt sie dran (früher schaltete jeder zweite Tipp sie ab). Beenden: Knopf, „Stopp“ oder Avatar-Modus schließen.
    window.Lumi.tippen = () => { if (A && curState === "speaking") A.interrupt(); else if (!talking) toggleTalk(); else window.Lumi.nicke(); };
    addEventListener("lumi-avatar", () => { if (!window.Lumi.solo() && talking && A && A.stopTalk) A.stopTalk(); });
     window.Lumi.redeLos = () => { if (A && A.startTalk && !talking) A.startTalk(); }; }
  const STATES = { connecting: "verbinde …", listening: "hört zu …", thinking: "denkt nach …", speaking: "spricht …",
                   ended: "bereit", idle: "bereit" };
  function setState(st) {
    curState = st;
    const nurGetippt = st === "thinking" && getippt; if (st !== "thinking") getippt = false;   // Geschriebenes ist kein Gespräch: der Knopf bleibt „Gespräch starten“
    talking = st !== "ended" && st !== "idle" && !nurGetippt;
    $("fokus-state").textContent = !talking && !powerOn ? "schläft" : (STATES[st] || st);
    $("callbtn").textContent = talking ? "Gespräch beenden" : "Gespräch starten";
    if ($("callbtn").classList.contains("live") !== talking) { $("callbtn").classList.toggle("live", talking); platz(); }
    $("fokus-hint").textContent = talking ? "Sprich einfach – du kannst sie jederzeit unterbrechen"
                                          : "Tipp auf Lumi oder die Kugel, um zu reden";
    kugelStand.state = st; Object.values(spheres).forEach((s) => (s.state = st)); if (window.Lumi) window.Lumi.zustand(st);
    if (!talking) target = 0;
    applyLook();
  }

  let toastTimer = 0;
  function toast(text) {
    const t = $("toast"); t.textContent = text; t.style.display = "block";
    clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.style.display = "none"), 5000);
  }

  // Anhang im Schreibfeld (30.12.): der Plus-Knopf wird zum Vorschaubild, noch mal tippen nimmt es wieder weg
  let anhang = null; const TB_TEXT = $("tb-in").placeholder;
  function anhangZeigen(a) {
    anhang = a; const b = $("tb-plus"); if (!b) return;
    b.classList.toggle("da", !!a); b.classList.toggle("laedt", !!a && a.stufe === "laedt");
    b.style.backgroundImage = a && a.bild ? `url(data:image/jpeg;base64,${a.bild})` : ""; b.textContent = !a ? "＋" : a.bild ? "✕" : a.stufe === "laedt" ? "" : "✕";
    b.setAttribute("aria-label", a ? "Anhang entfernen" : "Foto, Video oder Datei anhängen");
    $("tb-in").placeholder = !a ? TB_TEXT : a.stufe === "laedt" ? "wird vorbereitet … Frag schon mal" : a.art === "text" || a.art === "pdf" ? "Frage dazu, oder leer = zusammenfassen" : "Was willst du wissen? Leer = Was ist das?";
  }
  if ($("tb-plus")) {
    $("tb-plus").addEventListener("click", () => { if (anhang) { anhangZeigen(null); A && A.anhangWeg && A.anhangWeg(); return; }
      if (A && A.anhang) $("ask-anhang").classList.add("on"); else toast("Nur in der App verfügbar."); });
    $("ask-anhang").addEventListener("click", (e) => { const b = e.target.closest("[data-ah]"); if (!b && e.target !== $("ask-anhang")) return;
      $("ask-anhang").classList.remove("on"); if (b && b.dataset.ah) A.anhang(b.dataset.ah); });
  }

  // Schreiben statt reden: getippt = leise Antwort als Text
  function tbSend() {
    const t = $("tb-in").value.trim(), ah = anhang; if ((!t && !ah) || !A || !A.askText) return;
    $("tb-in").value = ""; $("tb-in").blur(); $("talkbox").classList.add("long");
    $("last-you").textContent = (ah ? "[" + (ah.name || "Anhang") + "] " : "") + (t.length > 400 ? t.slice(0, 400) + " …" : t);
    $("last-jar").textContent = ah ? (ah.art === "text" ? "liest es sich durch …" : "schaut es sich an …") : t.length > 1800 ? "liest es sich durch …" : "denkt nach …";
    getippt = true;
    if (ah) { anhangZeigen(null); A.askAnhang(t); } else A.askText(t);
  }
  if ($("tb-send")) {
    $("tb-send").addEventListener("click", tbSend);
    $("tb-in").addEventListener("keydown", (e) => { if (e.key === "Enter") tbSend(); });
  }

  window.jarvis = {
    onEvent(type, data) {
      if (type === "state") setState(data.state);
      else if (type === "user" || type === "partial") { $("last-you").textContent = data.text; if (type === "user" && window.Lumi) window.Lumi.hoert(data.text); }
      else if (type === "needkey") askKey();
      else if (type === "konto" && data && data.reset) toast(data.text || "");
      else if (type === "scanlogin") toast((data && data.text) || "");
      else if (type === "anhang") { if (data.stufe === "fehler") { anhangZeigen(null); toast(data.text); } else if (data.stufe === "laedt" || anhang) anhangZeigen(data); }
      else if (type === "agent") { $("last-jar").textContent = data.text; anfang(); if (window.Lumi) window.Lumi.sagt(data.text); }
      else if (type === "silvester") { if (window.JFest) window.JFest.los(data.ziel, data.probe); }
      else if (type === "rueckliste") { if (window.JJahr) window.JJahr.liste(data.l || []); }
      else if (type === "jahr") { if (window.JJahr) window.JJahr.daten(data); }
      else if (type === "zettel") { if (window.JZettel) window.JZettel.holen(); }
      else if (type === "lumilage") { if (window.JWelt) window.JWelt.lage(data); }
      else if (type === "geste" && (data.name === "album" || data.name === "buch")) { if (window.JWelt) window.JWelt.auf(data.name); }
      else if (type === "lumiwetter") { if (window.Lumi && window.Lumi.wetter) window.Lumi.wetter(data); }
      else if (type === "geste" && data.name === "garderobe") { if (window.JGarderobe) window.JGarderobe.auf(); }
      else if (type === "geste" && data.name === "zentrum") show("zentrum");
      else if (type === "geste" && data.name === "jahr") { if (window.JJahr) window.JJahr.auf(); }
      else if (type === "geste") { if (view !== "fokus") show("fokus"); if (window.Lumi) window.Lumi.geste(data.name); }
      else if (type === "level") { if (data.kind === "out" || !talking) target = data.value; else target = Math.max(target * 0.8, data.value * 0.6); }
      else if (type === "error") { toast(data.text); setState("ended"); }
      else if (type === "model" || type === "info" || type === "synced") toast(data.text);
      else if (type === "power") showPower(!!data.on);
      else if (type === "lage") { if (data.tour && (data.auf || prefsUi.lage_jump !== false)) show("lage"); if (window.JLage) window.JLage.onData(data.data, !!data.tour, !!data.still); }
      else if (type === "ttfarben") { toast(data.text); if (window.JTTFarben) window.JTTFarben.fertig(data.text); }
      else if (type === "globus_zu") setTimeout(() => { if (view === "lage") mark("fokus"); }, 500);
      else if (type === "lage_focus") { if (window.JLage) window.JLage.onFocus(data.i, data.n, data.of); }
      else if (type === "lage_error") { if (window.JLage) window.JLage.onError(data.text, data.ort); }
      else if (type === "pc_reply") { if (window.JSteuern) window.JSteuern.onReply(data); }
      else if (type === "pc_status") { if (window.JSteuern) window.JSteuern.onStatus(data); }
      else if (type === "think") { const k = data.kinds || []; Object.values(brains).forEach((b) => b.think(k, data.ms || 4000)); }
      else if (type === "tle") { if (window.JLage) window.JLage.tle(data.text); }
      else if (type === "home") { if (window.JLage) window.JLage.home(); }
    },
    back() {
      if (window.Lumi && window.Lumi.solo()) { window.Lumi.avatar(false); return true; }
      if (window.jSettingsBack && window.jSettingsBack()) return true;
      if ($("settings").classList.contains("on")) { $("settings").classList.remove("on"); newDots(); return true; }
      for (const id of ["ask-anhang", "ask-aus", "ask-text"]) if ($(id) && $(id).classList.contains("on")) { $(id).classList.remove("on"); return true; }
      if (view !== "fokus") { show("fokus"); return true; } return false;
    },
  };

  // --- Ein/Aus: Jarvis hört im Hintergrund zu oder ist ganz aus ---
  function showPower(on) {
    powerOn = on;
    $("powerbtn").classList.toggle("on", on);
    applyLook();
  }
  // Aus = Kugel grau und "schläft" (solange er nicht gerade redet)
  function applyLook() {
    const awake = powerOn || talking;
    kugelStand.power = awake; Object.values(spheres).forEach((s) => (s.power = awake)); if (window.Lumi) window.Lumi.wach(awake);
    $("v-fokus").classList.toggle("asleep", !awake);
    $("fokus-hint").classList.toggle("gone", !awake);
    if (!talking) $("fokus-state").textContent = powerOn ? "bereit" : "schläft";
  }
  function readPower() {
    try { showPower(!!JSON.parse(A.getSettings()).background); } catch (e) {}
  }
  {
    $("powerbtn").addEventListener("click", (e) => {
      e.stopPropagation();
      if (!A) return;
      const on = !$("powerbtn").classList.contains("on");
      A.setPower(on);
      showPower(on);
      toast(on ? "Lumi ist an und hört auf ihr Aktivierungswort." : "Lumi ist aus. Sie hört nicht mehr zu.");
    });
    if (A) readPower();
    document.addEventListener("visibilitychange", () => { if (!document.hidden && A) readPower(); });
  }

  // --- Einstellungen ---
  function askKey() {
    setState("ended");
    const k = window.prompt("Für die kostenlose Stimme und das Aktivierungswort brauche ich einen KI-Schlüssel (kostenlos).\n\n" +
      "So geht's: console.groq.com öffnen → anmelden → „API Keys“ → „Create API Key“ → Schlüssel kopieren (beginnt mit gsk_) und hier einfügen.\n" +
      "Mehr Hilfe: schreib „Wie richte ich dich ein?“", "");
    if (k && k.trim().length > 20 && A) { A.setGroqKey(k.trim()); A.startTalk(); }
    else if (k !== null) toast("Das sah nicht nach einem Groq-Schlüssel aus.");
  }
  // Schalter (an/aus) in den Einstellungen
  const sw = (id, on) => { const e = $(id); if (on === undefined) return e.classList.contains("on"); e.classList.toggle("on", !!on); };
  // Dieselbe Formel wie am PC (pc_eleven.py _speed): 1.0 + rate*0.02, also -10..10 -> 0.8x..1.2x
  const rateLabel = (r) => r === 0 ? "normal" : `${(1 + r * 0.02).toFixed(2)}× ${r > 0 ? "schneller" : "langsamer"}`;
  document.querySelectorAll(".sheet .sw").forEach((e) => e.addEventListener("click", () => {
    e.classList.toggle("on");
    if (e.id === "set-loc" && e.classList.contains("on") && A && A.askLocation) A.askLocation();
  }));
  // Aufgeräumte Einstellungen: in jedem Bereich sind die Abschnitte zugeklappt – antippen öffnet einen (die anderen gehen zu)
  document.querySelectorAll(".spane").forEach((pane) => {
    if (pane.id === "sp-home") return;
    const secs = [...pane.querySelectorAll(":scope > .sec")];
    if (secs.length < 2) return;
    secs.forEach((sec) => {
      const h = sec.querySelector(":scope > h3"); if (!h) return;
      sec.classList.add("coll");
      h.setAttribute("role", "button"); h.tabIndex = 0;
      const toggle = () => { const open = !sec.classList.contains("open"); secs.forEach((x) => x.classList.remove("open")); sec.classList.toggle("open", open); if (open) setTimeout(() => sec.scrollIntoView({ block: "nearest", behavior: "smooth" }), 60); };
      h.addEventListener("click", toggle);
      h.addEventListener("keydown", (e) => { if (e.key === "Enter") toggle(); });
    });
  });
  // Sticker-Regen: Auswahl liegt am PC (Ordner „Sticker“), hier antippen, aus der Galerie hinzufügen, schicken
  if (A && A.stickerCmd) {
    let stkSel = "", stkAsk = false;
    const stkShow = (d) => {
      const g = $("stk-grid"); if (!g) return;
      const it = (d && d.items) || []; stkSel = (d && d.chosen) || "";
      g.innerHTML = it.length ? it.map((s) => `<div class="stk-it${s.name === stkSel ? " on" : ""}" data-n="${String(s.name).replace(/"/g, "&quot;")}">${s.img ? `<img src="${s.img}">` : ""}</div>`).join("")
        : '<div class="note">Noch keine Sticker – tipp auf „Galerie“.</div>';
      g.querySelectorAll(".stk-it").forEach((x) => x.onclick = () => { g.querySelectorAll(".stk-it").forEach((y) => y.classList.toggle("on", y === x)); A.stickerCmd(JSON.stringify({ type: "sticker_pick", name: x.dataset.n })); });
      if (d && d.running && d.running.on) $("stk-state").textContent = `Schickt gerade: ${d.running.sent} von ${d.running.n} an ${d.running.to}`;
    };
    const stkLoad = () => { $("stk-grid").innerHTML = '<div class="note">Frage den PC …</div>'; A.stickerCmd(JSON.stringify({ type: "sticker_list" })); };
    const pe2 = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, data) {
      const d = typeof data === "string" ? (() => { try { return JSON.parse(data); } catch (e) { return {}; } })() : (data || {});
      if (type === "sticker") {
        if (d.op === "sticker" || d.ok === false) { $("stk-state").textContent = d.text || ""; if (d.op === "sticker") toast(d.text || ""); }
        if (d.op && d.op.startsWith("sticker_") && d.ok !== false) { try { stkShow(JSON.parse(d.text)); } catch (e) {} if (d.op === "sticker_add") toast("Sticker ist am PC und ausgewählt."); }
        if (d.ok === false && d.op !== "sticker") $("stk-grid").innerHTML = `<div class="note">${String(d.text || "").replace(/</g, "")}</div>`;
        return;
      }
      if (type === "sticker_img") {
        if (d.err) { toast(d.err); return; }
        $("stk-grid").innerHTML = '<div class="note">Schicke das Bild zum PC …</div>';
        A.stickerCmd(JSON.stringify({ type: "sticker_add", data: d.data })); return;
      }
      return pe2 && pe2.call(window.jarvis, type, data);
    };
    document.querySelectorAll('.sitem[data-go="leute"], #stabs span[data-p="leute"]').forEach((e) => e.addEventListener("click", () => setTimeout(stkLoad, 150)));
    $("stk-add").onclick = () => A.stickerPickImage();
    $("stk-kb").onclick = () => A.stickerKeyboard && A.stickerKeyboard();
    $("stk-go").onclick = () => {
      const to = $("stk-to").value.trim(), n = Math.min(1000, parseInt($("stk-n").value, 10) || 0);
      if (!to || !n) { toast("Trag ein, an wen und wie viele."); return; }
      if (!stkSel) { toast("Tipp erst einen Sticker an."); return; }
      if (!stkAsk) { stkAsk = true; $("stk-go").textContent = "Wirklich?"; $("stk-state").textContent = `${n} Sticker an ${to} – nochmal tippen zum Schicken.`; setTimeout(() => { stkAsk = false; $("stk-go").textContent = "Schicken"; }, 5000); return; }
      stkAsk = false; $("stk-go").textContent = "Schicken"; $("stk-state").textContent = "Schicke …";
      A.stickerCmd(JSON.stringify({ type: "sticker", to, n }));
    };
  }
  // Modi-Raster (Fokus, Gaming, Chill …) – gleicher Look wie am PC
  window.JModiToast = (t) => toast(t);
  { const pe = window.jarvis && window.jarvis.onEvent; if (window.jarvis) window.jarvis.onEvent = function (type, data) { if (type === "widget_talk") { try { if (window.show) show("fokus"); } catch (e) {} setTimeout(() => { const b = $("callbtn"); if (b) b.click(); }, 250); return; } return pe && pe.call(window.jarvis, type, data); }; }
  const modiState = () => { try { const c = JSON.parse(A.getModiCfg() || "[]"); return { mode: A.getModus(), alle: c, modi: c.filter((m) => !m.weg).concat([{ id: "aus", n: "Normal", i: "○", h: 30, d: "Alles wieder normal" }]) }; } catch (x) { return { mode: "" }; } };
  ["mdbtn-f", "mdbtn-i"].forEach((id) => { const e = $(id); if (e) e.addEventListener("click", () => { try { window.JModi.update(modiState()); } catch (x) {} window.JModi && window.JModi.open(); }); });
  try { window.JModi && window.JModi.update(modiState()); } catch (e) {}
  // Modus gewechselt – egal ob per Kachel, Sprachbefehl oder vom PC: Farbe und Kacheln nachziehen
  { const pm = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, data) {
      if (type === "modus") { try { window.JModi && window.JModi.update(modiState()); } catch (e) {} return; }
      if (type === "nvtest") { const e = $("set-nvstate"); if (e) e.textContent = (data && data.text) || ""; return; }
      if (type === "modus_toast") { try { if (data && data.text && window.JModiToast) window.JModiToast(data.text); } catch (e) {} return; }
      return pm && pm.call(window.jarvis, type, data); }; }
  // Neue Einstellungen: kleiner roter Punkt am Zahnrad, am Bereich und an der neuen Einstellung selbst,
  // bis du den Bereich einmal geöffnet hast. Bei jedem Update: neue Abschnitte in index.html mit data-neu="<Kennung>" markieren.
  const seenGet = () => { try { return JSON.parse(localStorage.getItem("seen_new") || "[]"); } catch (e) { return []; } };
  const seenAdd = (ks) => { try { const s = seenGet(); ks.forEach((k) => { if (!s.includes(k)) s.push(k); }); localStorage.setItem("seen_new", JSON.stringify(s)); } catch (e) {} };
  const secKey = (sec) => sec.dataset.neu + ":" + (sec.dataset.k ||(sec.querySelector("h3") || {}).textContent || "").trim();
  function newDots() {
    const seen = seenGet(), panes = {};
    document.querySelectorAll(".sec[data-neu]").forEach((sec) => {
      const n = !seen.includes(secKey(sec)), h = sec.querySelector("h3");
      const pane = sec.closest(".spane"); if (n && pane) panes[pane.id.slice(3)] = true;
      let d = h && h.querySelector(".ndot");
      if (n && h && !d) h.insertAdjacentHTML("beforeend", '<b class="ndot"></b>');
      if (!n && d) d.remove();
    });
    document.querySelectorAll("#stabs span, .sitem").forEach((t) => {
      const n = !!panes[t.dataset.p || t.dataset.go];
      let d = t.querySelector(":scope > .ndot");
      if (n && !d) t.insertAdjacentHTML("beforeend", '<b class="ndot"></b>');
      if (!n && d) d.remove();
    });
    $("btn-settings").classList.toggle("hasnew", Object.keys(panes).length > 0);
  }
  function seePane(p) {
    const ks = [...document.querySelectorAll(`#sp-${p} .sec[data-neu]`)].map(secKey);
    if (ks.length) seenAdd(ks);   // Punkte verschwinden, sobald du den Bereich wieder verlässt
  }
  newDots();
  // Einstellungen wie am Handy: Übersicht -> Bereich antippen -> eigene Seite, "‹" zurück
  const PAGE_NAMES = { home: "Einstellungen", morgen: "Wecker und Erinnerungen", schule: "Schule", wege: "Zuhause und Orte", unterwegs: "Unterwegs und Bahn",
    schrank: "Kleiderschrank", leute: "Leute und Anrufe", fit: "Gesundheit und Schlaf", allg: "Allgemein", hoer: "Zuhören und Stimme", anz: "Anzeige",
    sys: "Systemstatus", fern: "PC und Fernzugriff", lage: "Lage", rueck: "Rückblicke" };
  let setPage = "home";
  function showPage(p) {
    newDots(); setPage = p;
    document.querySelectorAll(".spane").forEach((x) => x.classList.toggle("on", x.id === "sp-" + p));
    document.querySelectorAll("#stabs span").forEach((x) => x.classList.toggle("on", x.dataset.p === p));
    document.querySelector("#settings .sttl").textContent = PAGE_NAMES[p] || "Einstellungen";
    $("settings").classList.toggle("ssub", p !== "home");
    document.querySelector("#settings .spanes").scrollTop = 0;
    seePane(p);
    const tab = document.querySelector(`#stabs span[data-p="${p}"]`); if (tab) tab.click && tab.dispatchEvent(new Event("pageopen"));
  }
  window.jSettingsBack = () => { if ($("settings").classList.contains("on") && setPage !== "home") { showPage("home"); return true; } return false; };
  document.querySelectorAll(".sitem").forEach((t) => t.addEventListener("click", () => {
    if (!t.dataset.go) return;   // eigene Seiten (z. B. Gedächtnis) öffnen sich selbst
    showPage(t.dataset.go);
    const tab = document.querySelector(`#stabs span[data-p="${t.dataset.go}"]`); if (tab) tab.click();
  }));
  document.querySelectorAll("#stabs span").forEach((t) => t.addEventListener("click", () => {
    if (setPage !== t.dataset.p) showPage(t.dataset.p);
  }));
  if ($("set-screen")) $("set-screen").addEventListener("click", () => { if (A && A.openScreenAccess) A.openScreenAccess(); });
  const perm = (id, ok, txt) => { const e = $(id); e.textContent = ok ? "erlaubt" : (txt || "Erlauben"); e.classList.toggle("ok", !!ok); };

  function piperShow() {
    try {
      const p = JSON.parse(A.piperGet()), sel = $("set-piper");
      if (!sel.options.length || sel.dataset.n !== String(p.voices.length)) {
        sel.innerHTML = `<option value="android">Handy-Stimme (Android)</option>` + p.voices.map((v) => `<option value="${v.id}">${v.name}</option>`).join("");
        sel.dataset.n = String(p.voices.length);
      }
      p.voices.forEach((v) => { const o = sel.querySelector(`option[value="${v.id}"]`); if (o) o.textContent = v.name + (v.ready ? " ✓" : " (wird geladen)"); });
      if (document.activeElement !== sel) sel.value = p.voice;
      const cur = p.voices.find((v) => v.id === p.voice);
      $("piper-st").textContent = p.voice === "android" ? "Spricht mit der Android-Stimme." : (cur && cur.ready ? "Bereit – offline, gleiche Stimme wie am PC." : (p.status || "Wird geladen …"));
    } catch (e) {}
  }
  $("set-piper").addEventListener("change", () => { try { A.piperSet($("set-piper").value); } catch (e) {} setTimeout(piperShow, 300); });
  $("piper-test").addEventListener("click", () => { try { A.piperTest(); } catch (e) {} setTimeout(piperShow, 300); });
  setInterval(() => { const h = document.getElementById("sp-hoer"); if (h && h.classList.contains("on")) piperShow(); }, 1500);

  // --- Suche in den Einstellungen (wie am Handy): findet Bereiche und einzelne Punkte, Tippen springt hin ---
  (function () {
    const inp = $("set-search"), out = $("set-results"); if (!inp || !out) return;
    const norm = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    function index() {
      const items = [];
      document.querySelectorAll("#sp-home .sitem").forEach((e) => {   // ganze Bereiche
        const t = e.querySelector("b"), k = e.querySelector("small"); if (t && e.style.display !== "none") items.push({ rang: 3, bild: e.dataset.bild, auf: e, label: t.textContent, area: k ? k.textContent : "", text: norm(t.textContent + " " + (k ? k.textContent : "")) }); });
      document.querySelectorAll(".spane[id^='sp-']").forEach((p) => {
        const pid = p.id.slice(3); if (pid === "home") return;
        const item = document.querySelector(`.sitem[data-go="${pid}"]`), area = item ? item.querySelector("b").textContent : pid, pb = item ? item.dataset.bild : "";
        p.querySelectorAll(".sec").forEach((sec) => {
          if (sec.style.display === "none") return;
          const h = sec.querySelector("h3"), title = h ? h.textContent.trim() : "", bild = sec.dataset.bild || pb;
          if (norm(title) !== norm(area)) items.push({ rang: 2, pid, sec, bild, el: sec, label: title, area, text: norm(title + " " + area) });
          sec.querySelectorAll(".srow, .f").forEach((row) => {
            const l = row.querySelector("label, .srow > div:first-child"), t = (l ? l.childNodes[0] && l.childNodes[0].textContent || l.textContent : "").trim();
            if (t && t.length > 2) items.push({ rang: 1, pid, sec, bild, el: row, label: t, area: area + " › " + title, text: norm(t + " " + row.textContent + " " + title) });
          });
        });
      });
      return items;
    }
    let idx = null;
    function go(it) {
      inp.value = ""; zeig();
      if (it.auf) { it.auf.click(); return; }
      const si = document.querySelector(`.sitem[data-go="${it.pid}"]`); if (si) si.click();
      if (it.sec && it.sec.classList.contains("coll")) [...it.sec.parentElement.children].forEach((x) => x.classList.toggle("open", x === it.sec));
      setTimeout(() => { try { it.el.scrollIntoView({ behavior: "smooth", block: "center" }); it.el.style.transition = "background .6s"; it.el.style.background = "#f99fc722"; setTimeout(() => { it.el.style.background = ""; }, 1600); } catch (e) {} }, 250);
    }
    const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const mal = (t, w) => { const i = norm(t).length === t.length && w ? norm(t).indexOf(w) : -1; return i < 0 ? esc(t) : esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + w.length)) + "</mark>" + esc(t.slice(i + w.length)); };
    function zeig() {
      const q = norm(inp.value.trim()); $("sp-home").classList.toggle("sucht", !!q);
      if (!q) { out.style.display = "none"; out.innerHTML = ""; return; }
      idx = idx || index();
      const words = q.split(/\s+/), punkt = (x) => { const l = norm(x.label); return (l === q ? 60 : l.startsWith(q) ? 40 : l.includes(q) ? 25 : words.every((w) => l.includes(w)) ? 18 : 0) + x.rang * 4; };
      const hits = idx.filter((it) => words.every((w) => it.text.includes(w))).map((x) => [punkt(x), x]).sort((x, y) => y[0] - x[0]).slice(0, 14).map((x) => x[1]);
      out.style.display = "";
      out.innerHTML = hits.length ? '<div class="slist">' + hits.map((h, i) => `<div class="sitem" data-hit="${i}"><i>${window.JBild ? window.JBild.svg(h.bild) : ""}</i><div><b>${mal(h.label, words[0])}</b><small>${esc(h.area)}</small></div><span>›</span></div>`).join("") + "</div>"
        : '<div class="note">Dazu gibt es nichts. Versuch ein anderes Wort, zum Beispiel „Stimme“ oder „Wecker“.</div>';
      out.querySelectorAll("[data-hit]").forEach((d) => d.addEventListener("click", () => go(hits[+d.dataset.hit])));
    }
    inp.addEventListener("input", zeig);
  })();

  // --- Schreibstil, Stil-Training (Quiz), Termine aus WhatsApp ---
  let stilQ = null;
  function stilShow() {
    try {
      const s = JSON.parse(A.stilGet());
      $("stil-st").textContent = `${s.beispiele} Nachrichten von dir gelernt (${s.personen} Personen/Gruppen) · Rang: ${s.rang} (${s.xp} XP)` +
        (s.runden ? ` · Stil ${s.level} %` : "") + (s.frei ? " · ✓ selbst schreiben freigeschaltet" : " · selbst schreiben ab 10 Runden, wenn du meine Antwort oft genug nehmen würdest");
      if (document.activeElement !== $("stil-modus")) $("stil-modus").value = s.modus;
      $("stil-modus").querySelector('option[value="selbst"]').disabled = !s.frei;
      if (document.activeElement !== $("stil-chats")) $("stil-chats").value = s.chats || "";
      sw("stil-term", s.wa_termine); sw("stil-mit", s.mitlesen); sw("stil-noemoji", !!s.keine_emojis);
      let acc = true; try { acc = A.accOn(); } catch (e) {}
      $("stil-accrow").style.display = s.mitlesen && !acc ? "" : "none";
      const t = s.termine || [];
      $("stil-tl").textContent = t.length ? "Aus WhatsApp eingetragen: " + t.map((x) => `${x.titel} (${new Date(x.start).toLocaleString("de-DE", { weekday: "short", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" })})`).join(" · ") : "";
      $("stil-xp").textContent = `${s.rang} · ${s.xp} XP`;
      const g = s.gelernt || [];
      $("stil-list").innerHTML = g.length ? g.map((c) => `<div style="display:flex;justify-content:space-between;padding:3px 0;border-bottom:1px solid #ffffff12"><span>${String(c.name).replace(/[<&]/g, "")}</span><small>${c.n} von dir · ${c.stellen} Quiz-Stellen</small></div>`).join("")
        : "Noch keine – scroll in WhatsApp durch einen Chat oder lade einen Export.";
    } catch (e) {}
  }
  const stilSave = () => { try { A.stilSet($("stil-modus").value, $("stil-chats").value, sw("stil-term"), sw("stil-noemoji")); } catch (e) {} setTimeout(stilShow, 100); };
  $("stil-modus").addEventListener("change", stilSave);
  $("stil-chats").addEventListener("change", stilSave);
  $("stil-noemoji").addEventListener("click", () => setTimeout(stilSave, 50));
  try { $("stil-test").value = A.testChatGet(); } catch (e) {}
  try { const a = JSON.parse(A.ansageGet()); $("wa-immer").value = a.immer || ""; $("wa-zocken").value = a.zocken || "ansagen"; } catch (e) {}
  const ansSave = () => { try { A.ansageSet($("wa-immer").value, $("wa-zocken").value); toast("Gespeichert – auch am PC."); } catch (e) {} };
  try { sw("wa-conf", A.waConfGet()); } catch (e) {}
  $("wa-conf").addEventListener("click", () => setTimeout(() => { try { A.waConfSet(sw("wa-conf")); } catch (e) {} }, 0));
  $("wa-immer").addEventListener("change", ansSave); $("wa-zocken").addEventListener("change", ansSave);
  [["tb-wapc", "testWaPc", "t-wapc"], ["tb-voice", "testVoice", "t-voice"], ["tb-take", "testTakeover", "t-take"]].forEach(([b, fn, out]) =>
    $(b).addEventListener("click", () => { $(out).textContent = "läuft …"; try { A[fn](); } catch (e) { $(out).textContent = "Ging nicht."; } }));
  { const pt = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, data) { if (type === "t_res") { const o = $(data.id); if (o) o.textContent = data.text || "–"; return; } return pt && pt.call(window.jarvis, type, data); }; }
  $("stil-test").addEventListener("change", () => { try { A.testChatSet($("stil-test").value); toast("Test-Chat gespeichert – auch am PC."); } catch (e) {} });
  $("stil-term").addEventListener("click", () => setTimeout(stilSave, 0));
  $("stil-mit").addEventListener("click", () => setTimeout(() => { try { A.stilMitlesen(sw("stil-mit")); } catch (e) {} stilShow(); }, 0));
  $("stil-acc").addEventListener("click", () => { try { A.accOpen(); } catch (e) {} });
  $("stil-imp").addEventListener("click", () => { try { A.stilImport(); } catch (e) {} });
  const stilAsk = () => {
    $("stil-quiz").style.display = ""; $("stil-q").textContent = "Ich such eine Stelle aus deinen Chats …"; $("stil-ctx").textContent = ""; $("stil-who").textContent = "";
    ["stil-a", "stil-b"].forEach((id) => { $(id).textContent = ""; $(id).style.outline = ""; $(id).style.display = "none"; }); $("stil-res").textContent = ""; $("stil-own").value = "";
    try { A.stilQuiz(); } catch (e) {}
  };
  $("stil-qbtn").addEventListener("click", stilAsk);
  $("stil-next").addEventListener("click", stilAsk);
  $("stil-bad").addEventListener("click", () => { if (stilQ) { try { A.stilBad(JSON.stringify(stilQ)); } catch (e) {} toast("Weg damit – die Stelle kommt nicht mehr."); } stilAsk(); });
  const stilDone = (pick, own) => {
    if (!stilQ || stilQ.done) return; stilQ.done = true;
    let st = {}; try { st = JSON.parse(A.stilAnswer(JSON.stringify(stilQ), pick, own || "")); } catch (e) {}
    const mineId = stilQ.mine === 0 ? "stil-a" : "stil-b", fakeId = stilQ.mine === 0 ? "stil-b" : "stil-a";
    $(mineId).style.outline = "2px solid #7de6f0"; $(fakeId).style.outline = "2px dashed #ff9de2";
    $("stil-res").textContent = (st.res === 2 ? "Danke – genau so merk ich's mir für " + stilQ.chat + ". +15 XP"
      : st.res === 1 ? "Das war deine echte Antwort (grün). Meine war die gestrichelte – ich übe weiter. +10 XP"
      : "Du hast meine genommen 😎 – die merk ich mir als gut. Grün war deine echte. +10 XP") + ` · Stil ${st.level || 0} %`;
    stilShow();
  };
  $("stil-a").addEventListener("click", () => stilDone(0, ""));
  $("stil-b").addEventListener("click", () => stilDone(1, ""));
  $("stil-ownbtn").addEventListener("click", () => { const v = $("stil-own").value.trim(); if (v) stilDone(-1, v); });
  { const pq = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, data) {
      if (type === "stil_quiz") {
        if (data.error) { $("stil-q").textContent = data.error; return; }
        stilQ = data;
        $("stil-who").textContent = "💬 " + (data.chat || "Chat");
        $("stil-ctx").textContent = data.ctx || "";
        $("stil-q").textContent = data.q;
        $("stil-a").textContent = data.a; $("stil-b").textContent = data.b;
        ["stil-a", "stil-b"].forEach((id) => { $(id).style.display = "block"; }); return;
      }
      if (type === "stil_import") { toast(data.text || "Fertig."); stilShow(); return; }
      return pq && pq.call(window.jarvis, type, data);
    }; }
  document.querySelectorAll('.sitem[data-go="leute"], #stabs span[data-p="leute"]').forEach((e) => e.addEventListener("click", () => setTimeout(stilShow, 120)));

  function openSettings() {
    if (!A) return;
    piperShow();
    $("set-mode").value = A.getVoiceMode();
    const sel = $("set-voice");
    sel.length = 1;
    try {
      const v = JSON.parse(A.getTtsVoices() || "{}");
      (v.list || []).forEach((n) => { const o = document.createElement("option"); o.value = n; o.textContent = n; sel.appendChild(o); });
      if (v.current) sel.value = v.current;
      if (!(v.list || []).length) sel.options[0].textContent = "Automatisch (Liste erscheint nach dem ersten kostenlosen Gespräch)";
    } catch (e) {}
    try {
      const c = JSON.parse(A.getSettings());
      sw("set-bg", c.background);
      $("set-wake").value = c.wake_words || "lumi";
      $("set-level").value = String(c.wake_level);
      $("set-cloud").value = c.wake_cloud ? "1" : "0";
      if ($("set-spar")) $("set-spar").value = c.weck_spar ? "1" : "0";
      $("set-mpause").value = c.musik_art || "leiser"; $("set-jlaut").value = c.stimme_laut || "musik"; jlaut();
      $("set-jvol").value = c.jarvis_volume || 70;
      $("set-rate").value = c.voice_rate || 0;
      $("rate-l").textContent = rateLabel(c.voice_rate || 0);
      $("set-rate").addEventListener("input", () => { $("rate-l").textContent = rateLabel(parseInt($("set-rate").value, 10)); });
      $("set-orte").value = c.lage_orte || "";
      $("set-tselbst").value = c.themen_selbst || "";
      showThemen();
      $("set-name").value = c.assistant_name || "";
      $("set-anrede").value = c.anrede || "";
      $("set-city").value = c.city || "";
      $("set-addr").value = c.address || "";
      const cals = c.calendars || [];
      $("set-cal").innerHTML = '<option value="-1">Automatisch (Google-Hauptkalender)</option>' + cals.map((k) =>
        `<option value="${k.id}">${String(k.name).replace(/</g, "")} · ${k.kind}${k.account && k.account !== k.name ? " (" + String(k.account).replace(/</g, "") + ")" : ""}</option>`).join("");
      $("set-cal").value = String(c.calendar_id != null ? c.calendar_id : -1);
      if (!$("set-cal").value) $("set-cal").value = "-1";
      $("set-morte").value = c.orte || ""; $("set-mwege").value = c.wege || ""; $("set-routean").value = c.route_an || "";
      sw("set-loc", c.use_location);
      $("set-locstate").innerHTML = c.here ? "Gerade: <b style='color:hsl(calc(var(--ton2,185) - 1) 79% 72%)'>" + c.here + "</b>" : (c.use_location ? "Standort wird beim nächsten Mal ermittelt." : "");
      sw("set-ljump", c.lage_jump !== false); sw("set-lzoom", c.lage_zoom !== false); sw("set-lspin", c.lage_spin !== false);
      sw("set-lorbit", c.lage_orbits !== false); sw("set-llabels", c.lage_labels !== false); sw("set-strand", c.strand !== false);
      perm("set-screen", c.screen_ok, "Einrichten");
      $("set-gstate").textContent = c.has_gemini ? "● gespeichert" : "";
      try { const nv = JSON.parse(A.nvGet() || "{}"); $("set-nvstate").textContent = nv.da ? "● gespeichert (" + nv.maske + ")" : ""; sw("set-nvfirst", !!nv.zuerst); } catch (e) {}
      $("set-wichtig").value = c.wichtig || ""; $("set-absage").value = c.absage || ""; sw("set-butler", c.butler !== false);
      $("set-wlan").value = c.heim_wlan || ""; sw("set-wegauto", c.weg_auto !== false); sw("set-losfahren", c.losfahren !== false); fwShow();
      $("set-ankunft").value = c.ankunft || ""; $("set-anzieh").value = c.anzieh || "";
      sw("set-bmorgen", c.brief_morgen !== false); sw("set-babend", c.brief_abend !== false); $("set-babendzeit").value = c.brief_abend_zeit || "20:00";
      sw("set-biwetter", c.bi_wetter !== false); sw("set-bianzieh", c.bi_anzieh !== false); sw("set-bitermine", c.bi_termine !== false); sw("set-bimit", c.bi_mitnehmen !== false);
      sw("set-rueck", c.rueckblick !== false); $("set-rueckzeit").value = c.rueckblick_zeit || "20:30";
      sw("set-schlaftipp", c.schlaf_tipp !== false); $("set-ticket").value = c.ticket_art || "erwachsen"; sw("set-termerin", c.termin_erinnern !== false); $("set-termvor").value = c.termin_vorher != null ? c.termin_vorher : 15; rmList();
      sw("set-bilanz", c.bilanz !== false); $("set-bilanzzeit").value = c.bilanz_zeit || "22:00";
      perm("set-locall", c.loc_ok && c.loc_always, "Erlauben");
      sw("wk-an", c.wecker_an !== false); $("wk-schule").value = (c.wecker_schule || "07:10").padStart(5, "0"); $("wk-we").value = c.wecker_we ? c.wecker_we.padStart(5, "0") : "";
      wkDays(c.wecker_tage || {});
      $("wk-vorher").value = c.wecker_vorher || "25, 20, 15, 5";
      $("wk-nachher").value = c.wecker_nachher || "5, 15, 25"; wkInfo();
      perm("set-butlerok", c.butler_ok); perm("set-files", c.files_ok); perm("set-media2", !!c.media_ok);
      perm("set-overlay", c.overlay); perm("set-usage", c.usage); perm("set-media", !!c.media_ok);
      $("set-mediastate").textContent = c.media || "";
      $("set-link").value = c.link_code || "";
      $("set-linkqr").onclick = () => { try { A.scanPair(); } catch (e) { toast("Der QR-Scanner geht hier nicht."); } };
      $("set-linkstate").textContent = c.link_code
        ? (c.synced ? "Gekoppelt · zuletzt abgeglichen " + new Date(c.synced).toLocaleString("de-DE", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" }) + " · " + c.facts + " Dinge über dich"
                    : "Code eingetragen – warte auf den PC (Lumi am PC muss laufen).")
        : "Noch nicht gekoppelt. Ohne Code merkt sich das Handy alles nur für sich.";
      $("set-status").textContent = c.model ? "Spracherkennung fürs Aktivierungswort ist geladen." : "Spracherkennung wird noch geladen (45 MB, einmalig) – bis dahin prüft Groq.";
    } catch (e) {}
    $("set-key").value = "";
    $("set-version").textContent = "Version " + A.version() + (A.hasGroqKey() ? " · Groq-Schlüssel ist gespeichert" : " · noch kein Groq-Schlüssel");
    showPage("home");
    if ($("set-version2")) $("set-version2").textContent = $("set-version").textContent;
    $("settings").classList.add("on");
    fix24all();
  }
  const jlaut = () => { const e = $("set-jlaut").value === "eigene"; $("jvol-f").style.display = $("jvol-n").style.display = e ? "" : "none"; };   // Regler nur bei eigener Lautstärke
  $("set-jlaut").addEventListener("change", jlaut);
  $("btn-settings").addEventListener("click", openSettings);
  $("set-overlay").addEventListener("click", () => A.askOverlay());
  $("set-overlay2").addEventListener("click", () => A.askOverlay());
  $("set-battery").addEventListener("click", () => A.askBattery());
  $("set-media").addEventListener("click", () => { A.askMedia(); toast("Bei „Lumi“ den Benachrichtigungszugriff einschalten."); });
  $("set-usage").addEventListener("click", () => { A.askUsage(); toast("Bei „Lumi“ den Nutzungszugriff einschalten."); });
  $("set-media2").addEventListener("click", () => { A.askMedia(); toast("Bei „Lumi“ den Benachrichtigungszugriff einschalten."); });
  $("set-files").addEventListener("click", () => { A.askFiles(); toast("Bei „Lumi“ den Zugriff auf alle Dateien einschalten."); });
  $("set-butlerok").addEventListener("click", () => A.askButler());
  // Uhrzeiten immer im 24-Stunden-Format (kein AM/PM): eigenes Feld "HH:MM"
  function fix24(el) {
    if (el.dataset.f24) return; el.dataset.f24 = "1";
    const v = el.value; el.type = "text"; el.inputMode = "numeric"; el.maxLength = 5; el.placeholder = el.placeholder || "--:--"; el.value = v;
    el.classList.add("t24");
    el.addEventListener("input", () => {
      let d = el.value.replace(/\D/g, "").slice(0, 4);
      if (d.length >= 3) d = d.slice(0, d.length - 2) + ":" + d.slice(-2);
      el.value = d;
    });
    el.addEventListener("blur", () => {
      const m = el.value.match(/^(\d{1,2}):?(\d{2})?$/); if (!m) { el.value = ""; return; }
      const h = Math.min(23, +m[1]), mi = Math.min(59, +(m[2] || 0));
      el.value = String(h).padStart(2, "0") + ":" + String(mi).padStart(2, "0");
      el.dispatchEvent(new Event("change"));
    });
  }
  function fix24all() { document.querySelectorAll('input[type="time"]').forEach(fix24); }
  fix24all();
  // Datum als Auswahl der nächsten 60 Tage ("Sa 14.11.") statt US-Datumsfeld
  (function () {
    const d0 = $("em-datum"); if (!d0 || d0.tagName === "SELECT") return;
    const sel = document.createElement("select"); sel.id = "em-datum";
    for (let i = 0; i < 60; i++) { const d = new Date(); d.setDate(d.getDate() + i); const o = document.createElement("option");
      o.value = d.toLocaleDateString("sv-SE"); o.textContent = (i === 0 ? "Heute, " : i === 1 ? "Morgen, " : i === 2 ? "Übermorgen, " : "") + d.toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric" }); sel.appendChild(o); }
    d0.replaceWith(sel);
  })();
  // Wecker pro Wochentag (Kalender-Zählung: So=1 … Sa=7)
  const WK = [["2", "Mo"], ["3", "Di"], ["4", "Mi"], ["5", "Do"], ["6", "Fr"], ["7", "Sa"], ["1", "So"]];
  function wkDays(t) {
    $("wk-days").innerHTML = WK.map(([k, n]) => `<div class="wk-d"><b>${n}</b><input type="time" data-wk="${k}" value="${t[k] ? String(t[k]).padStart(5, "0") : ""}"><span class="wk-x" data-wkx="${k}">×</span></div>`).join("");
    $("wk-days").querySelectorAll("[data-wkx]").forEach((e) => e.addEventListener("click", () => { $("wk-days").querySelector(`[data-wk="${e.dataset.wkx}"]`).value = ""; wkInfo(); }));
    $("wk-days").querySelectorAll("[data-wk]").forEach((e) => { fix24(e); e.addEventListener("change", wkInfo); });
  }
  function wkTage() { const o = {}; $("wk-days").querySelectorAll("[data-wk]").forEach((e) => (o[e.dataset.wk] = e.value || "")); return o; }
  function wkInfo() {
    const tg = wkTage(); const first = WK.map(([k]) => tg[k]).find((x) => x);
    if (first) $("wk-schule").value = first;
    const up = first; if (!up) { $("wk-info").textContent = "An keinem Tag ein Wecker."; return; }
    const [h, m] = up.split(":").map(Number), off = ($("wk-vorher").value || "25,20,5").split(/[,; ]+/).map((x) => Math.abs(parseInt(x, 10))).filter((x) => x > 0).sort((a, b) => b - a);
    const t = off.map((o) => { const v = (h * 60 + m - o + 1440) % 1440; return Math.floor(v / 60) + ":" + String(v % 60).padStart(2, "0"); });
    const tage = WK.filter(([k]) => wkTage()[k]).map(([, n]) => n).join(", ");
    $("wk-info").textContent = `${tage}: z. B. bei ${h}:${String(m).padStart(2, "0")} Wecker um ${t.join(", ")}. Jeden Abend ab 19 Uhr für den nächsten Tag gestellt, dein Tages-Update kommt zur Aufsteh-Zeit.`;
  }
  ["wk-schule", "wk-vorher"].forEach((id) => $(id).addEventListener("input", wkInfo));
  // Schulmodus nach Uhrzeit: Fenster pro Tag, speichert sofort
  if (A && A.schulZeitGet) {
    let Z = {}; try { Z = JSON.parse(A.schulZeitGet() || "{}"); } catch (e) {}
    const t = Z.tage || {};
    $("sz-tage").innerHTML = WK.map(([k, n]) => `<div class="wk-d" style="grid-column:span 2"><b>${n}</b><input type="text" data-sz="${k}" value="${(t[k] || "").replace(/"/g, "")}" placeholder="–" style="min-width:0;flex:1"></div>`).join("");
    sw("sz-an", Z.an !== false);
    const szSpeichern = () => {
      const tage = {}; $("sz-tage").querySelectorAll("[data-sz]").forEach((e) => (tage[e.dataset.sz] = e.value.trim()));
      try { A.schulZeitSet(JSON.stringify({ an: sw("sz-an"), tage })); const i = JSON.parse(A.schulZeitGet()); $("sz-st").textContent = i.naechste ? "Nächster Wechsel: " + i.naechste + "." : (sw("sz-an") ? "Keine Zeiten eingetragen." : "Aus – dann zählt der Ort."); } catch (e) {}
    };
    $("sz-tage").querySelectorAll("[data-sz]").forEach((e) => e.addEventListener("change", szSpeichern));
    $("sz-an").addEventListener("click", () => setTimeout(szSpeichern, 50));
    if (Z.naechste) $("sz-st").textContent = "Nächster Wechsel: " + Z.naechste + ". Format: 7:50-13:10, 14:05-15:40";
  }
  // Laut wecken: eigene Zeiten pro Tag, speichert sofort
  if (A && A.lautGet) {
    let L = {}; try { L = JSON.parse(A.lautGet() || "{}"); } catch (e) {}
    const z = L.zeiten || {};
    $("laut-days").innerHTML = WK.map(([k, n]) => `<div class="wk-d"><b>${n}</b><input type="time" data-lt="${k}" value="${z[k] ? String(z[k]).padStart(5, "0") : ""}"><span class="wk-x" data-ltx="${k}">×</span></div>`).join("");
    $("laut-link").value = L.link || "";
    sw("laut-an", !!L.an);
    const lautSpeichern = () => {
      const zeiten = {}; $("laut-days").querySelectorAll("[data-lt]").forEach((e) => (zeiten[e.dataset.lt] = e.value || ""));
      try { A.lautSet(JSON.stringify({ an: sw("laut-an"), zeiten, link: $("laut-link").value.trim() })); const i = JSON.parse(A.lautGet()); $("laut-st").textContent = i.naechste ? "Nächstes Mal: " + i.naechste + "." : (sw("laut-an") ? "Trag mindestens einen Tag ein." : "Aus."); } catch (e) {}
    };
    $("laut-days").querySelectorAll("[data-lt]").forEach((e) => { fix24(e); e.addEventListener("change", lautSpeichern); });
    $("laut-days").querySelectorAll("[data-ltx]").forEach((e) => e.addEventListener("click", () => { $("laut-days").querySelector(`[data-lt="${e.dataset.ltx}"]`).value = ""; lautSpeichern(); }));
    $("laut-link").addEventListener("change", lautSpeichern);
    $("laut-an").addEventListener("click", () => setTimeout(lautSpeichern, 50));
    $("laut-test").addEventListener("click", () => { try { A.lautTest(); } catch (e) {} $("laut-st").textContent = "Läuft in 10 Sekunden – jetzt sperren und weglegen."; });
    if (L.naechste) $("laut-st").textContent = "Nächstes Mal: " + L.naechste + ". Testen: in 10 Sekunden geht's los.";
  }
  // Fester Weg (jede Woche) und einmalige Termine
  function fwShow() {
    let f = {}; try { f = JSON.parse(A.festGet() || "{}"); } catch (e) {}
    sw("fw-an", f.an !== false); $("fw-tag").value = f.tag || "do"; $("fw-mode").value = f.mode || "ebike";
    $("fw-ziel").value = f.ziel || ""; $("fw-name").value = f.name || ""; $("fw-wer").value = f.wer || "";
    $("fw-bhin").value = f.bahn_hin || "regen"; $("fw-bback").value = f.bahn_zurueck || "regen";
    $("fw-los").value = f.los || ""; $("fw-heim").value = f.zuhause || "";
    emList();
  }
  const isoDay = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString("sv-SE"); };
  function emList() {
    let a = []; try { a = JSON.parse(A.einmaligGet() || "[]"); } catch (e) {}
    const fmt = (d) => new Date(d + "T12:00").toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric" });
    $("em-list").innerHTML = a.length ? a.map((o, i) => `<div class="srow"><div>${fmt(o.datum)}: ${o.aus ? "fester Weg fällt aus"
      : `${String(o.name || o.ziel).replace(/</g, "")}, los ${o.los}${o.zuhause ? ", zuhause " + o.zuhause : ""}`}</div><div class="sbtn" data-del="${i}">×</div></div>`).join("")
      : '<div class="note">Keine einmaligen Termine.</div>';
    $("em-list").querySelectorAll("[data-del]").forEach((e) => e.addEventListener("click", () => { A.einmaligRemove(+e.dataset.del); emList(); }));
  }
  document.querySelector('[data-p="unterwegs"]').addEventListener("click", fwShow);
  $("em-datum").value = isoDay(0);
  document.querySelectorAll("[data-em]").forEach((e) => e.addEventListener("click", () => { $("em-datum").value = isoDay(+e.dataset.em); }));
  const emData = () => ({ datum: $("em-datum").value || isoDay(0), ziel: $("em-ziel").value.trim(), name: $("em-name").value.trim(),
    wer: $("em-wer").value.trim(), los: $("em-los").value, zuhause: $("em-heim").value, mode: $("em-mode").value });
  $("em-add").addEventListener("click", () => { toast(A.einmaligAdd(JSON.stringify(emData()))); emList(); });
  $("em-aus").addEventListener("click", () => { toast(A.einmaligAdd(JSON.stringify({ datum: $("em-datum").value || isoDay(0), aus: true }))); emList(); });
  $("set-test").addEventListener("click", () => { A.testAlltag(); toast("Testnachricht kommt gleich als Benachrichtigung."); });
  // Wann darf ich reden + Stundenplan
  try { $("kopf-name").value = A.getKopf(); } catch (e) {}
  $("kopf-name").addEventListener("change", () => { try { A.setKopf($("kopf-name").value); } catch (e) {} });
  $("melden-btn").addEventListener("click", () => { try { $("melden-info").textContent = A.meldenInfo(); } catch (e) {} });
  try { sw("set-bett", A.getFlag("aufsteh_check", true)); } catch (e) {}
  try { sw("set-regen", A.getFlag("regen_warnung", true)); } catch (e) {}
  $("set-regen").addEventListener("click", () => setTimeout(() => { try { A.setFlag("regen_warnung", sw("set-regen")); } catch (e) {} }, 50));
  $("set-bett").addEventListener("click", () => setTimeout(() => { try { A.setFlag("aufsteh_check", sw("set-bett")); } catch (e) {} }, 50));
  (function () {
    // Stundenplan als Wochenraster: Fach antippen -> großes Feld zum Eintragen (auch vom PC aus, dann kommt es hierher)
    let plan = {};
    const load = () => { try { plan = JSON.parse(A.getPlan() || "{}"); } catch (e) { plan = {}; } };
    load();
    const D = [["mo", "Mo"], ["di", "Di"], ["mi", "Mi"], ["do", "Do"], ["fr", "Fr"]];
    const today = ["", "mo", "di", "mi", "do", "fr", ""][new Date().getDay()];
    const save = () => { try { plan.v = 2; A.setPlan(JSON.stringify(plan)); } catch (e) {} };
    const esc2 = (t) => String(t || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const FAECHER = ["Mathe", "Deutsch", "Englisch", "Französisch", "Latein", "Spanisch", "Bio", "Chemie", "Physik", "Geschichte", "Erdkunde", "Gemeinschaftskunde", "WBS", "Religion", "Ethik", "Sport", "Kunst", "Musik", "Informatik", "NwT", "Technik", "AES", "Klassenrat", "Frei"];
    const hue = (f) => { let h = 0; for (const c of f.toLowerCase()) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
    const mins = (t) => { const m = /^(\d{1,2}):(\d{2})/.exec(t || ""); return m ? +m[1] * 60 + +m[2] : -1; };
    function nowCell() {
      if (!today) return -1; const n = new Date(), m = n.getHours() * 60 + n.getMinutes();
      return (plan[today] || []).findIndex((l) => mins(l.von) <= m && m < mins(l.bis));
    }
    function draw() {
      $("sp-days").innerHTML = "";
      const rows = Math.max(...D.map(([k]) => (plan[k] || []).length), 0), ref = plan.mo || [], cur = nowCell();
      let h = `<div class="tt"><div class="tt-h"></div>` + D.map(([k, n]) => `<div class="tt-h${k === today ? " today" : ""}">${n}</div>`).join("");
      for (let i = 0; i <= rows; i++) {
        if (i > 0 && i < rows && ref[i] && ref[i - 1] && ref[i].von !== ref[i - 1].bis) h += `<div class="tt-p">${mins(ref[i].von) - mins(ref[i - 1].bis) >= 45 ? "Mittagspause" : "Pause"} · ${ref[i - 1].bis}–${ref[i].von}</div>`;
        h += `<div class="tt-n">${i < rows ? i + 1 : ""}</div>`;
        D.forEach(([k]) => {
          const l = (plan[k] || [])[i];
          if (l) {
            const f = (l.fach || "").trim(), st = f ? ` style="--h:${hue(f)}"` : "";
            h += `<button class="tt-c${f ? " f" : ""}${k === today && i === cur ? " now" : ""}"${st} data-d="${k}" data-i="${i}"><b>${f ? esc2(f) : "+"}</b><small>${esc2(l.von)}</small></button>`;
          } else if (i === (plan[k] || []).length) h += `<button class="tt-c add" data-d="${k}" data-i="${i}" aria-label="Stunde dazu"><b>＋</b></button>`;
          else h += `<div></div>`;
        });
      }
      h += `</div><div class="note" style="margin:6px 0 0">Tipp auf eine Stunde zum Eintragen. Geht auch am PC (Einstellungen → Schule) – das kommt dann hierher.</div>`;
      $("sp-rows").innerHTML = h;
      $("sp-rows").querySelectorAll(".tt-c").forEach((e) => e.onclick = () => edit(e.dataset.d, +e.dataset.i));
    }
    function edit(d, i) {
      const L = plan[d] = plan[d] || [];
      const isNew = i >= L.length, prev = L[L.length - 1];
      const l = isNew ? { von: prev ? prev.bis : "08:00", bis: "", fach: "" } : L[i];
      if (isNew && prev && /^\d{1,2}:\d{2}$/.test(prev.bis)) { const m = mins(prev.bis) + 45; l.bis = String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }
      const used = [...new Set(Object.keys(plan).filter((k) => Array.isArray(plan[k])).flatMap((k) => plan[k].map((x) => (x.fach || "").trim())).filter(Boolean))];
      const chips = [...used, ...FAECHER.filter((f) => !used.includes(f))];
      let ed = $("tt-ed"); if (!ed) { ed = document.createElement("div"); ed.id = "tt-ed"; ed.className = "tt-ed"; document.body.appendChild(ed); }
      const dn = D.find((x) => x[0] === d)[1];
      ed.innerHTML = `<div class="tt-box"><div class="tt-t">${dn} · ${i + 1}. Stunde</div>
        <input id="tt-f" class="tt-in" type="text" placeholder="Fach, z. B. Mathe" value="${esc2(l.fach)}" autocomplete="off">
        <div class="tt-chips">${chips.map((f) => `<span class="tt-chip" style="--h:${hue(f)}">${esc2(f)}</span>`).join("")}</div>
        <div class="tt-times"><label>von<input id="tt-v" type="time" value="${esc2(l.von)}"></label><label>bis<input id="tt-b" type="time" value="${esc2(l.bis)}"></label></div>
        <div class="tt-btns">${isNew ? "" : '<span class="sbtn tt-del" id="tt-del">Stunde löschen</span>'}<span class="sbtn" id="tt-no">Abbrechen</span><span class="sbtn tt-ok" id="tt-ok">Speichern</span></div></div>`;
      ed.classList.add("on");
      const f = $("tt-f"); setTimeout(() => { try { f.focus(); } catch (e) {} }, 60);
      ed.querySelectorAll(".tt-chip").forEach((c) => c.onclick = () => { f.value = c.textContent; });
      const close = () => { ed.classList.remove("on"); };
      ed.onclick = (e) => { if (e.target === ed) close(); };
      $("tt-no").onclick = close;
      if ($("tt-del")) $("tt-del").onclick = () => { L.splice(i, 1); save(); close(); draw(); };
      const ok = () => { l.fach = f.value.trim(); l.von = $("tt-v").value || l.von; l.bis = $("tt-b").value || l.bis; if (isNew) L.push(l); save(); close(); draw(); toast(l.fach ? `${dn}, ${i + 1}. Stunde: ${l.fach}` : "Gespeichert."); };
      $("tt-ok").onclick = ok;
      f.onkeydown = (e) => { if (e.key === "Enter") ok(); };
    }
    draw();
    // Vom PC geändert -> neu zeichnen
    const prevEv = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, data) { if (type === "plan") { load(); draw(); toast("Stundenplan vom PC übernommen."); return; } return prevEv && prevEv.call(window.jarvis, type, data); };
    setInterval(() => { if (document.querySelector("#sp-schule.on")) draw(); }, 60000);   // „jetzt“-Markierung mitziehen
  })();
  // Schul-Kalender (Arbeiten, Tests, Hausaufgaben) + Ideen
  (function () {
    const host = $("sk-host"); if (!host || !window.JSchulKal) return;
    const faecher = () => { try { const p = JSON.parse(A.getPlan() || "{}"); return [...new Set(["mo", "di", "mi", "do", "fr"].flatMap((k) => (p[k] || []).map((x) => (x.fach || "").trim())).filter(Boolean))]; } catch (e) { return []; } };
    const kal = window.JSchulKal.mount(host, { load: async () => { try { return JSON.parse(A.getSchule() || "[]"); } catch (e) { return []; } }, save: async (it) => { try { A.setSchule(JSON.stringify(it)); } catch (e) {} }, faecher });
    function ideen() {
      let a = []; try { a = JSON.parse(A.getIdeen() || "[]"); } catch (e) {}
      $("ideen-list").innerHTML = a.length ? a.slice().reverse().map((x, i) => `<div class="srow"><div>${String(x.text).replace(/[<>&]/g, "")}<small>${new Date(x.t).toLocaleDateString("de-DE")}</small></div><div class="sbtn" data-idel="${a.length - 1 - i}">✕</div></div>`).join("") : '<div class="note">Noch keine Ideen.</div>';
      $("ideen-list").querySelectorAll("[data-idel]").forEach((b) => b.onclick = () => { a.splice(+b.dataset.idel, 1); try { A.setIdeen(JSON.stringify(a)); } catch (e) {} ideen(); });
    }
    ideen();
    const prevEv = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, data) { if (type === "schule") { kal.reload(); return; } return prevEv && prevEv.call(window.jarvis, type, data); };
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { kal.reload(); ideen(); } });
  })();
  // Leute: wer ist wie (gelernt), andere Namen, Geburtstage
  (function () {
    const box = $("leute-list"); if (!box) return;
    const e2 = (t) => String(t || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    function draw() {
      let l = []; try { l = JSON.parse(A.getLeute() || "[]"); } catch (e) {}
      box.innerHTML = l.length ? l.map((p) => `<details class="lp"><summary><b>${e2(p.name)}</b>${p.geburtstag ? ` <small>🎂 ${e2(p.geburtstag.slice(-2))}.${e2(p.geburtstag.slice(-5, -3))}.</small>` : ""}${p.discord ? ` <small>· Discord: ${e2(p.discord)}</small>` : ""}</summary>
        <div class="f"><label>So ist ${e2(p.name)}</label><textarea rows="2" data-lk="${e2(p.key)}" data-f="art" placeholder="z. B. lustig, immer müde, zockt viel">${e2(p.art)}</textarea></div>
        <div class="f"><label>So schreibst du mit ${e2(p.name)}</label><textarea rows="2" data-lk="${e2(p.key)}" data-f="stil" placeholder="z. B. kurz, viel Spaß, nennt ihn Bro">${e2(p.stil)}</textarea></div>
        <div class="f"><label>Themen</label><input type="text" data-lk="${e2(p.key)}" data-f="interessen" value="${e2(p.interessen)}"></div>
        <div class="f"><label>Geschenkideen</label><input type="text" data-lk="${e2(p.key)}" data-f="geschenk" value="${e2(p.geschenk)}"></div>
        <div class="f"><label>Discord-Name</label><input type="text" data-lk="${e2(p.key)}" data-f="discord" value="${e2(p.discord)}"></div>
        <div class="f"><label>Andere Namen / Spitznamen (mit Komma)</label><input type="text" data-lk="${e2(p.key)}" data-f="aliases" value="${e2(p.aliases)}"></div>
        <div class="f"><label>Geburtstag (TT.MM.)</label><input type="text" data-lk="${e2(p.key)}" data-f="geburtstag" value="${p.geburtstag ? e2(p.geburtstag.slice(-2) + "." + p.geburtstag.slice(-5, -3) + ".") : ""}" placeholder="z. B. 24.03."></div>
        <div class="sbtn" data-ldel="${e2(p.key)}" style="margin-top:6px">Vergessen</div></details>`).join("") : '<div class="note">Noch niemand – ich lerne aus WhatsApp-Nachrichten, die reinkommen.</div>';
      box.querySelectorAll("input[data-lk], textarea[data-lk]").forEach((i) => i.addEventListener("change", () => {
        let v = i.value.trim();
        if (i.dataset.f === "geburtstag") { const m = /^(\d{1,2})\.(\d{1,2})/.exec(v); v = m ? String(m[2]).padStart(2, "0") + "-" + String(m[1]).padStart(2, "0") : ""; }
        try { A.editLeute(i.dataset.lk, JSON.stringify({ [i.dataset.f]: v })); toast("Gespeichert."); } catch (e) {}
      }));
      box.querySelectorAll("[data-ldel]").forEach((b) => b.onclick = () => {
        if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "Wirklich vergessen? Nochmal tippen"; return; }
        try { A.editLeute(b.dataset.ldel, ""); } catch (e) {} toast("Vergessen – über sie lerne ich nichts mehr."); draw(); });
    }
    draw();
    $("leute-add").onclick = () => { const v = $("leute-new").value.trim(); if (!v) return; try { A.addLeute(v); } catch (e) {} $("leute-new").value = ""; toast(v + " ist drin."); draw(); };
    $("leute-learn").onclick = () => { try { A.learnLeute(); toast("Ich lerne – dauert ein paar Sekunden."); } catch (e) {} };
    const pe = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, data) { if (type === "leute") { draw(); toast("Fertig gelernt."); return; } return pe && pe.call(window.jarvis, type, data); };
  })();
  // Direkte Verbindung (Tailscale)
  (function () {
    if (!$("direct-state")) return;
    const show = () => { try { const d = JSON.parse(A.getDirect() || "{}"); $("direct-ip").value = d.ip || "";
      $("direct-state").textContent = d.active ? "✓ Direkt verbunden (Tailscale)" : (d.ip ? (d.err ? "✕ " + d.err : "Noch nicht verbunden – tipp auf Prüfen") : "Noch keine PC-Adresse – trag sie unten ein") + (d.limit ? " · Kopplungsdienst: Tageslimit erreicht" : ""); } catch (e) {} };
    show(); setInterval(() => { if (document.querySelector("#sp-fern.on")) show(); }, 4000);
    $("direct-ip").addEventListener("change", () => { try { A.setPcIp($("direct-ip").value.trim()); toast("Gespeichert – ich verbinde mich gleich."); } catch (e) {} show(); });
    $("direct-check").addEventListener("click", () => { try { A.directTest(); } catch (e) {} toast("Prüfe …"); setTimeout(show, 4500); setTimeout(show, 9000); });
  })();
  // Gassi + SMS-Tests (sofort gespeichert)
  try { const g = JSON.parse(A.getGassi() || "{}"); sw("gs-an", !!g.an); sw("gs-sms", !!g.sms); $("gs-wer").value = g.wer || "Mama"; $("gs-text").value = g.text || ""; } catch (e) {}
  const saveGassi = () => { try { A.setGassi($("gs-an").classList.contains("on"), $("gs-sms").classList.contains("on"), $("gs-wer").value, $("gs-text").value); } catch (e) {} };
  ["gs-an", "gs-sms"].forEach((id) => $(id).addEventListener("click", () => setTimeout(saveGassi, 50)));
  ["gs-wer", "gs-text"].forEach((id) => $(id).addEventListener("change", saveGassi));
  $("gs-test").addEventListener("click", () => { saveGassi(); toast(A.gassiTestSms()); });
  $("gs-infobtn").addEventListener("click", () => { $("gs-info").textContent = A.gassiStatus(); });
  $("gs-share").addEventListener("click", () => { toast("Schicke …"); setTimeout(() => toast(A.gassiShare()), 50); });
  $("tst-sms").addEventListener("click", () => toast(A.testSms($("tst-smswer").value || "")));
  try { sw("set-raster", localStorage.getItem("vector_raster_an") === "1"); } catch (e) {}
  $("set-raster").addEventListener("click", () => setTimeout(() => {
    const v = sw("set-raster");
    if (window.JHandyRaster) window.JHandyRaster.an(v);
    else { try { localStorage.setItem("vector_raster_an", v ? "1" : "0"); } catch (e) {} }
    if (v) toast("Lange auf eine Kachel drücken und ziehen.");
  }, 50));
  if ($("set-glas") && window.JGlas) { sw("set-glas", JGlas.an()); $("set-glas").addEventListener("click", () => setTimeout(() => JGlas.setze(sw("set-glas")), 50)); }
  try { sw("set-bootanim", localStorage.getItem("boot_anim") !== "0"); } catch (e) {}
  { const ARTEN = { klug: "Klug", immer: "Immer groß", kurz: "Kurz" }, b = $("set-bootshow"), lies = () => { try { return localStorage.getItem("boot_show") || "klug"; } catch (e) { return "klug"; } }, zeig = () => { b.textContent = ARTEN[lies()] || "Klug"; };
    zeig(); b.addEventListener("click", () => { const k = Object.keys(ARTEN); try { localStorage.setItem("boot_show", k[(k.indexOf(lies()) + 1) % k.length]); } catch (e) {} zeig(); }); }
  $("set-bootanim").addEventListener("click", () => setTimeout(() => { try { localStorage.setItem("boot_anim", sw("set-bootanim") ? "1" : "0"); } catch (e) {} }, 50));
  try { sw("set-melden", A.getFlag("melden", true)); } catch (e) {}
  $("set-melden").addEventListener("click", () => setTimeout(() => { try { A.setFlag("melden", sw("set-melden")); } catch (e) {} }, 50));
  if (A && A.gmailGet) { const g = () => { try { const d = JSON.parse(A.gmailGet()); $("gm-user").value = d.user || ""; $("gm-state").textContent = d.ok ? "✓ Verbunden (von Google bestätigt)." : "Noch nicht verbunden."; } catch (e) {} };
    g(); $("gm-save").onclick = () => { A.gmailSet($("gm-user").value.trim(), $("gm-pw").value.trim()); $("gm-pw").value = ""; $("gm-state").textContent = "Frage Google …"; A.gmailTest(); };
    const pg = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, data) {
      if (type === "gmail_test") { const d = typeof data === "string" ? JSON.parse(data) : (data || {}); $("gm-state").textContent = (d.ok ? "✓ " : "✕ ") + (d.text || ""); toast(d.text || ""); return; }
      return pg && pg.call(window.jarvis, type, data);
    }; }
  // SmartTags: verbinden und nachsehen, ob der Zugriff klappt (noch ohne Funktionen)
  if (A && A.tagsInfo) {
    const info = () => { try { return JSON.parse(A.tagsInfo()); } catch (e) { return {}; } };
    let ok = false;
    const knopf = () => { $("tg-go").textContent = ok ? "Prüfen" : "Verbinden"; $("tg-offrow").style.display = ok ? "" : "none"; };
    const zeig = () => { const d = info(); $("tg-sec").style.display = d.da ? "" : "none"; if (d.ok !== ok || $("tg-state").textContent === "–") { ok = !!d.ok; $("tg-state").textContent = ok ? "✓ Verbunden" : "Noch nicht verbunden"; } knopf(); };
    const zeile = (t) => {
      const teile = [t.fehler ? "gerade nicht lesbar" : t.t ? "zuletzt gesehen " + new Date(t.t).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : t.zu ? "Standort ist verschlüsselt (in SmartThings beim Tag ausschalten)" : "noch kein Standort"];
      if (t.akku != null) teile.push("Akku etwa " + t.akku + " %");
      const r = document.createElement("div"), i = document.createElement("div"), s = document.createElement("small");
      r.className = "srow"; i.textContent = t.name; s.textContent = teile.join(" · "); i.appendChild(s); r.appendChild(i); return r;
    };
    $("tg-go").onclick = () => { if (!ok) return A.tagsVerbinden(); $("tg-state").textContent = "Frage Samsung …"; A.tagsPruefen(); };
    $("tg-off").onclick = () => A.tagsTrennen();
    const pt = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, data) {
      if (type !== "tags") return pt && pt.call(window.jarvis, type, data);
      const d = typeof data === "string" ? JSON.parse(data) : (data || {});
      ok = !!info().ok; knopf(); $("tg-state").textContent = (d.ok ? "✓ " : "") + (d.text || "");
      $("tg-list").replaceChildren(...(d.tags || []).map(zeile));
    };
    document.addEventListener("visibilitychange", () => { if (!document.hidden) zeig(); });   // zurück vom Anmeldefenster
    window.addEventListener("focus", zeig);
    zeig();
  }
  if ($("sch-info")) $("sch-info").addEventListener("click", () => { if (window.JLernen) window.JLernen.open({ schule: true }); });
  if (A && A.schuleGet) {
    const schShow = () => { try { const d = JSON.parse(A.schuleGet()); $("sch-st").textContent = d.ort ? (d.da ? "✓ Du bist gerade in der Schule." : "Schule gemerkt" + (d.weg >= 0 ? " – du bist gerade " + (d.weg >= 1000 ? (d.weg / 1000).toFixed(1).replace(".", ",") + " km" : d.weg + " m") + " davon weg." : ".")) : "Noch kein Ort – tipp in der Schule auf „Hier“ oder trag die Adresse ein."; sw("sch-auto", d.auto); } catch (e) {} };
    schShow();
    $("sch-here").addEventListener("click", () => { $("sch-st").textContent = "Suche deinen Standort …"; try { A.schuleHier(); } catch (e) {} });
    $("sch-adr").addEventListener("change", () => { const v = $("sch-adr").value.trim(); if (v) { $("sch-st").textContent = "Suche …"; try { A.schuleAdresse(v); } catch (e) {} } });
    $("sch-auto").addEventListener("click", () => setTimeout(() => { try { A.schuleAuto(sw("sch-auto")); } catch (e) {} }, 0));
    document.querySelectorAll('.sitem[data-go="schule"], #stabs span[data-p="schule"]').forEach((e) => e.addEventListener("click", () => setTimeout(schShow, 120)));
  }
  if (A && A.notfallGet) {
    try { $("nf-wer").value = A.notfallGet(); } catch (e) {}
    $("nf-save").onclick = () => { A.notfallSet($("nf-wer").value.trim()); $("nf-state").textContent = "✓ Gespeichert."; };
    $("nf-test").onclick = () => {
      const b = $("nf-test");
      if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "Wirklich? Nochmal tippen"; setTimeout(() => { b.dataset.sure = ""; b.textContent = "Testen"; }, 6000); return; }
      b.dataset.sure = ""; b.textContent = "Testen";
      try { A.notfallSet($("nf-wer").value.trim()); A.notfallTest(); } catch (e) {} $("nf-state").textContent = "Schicke Test-SMS …";
    };
    { const pn = window.jarvis && window.jarvis.onEvent;
      if (window.jarvis) window.jarvis.onEvent = function (type, data) { if (type === "nf_test") { $("nf-state").textContent = data.text || ""; return; } return pn && pn.call(window.jarvis, type, data); }; }
    try { const d = JSON.parse(A.ausgabenGet()); $("ag-lim").value = d.limit || ""; $("ag-state").textContent = d.text || ""; } catch (e) {}
    $("ag-lim").addEventListener("change", () => { A.ausgabenLimit(parseInt($("ag-lim").value, 10) || 0); toast("Grenze gespeichert."); });
  }
  { const MO = ["Selten – höchstens 1× am Tag", "Normal – bis 3× am Tag", "Oft – bis 6× am Tag"], r = $("set-meldenoft");
    const show = () => { $("mo-l").textContent = MO[+r.value]; };
    try { r.value = A.getMeldenOft(); } catch (e) {} show();
    r.addEventListener("input", show); r.addEventListener("change", () => { try { A.setMeldenOft(+r.value); } catch (e) {} });
    $("mo-test").onclick = () => { try { A.meldenTest(); toast("Ich melde mich gleich – ein paar Sekunden."); } catch (e) {} };
    $("watch-test").onclick = () => { try { A.watchTest(); toast("Sperr jetzt dein Handy – in 10 Sekunden kommt die Nachricht auf die Uhr."); } catch (e) {} };
    if ($("tst-uhr")) $("tst-uhr").onclick = () => { try { A.watchTest(); toast("Sperr jetzt dein Handy – in 10 Sekunden kommt die Nachricht auf die Uhr."); } catch (e) {} }; }
  $("tst-boot").addEventListener("click", () => { closeSettings(); setTimeout(() => window.JBoot && JBoot.play({ voll: true, test: true }), 350); });
  $("tst-check").addEventListener("click", () => { closeSettings(); setTimeout(() => { let it = []; try { it = JSON.parse(A.sysCheck(false)).items || []; } catch (e) {} window.JCheck && JCheck.play(it); }, 350); });
  $("lern-btn").addEventListener("click", () => { try { $("lern-info").textContent = A.lernInfo(); } catch (e) {} });
  $("lern-reset").addEventListener("click", () => { try { A.lernReset(); $("lern-info").textContent = A.lernInfo(); toast("Alles wieder an."); } catch (e) {} });
  $("set-testbahn").addEventListener("click", () => { A.testBahnZiel(($("bahn-ziel").value || "").trim()); toast("Ich suche die Verbindung beim VVS …"); });
  { const tb = $("tst-bahn"); if (tb) tb.addEventListener("click", () => { A.testBahnZiel(""); toast("Ich suche die Verbindung beim VVS …"); }); }
  try { const bs = JSON.parse(A.getBahn() || "{}"); $("bahn-art").value = bs.art || "rad_bahn"; $("ticket-app").value = bs.app || "auto"; } catch (e) {}
  const saveBahn = () => { try { A.setBahn($("bahn-art").value, $("ticket-app").value, $("set-ticket").value); toast("Gespeichert."); } catch (e) {} };
  ["bahn-art", "ticket-app", "set-ticket"].forEach((id) => $(id).addEventListener("change", saveBahn));
  $("set-haltebtn").addEventListener("click", () => { try { $("set-halte").textContent = A.halteInfo() || "Noch nichts gelernt."; } catch (e) {} });
  // --- Jarvis-Erinnerungen ---
  function rmList() {
    if (!A || !A.remindList) return;
    let a = []; try { a = JSON.parse(A.remindList() || "[]"); } catch (e) {}
    const when = (r) => r.at ? new Date(r.at).toLocaleString("de-DE", { weekday: "short", hour: "2-digit", minute: "2-digit" }) : (r.datum ? new Date(r.datum + "T12:00").toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric" }) + " · ohne Uhrzeit" : "");
    $("rm-list").innerHTML = a.length ? a.map((r) => `<div class="srow"><div>${r.text}<small>${when(r)}</small></div><div class="sbtn" data-rmdone="${r.id}">Erledigt</div></div>`).join("")
      : '<div class="note" style="margin:0">Keine offenen Erinnerungen. Sag z. B. „Lumi, erinnere mich um 12:30 an Brot“.</div>';
    $("rm-list").querySelectorAll("[data-rmdone]").forEach((e) => e.addEventListener("click", () => { A.remindDone(e.dataset.rmdone); rmList(); }));
  }
  document.querySelectorAll("[data-calnotif]").forEach((e) => e.addEventListener("click", () => A && A.openCalNotif && A.openCalNotif(e.dataset.calnotif)));

  // --- Kleiderschrank ---
  let WS = null;
  const LAYERS = [["jacke", "🧥 JACKEN – DRÜBER", "#f99fc7"], ["drunter", "👕 OBERTEILE – DRUNTER", "#7de6f0"], ["mitte", "🧶 PULLIS & CO.", "#d7a8ff"], ["hose", "👖 HOSEN", "#50dfec"], ["extra", "🧢 EXTRAS", "#ff9a8a"]];
  const LO = -15, HI = 35;
  const tlabel = (v, lo) => (lo && v <= LO ? "kalt" : !lo && v >= HI ? "heiß" : v + " °C");
  function wsSave() { if (A && A.schrankSave) A.schrankSave(JSON.stringify(WS)); wsToday(); }
  function wsToday() {
    let p = {}; try { p = JSON.parse(A.schrankHeute() || "{}"); } catch (e) {}
    const icon = (n) => { const it = (WS.items || []).find((x) => x.name === n); return it ? it.icon : "•"; };
    $("ws-hero").querySelector("small").textContent = (p.tag || "HEUTE").toUpperCase() + " ANZIEHEN" + (p.min != null ? ` · ${p.min}° BIS ${p.max}°` : "");
    $("ws-today").innerHTML = p.error ? `<span class="ws-chip">${p.error}</span>` : (p.anziehen || []).map((n) => `<span class="ws-chip">${icon(n)} ${n}</span>`).join("");
    $("ws-why").textContent = p.warum || "";
  }
  function wsRender() {
    $("ws-layers").innerHTML = LAYERS.map(([l, title, col]) => `<div class="ws-lay" style="--c:${col}"><h4>${title}</h4>` +
      (WS.items || []).map((it, i) => it.layer !== l ? "" : `<div class="ws-card ${it.on === false ? "off" : ""}" data-i="${i}">
        <div class="ws-top"><span class="ws-ic">${it.icon}</span><b>${it.name}</b>${it.rain ? '<span class="ws-tag">bei Regen</span>' : ""}<div class="sw ${it.on !== false ? "on" : ""}" data-on="${i}"></div></div>
        ${it.rain && l === "extra" ? '<div class="ws-rng-l">kommt nur bei Regen mit</div>' : `<div class="ws-rng" style="--a:${(Math.max(LO, it.min) - LO) / (HI - LO) * 100}%;--b:${(Math.min(HI, it.max) - LO) / (HI - LO) * 100}%">
          <input type="range" min="${LO}" max="${HI}" step="1" value="${Math.max(LO, it.min)}" data-min="${i}"><input type="range" min="${LO}" max="${HI}" step="1" value="${Math.min(HI, it.max)}" data-max="${i}"></div>
        <div class="ws-rng-l"><span>${tlabel(Math.max(LO, it.min), true)}</span><span>bis</span><span>${tlabel(Math.min(HI, it.max), false)}</span></div>`}
        ${it.custom ? `<div class="ws-del" data-del="${i}">entfernen</div>` : ""}</div>`).join("") + "</div>").join("");
    $("ws-layers").querySelectorAll("[data-on]").forEach((e) => e.addEventListener("click", () => { const it = WS.items[+e.dataset.on]; it.on = it.on === false; wsRender(); wsSave(); }));
    $("ws-layers").querySelectorAll("[data-del]").forEach((e) => e.addEventListener("click", () => { WS.items.splice(+e.dataset.del, 1); wsRender(); wsSave(); }));
    $("ws-layers").querySelectorAll(".ws-rng input").forEach((e) => {
      e.addEventListener("input", () => {
        const i = +(e.dataset.min || e.dataset.max), it = WS.items[i], wrap = e.parentElement;
        const a = +wrap.querySelector("[data-min]").value, b = +wrap.querySelector("[data-max]").value;
        const lo = Math.min(a, b), hi = Math.max(a, b);
        it.min = lo <= LO ? -30 : lo; it.max = hi >= HI ? 40 : hi;
        wrap.style.setProperty("--a", (lo - LO) / (HI - LO) * 100 + "%"); wrap.style.setProperty("--b", (hi - LO) / (HI - LO) * 100 + "%");
        const l = wrap.nextElementSibling.children; l[0].textContent = tlabel(lo, true); l[2].textContent = tlabel(hi, false);
      });
      e.addEventListener("change", wsSave);
    });
    sw("ws-dick", WS.dickeJacke !== false); sw("ws-wind", WS.wind !== false); sw("ws-tag", WS.tag_drinnen !== false); sw("ws-fragen", WS.fragen !== false);
    $("ws-in").value = WS.drinnen || 21; $("ws-inv").textContent = WS.drinnen || 21;
    const orte = WS.orte || {}, names = [...new Set([...(WS.ortnamen || []), ...Object.keys(orte)])];
    $("ws-orte").innerHTML = names.length ? names.map((n) => `<div class="srow"><div style="text-transform:capitalize">${n}</div><div class="ws-seg" data-ort="${n}"><span data-v="drinnen" class="${orte[n] === "drinnen" ? "on" : ""}">Drinnen</span><span data-v="draussen" class="${orte[n] !== "drinnen" ? "on" : ""}">Draußen</span></div></div>`).join("")
      : '<div class="note" style="margin:0">Noch keine Orte – trag sie unter Wege & Orte ein.</div>';
    $("ws-orte").querySelectorAll(".ws-seg span").forEach((e) => e.addEventListener("click", () => { WS.orte = WS.orte || {}; WS.orte[e.parentElement.dataset.ort] = e.dataset.v; wsRender(); wsSave(); }));
    const adj = +(WS.adj || 0);
    $("ws-adj").innerHTML = adj ? `Gelernt: <b>${adj > 0 ? "dir ist schnell warm" : "dir ist schnell kalt"}</b> – Grenzen ${adj > 0 ? "+" : ""}${adj.toFixed(1)} °C verschoben<small>aus ${(WS.log || []).length} Rückmeldungen</small>` : "Noch nichts angepasst<small>Kommt mit deinen Rückmeldungen</small>";
  }
  function wsShow() { try { WS = JSON.parse(A.schrankGet() || "{}"); } catch (e) { WS = { items: [] }; } wsRender(); setTimeout(wsToday, 30); }
  document.querySelector('[data-p="schrank"]').addEventListener("click", wsShow);
  $("go-schrank").addEventListener("click", () => { showPage("schrank"); wsShow(); });
  [["ws-dick", "dickeJacke"], ["ws-wind", "wind"], ["ws-tag", "tag_drinnen"], ["ws-fragen", "fragen"]].forEach(([id, k]) =>
    $(id).addEventListener("click", () => setTimeout(() => { WS[k] = sw(id); wsSave(); }, 0)));
  $("ws-in").addEventListener("input", () => { $("ws-inv").textContent = $("ws-in").value; });
  $("ws-in").addEventListener("change", () => { WS.drinnen = +$("ws-in").value; wsSave(); });
  $("ws-reset").addEventListener("click", () => { WS.adj = 0; WS.log = []; wsRender(); wsSave(); toast("Zurückgesetzt."); });
  $("ws-add").addEventListener("click", () => {
    const n = $("ws-nname").value.trim(); if (!n) return toast("Name fehlt.");
    const l = $("ws-nlayer").value, def = { jacke: [5, 15], mitte: [-30, 14], drunter: [-30, 40], hose: [-30, 20], extra: [-30, 4] }[l];
    WS.items.push({ id: "c" + Date.now(), name: n, icon: $("ws-nicon").value, layer: l, min: def[0], max: def[1], rain: false, on: true, custom: true });
    $("ws-nname").value = ""; wsRender(); wsSave(); toast(n + " ist im Schrank.");
  });

  // --- Systemstatus ---
  function sysShow(fresh) {
    if (!A || !A.sysCheck) return;
    if (fresh && window.JCheck) JCheck.play(new Promise((res) => setTimeout(() => { let d = {}; try { d = JSON.parse(A.sysCheck(false) || "{}"); } catch (e) {} res(d.items || []); }, 3500)));
    $("sys-sum").textContent = "prüfe …";
    setTimeout(() => {
      let d = {}; try { d = JSON.parse(A.sysCheck(!!fresh) || "{}"); } catch (e) {}
      const it = d.items || [], bad = it.filter((i) => i.ok === false).length;
      $("sys-sum").textContent = bad ? `${bad} Problem${bad > 1 ? "e" : ""} – siehe rot` : "● Alle Systeme laufen";
      $("sys-sub").textContent = bad ? `${bad} Problem${bad > 1 ? "e" : ""}` : "Alle Systeme laufen";
      $("sys-list").innerHTML = it.map((i) => `<div class="sys-row ${i.ok === true ? "g" : i.ok === false ? "r" : "n"}"><i></i><div style="flex:1"><b>${i.name}</b><small>${i.detail || ""}</small>${i.ok === false && i.fix ? `<em>${i.fix}</em>` : ""}<div class="sys-res" id="syr-${i.id}"></div></div><div class="sbtn sys-tb" data-test="${i.id}">Test</div></div>`).join("");
      $("sys-list").querySelectorAll("[data-test]").forEach((b) => b.addEventListener("click", () => {
        const out = $("syr-" + b.dataset.test); out.textContent = "teste …";
        try { A.sysTest(b.dataset.test); } catch (e) { out.textContent = "Test ging nicht."; }
      }));
    }, 30);
  }
  { const ps = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, data) { if (type === "systest") { const o = $("syr-" + (data && data.id)); if (o) o.textContent = (data && data.text) || "–"; return; } return ps && ps.call(window.jarvis, type, data); }; }
  document.querySelector('[data-p="sys"]').addEventListener("click", () => sysShow(false));
  // --- "Warum hört er mich nicht?" ---------------------------------------------------------------
  { let hoerT = null;
    const FARBE = { mikro: "#8ceaf2", satz: "#7de6f0", vosk: "#ffd36e", whisper: "#b57fff",
                    wach: "#7de6f0", stop: "#ff8f8f", start: "#9aa" };
    const zeig = (d) => {
      try { d = typeof d === "string" ? JSON.parse(d) : d; } catch (e) { return; }
      $("hoer-werte").textContent = `Dienst ${d.laeuft ? "läuft" : "AUS"} · Mikrofon ${d.mikro}`
        + ` · Pegel ${d.pegel} · Grundrauschen ${d.grund} · Schwelle ${d.schwelle}`
        + (d.pegel > d.schwelle ? "  ← laut genug" : "");
      $("hoer-log").innerHTML = (d.zeilen || []).map((z) => {
        const t = new Date(z.t); const uhr = ("0"+t.getHours()).slice(-2)+":"+("0"+t.getMinutes()).slice(-2)+":"+("0"+t.getSeconds()).slice(-2);
        return `<div style="color:${FARBE[z.art] || "#9aa"}"><span style="opacity:.6">${uhr}</span> <b>${esc(z.art)}</b> ${esc(z.text)}</div>`;
      }).join("") || `<div style="opacity:.6">Noch nichts. Sag ihr Weckwort.</div>`;
    };
    const tick = () => { try { zeig(A.hoerenStand()); } catch (e) {} };
    // Der allgemeine .sw-Klick schaltet die Optik um; danach lesen wir den Zustand ab.
    $("hoer-an").addEventListener("click", () => setTimeout(() => {
      const v = sw("hoer-an");
      try { zeig(A.hoerenPruefen(!!v)); } catch (e) { return toast("Geht hier nicht."); }
      if (hoerT) { clearInterval(hoerT); hoerT = null; }
      if (v) hoerT = setInterval(tick, 700);
      else $("hoer-log").innerHTML = `<div style="opacity:.6">Aus.</div>`;
    }, 0));
    $("hoer-weg").addEventListener("click", () => { try { A.hoerenLeeren(); tick(); } catch (e) {} });
  }
  $("log-open").addEventListener("click", () => { try { A.openLogbuch(); } catch (e) { toast("Das Logbuch geht hier nicht."); } });
  // Marker für den Langzeittest
  { const z = $("mk-zahl"); if (z) try { z.textContent = A.markerZahl(); } catch (e) {} }
  if ($("mk-send")) $("mk-send").addEventListener("click", () => { try { toast(A.markerSend()); } catch (e) { toast("Ging nicht."); } });
  if ($("mk-weg")) $("mk-weg").addEventListener("click", () => { try { toast(A.markerWeg()); const z = $("mk-zahl"); if (z) z.textContent = "0"; } catch (e) {} });
  $("sys-again").addEventListener("click", () => sysShow(true));
  function updShow() {
    try { const u = JSON.parse(A.updGet());
      sw("upd-auto", u.auto); $("upd-allowrow").style.display = u.can ? "none" : "";
      $("upd-state").textContent = `Version ${u.version}` + (u.pending ? ` · Build ${u.pending} ist geladen, kommt, sobald du Lumi verlässt` : "") + (u.auto && !u.can ? " · Erlaubnis fehlt noch" : "");
      return u;
    } catch (e) { return null; }
  }
  // Rückmeldung nach „Jetzt nachsehen“: zeigt wirklich an, was dabei rauskam (nicht nur „Schaue nach …“)
  let updLastToasted = "";
  function updTellResult() {
    const u = updShow(); if (!u) return false;
    const r = u.result || "";
    if (!r || r === updLastToasted) return false;
    updLastToasted = r;
    if (r === "aktuell") toast("✓ Du hast schon die neueste Version.");
    else if (r.startsWith("laedt:")) toast("✓ Update gefunden (Build " + r.split(":")[1] + ") – lädt im Hintergrund.");
    else if (r.startsWith("gefunden:")) toast("Update gefunden (Build " + r.split(":")[1] + ") – ließ sich aber nicht einspielen.");
    else if (r === "ratenlimit") toast("⏳ GitHub blockiert gerade kurz (zu oft gefragt heute Nacht) – probier's in einer Stunde noch mal.");
    else if (r === "fehler") toast("✕ Konnte nicht nachsehen (ohne Internet?).");
    return true;
  }
  document.querySelector('[data-p="sys"]').addEventListener("click", () => setTimeout(updShow, 60));
  { const b = $("anl-open"); if (b) b.addEventListener("click", () => window.JAnleitung && window.JAnleitung.open()); }
  $("upd-auto").addEventListener("click", () => setTimeout(() => { try { A.updSet(sw("upd-auto")); } catch (e) {} updShow(); }, 0));
  $("upd-allow").addEventListener("click", () => { try { A.updAllow(); } catch (e) {} setTimeout(updShow, 4000); });
  // Selbstzerstörung + Konto (nur Ausgabe für alle): dreimal tippen, dann Animation, dann löschen
  try {
    const kInfo = () => { try { const i = JSON.parse(A.kontoInfo()); $("kt-info").textContent = i.loggedIn ? "Angemeldet als " + i.email : "Nicht angemeldet."; return i; } catch (e) { return {}; } };
    const ki = A && A.kontoInfo ? kInfo() : {};
    const destroyOk = A && A.canDestroy && A.canDestroy();
    if (destroyOk || ki.loggedIn) $("sec-konto").style.display = "";
    if (ki.loggedIn && A.scanLogin) {
      $("kt-scanlogin").addEventListener("click", () => { toast("Öffne den QR-Scanner …"); A.scanLogin(); });
    } else if ($("kt-scanlogin")) $("kt-scanlogin").style.display = "none";
    if (destroyOk || ki.loggedIn) {
      $("kt-reset").addEventListener("click", () => {
        const i = kInfo(); let m = i.email || "";
        if (!m) m = (window.prompt("An welche E-Mail soll die Mail gehen?", "") || "").trim();
        if (!m.includes("@")) return toast("Ohne E-Mail geht es nicht.");
        A.kontoReset(m); toast("Schicke dir eine Mail …");
      });
    }
    if (destroyOk) {
      $("sec-weg").style.display = ""; $("si-weg").style.display = "";
      $("si-weg").addEventListener("click", () => setTimeout(() => { try { $("sec-weg").scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {} }, 350));
      const B = $("weg-btn"), I = $("weg-info"); let step = 0, tmr = null;
      const TXT = [["Selbstzerstörung", "Zum Bestätigen noch zweimal tippen"], ["Wirklich?", "Noch einmal tippen – dann ist alles weg"], ["JA, ZERSTÖREN", "Letzte Chance: jetzt tippen löscht Lumi"]];
      const show = () => { B.textContent = TXT[step][0]; I.textContent = TXT[step][1]; };
      B.addEventListener("click", () => {
        clearTimeout(tmr);
        if (step < 2) { step++; show(); tmr = setTimeout(() => { step = 0; show(); }, 6000); return; }
        B.style.pointerEvents = "none"; boom(() => A.selfDestruct());
      });
    }
  } catch (e) {}
  // Die Animation: Countdown, alles zerfällt und wird in die Mitte gesaugt, roter Blitz, „GELÖSCHT“
  function boom(after) {
    const st = document.createElement("style");
    st.textContent = `
    .zf{transition:transform 1.1s cubic-bezier(.6,0,.9,.4),opacity 1.1s ease-in,filter 1.1s ease-in!important;transform:translate(var(--dx),var(--dy)) scale(.05) rotate(var(--rot))!important;opacity:0!important;filter:blur(6px) hue-rotate(-40deg)!important}
    #boom{position:fixed;inset:0;z-index:99999;pointer-events:all;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:inherit;color:#ff6a5a;
      background:radial-gradient(circle at 50% 50%,rgba(255,40,20,.0),rgba(0,0,0,.0));transition:background .6s}
    #boom.dark{background:radial-gradient(circle at 50% 50%,rgba(60,0,0,.85),#000 70%)}
    #boom .cnt{font-size:110px;font-weight:800;letter-spacing:4px;text-shadow:0 0 30px #ff2a1a,0 0 80px #ff2a1a;animation:bpulse .5s ease-in-out infinite alternate}
    #boom .lbl{margin-top:6px;font-size:13px;letter-spacing:6px;color:#ffb0a0}
    #boom .scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,40,20,.10) 0 2px,transparent 2px 5px);mix-blend-mode:screen;animation:bscan 1.2s linear infinite;pointer-events:none}
    #boom .core{position:absolute;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 0 40px 20px #ff5a2a,0 0 120px 60px #ff2a1a;opacity:0;transform:scale(.2)}
    #boom.flash .core{animation:bcore .7s ease-out forwards}
    #boom .done{font-size:22px;letter-spacing:8px;color:#fff;opacity:0;transition:opacity .6s;text-shadow:0 0 20px #ff4a2a;position:relative;z-index:2}
    @keyframes bpulse{to{transform:scale(1.08)}} @keyframes bscan{to{background-position:0 40px}}
    @keyframes bcore{0%{opacity:0;transform:scale(.2)}20%{opacity:1;transform:scale(3)}100%{opacity:0;transform:scale(60)}}`;
    document.head.appendChild(st);
    const ov = document.createElement("div"); ov.id = "boom";
    ov.innerHTML = '<div class="scan"></div><div class="core"></div><div class="cnt">3</div><div class="lbl">SELBSTZERSTÖRUNG</div><div class="done">GELÖSCHT</div>';
    document.body.appendChild(ov);
    try { navigator.vibrate && navigator.vibrate([80, 920, 80, 920, 80, 920, 400]); } catch (e) {}
    setTimeout(() => ov.classList.add("dark"), 100);
    let n = 3; const c = ov.querySelector(".cnt");
    const tick = setInterval(() => {
      n--; if (n > 0) { c.textContent = n; return; }
      clearInterval(tick); c.style.display = "none"; ov.querySelector(".lbl").style.display = "none";
      // alles Sichtbare zerfällt und wird in die Mitte gesaugt
      const cx = innerWidth / 2, cy = innerHeight / 2;
      document.querySelectorAll(".sec, .sitem, .srow, h3, canvas, .card, .note, .sgrp, header, nav, button, .sbtn, input").forEach((el, i) => {
        const r = el.getBoundingClientRect(); if (r.width === 0 || r.bottom < 0 || r.top > innerHeight) return;
        el.style.setProperty("--dx", (cx - (r.left + r.width / 2)) + "px"); el.style.setProperty("--dy", (cy - (r.top + r.height / 2)) + "px");
        el.style.setProperty("--rot", ((Math.random() * 2 - 1) * 180).toFixed(0) + "deg");
        setTimeout(() => el.classList.add("zf"), Math.min(900, i * 18));
      });
      setTimeout(() => { ov.classList.add("flash"); Array.from(document.body.children).forEach((el) => { if (el !== ov) { el.style.transition = "opacity .5s"; el.style.opacity = "0"; } }); }, 1100);
      setTimeout(() => { ov.style.background = "#000"; }, 1800);
      setTimeout(() => { ov.querySelector(".done").style.opacity = "1"; }, 1900);
      setTimeout(after, 3000);
    }, 1000);
  }
  // Text für das, was bei der Prüfung rauskam – steht in der Karte und bleibt stehen
  function updResultText(r) {
    if (r === "aktuell") return "✓ Du hast schon die neueste Version.";
    if (r.startsWith("laedt:")) return "✓ Build " + r.split(":")[1] + " ist geladen und kommt, sobald du Lumi verlässt.";
    if (r.startsWith("gefunden:")) return "Build " + r.split(":")[1] + " ist da, ließ sich aber nicht einspielen. Ist die Erlaubnis an?";
    if (r === "ratenlimit") return "⏳ GitHub blockt gerade kurz (zu oft gefragt) – in einer Stunde nochmal.";
    if (r === "fehler") return "✕ Konnte nicht nachsehen – kein Internet?";
    return "";
  }
  function updSagErgebnis(r) {
    const t = updResultText(r || ""); if (!t) return false;
    const el = $("upd-state"); if (el) el.textContent = t;
    if (r !== updLastToasted) { updLastToasted = r; toast(t); }
    return true;
  }
  // Antwort kommt direkt aus der App, sobald die Prüfung durch ist
  { const vor = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, data) {
      if (type === "updresult") { updSagErgebnis((data && data.result) || ""); return; }
      return vor && vor.call(window.jarvis, type, data);
    }; }
  $("upd-now").addEventListener("click", () => {
    const el = $("upd-state"); if (el) el.textContent = "Suche nach einer neuen Version …";
    updLastToasted = "";
    try { A.updNow(); } catch (e) {} toast("Schaue nach …");
    let tries = 0;   // Rückfall, falls die Meldung aus der App nicht ankommt
    const poll = setInterval(() => {
      tries++;
      const u = updShow();
      if ((u && updSagErgebnis(u.result || "")) || tries >= 15) {
        clearInterval(poll);
        if (tries >= 15 && el && el.textContent.startsWith("Suche")) el.textContent = "Keine Antwort – probier es gleich nochmal.";
      }
    }, 2000);
  });
  window.addEventListener("focus", updShow);
  const closeSettings = () => { $("settings").classList.remove("on"); newDots(); if (window.show) try { show("fokus"); } catch (e) {} };
  $("tst-skill").addEventListener("click", () => { closeSettings(); setTimeout(() => window.JSkill && JSkill.test(), 400); });
  $("tst-rem").addEventListener("click", () => { if (A.remindTest) A.remindTest(); toast("Erinnerung kommt in 5 Sekunden."); });
  $("tst-fahrt").addEventListener("click", () => { A.testAlltag(); toast("Testnachricht kommt gleich als Benachrichtigung."); });
  $("tst-neu").addEventListener("click", () => { closeSettings(); setTimeout(() => (window.JNEU && JNEU.neu || []).forEach((x) => JSkill.show({ title: x.title, text: x.text, kind: "funktion", test: true })), 400); });
  // --- Gesundheit: Samsung Health (Health Connect) + Schlaf ---
  const nf = (v) => Number(v || 0).toLocaleString("de-DE");
  const hmT = (t) => new Date(t).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
  function fitShow() {
    if (!A || !A.healthInfo) return;
    $("fit-state").textContent = "lädt …";
    setTimeout(() => {
      let h = {}; try { h = JSON.parse(A.healthInfo() || "{}"); } catch (e) {}
      $("fit-state").textContent = h.connected ? "● Verbunden mit Health Connect" : h.update ? "Health Connect muss aktualisiert werden – tipp auf Verbinden." :
        h.da === false ? "Health Connect nicht gefunden." : "Noch nicht verbunden.";
      perm("fit-connect", h.connected, "Verbinden");
      perm("fit-touch", h.touch, "Einrichten");
      const d = h.heute;
      $("fit-today").innerHTML = d ? [["🔥", nf(d.kcal), "kcal verbraucht"], ["⚡", nf(d.aktiv), "davon aktiv"], ["👣", nf(d.schritte), "Schritte"],
        d.defizit != null ? [d.defizit > 0 ? "📉" : "📈", nf(Math.abs(d.defizit)), d.defizit > 0 ? "Defizit" : "Überschuss"] : ["🏃", nf(d.sport_min), "Min. Sport"]]
        .map(([i, v, l]) => `<div class="fit-t"><span>${i}</span><b>${v}</b><small>${l}</small></div>`).join("")
        : `<div class="note" style="margin:0">${h.connected ? "Noch keine Daten von heute – Samsung Health teilt sie evtl. noch nicht (siehe oben)." : "Erst verbinden."}</div>`;
      const s = h.schlaf;
      $("fit-sleep").innerHTML = s ? `Letzte Nacht: <b>${Math.floor(s.min / 60)}:${String(s.min % 60).padStart(2, "0")} Std.</b> · ${hmT(s.start)} – ${hmT(s.end)} Uhr` +
        (s.wach ? ` · ${s.wach} Min. wach` : "") + (s.quelle === "touch" ? "" : " · (ab Bildschirm aus)")
        : "Letzte Nacht: noch keine Daten – die Erkennung läuft ab jetzt.";
    }, 30);
  }
  document.querySelector('[data-p="fit"]').addEventListener("click", fitShow);
  $("fit-connect").addEventListener("click", () => A.healthConnect && A.healthConnect());
  $("fit-open").addEventListener("click", () => A.healthOpen && A.healthOpen());
  $("fit-touch").addEventListener("click", () => A.openScreenAccess && A.openScreenAccess());
  $("fit-now").addEventListener("click", () => { toast("Tagesbilanz kommt …"); A.feedNow("bilanz"); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && setPage === "fit") fitShow(); });
  (function () {
    const prev = window.jarvis && window.jarvis.onEvent;
    if (!window.jarvis) return;
    window.jarvis.onEvent = function (type, data) {
      if (type === "health") { toast(data.connected ? (data.all ? "Verbunden mit Samsung Health." : "Verbunden – aber nicht alles erlaubt.") : "Nicht verbunden."); fitShow(); return; }
      return prev && prev.call(window.jarvis, type, data);
    };
  })();
  // --- Fernzugriff über Tailscale ---
  let fern = {};
  { const pf = window.jarvis && window.jarvis.onEvent;
    if (window.jarvis) window.jarvis.onEvent = function (type, data) { if (type === "fern_ready") { try { fernShow(false); } catch (e) {} return; } return pf && pf.call(window.jarvis, type, data); }; }
  function fernShow(refresh) {
    try { fern = JSON.parse(A.fernInfo(!!refresh) || "{}"); } catch (e) { fern = {}; }
    $("fern-state").textContent = !fern.paired ? "Erst mit dem PC koppeln (Allgemein → Kopplungscode)."
      : fern.ip ? `PC erreichbar über Tailscale: ${fern.ip}${fern.cam ? " · Webcam erlaubt" : " · Webcam aus"}${fern.screen ? " · Bildschirm erlaubt" : " · Bildschirm aus"}`
      : "Der PC hat noch keine Tailscale-Adresse gemeldet. Tailscale am PC installieren und anmelden – der PC meldet sich alle 30 Minuten.";
  }
  { const pq = window.jarvis && window.jarvis.onEvent;   // Ergebnis des QR-Scans fürs Koppeln
    if (window.jarvis) window.jarvis.onEvent = function (type, data) {
      if (type === "scanpair") {
        try { toast((data && data.text) || ""); } catch (e) {}
        if (data && data.ok && data.code) { const f = $("set-link"); if (f) f.value = data.code; }
        return;
      }
      return pq && pq.call(window.jarvis, type, data);
    }; }
  const fernUrl = (p) => `http://${fern.ip}:${fern.port || 8765}${p}${p.includes("?") ? "&" : "?"}k=${fern.token}`;
  document.querySelector('[data-p="fern"]').addEventListener("click", () => { fernShow(false); setTimeout(() => fernShow(true), 50); });
  $("fern-hud").addEventListener("click", () => { if (!fern.ip) return toast("PC-Adresse fehlt noch."); location.href = fernUrl("/"); });
  $("fern-cam").addEventListener("click", () => { if (!fern.ip) return toast("PC-Adresse fehlt noch."); location.href = fernUrl("/cam"); });
  $("fern-screen").addEventListener("click", () => {
    if (!fern.ip) return toast("PC-Adresse fehlt noch.");
    if (fern.screen === false) return toast("Am PC erst erlauben: Einstellungen, Fernzugriff, Bildschirm ansehen.");
    location.href = fernUrl("/screen");
  });
  let camStream = null, camTimer = null;
  function camStop() {
    if (camTimer && camTimer.stop) camTimer.stop();
    else if (camTimer) clearInterval(camTimer);
    camTimer = null;
    if (camStream) camStream.getTracks().forEach((t) => t.stop()); camStream = null;
    $("phcam").classList.remove("on");
  }
  $("fern-phcam").addEventListener("click", async () => {
    if (!fern.ip) return toast("PC-Adresse fehlt noch.");
    $("phcam").classList.add("on"); $("phcam-s").textContent = "Kamera startet …";
    try {
      camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment", width: 1280 }, audio: false });
    } catch (e) { $("phcam-s").textContent = "Kamera nicht erlaubt – erlauben und nochmal tippen."; return; }
    const v = $("phcam-v"); v.srcObject = camStream;
    // Kein fester Takt mehr: das nächste Bild geht raus, sobald das vorige angekommen IST. Damit
    // bestimmt die Leitung die Bildrate und nicht ein geratenes Intervall – vorher waren 350 ms
    // gesetzt, also höchstens knapp 3 Bilder je Sekunde, egal wie schnell die Verbindung war.
    // 640 Pixel und Qualität 0,45: ein Bild ist damit rund ein Viertel so groß wie vorher.
    const c = document.createElement("canvas"); let sent = 0, laeuft = true, fehler = 0;
    const senden = () => {
      if (!laeuft || !camStream) return;
      if (!v.videoWidth) return setTimeout(senden, 100);
      const w = Math.min(640, v.videoWidth); c.width = w; c.height = Math.round(v.videoHeight * w / v.videoWidth);
      c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
      c.toBlob((b) => {
        if (!laeuft) return;
        const t0 = Date.now();
        fetch(fernUrl("/phonecam"), { method: "POST", body: b, headers: { "Content-Type": "image/jpeg" }, keepalive: false })
          .then(() => {
            sent++; fehler = 0;
            const ms = Date.now() - t0;
            $("phcam-s").textContent = `Läuft – ${Math.round(1000 / Math.max(ms, 1))} Bilder/s (${sent} gesendet).`;
            setTimeout(senden, 0);
          })
          .catch(() => {
            fehler++;
            $("phcam-s").textContent = "PC nicht erreichbar – ist Tailscale am Handy an?";
            if (fehler < 20) setTimeout(senden, 500);
          });
      }, "image/jpeg", 0.45);
    };
    camTimer = { stop: () => { laeuft = false; } };
    senden();
  });
  $("phcam-x").addEventListener("click", camStop);
  document.addEventListener("visibilitychange", () => { if (document.hidden) camStop(); });
  if ($("set-nvtest")) $("set-nvtest").addEventListener("click", () => {
    const nk = $("set-nvkey").value.trim(); if (nk) { const r = A.nvSet(nk, sw("set-nvfirst")); if (r) { toast(r); return; } $("set-nvkey").value = ""; }
    $("set-nvstate").textContent = "teste …"; A.nvTest();
  });
  $("set-locall").addEventListener("click", () => { A.askLocationAlways(); toast("Erst „Genau“ erlauben, dann beim zweiten Mal „Immer erlauben“."); });
  $("set-wlanget").addEventListener("click", () => { const w = A.currentWifi(); if (w) { $("set-wlan").value = w; toast("Übernommen: " + w); } else toast("Kein WLAN erkannt – erst Standort erlauben, dann nochmal."); });
  $("set-cancel").addEventListener("click", () => { if (!window.jSettingsBack()) { $("settings").classList.remove("on"); newDots(); } });
  $("set-save").addEventListener("click", () => {
    A.setVoiceMode($("set-mode").value);
    A.setTtsVoice($("set-voice").value);
    const k = $("set-key").value.trim();
    if (k) A.setGroqKey(k);
    try { const nk = $("set-nvkey").value.trim(); const r = A.nvSet(nk, sw("set-nvfirst")); if (r) toast(r); $("set-nvkey").value = ""; } catch (e) {}
    const o = {
      background: sw("set-bg"),
      wake_words: $("set-wake").value.trim() || "lumi",
      wake_level: parseInt($("set-level").value, 10),
      wake_cloud: $("set-cloud").value === "1",
      weck_spar: $("set-spar") ? $("set-spar").value === "1" : false,
      musik_art: $("set-mpause").value, stimme_laut: $("set-jlaut").value,
      link_code: $("set-link").value.trim(),
      jarvis_volume: parseInt($("set-jvol").value, 10),
      voice_rate: parseInt($("set-rate").value, 10),
      lage_orte: $("set-orte").value.trim(),
      themen_selbst: $("set-tselbst").value.trim(),
      assistant_name: $("set-name").value.trim(), anrede: $("set-anrede").value.trim(),
      city: $("set-city").value.trim(), address: $("set-addr").value.trim(), use_location: sw("set-loc"),
      calendar_id: parseInt($("set-cal").value || "-1", 10),
      gemini_key: $("set-gkey").value.trim(),
      orte: $("set-morte").value.trim(), wege: $("set-mwege").value.trim(), route_an: $("set-routean").value.trim(),
      wichtig: $("set-wichtig").value.trim(), absage: $("set-absage").value.trim(), butler: sw("set-butler"),
      wecker_an: sw("wk-an"), wecker_schule: $("wk-schule").value, wecker_we: $("wk-we").value, wecker_vorher: $("wk-vorher").value.trim(), wecker_nachher: $("wk-nachher").value.trim(),
      wecker_tage: wkTage(),
      heim_wlan: $("set-wlan").value.trim(), weg_auto: sw("set-wegauto"), losfahren: sw("set-losfahren"),
      ankunft: $("set-ankunft").value.trim(), anzieh: $("set-anzieh").value.trim(),
      brief_morgen: sw("set-bmorgen"), brief_abend: sw("set-babend"), brief_abend_zeit: $("set-babendzeit").value || "20:00",
      bi_wetter: sw("set-biwetter"), bi_anzieh: sw("set-bianzieh"), bi_termine: sw("set-bitermine"), bi_mitnehmen: sw("set-bimit"),
      rueckblick: sw("set-rueck"), rueckblick_zeit: $("set-rueckzeit").value || "20:30",
      schlaf_tipp: sw("set-schlaftipp"), ticket_art: $("set-ticket").value, termin_erinnern: sw("set-termerin"), termin_vorher: +($("set-termvor").value || 15),       bilanz: sw("set-bilanz"), bilanz_zeit: $("set-bilanzzeit").value || "22:00",
      lage_jump: sw("set-ljump"), lage_zoom: sw("set-lzoom"), lage_spin: sw("set-lspin"), lage_orbits: sw("set-lorbit"),
      lage_labels: sw("set-llabels"), strand: sw("set-strand"),
    };
    A.saveSettings(JSON.stringify(o));
    A.festSet(JSON.stringify({ an: sw("fw-an"), tag: $("fw-tag").value, mode: $("fw-mode").value, ziel: $("fw-ziel").value.trim(),
      name: $("fw-name").value.trim(), wer: $("fw-wer").value.trim(), los: $("fw-los").value, zuhause: $("fw-heim").value,
      bahn_hin: $("fw-bhin").value, bahn_zurueck: $("fw-bback").value }));
    applyPrefs(o);
    showPower(o.background);
    $("settings").classList.remove("on"); newDots();
    toast("Gespeichert.");
  });
  // Gelernte Interessen anzeigen (× = Thema entfernen)
  function showThemen() {
    let t = []; try { t = JSON.parse(A.themen ? A.themen() : "[]"); } catch (e) {}
    const box = $("set-themen");
    const learned = t.filter((x) => !x.selbst);
    box.innerHTML = learned.length ? learned.map((x) => `<span data-n="${String(x.name).replace(/"/g, "&quot;")}">${x.name}<b>×</b></span>`).join("")
      : `<span class="none">Noch nichts gelernt – frag Lumi einfach Dinge und tipp Meldungen an, dann lernt sie dich kennen.</span>`;
    box.querySelectorAll("span[data-n] b").forEach((b) => b.addEventListener("click", () => { A.themaWeg(b.parentNode.dataset.n); b.parentNode.remove(); }));
  }

  // Hintergrund-Wahl: die drei Knöpfe bedienen weiterhin den (versteckten) Strang-Schalter,
  // damit Speichern und Konto-Abgleich genau wie vorher laufen.
  (function () {
    const box = $("set-hg"); if (!box) return;
    const malen = () => {
      const aus = !sw("set-strand");
      const a = aus ? "aus" : (window.JHintergrund ? window.JHintergrund.art() : "strang");
      [...box.children].forEach((s) => s.classList.toggle("on", s.dataset.g === a));
    };
    box.addEventListener("click", (e) => {
      const s = e.target.closest("span[data-g]"); if (!s) return;
      const g = s.dataset.g;
      sw("set-strand", g !== "aus");
      if (g !== "aus" && window.JHintergrund) window.JHintergrund.setzen(g);
      $("strand").style.display = g === "aus" ? "none" : "";
      malen();   // dauerhaft wird es wie alles andere mit „Speichern“ – die Umschaltung siehst du aber sofort
    });
    window.JHgMalen = malen;
    malen();
  })();

  // Anzeige-Einstellungen sofort anwenden
  let prefsUi = {};
  function applyPrefs(c) {
    prefsUi = c || {};
    $("strand").style.display = prefsUi.strand === false ? "none" : "";
    if (window.JHgMalen) window.JHgMalen();
    if (window.JLage) window.JLage.prefs(prefsUi);
  }
  try { if (A) applyPrefs(JSON.parse(A.getSettings())); } catch (e) {}
  // "Für dich" einmal im Hintergrund holen (für die Info-Seite; 15 Minuten zwischengespeichert)
  setTimeout(() => { try { if (A && A.hasGroqKey()) A.getLage("@fuerdich", false); } catch (e) {} }, 4000);

  // --- Wetter (Open-Meteo, am eigenen Wohnort) und Uhr ---
  function clock() {
    const d = new Date();
    $("clock").textContent = d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
    $("date").textContent = d.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
  }
  clock(); setInterval(clock, 10000);
  function weather() {
    let h = null; try { h = A ? JSON.parse(A.home()) : null; } catch (e) {}
    if (!h || typeof h.lat !== "number") { setTimeout(weather, 60 * 1000); return; }   // Wohnort noch nicht bekannt
    try { const c = A.city(); if (c && $("w-ort")) $("w-ort").textContent = c.toUpperCase(); } catch (e) {}
    fetch("https://api.open-meteo.com/v1/forecast?latitude=" + h.lat.toFixed(2) + "&longitude=" + h.lon.toFixed(2) + "&current=temperature_2m,apparent_temperature" +
          "&daily=precipitation_probability_max&timezone=Europe%2FBerlin&forecast_days=1")
      .then((r) => r.json()).then((j) => {
        $("w-temp").textContent = Math.round(j.current.temperature_2m) + "°";
        $("w-feel").textContent = Math.round(j.current.apparent_temperature) + "°";
        const p = (j.daily.precipitation_probability_max || [null])[0];
        $("w-rain").textContent = p == null ? "–" : p + " %";
      }).catch(() => {});
  }
  weather(); setInterval(weather, 15 * 60 * 1000);

  // --- Animation ---
  let last = performance.now();
  // Flüssiger: Liegt etwas Bildschirmfüllendes drüber (Einstellungen, Mitteilungen, Lernen), wird darunter nicht gemalt.
  // Solange du etwas machst, volle 60 Bilder pro Sekunde; liegt das Handy nur da, reichen nach 15 Sekunden 30 (Akku).
  let beruehrt = performance.now(), roh = 0, strangDt = 0, teilDt = 0, bildNr = 0;
  ["touchstart", "touchmove", "keydown"].forEach((t) => window.addEventListener(t, () => { beruehrt = performance.now(); }, { passive: true, capture: true }));
  document.addEventListener("visibilitychange", () => { beruehrt = performance.now(); });
  const verdeckt = () => !!document.querySelector("#settings.on, #feed.on, .ln-ov.on, .gd-ov.on, #logbuch.on, #phcam.on, #bootfx:not(.out), #intro-ov.on");
  let deckAt = 0, deckVal = false;
  function frame(now) {
    requestAnimationFrame(frame);
    if (window.Sphere3D && Sphere3D.takt && !deckVal && now - beruehrt < 15000) Sphere3D.takt(now - roh);
    roh = now;
    if (now - deckAt > 250) { deckAt = now; deckVal = verdeckt(); }
    if (deckVal) { last = now; return; }
    const ruhig = !dragging && !talking && level < 0.05 && Math.abs(strand.offset - strandTarget) < .01;
    if (now - last < (ruhig && now - beruehrt > 15000 ? 30 : 12)) return;   // 120-Hz-Bildschirm: 60 reichen
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    level += (target - level) * 0.25; target *= 0.92; if (window.Lumi) window.Lumi.pegel(level);
    if (window.Lumi && window.Lumi.solo()) { requestAnimationFrame(frame); return; }   // Avatar-Modus: dahinter sieht man nichts
    const s = kugel(view);
    // Beim Scrollen und Gleiten hat die Bewegung Vorrang: die Kugel malt dann nur jedes dritte Bild, unterm Finger gar nicht
    const eng = gleitet || !!(window.JGlas && JGlas.rollt), lumi = !!(window.Lumi && window.Lumi.da()),   // ist Lumi da, malen Kugel und Hintergrund nur jedes zweite Bild
      male = eng ? !dragging && ++bildNr % 3 === 0 : !lumi || ++bildNr % 2 === 0; teilDt += dt;
    if (s && male) { s.level = level; s.draw(teilDt); }
    if (brains[view] && male) brains[view].draw(teilDt);
    if (view === "info" && male) rings.draw(teilDt);
    if (view === "lage" && window.JLage && male) window.JLage.draw(teilDt);
    if (male) teilDt = 0;
    if (!dragging) strand.offset += (strandTarget - strand.offset) * Math.min(1, dt * 9);
    strand.level = level; strand.power = powerOn || talking;
    if (view !== "lage" || dragging || Math.abs(strand.offset - strandTarget) > .01) {
      strangDt += dt; if ((!ruhig && !lumi && !(window.JGlas && JGlas.rollt)) || strangDt > .03) { strand.draw(strangDt); strangDt = 0; }   // Hintergrund in Ruhe nur jedes zweite Bild
    }
  }
  requestAnimationFrame(frame);
})();

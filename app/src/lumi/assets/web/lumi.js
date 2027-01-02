// Lumi – die Person hinter der Kugel. Die Kugel ist ihr Gehirn und in Ruhe das Einzige, was man sieht.
//   Unterhaltung (zuhören, sprechen): Lumi ist im Vordergrund, nur Oberkörper und Kopf. Die Kugel schwebt klein daneben.
//   Sie arbeitet nur etwas ab (denken ohne vorheriges Zuhören): nur das Gehirn.
//   Zwischendurch: Ab und zu schaut sie kurz vom Rand herein. Ganz sieht man sie selten (einmal am Tag beim ersten Öffnen).
// DIESELBE Datei in App und PC-HUD. Figur und Motor (lumi3d.js, lumi_daten.js) werden erst geladen, wenn sie gebraucht werden.
//   Lumi.zustand("listening" | "thinking" | "speaking" | "idle" | "ended")   aus app.js / hud.js
//   Lumi.pegel(0..1)  Lautstärke für den Mund      Lumi.wach(true/false)   Schalter oben rechts
//   Lumi.da()         true, solange sie gemalt wird (dann malen Kugel und Hintergrund nur jedes zweite Bild)
//   Lumi.setze("kommt" | "immer" | "aus")          Wechselt / nur Lumi / nur Kugel (Einstellungen → Anzeige)
//   Lumi.geste("dreh" | "wink" | "tanz" | "verbeug" | "freu" | "spring" | "nick" | "schuettel" | "ganz" | "da" | "weg" | "bleib" | "kugel")   auf Zuruf
//   Lumi.avatar(true/false)   Avatar-Modus: nur sie, bildschirmfüllend. Wischen dreht sie, antippen = reden (Lumi.tippen setzt app.js)
//   Lumi.sagt(text)   ihre Antwort, Lumi.hoert(text)   dein Satz: dazu passend winkt, nickt oder freut sie sich
//   Lumi.gast(el, pose)   sie steht in einem fremden Feld (Musikscreen, Silvester, Rückblick), Lumi.gast(null) holt sie zurück
//   Lumi.anlass()   was heute ist (silvester, ostern …), Lumi.kleid(true/false) ob sie sich danach anzieht
//   Lumi.wetter({temp, code, regen, schnee, tag})   sie zieht sich danach an; Lumi.geste("umziehen" | "schlafanzug" | "regenjacke" …) auf Zuruf
// Ist oben rechts ausgeschaltet, ist sie in jeder Einstellung da und schläft.
(function () {
  const wrap = document.getElementById("sphere-fokus") || document.getElementById("f-sph");
  const KEY = "vector_lumi", TAG = "vector_lumi_tag", ARTEN = ["kommt", "immer", "aus"];
  let art = "kommt";
  try { const s = window.PC && window.PC.get ? (window.PC.get("settings") || {}).lumi : localStorage.getItem(KEY); if (ARTEN.includes(s)) art = s; } catch (e) {}
  const api = window.Lumi = { art: () => art, da: () => false, zustand() {}, pegel() {}, wach() {}, geste() {}, sagt() {}, hoert() {}, avatar() {}, nicke() {}, gast: () => false, motor: () => null, anlass: () => "", wetter() {}, himmel: () => "", frei: () => false, solo: () => false, tippen: null,
    setze(a, still) { if (!ARTEN.includes(a)) return; art = a; try { localStorage.setItem(KEY, a); if (!still && window.PC && window.PC.post) window.PC.post("lumi_art", { art: a }); } catch (e) {} dispatchEvent(new Event("lumi-art")); } };
  if (!wrap || !window.WebGLRenderingContext) return;

  const css = document.createElement("style");
  css.textContent = `
    .lumi-c{pointer-events:none;opacity:0;transition:opacity .22s}
    .lumi-kugel>.lumi-c{position:absolute!important;left:-14%!important;top:-9%!important;width:128%!important;height:128%!important;z-index:1}
    .lumi-kugel>.lumi-c.oben{top:-12%!important;height:122%!important;-webkit-mask-image:linear-gradient(#000 76%,transparent 97%);mask-image:linear-gradient(#000 76%,transparent 97%)}
    .lumi-c.rechts,.lumi-c.links{position:fixed!important;z-index:7;top:19%!important;width:min(48vw,300px)!important;height:min(56vw,350px)!important;-webkit-mask-image:linear-gradient(#000 80%,transparent);mask-image:linear-gradient(#000 80%,transparent)}
    .lumi-c.rechts{right:0!important;left:auto!important}.lumi-c.links{left:0!important;right:auto!important}
    .lumi-c.an{opacity:1}
    #fokus-hint{transition:opacity .3s} body.lumi-hier #fokus-hint{opacity:0!important}
    .lumi-kugel canvas.sphere,.lumi-kugel canvas.brain{transition:transform .7s cubic-bezier(.3,1.35,.45,1)}
    .lumi-kugel canvas.sphere,.lumi-kugel canvas.brain{transition:transform .7s cubic-bezier(.3,1.35,.45,1),opacity .35s}
    .lumi-da.lumi-nur:not(.lumi-denkt) canvas.sphere,.lumi-da.lumi-nur:not(.lumi-denkt) canvas.brain{opacity:0!important}
    .lumi-nur:not(.lumi-da):not(.lumi-aus) canvas.sphere,.lumi-nur:not(.lumi-da):not(.lumi-aus) canvas.brain{opacity:0!important}
    .lumi-buehne{position:fixed;inset:0;z-index:45;touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden;opacity:0;transition:opacity .35s;
      background:radial-gradient(70% 42% at 50% 86%,hsl(var(--tonT,264) 60% 26%/.75),transparent),radial-gradient(60% 45% at 12% 18%,hsl(var(--ton,333) 80% 40%/.32),transparent),radial-gradient(60% 45% at 90% 30%,hsl(var(--ton2,185) 80% 34%/.26),transparent),#0a0512}
    .lumi-buehne.auf{opacity:1}
    .lumi-buehne>.lumi-c{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;z-index:1;-webkit-mask-image:none;mask-image:none}
    .lumi-zu{all:unset;box-sizing:border-box;position:absolute;z-index:3;top:calc(env(safe-area-inset-top,0px) + 14px);right:14px;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-size:19px;color:#fff;background:rgba(14,6,26,.55);border:1px solid rgba(255,255,255,.16);cursor:pointer}
    .lumi-zu:focus-visible{outline:2px solid hsl(var(--ton,333) 88% 70%)}
    .lumi-gast>.lumi-c{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;z-index:1;-webkit-mask-image:none;mask-image:none}
    .lumi-text{position:absolute;z-index:2;left:0;right:0;bottom:0;padding:54px 24px calc(env(safe-area-inset-bottom,0px) + 30px);text-align:center;pointer-events:none;background:linear-gradient(transparent,rgba(10,5,18,.88) 46%)}
    .lumi-text small{display:block;font-size:13px;color:hsl(var(--ton,333) 88% 80%);margin-bottom:7px}
    .lumi-text p{margin:0 auto;max-width:560px;color:#fff;font-size:18px;line-height:1.4;text-wrap:balance;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden}
    .lumi-text p.du{color:rgba(255,255,255,.66);font-size:16px}
    body.lumi-solo #toast,body.lumi-solo #skl{z-index:90}
    .lumi-da canvas.sphere,.lumi-da canvas.brain{transform:translate(39%,-36%) scale(.26)}
    .lumi-da.lumi-denkt canvas.sphere,.lumi-da.lumi-denkt canvas.brain{transform:translate(36%,-36%) scale(.36)}`;
  document.head.appendChild(css); wrap.classList.add("lumi-kugel");

  const nur = () => wrap.classList.toggle("lumi-nur", art === "immer"); addEventListener("lumi-art", nur); nur();   // Auswahl: Einstellungen → Anzeige

  let L = null, laedt = null, c = null, st = "idle", wach = true, geht = 0, kaputt = false, wo = "", dialog = false, naechst = 0, folge = 0, bis = 0, zurueck = 0, solo = false, buehne = null, gast = null;

  // Was ist heute? Danach zieht sie sich an (Formen: lumi/src/anlass.js)
  let kleid = true; try { kleid = localStorage.getItem("vector_lumi_kleid") !== "0"; } catch (e) {}
  let probe = "";
  function heute(d) {
    const m = d.getMonth() + 1, t = d.getDate(), h = d.getHours(), y = d.getFullYear();
    if (m === 12 && t === 31 && h >= 17) return "silvester"; if (m === 1 && t === 1 && h < 14) return "neujahr"; if (m === 2 && t === 14) return "valentin";
    if (m === 10 && t >= 30) return "halloween"; if (m === 12 && (t === 6 || (t >= 20 && t <= 26))) return "weihnachten";
    const a = y % 19, b = Math.floor(y / 100), c1 = y % 100, e = Math.floor(b / 4), k = (19 * a + b - e - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c1 / 4) - k - (c1 % 4)) % 7, n = Math.floor((a + 11 * k + 22 * l) / 451), q = k + l - 7 * n + 114;
    const tage = Math.round((new Date(y, m - 1, t) - new Date(y, Math.floor(q / 31) - 1, q % 31 + 1)) / 864e5); return tage >= -2 && tage <= 1 ? "ostern" : "";   // Karfreitag bis Ostermontag
  }
  api.anlass = () => probe || heute(new Date());
  // Kleidung (Formen: lumi/src/kleid.js): morgens Schlafanzug, sonst nach Festtag und Wetter. „Zieh dich um“ gilt vier Stunden.
  let wetter = null, wahl = null; try { wahl = JSON.parse(localStorage.getItem("vector_lumi_wahl") || "null"); } catch (e) {}
  const merkWahl = (n) => { wahl = n === null ? null : { n, bis: Date.now() + 4 * 36e5 }; try { localStorage.setItem("vector_lumi_wahl", JSON.stringify(wahl)); } catch (e) {} };
  const schonWach = (setzen) => { const d = new Date().toDateString(); try { if (setzen) localStorage.setItem("vector_lumi_angezogen", d); return localStorage.getItem("vector_lumi_angezogen") === d; } catch (e) { return false; } };
  // Garderobe (garderobe.js): Looks mit eigenen Farben und wann sie was trägt
  // Wetterstufen: [Name, ab wie viel Grad, was sie von Haus aus trägt]. Die Grade stehen fest, in der Garderobe wählt man nur die Sachen. Mehrere wechseln sich jeden Tag ab.
  const STUFEN = { kalt: ["Kalt", -99, ["winter"]], kuehl: ["Kühl", 6, ["hoodie", "college"]], mild: ["Mild", 15, ["normal", "college", "nacht"]], warm: ["Warm", 20, ["normal", "nacht"]], heiss: ["Heiß", 25, ["sommer", "baden"]] }; let stufe = "";
  const stufeVon = (t) => { const K = Object.keys(STUFEN); let k = K[0]; for (const i of K) if (t >= STUFEN[i][1]) k = i; const a = K.indexOf(stufe), n = K.indexOf(k); if (a >= 0 && Math.abs(a - n) === 1 && Math.abs(t - STUFEN[K[Math.max(a, n)]][1]) < .8) k = stufe; return (stufe = k); };   // knapp an der Grenze nicht hin und her
  const tagNr = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  const stufenVon = (g, looks) => { const q = g.regeln || {}, o = {}; for (const k in STUFEN) {
    let l = g.stufen && g.stufen[k]; if (!Array.isArray(l)) { l = [...STUFEN[k][2]]; if ((k === "kalt" || k === "heiss") && looks[q[k]]) l = [q[k]]; else if (k === "mild" && looks[q.sonst] && !l.includes(q.sonst)) l.push(q.sonst); }   // früher gab es nur kalt, heiß und sonst
    l = l.filter((i) => looks[i]); o[k] = l.length ? l : ["normal"]; } return o; };
  const garderobe = () => { let g = null; try { g = JSON.parse(localStorage.getItem("vector_lumi_garderobe") || "null"); } catch (e) {} g = g || {};
    const looks = { normal: { name: "Normal", basis: "" }, hoodie: { name: "Hoodie", basis: "hoodie" }, college: { name: "College", basis: "college" }, nacht: { name: "Neon", basis: "nacht" }, schlafanzug: { name: "Schlafanzug", basis: "morgen" }, regen: { name: "Regen", basis: "regen" }, winter: { name: "Winter", basis: "kalt" }, sommer: { name: "Sommer", basis: "sonne" }, baden: { name: "Baden", basis: "bad" } };
    for (const [k, v] of Object.entries(g.looks || {})) if (v && typeof v === "object") looks[k] = looks[k] ? { ...looks[k], f: v.f, muster: v.muster } : v;
    return { looks, regeln: { morgen: "schlafanzug", regen: "regen", schnee: "winter", fest: "fest", ...(g.regeln || {}) }, stufen: stufenVon(g, looks), von: g.von ?? 5, bis: g.bis ?? 9 }; };
  api.garderobe = garderobe; let schau = null;
  const frisch = () => (wetter && Date.now() - wetter.um < 3 * 36e5 ? wetter : null), nachWetter = (g) => { const w = frisch(), l = g.stufen[w ? stufeVon(w.temp) : "mild"]; return aus(g, l[tagNr() % l.length]); };
  api.stufen = () => { const w = frisch(), j = w ? stufeVon(w.temp) : "", K = Object.keys(STUFEN); return K.map((k, i) => ({ k, n: STUFEN[k][0], x: i === 0 ? "unter " + STUFEN[K[1]][1] + " °C" : i === K.length - 1 ? "ab " + STUFEN[k][1] + " °C" : STUFEN[k][1] + " bis " + STUFEN[K[i + 1]][1] + " °C", jetzt: k === j })); };
  const aus = (g, id) => { const l = g.looks[id] || g.looks.normal; return [l, l.basis]; };
  /** [Kleidung, Schmuck] für jetzt */
  function tracht() {
    if (schau) return [schau, schau.basis]; if (probe) return [probe === "morgen" ? "morgen" : "", probe];
    const g = garderobe(), r = g.regeln, d = new Date(), h = d.getHours() + d.getMinutes() / 60, f = kleid ? heute(d) : "", fest = () => (r.fest === "fest" || !g.looks[r.fest] ? [nachWetter(g)[0], f] : aus(g, r.fest)); if (kleid && feiert()) return ["", f];
    if (wahl && wahl.bis > Date.now() && g.looks[wahl.n]) return aus(g, wahl.n); if (!kleid) return aus(g, "normal");
    if (r.morgen && (g.von <= g.bis ? h >= g.von && h < g.bis : h >= g.von || h < g.bis) && !schonWach()) return aus(g, r.morgen); if (f && r.fest) return fest();
    const w = frisch();
    if (w) { if (w.schnee && r.schnee) return aus(g, r.schnee); if (w.regen && r.regen) return aus(g, r.regen); }
    return nachWetter(g);
  }
  const anziehen = () => {
    if (!L || !L.anlass || L.um) return; const [k, n] = tracht(); const neu = window.Lumi3D.kid(k) !== window.Lumi3D.kid(L.kd || ""); if (!neu && n === (L.wunsch || "")) return;
    if (!probe && !schau && neu && L.ziel && !gast && !rand() && !verdeckt() && !document.hidden) { if (!redet() && !inGeste() && st !== "thinking") umziehen(k, n); return; }   // du siehst zu: dann richtig umziehen
    L.kleid(k); L.anlass(n); merkTracht();
  };
  const merkTracht = () => { if (schau) return; try { localStorage.setItem("vector_lumi_tracht", JSON.stringify([L.kd || "", L.wunsch || "", Date.now()])); } catch (e) {} };   // für ihr Fenster über anderen Apps
  function umziehen(k, n) {
    api.zaehle("umgezogen");
    clearTimeout(zurueck); bis = performance.now() + 9000;
    auftritt("ganz", () => { clearTimeout(geht); clearTimeout(zurueck); L.hand = L.schwung = 0; bis = performance.now() + 7400;
      const ende = () => { merkTracht(); setTimeout(() => { bis = 0; if (redet() || dauer()) { if (wo === "ganz") auftritt("oben"); else L.zustand(pose()); } else { L.zustand(pose()); bleibt(2600); } }, 1500); };
      if (!L.umziehen(k, n, ende)) { L.kleid(k); L.anlass(n); ende(); } });
  }
  const SACHEN = { schlafanzug: "schlafanzug", regenjacke: "regen", wintersachen: "winter", sonnenbrille: "sommer", badesachen: "baden", hoodie: "hoodie", collegejacke: "college", neonjacke: "nacht", normale_kleidung: "normal" };
  const welcher = (g) => { const k = window.Lumi3D.kid(L.kd || ""); return Object.keys(g.looks).find((i) => window.Lumi3D.kid(g.looks[i]) === k) || ""; };
  /** „Zieh dich um“: aus dem Schlafanzug in die Sachen für heute, sonst einfach mal was anderes. „look:<name>“ = ein eigener Look */
  function andere(name) {
    laden().then(() => { if (L.um) { setTimeout(() => andere(name), 700); return; } const g = garderobe(), jetzt = welcher(g); let k;
      if (name in SACHEN || name.startsWith("look:")) { const q = name.slice(5).toLowerCase(); k = SACHEN[name] || Object.keys(g.looks).find((i) => g.looks[i].name.toLowerCase() === q); if (!k) return; if (k === jetzt) { auftritt("ganz", "dreh"); if (!redet()) bleibt(4000); return; } merkWahl(k); }
      else if (L.kb === "morgen") { schonWach(true); merkWahl(null); let t = tracht(); if (t[0].basis === "morgen") t = aus(g, "normal"); umziehen(t[0], t[1]); return; }
      else { const R = Object.keys(g.looks); k = R[(R.indexOf(jetzt) + 1) % R.length]; merkWahl(k); }
      const [l, n] = aus(g, k); umziehen(l, n); }).catch(() => {});
  }
  api.tragen = (id) => { merkWahl(id); };                                       // Garderobe: ab jetzt vier Stunden dieser Look
  api.schau = (l) => { schau = l || null; if (L) { if (schau) { L.kleid(schau); L.anlass(schau.basis || ""); } else anziehen(); } };   // Vorschau in der Garderobe
  api.traegt = () => (L ? welcher(garderobe()) : "");
  api.neuAnziehen = () => anziehen();
  api.frei = () => !!L && !L.um && steht() && !redet() && !gast && !solo && wach && st !== "thinking" && !verdeckt() && !document.hidden;   // steht in Ruhe da
  api.zaehle = () => {};                                                                                                                  // lumiwelt.js zählt für das Stickeralbum mit
  api.wetter = (w) => { if (w && typeof w.temp === "number") { wetter = { ...w, um: Date.now() }; anziehen(); } };
  /** Was fällt gerade vom Himmel? Für himmel.js: "regen" | "schnee" | "" */
  api.himmel = () => { if (!L || !L.ziel || L.um || solo || rand() || probe || !L.kb || verdeckt()) return ""; return L.kb === "regen" ? "regen" : L.kb === "kalt" && ((wahl && wahl.bis > Date.now()) || (wetter && wetter.schnee)) ? "schnee" : ""; };
  api.kleid = (an) => { if (an === undefined) return kleid; kleid = !!an; try { localStorage.setItem("vector_lumi_kleid", kleid ? "1" : "0"); } catch (e) {} anziehen(); };
  api.verkleide = (n) => { probe = n || ""; anziehen(); }; setInterval(anziehen, 20000);
  // Silvester ab 23:45 bis halb eins bleibt sie von selbst da
  const feiert = () => { const d = new Date(), m = d.getHours() * 60 + d.getMinutes(); return (d.getMonth() === 11 && d.getDate() === 31 && m >= 1425) || (d.getMonth() === 0 && d.getDate() === 1 && m < 30); };
  const skript = (u) => new Promise((ja, nein) => { const s = document.createElement("script"); s.src = u; s.onload = ja; s.onerror = nein; document.head.appendChild(s); });
  function laden() {
    if (L) return Promise.resolve(L); if (kaputt) return Promise.reject(new Error("aus")); if (laedt) return laedt;
    return laedt = (async () => {
      c = document.createElement("canvas"); c.className = "lumi-c"; wrap.appendChild(c);
      c.addEventListener("webglcontextlost", (e) => { e.preventDefault(); weg(); c.remove(); L = null; laedt = null; });   // Grafik weg: Kugel zeigt sich, beim nächsten Mal neu laden
      await Promise.all([skript("lumi3d.js"), skript("lumi_daten.js")]);
      const l = await new window.Lumi3D(c).laden(window.LUMI_DATEN); window.LUMI_DATEN = null; L = l; L.leben = true; anziehen(); requestAnimationFrame(bild); return l;
    })().catch((e) => { kaputt = true; wrap.classList.add("lumi-aus"); if (c) c.remove(); console.error("Lumi:", e && e.message); throw e; });
  }
  const redet = () => ["listening", "speaking", "connecting"].includes(st) || (st === "thinking" && dialog);
  const sichtbar = () => { if (solo) return true; const r = wrap.getBoundingClientRect(); return r.width > 90 && r.right > 20 && r.left < innerWidth - 20 && r.bottom > 0 && r.top < innerHeight; };
  const verdeckt = () => !!document.querySelector("#settings.on, #feed.on, .ln-ov.on, .gd-ov.on, #logbuch.on, #phcam.on, #bootfx:not(.out), #intro-ov.on, .pset.on");
  const dauer = () => !wach || art === "immer" || (art !== "aus" && feiert());                 // sie bleibt stehen, auch wenn keiner redet
  const inGeste = () => performance.now() < bis;
  const stell = () => { if (inGeste()) L.grund = pose(); else L.zustand(pose()); };   // eine Geste auf Zuruf läuft zu Ende
  const pose = () => (gast && !redet() ? gast.pose : st === "connecting" ? "listening" : redet() ? st : !wach ? "sleep" : "idle");
  const rand = () => wo === "links" || wo === "rechts";

  /** Auftritt: ort = "oben" | "ganz" | "links" | "rechts" */
  function auftritt(ort, geste) {
    if (solo) ort = "buehne"; clearTimeout(geht); const nr = ++folge;
    laden().then(() => {
      if (nr !== folge || (art === "aus" && wach && !inGeste() && !solo)) return;
      const los = () => {
        if (nr !== folge) return;
        if (wo !== ort) { wo = ort; const raus = ort === "links" || ort === "rechts"; (ort === "buehne" ? buehne || wrap : raus ? document.body : wrap).appendChild(c); c.className = "lumi-c " + ort; L.da = 0; if (ort !== "buehne") L.hand = L.schwung = 0; L.sicht(ort); }
        L.ziel = 1; void c.offsetWidth; c.classList.add("an"); wrap.classList.toggle("lumi-da", !rand()); wrap.classList.toggle("lumi-ganz", ort === "ganz"); document.body.classList.toggle("lumi-hier", !rand());
        L.zustand(rand() ? "peek" : pose()); if (geste) { if (typeof geste === "function") geste(); else L.zustand(geste); }
      };
      if (L.ziel && wo && wo !== ort) { L.ziel = 0; c.classList.remove("an"); setTimeout(los, 200); } else los();   // anderer Ort: erst kurz verschwinden
    }).catch(() => {});
  }
  function weg() { if (solo) return; clearTimeout(geht); folge++; wrap.classList.remove("lumi-da", "lumi-denkt", "lumi-ganz"); document.body.classList.remove("lumi-hier"); if (L) L.ziel = 0;
    const alt = folge; setTimeout(() => { if (alt === folge && c) c.classList.remove("an"); }, rand() ? 450 : 260); planen(); }
  function bleibt(ms) { if (solo) return; clearTimeout(geht); geht = setTimeout(() => { if (redet()) return; if (dauer() && L && L.ziel && wo === "oben") return; if (dauer() && sichtbar()) auftritt("oben"); else if (!dauer()) weg(); }, ms); }
  const planen = () => { naechst = performance.now() + 45000 + Math.random() * 75000; };   // nächster Blick um die Ecke in 45 bis 120 s

  api.da = () => !!(L && (L.ziel || L.da > 0));
  api.zustand = (s) => {
    const vorher = st; st = s || "idle"; if (st === "listening" || st === "connecting") dialog = true; else if (st === "idle" || st === "ended") dialog = false;
    wrap.classList.toggle("lumi-denkt", st === "thinking"); if (solo) lage(); if (art === "aus" && wach && !inGeste() && !solo) return;
    if (redet()) { if (L && L.ziel && !rand()) { if (!inGeste()) clearTimeout(geht); stell(); if (wo === "ganz" && !inGeste()) auftritt("oben"); } else if (!inGeste() && (vorher !== st || !L)) auftritt("oben"); }
    else if (st === "thinking") { if (inGeste()) return; if (art !== "immer" && !solo) weg(); else if (L) stell(); }   // sie arbeitet nur etwas ab: nur das Gehirn
    else if (L && L.ziel && !rand()) { stell(); if (!inGeste()) bleibt(wach ? 6000 : 300); }
  };
  api.pegel = (v) => { if (L) L.pegel = v; };
  api.wach = (w) => {
    w = !!w; if (w === wach) return; wach = w; if (solo) lage(); if (redet() || inGeste() || performance.now() < 4000) return;   // beim Start übernimmt das die Schleife unten
    if (!wach) { if (sichtbar()) auftritt("oben"); }
    else if (L && L.ziel) { if (rand()) weg(); else { L.zustand("idle"); L.zustand("wave"); if (!dauer()) bleibt(art === "aus" ? 2600 : 4000); } }
  };
  const merke = api.setze;
  api.setze = (a, still) => { merke(a, still); if (redet() && art !== "aus") auftritt("oben"); else if (art === "aus") { if (wach) weg(); } else if (!redet()) { auftritt("oben", wach ? "wave" : null); if (!dauer()) bleibt(6000); } };

  // Avatar-Modus: nur sie. Kopf = streicheln, Hut = wabbelt, Körper antippen = reden, wischen = drehen
  const LAGE = { listening: "Ich höre dir zu", connecting: "Einen Moment …", thinking: "Ich denke nach …", speaking: "", idle: "", ended: "" };
  function lage() { if (!buehne || gast) return; const k = buehne.querySelector("small"); k.textContent = !wach && !redet() ? "Ich schlafe. Tipp mich an." : LAGE[st] || (redet() ? "" : api.tippen ? "Tipp mich an oder ruf „Lumi“" : "Ruf „Lumi“ und rede mit mir"); }
  function unter(t, du) { if (!buehne || gast) return; const p = buehne.querySelector("p"); p.className = du ? "du" : ""; p.textContent = t || ""; }
  api.solo = () => solo && !gast; api.motor = () => L;
  /** In ein fremdes Feld stellen. false = geht nicht (3D aus oder „Nur Kugel“). */
  api.gast = (el, p, zwang) => {
    if (!el) { if (!gast) return false; const f = gast.el; gast = null; solo = false; buehne = null; clearTimeout(zurueck); bis = 0; f.classList.remove("lumi-gast"); if (c && f.contains(c)) { c.classList.remove("an"); wo = ""; wrap.appendChild(c); if (L) L.ziel = L.da = 0; } folge++; if (L) L.tempo = 1; wrap.classList.remove("lumi-da", "lumi-ganz"); document.body.classList.remove("lumi-hier"); if (L) L.zustand(pose()); planen(); return true; }
    if (kaputt || (art === "aus" && !zwang)) return false;
    if (gast && gast.el === el) { if (gast.pose !== (p || "idle")) { gast.pose = p || "idle"; if (L) L.zustand(pose()); } return true; }
    if (gast) api.gast(null); else if (solo) { solo = false; if (buehne) { const b = buehne; buehne = null; document.body.classList.remove("lumi-solo"); wrap.appendChild(c); b.remove(); wo = ""; } }
    gast = { el, pose: p || "idle" }; solo = true; buehne = el; el.classList.add("lumi-gast"); if (c) c.classList.remove("an"); wo = ""; clearTimeout(zurueck); bis = 0; if (L) L.ziel = 0; auftritt("buehne", null); return true;
  };
  api.avatar = (an) => {
    an = !!an; if (gast) { if (!an) return; api.gast(null); } if (an === solo || kaputt) return;
    if (an) {
      buehne = document.createElement("div"); buehne.className = "lumi-buehne"; buehne.setAttribute("role", "dialog"); buehne.setAttribute("aria-label", "Lumi im Avatar-Modus");
      buehne.innerHTML = '<button class="lumi-zu" type="button" aria-label="Avatar-Modus schließen">✕</button>' + (window.JGarderobe ? '<button class="lumi-zu lumi-garde" type="button" aria-label="Garderobe öffnen"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.6 6.2a2.4 2.4 0 1 1 3.3 2.2c-.6.3-.9.7-.9 1.3v.9"/><path d="M12 10.6 2.9 16.4c-1.1.7-.6 2.3.7 2.3h16.8c1.3 0 1.8-1.6.7-2.3z"/></svg></button>' : "") + '<div class="lumi-text"><small></small><p></p></div>';
      document.body.appendChild(buehne); void buehne.offsetWidth; buehne.classList.add("auf"); solo = true; document.body.classList.add("lumi-solo"); greifen(buehne); lage();
      clearTimeout(zurueck); bis = 0; auftritt("buehne", wach ? "wave" : null);
    } else {
      solo = false; document.body.classList.remove("lumi-solo"); clearTimeout(zurueck); bis = 0; const b = buehne; buehne = null; b.classList.remove("auf");
      if (redet() || (dauer() && art !== "aus") || !wach) auftritt("oben"); else weg();
      setTimeout(() => { if (c && b.contains(c)) { wo = ""; wrap.appendChild(c); } b.remove(); }, 420);
    }
    dispatchEvent(new Event("lumi-avatar"));
  };
  let zog = false;
  function greifen(b) {
    let x = 0, x0 = 0, t = 0, halt = false;
    b.addEventListener("pointerdown", (e) => { zog = false; if (e.target.closest(".lumi-zu")) return; halt = true; x = x0 = e.clientX; t = e.timeStamp; try { b.setPointerCapture(e.pointerId); } catch (x) {} });
    b.addEventListener("pointermove", (e) => { if (!halt || !L) return; if (!zog && Math.abs(e.clientX - x0) > 9) { zog = true; x = e.clientX; L.fassen(true); } if (zog) { L.drehe((e.clientX - x) / Math.max(260, Math.min(700, innerWidth)) * 5.2, (e.timeStamp - t) / 1000); x = e.clientX; } t = e.timeStamp; });
    const ab = () => { halt = false; if (zog && L) L.fassen(false); }; b.addEventListener("pointerup", ab); b.addEventListener("pointercancel", ab);
    b.addEventListener("click", (e) => {
      e.stopPropagation(); if (e.target.closest(".lumi-garde")) { window.JGarderobe.auf(true); return; } if (e.target.closest(".lumi-zu")) { api.avatar(false); return; } if (zog) { zog = false; return; } if (!L || !L.ziel) return;
      const r = c.getBoundingClientRect(), d = L.teil((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
      if (d === "hut") L.hut(); else if (d === "kopf") { L.streicheln(); api.zaehle("gestreichelt"); } else if (api.tippen) api.tippen();
    });
  }
  addEventListener("keydown", (e) => { if (solo && e.key === "Escape") api.avatar(false); });

  // Auf Zuruf: Pose, Ausschnitt (ganz, wenn man die Beine sehen muss), Dauer
  const GESTEN = { dreh: ["dreh", "ganz", 2100], wink: ["wave", "oben", 2500], tanz: ["dance", "ganz", 9000], verbeug: ["bow", "ganz", 3300], freu: ["joy", "oben", 2500], spring: ["spring", "ganz", 1700],
    nick: ["", "oben", 1500, "nick"], schuettel: ["", "oben", 1700, "schuettel"], bein: ["bein", "ganz", 3600], hocke: ["hocke", "ganz", 7000], handstand: ["handstand", "ganz", 6200], rad: ["rad", "ganz", 2050], salto: ["salto", "ganz", 1950], arme: ["arme", "ganz", 3400], arm: ["arm", "ganz", 3200],
    klatsch: ["klatsch", "oben", 2600], zwinker: ["zwinker", "oben", 2000], lauf: ["lauf", "ganz", 4800], streck: ["streck", "ganz", 3900], traurig: ["traurig", "oben", 4000], schlaf: ["schlaf", "oben", 7000], kratz: ["kratz", "oben", 3800], kratzarm: ["kratzarm", "oben", 3800], gaehn: ["gaehn", "oben", 4200], ganz: ["wave", "ganz", 6000], da: ["wave", "oben", 2500] };
  api.geste = (n) => {
    if (n === "bleib") return api.setze("immer"); if (n === "kugel") return api.setze("aus");
    if (n === "avatar" || n === "avatar_aus") return api.avatar(n === "avatar");
    if (n === "weg") { if (solo) { api.avatar(false); return; } bis = 0; if (art === "immer") api.setze("kommt"); if (wach) weg(); return; }
    if (n === "umziehen" || n in SACHEN || n.startsWith("look:")) return andere(n);
    if (n === "trick") n = ["handstand", "rad", "salto", "dreh"][Math.random() * 4 | 0];
    const g = GESTEN[n]; if (!g) return; clearTimeout(zurueck); bis = performance.now() + 9000;   // so lange darf das Laden dauern
    auftritt(g[1], () => {
      bis = performance.now() + g[2]; clearTimeout(geht); L.grund = pose(); if (g[0] === "dance") { L.zustand("dance"); L.grund = "dance"; } else if (g[0]) L.zustand(g[0]); if (g[3]) L.kopf(g[3]);
      const spaetestens = performance.now() + g[2] * 4;
      zurueck = setTimeout(function fertig() {
        if (L.art === g[0] && L.rest > 0 && performance.now() < spaetestens) { bis = performance.now() + 400; zurueck = setTimeout(fertig, 120); return; }   // Gerät ruckelt: erst zu Ende turnen lassen
        bis = 0; if (redet() || dauer()) { if (wo === "ganz") auftritt("oben"); else L.zustand(pose()); } else { L.zustand(pose()); bleibt(1800); } }, g[2]);
    });
  };

  // Im Gespräch: was sie sagt (und was du sagst) bewegt sie. Steht sie nicht da oder läuft eine Geste, passiert nichts.
  const steht = () => L && L.ziel && !rand() && !inGeste();
  const spaeter = (f, ms) => setTimeout(() => { if (steht()) f(); }, ms);
  api.nicke = () => { if (steht()) L.kopf("nick"); };
  api.gelernt = () => spaeter(() => L.zustand("joy"), 250);   // skill.js: etwas Neues gelernt
  api.sagt = (text) => {
    if (solo) unter(text); const t = String(text || "").toLowerCase().trim(); if (!t) return;
    spaeter(() => {
      if (/^(hallo|hey\b|hi\b|moin|guten (morgen|tag|abend)|gute nacht|willkommen|tschüss|bis (später|dann|bald|gleich|morgen))/.test(t)) L.zustand("wave");
      else if (/glückwunsch|geschafft|freut mich|freue mich|juhu|großartig|sehr stark|richtig stark|alles gute|gut gemacht|haha/.test(t)) L.zustand("joy");
      else if (/^(nein|nee|leider)\b|geht (gerade |leider )?nicht|finde ich nicht|kann ich (gerade |leider )?nicht|weiß ich (gerade |leider )?nicht/.test(t)) L.kopf("schuettel");
      else if (/^(ja|klar|okay|ok|alles klar|erledigt|gern|gerne|mach ich|natürlich|notiert|verstanden|jawohl|sehr wohl|sicher|stimmt|genau|fertig|läuft)\b/.test(t)) L.kopf("nick");
      else if (/\?["“”]?$/.test(t) && t.length < 90) L.kopf("schief");
      else if (Math.random() < .5) L.kopf(Math.random() < .5 ? "mhm" : "schief");
    }, 350);
    if (/\?["“”]?$/.test(t) && t.length >= 90) spaeter(() => L.kopf("schief"), Math.min(14000, t.length * 62));   // die Frage kommt am Ende
  };
  api.hoert = (text) => {
    if (solo) unter(text, true);
    const t = String(text || "").toLowerCase();
    if (/\b(danke|dankeschön|gut gemacht|du bist (so |echt |wirklich )?(toll|süß|cool|die beste|super|lieb|klasse))\b|hab dich lieb/.test(t)) spaeter(() => L.zustand("joy"), 100);
    else if (/\b(traurig|schlecht drauf|müde|kaputt|stress|genervt|krank|kein bock)\b/.test(t)) spaeter(() => L.kopf("schief"), 100);
    else spaeter(() => L.kopf("mhm"), 100);
  };
  setInterval(() => {   // kleine Regungen: nickt beim Zuhören, schaut sich in Ruhe um
    if (!steht() || document.hidden || deck || zog || gast) return;
    if (st === "listening") { if (L.pegel > .12 && Math.random() < .55) L.kopf("mhm"); }
    else if (wach && !redet() && st !== "thinking" && Math.random() < (solo ? .55 : .3)) { const z = Math.random(); if (solo && z > .93) { L.zustand(Math.random() < .5 ? "joy" : "dreh"); return; } if (z < .5) L.kopf("umher"); else if (z < .75) L.kopf("schief"); else if (z < .9) L.hut(); else L.zustand("wave"); }
  }, 3500);

  // Antippen: Kopf = streicheln, Hut = wabbelt, sonst wie bisher (reden). Schaut sie vom Rand herein, freut sie sich.
  addEventListener("click", (e) => {
    if (!L || !L.ziel || solo || verdeckt()) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; if (x < 0 || x > 1 || y < 0 || y > 1) return;
    if (!rand() && !wrap.contains(e.target)) return; const t = L.teil(x, y); if (!t || (!rand() && t === "koerper")) return;
    e.stopImmediatePropagation(); e.preventDefault(); api.zaehle("gestreichelt"); if (t === "hut") L.hut(); else L.streicheln(); if (!redet()) bleibt(rand() ? 3500 : 6000);
  }, true);
  addEventListener("pointermove", (e) => { if (!L || !L.ziel || rand()) return; const r = wrap.getBoundingClientRect(); blickAt = performance.now(); L.blick = [Math.max(-22, Math.min(22, (e.clientX - r.left - r.width / 2) / r.width * 26)), Math.max(-10, Math.min(12, (e.clientY - r.top - r.height * .35) / r.height * 14))]; }, { passive: true });

  let deckAt = 0, blickAt = 0, deck = false, zuletzt = 0, glatt = .0167;
  function bild(n) {
    if (!L) return; requestAnimationFrame(bild);
    if (n - deckAt > 300) { deckAt = n; deck = (!gast && verdeckt()) || (!rand() && !sichtbar()); }
    if (blickAt && n - blickAt > 900) { blickAt = 0; L.blick = [0, 0]; }   // kurz dem Finger nach, dann wieder zu dir
    if (deck || (!L.ziel && L.da <= 0)) { zuletzt = n; return; }
    const ms = n - zuletzt, ruhe = st === "idle" || st === "ended", takt = !ruhe ? 13 : !wach ? 48 : L.art === "idle" && !L.kopfart && L.da === 1 ? (solo ? 13 : 22) : 13;
    if (ms < takt) return;   // 60 Bilder reichen; schläft oder steht sie nur da, noch weniger (Akku)
    if (document.documentElement.classList.contains("wischt")) { zuletzt = n; return; }
    zuletzt = n; if (takt === 13) L.takt(ms); glatt += (Math.min(.05, ms / 1000) - glatt) * .25; L.zeichnen(glatt);   // Zeitschritt glätten, sonst zittert es
  }
  // Alle zwei Sekunden nachsehen: erster Auftritt des Tages, sonst ab und zu ein Blick um die Ecke
  setInterval(() => { if (dauer() && L && !L.ziel && !solo && !inGeste() && !redet() && !document.hidden && performance.now() > 4000 && sichtbar() && !verdeckt()) auftritt("oben"); }, 250);   // soll sie da sein, dann sofort
  let erst = true; naechst = performance.now() + 9000;
  setInterval(() => {
    if (solo || (art === "aus" && wach) || kaputt || document.hidden || inGeste() || redet() || st === "thinking" || verdeckt() || performance.now() < 4000) return;
    if (document.body.classList.contains("tippt") || document.querySelector("input:focus, textarea:focus, .view.active#v-lage")) return;
    if (!L) { laden().catch(() => {}); return; }
    if (!wach) { if (!L.ziel && sichtbar()) auftritt("oben"); return; }
    if (erst) { erst = false; let heute = ""; try { heute = localStorage.getItem(TAG) || ""; } catch (e) {} const d = new Date().toDateString();
      if (heute !== d && sichtbar()) { try { localStorage.setItem(TAG, d); } catch (e) {} auftritt("ganz", "wave"); bleibt(6500); return; }
      if (art === "immer" && sichtbar()) { auftritt("oben", "wave"); return; } }
    if (art === "immer" && !L.ziel && sichtbar()) { auftritt("oben"); return; }
    if (L.ziel || art === "immer" || performance.now() < naechst) return;
    auftritt(Math.random() < .5 ? "rechts" : "links"); bleibt(5200);
  }, 2000);
})();

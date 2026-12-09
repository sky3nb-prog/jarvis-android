/* Lernen als Spiel (Wunsch 09.12., wie Duolingo, ohne Rangliste): XP, Combo, Tagesziel, 🔥 Streak, ❄️ Streak-Eis, Level, Abzeichen.
   Rechnen und Speichern macht Spiel.kt (das Widget liest denselben Stand). */
(() => {
  const A = window.Android || {};
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const css = document.createElement("style");
  css.textContent = `
.sp-bar{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;cursor:pointer;margin:0 0 12px;padding:10px 12px;border-radius:16px;
 background:linear-gradient(160deg,rgba(255,150,40,.14),rgba(0,0,0,.35));border:1px solid rgba(255,170,70,.3)}
.sp-fl{display:flex;flex-direction:column;align-items:center;min-width:44px}
.sp-fl i{font-style:normal;font-size:26px;line-height:1;filter:drop-shadow(0 0 6px rgba(255,140,0,.6))}
.sp-fl.aus i{filter:grayscale(1) opacity(.5)}
.sp-fl b{font:800 15px/1.1 system-ui;color:#ffb347;margin-top:2px}
.sp-mid{flex:1;min-width:0}
.sp-mid .t{display:flex;justify-content:space-between;font:700 12px/1 system-ui;color:#ffe6cc;letter-spacing:.04em}
.sp-mid .t span{color:#d9b48f;font-weight:600}
.sp-xb{height:7px;border-radius:99px;background:rgba(255,255,255,.08);margin:6px 0 7px;overflow:hidden}
.sp-xb i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#ffb347,#ffd27a)}
.sp-wk{display:flex;gap:4px}
.sp-wk span{flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.08)}
.sp-wk span.an{background:#ff9a3c}.sp-wk span.halb{background:rgba(255,154,60,.4)}
.sp-eis{font:700 12px/1 system-ui;color:#9ad8ff;text-align:center;min-width:34px}
.sp-eis i{font-style:normal;display:block;font-size:18px;margin-bottom:3px}
.sp-pop{position:fixed;left:50%;top:38%;z-index:10002;transform:translate(-50%,-50%) scale(.6);opacity:0;pointer-events:none;text-align:center;
 transition:transform .35s cubic-bezier(.2,1.6,.4,1),opacity .25s}
.sp-pop.v{transform:translate(-50%,-50%) scale(1);opacity:1}
.sp-pop .k{padding:20px 26px;border-radius:22px;background:rgba(10,18,14,.94);border:1px solid rgba(255,190,90,.5);box-shadow:0 0 40px rgba(255,150,40,.35)}
.sp-pop .e{font-size:54px;line-height:1}
.sp-pop .h{font:800 22px/1.2 system-ui;color:#ffe6cc;margin-top:8px}
.sp-pop .s{font-size:14px;color:#d9b48f;margin-top:4px}
.sp-xp{position:fixed;z-index:10001;pointer-events:none;font:800 18px/1 system-ui;color:#ffd27a;text-shadow:0 0 10px rgba(255,180,60,.7);
 transition:transform .9s ease-out,opacity .9s ease-out}
.sp-combo{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:99px;font:800 12px/1.4 system-ui;color:#2a1200;background:linear-gradient(90deg,#ffb347,#ffd27a);
 animation:sp-wipp .4s}
@keyframes sp-wipp{0%{transform:scale(.6)}60%{transform:scale(1.15)}100%{transform:scale(1)}}
.sp-konf{position:fixed;inset:0;pointer-events:none;z-index:10000;overflow:hidden}
.sp-konf i{position:absolute;top:-12px;width:8px;height:12px;border-radius:2px;animation:sp-fall linear forwards}
@keyframes sp-fall{to{transform:translateY(110vh) rotate(720deg)}}
.sp-sum{display:flex;gap:8px;margin:0 0 14px}
.sp-sum div{flex:1;text-align:center;padding:11px 6px;border-radius:14px;background:rgba(0,0,0,.3);border:1px solid rgba(255,170,70,.25)}
.sp-sum b{display:block;font:800 20px/1 system-ui;color:#ffd27a}
.sp-sum small{display:block;margin-top:5px;font-size:11.5px;color:#d9b48f}
.sp-abz{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.sp-abz div{text-align:center;padding:12px 6px;border-radius:14px;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.08);font-size:11.5px;color:#8ab9a9;line-height:1.3}
.sp-abz div i{display:block;font-style:normal;font-size:26px;margin-bottom:5px}
.sp-abz div.hat{border-color:rgba(255,190,90,.45);color:#ffe6cc;background:rgba(255,150,40,.1)}
.sp-abz div:not(.hat) i{filter:grayscale(1) opacity(.35)}`;
  document.head.appendChild(css);

  const ICON = { start: "🌱", ziel1: "🎯", streak3: "🔥", streak7: "📅", streak30: "🏆", combo10: "⚡", perfekt: "💎", a100: "💯", a500: "🚀", lvl5: "⭐", lvl10: "🌟", eis: "❄️" };
  const NAME = { start: "Erste Aufgabe", ziel1: "Tagesziel geschafft", streak3: "3 Tage am Stück", streak7: "Eine Woche am Stück", streak30: "30 Tage am Stück",
    combo10: "10 richtig hintereinander", perfekt: "Training ohne Fehler", a100: "100 Aufgaben", a500: "500 Aufgaben", lvl5: "Level 5", lvl10: "Level 10", eis: "Streak gerettet" };
  const stand = () => { try { return JSON.parse(A.spielStand() || "{}"); } catch (e) { return {}; } };

  let combo = 0, laufXp = 0, laufRichtig = 0, laufAlle = 0, beste = 0;
  const warte = [];   // Feiern nacheinander zeigen

  function pop(e, h, s, ms) {
    warte.push([e, h, s, ms || 1700]);
    if (warte.length === 1) naechster();
  }
  function naechster() {
    const x = warte[0]; if (!x) return;
    const d = document.createElement("div"); d.className = "sp-pop";
    d.innerHTML = `<div class="k"><div class="e">${x[0]}</div><div class="h">${esc(x[1])}</div>${x[2] ? `<div class="s">${esc(x[2])}</div>` : ""}</div>`;
    document.body.appendChild(d); requestAnimationFrame(() => d.classList.add("v"));
    setTimeout(() => { d.classList.remove("v"); setTimeout(() => { d.remove(); warte.shift(); naechster(); }, 300); }, x[3]);
  }
  function konfetti(n) {
    const box = document.createElement("div"); box.className = "sp-konf";
    const f = ["#ffb347", "#6effcd", "#ffd27a", "#ff8a6a", "#9ad8ff", "#d7a8ff"];
    for (let i = 0; i < (n || 70); i++) { const c = document.createElement("i");
      c.style.left = Math.random() * 100 + "%"; c.style.background = f[i % f.length];
      c.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; c.style.animationDelay = Math.random() * .5 + "s"; box.appendChild(c); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3800);
  }
  function fliegXp(n, el) {
    const r = (el || document.getElementById("ln-foot") || document.body).getBoundingClientRect();
    const d = document.createElement("div"); d.className = "sp-xp"; d.textContent = "+" + n + " XP";
    d.style.left = (r.left + r.width / 2 - 30) + "px"; d.style.top = (r.top - 10) + "px";
    document.body.appendChild(d);
    requestAnimationFrame(() => { d.style.transform = "translateY(-70px)"; d.style.opacity = "0"; });
    setTimeout(() => d.remove(), 1000);
  }
  function feiern(r) {
    (r.neuAbz || []).forEach((a) => pop(ICON[a.id] || "🏅", "Abzeichen: " + (NAME[a.id] || a.n), "", 1600));
    if (r.levelUp) { pop("⭐", "Level " + r.level + "!", "Weiter so.", 1700); konfetti(50); }
    if (r.streakNeu) { pop("🔥", r.streak + (r.streak === 1 ? " Tag" : " Tage") + " Streak!", "Tagesziel geschafft – bis morgen.", 2000); konfetti(80); }
    if (r.eisNeu) pop("❄️", "Streak-Eis verdient", "Rettet deinen Streak an einem Tag ohne Lernen.", 1900);
  }

  /** Eine Antwort werten. punkte 0..1, stufe 1..3 (Karten-Abfrage: 1). Gibt die XP zurück. */
  function antwort(punkte, stufe, el) {
    laufAlle++;
    if (punkte >= 1) { combo++; laufRichtig++; } else combo = 0;
    beste = Math.max(beste, combo);
    let xp = Math.round((5 + 5 * (stufe || 1)) * punkte);
    if (combo > 0 && combo % 5 === 0) xp += 10;
    laufXp += xp;
    let r = {}; try { r = JSON.parse(A.spielXp(xp, punkte >= 1, combo, false) || "{}"); } catch (e) {}
    if (xp > 0) fliegXp(xp, el);
    feiern(r);
    return { xp, combo };
  }
  /** "Zählt doch" / nachträglich richtig: Differenz gutschreiben. */
  function nachtrag(stufe, alt) {
    const xp = Math.round((5 + 5 * (stufe || 1)) * (1 - (alt || 0)));
    if (alt < 1) laufRichtig++;
    laufXp += xp;
    try { feiern(JSON.parse(A.spielXp(xp, true, combo, false) || "{}")); } catch (e) {}
    if (xp > 0) fliegXp(xp);
  }
  function comboHtml() { return combo >= 3 ? `<span class="sp-combo">⚡ ${combo} in Folge</span>` : ""; }
  function laufStart() { combo = 0; laufXp = 0; laufRichtig = 0; laufAlle = 0; beste = 0; }
  /** Ende eines Durchgangs: Zusammenfassung + Bonus für fehlerfrei. */
  function laufEnde() {
    const perfekt = laufAlle >= 4 && laufRichtig === laufAlle;
    if (perfekt) { const bonus = 20; laufXp += bonus; try { feiern(JSON.parse(A.spielXp(bonus, false, beste, true) || "{}")); } catch (e) {} }
    const s = stand();
    return `<div class="sp-sum"><div><b>+${laufXp}</b><small>XP${perfekt ? " · fehlerfrei +20" : ""}</small></div>
      <div><b>⚡ ${beste}</b><small>beste Serie</small></div><div><b>🔥 ${s.streak || 0}</b><small>${s.heute_fertig ? "Tagesziel ✓" : "noch " + Math.max(0, (s.ziel || 50) - (s.heute || 0)) + " XP heute"}</small></div></div>`;
  }

  // --- Kopfzeile in der Lern-Übersicht ---
  function kopf() {
    const s = stand();
    if (s.eis_meldung) { setTimeout(() => {
      if (s.eis_meldung > 0) pop("❄️", "Streak gerettet!", s.eis_meldung === 1 ? "Gestern hat dein Streak-Eis eingesprungen." : s.eis_meldung + " Tage eingefroren.", 2200);
      else pop("🥶", "Streak verloren", "Heute neu anfangen – ein Training reicht.", 2200);
      try { A.spielMeldungWeg(); } catch (e) {} }, 400); }
    const p = Math.min(100, Math.round(((s.xp || 0) - (s.lvl_von || 0)) / Math.max(1, (s.lvl_bis || 100) - (s.lvl_von || 0)) * 100));
    const wk = (s.woche || []).map((d) => `<span class="${d.xp >= (s.ziel || 50) ? "an" : d.xp > 0 ? "halb" : ""}"></span>`).join("");
    return `<button class="sp-bar" id="sp-bar"><div class="sp-fl ${s.heute_fertig || !s.streak ? "" : "aus"}"><i>🔥</i><b>${s.streak || 0}</b></div>
      <div class="sp-mid"><div class="t">LEVEL ${s.level || 1}<span>${s.heute || 0}/${s.ziel || 50} XP heute</span></div>
        <div class="sp-xb"><i style="width:${p}%"></i></div><div class="sp-wk">${wk}</div></div>
      <div class="sp-eis"><i>❄️</i>${s.eis || 0}</div></button>`;
  }
  function kopfDran(zurueck) {
    const b = document.getElementById("sp-bar"); if (b) b.addEventListener("click", () => erfolge(zurueck));
  }
  function erfolge(zurueck) {
    const L = window.JLernenIntern; if (!L) return;
    const s = stand(), hat = new Set(s.abz || []);
    L.zeig("ERFOLGE",
      `<div class="sp-sum"><div><b>🔥 ${s.streak || 0}</b><small>Streak (Rekord ${s.best || 0})</small></div><div><b>⭐ ${s.level || 1}</b><small>${s.xp || 0} XP gesamt</small></div><div><b>❄️ ${s.eis || 0}</b><small>Streak-Eis</small></div></div>
       <div class="ln-note">❄️ <b>Streak-Eis</b> rettet deinen Streak an einem Tag, an dem du nicht lernst – es springt von selbst ein. Für jede volle Woche Streak gibt's eins, höchstens 2 auf Vorrat.</div>
       <div class="ln-h">TAGESZIEL</div>
       <div class="ln-chips" id="sp-ziel">${[[20, "Locker"], [50, "Normal"], [100, "Ernsthaft"], [150, "Hardcore"]].map(([z, n]) => `<button class="ln-chip${(s.ziel || 50) === z ? " on" : ""}" data-z="${z}">${n} · ${z} XP</button>`).join("")}</div>
       <div class="ln-h">ABZEICHEN · ${hat.size}/${Object.keys(NAME).length}</div>
       <div class="sp-abz">${Object.keys(NAME).map((k) => `<div class="${hat.has(k) ? "hat" : ""}"><i>${ICON[k]}</i>${esc(NAME[k])}</div>`).join("")}</div>
       <div class="ln-note" style="margin-top:14px">XP: leichte Aufgabe 10, mittlere 15, schwere 20, Karte 10 · alle 5 richtig in Folge +10 · fehlerfrei +20.</div>`,
      "", zurueck || L.start);
    document.querySelectorAll("#sp-ziel [data-z]").forEach((e) => e.addEventListener("click", () => { try { A.spielZiel(+e.dataset.z); } catch (er) {} erfolge(zurueck); }));
  }

  window.JSpiel = { antwort, nachtrag, comboHtml, laufStart, laufEnde, kopf, kopfDran, erfolge, stand, konfetti };
})();

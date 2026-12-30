// Abends: „Was hattest du heute an?“ – erst drinnen oder draußen, dann die Teile, dann ob es gepasst hat.
// Der Kleiderschrank lernt nur aus Tagen, an denen du wirklich draußen warst.
(function () {
  const A = window.Android;
  if (!A || !A.outfitData) return;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const css = document.createElement("style");
  css.textContent = `
  #of-ov{position:fixed;inset:0;z-index:8500;background:rgba(6,3,10,.86);display:flex;align-items:flex-end;justify-content:center}
  #of-ov[hidden]{display:none}
  #of-ov .of-sheet{width:100%;max-width:520px;max-height:88vh;overflow:auto;background:linear-gradient(hsl(calc(var(--tonT,264) - 1) 50% 7%),#0c0911 40%);border:1px solid rgba(247, 129, 182,.45);border-bottom:0;border-radius:24px 24px 0 0;padding:20px 16px 26px;color:hsl(calc(var(--tonH,300) + 5) 48% 87%)}
  #of-ov h2{margin:0;font-size:13px;letter-spacing:2px;color:hsl(var(--ton,333) 88% 80%)}
  #of-ov .of-sub{color:hsl(calc(var(--tonH,300) + 3) 20% 57%);font-size:13.5px;margin:6px 0 12px;line-height:1.4}
  #of-ov .of-grp{font-size:10.5px;letter-spacing:1.6px;color:hsl(calc(var(--ton,333) + 3) 60% 65%);margin:12px 2px 6px;font-weight:700}
  #of-ov .of-chips{display:flex;flex-wrap:wrap;gap:8px}
  #of-ov .of-chip{padding:9px 12px;border-radius:999px;border:1px solid #3f2d43;background:#170e24;font-size:14.5px;cursor:pointer}
  #of-ov .of-chip.on{border-color:hsl(calc(var(--ton,333) + 1) 88% 63%);background:hsl(var(--tonT,264) 50% 10%);color:hsl(var(--ton,333) 88% 80%)}
  #of-ov .of-row{display:flex;gap:8px;margin-top:18px}
  #of-ov .of-btn{flex:1;padding:14px 6px;border-radius:14px;border:1px solid #4f3b54;background:#14101a;text-align:center;font-weight:700;font-size:15px;cursor:pointer}
  #of-ov .of-btn.ok{border-color:hsl(calc(var(--ton2,185) - 1) 79% 72%);color:hsl(calc(var(--ton2,185) - 1) 79% 72%)}
  #of-ov .of-msg{min-height:18px;margin-top:10px;font-size:13px;color:hsl(calc(var(--ton2,185) - 1) 79% 72%);text-align:center}
  #of-ov .of-x{float:right;color:#7f8b92;font-size:22px;line-height:1;margin:-4px 2px 0 0;cursor:pointer}
  #of-ov .of-wo{display:flex;flex-direction:column;gap:9px;margin-top:4px}
  #of-ov .of-w{display:flex;align-items:center;gap:12px;padding:15px 14px;border-radius:15px;border:1px solid #3f2d43;background:#170e24;cursor:pointer}
  #of-ov .of-w i{font-style:normal;font-size:24px;line-height:1;flex:0 0 28px;text-align:center}
  #of-ov .of-w b{display:block;font-size:15.5px;color:hsl(calc(var(--tonH,300) + 5) 48% 87%)}
  #of-ov .of-w small{display:block;margin-top:2px;font-size:12.5px;color:hsl(calc(var(--tonH,300) + 3) 20% 57%);line-height:1.35}
  #of-ov .of-zur{display:inline-block;margin-top:14px;font-size:13px;color:hsl(calc(var(--tonH,300) + 3) 20% 57%);cursor:pointer}`;
  document.head.appendChild(css);
  const ov = document.createElement("div");
  ov.id = "of-ov"; ov.hidden = true;
  ov.innerHTML = `<div class="of-sheet"><span class="of-x" id="of-x">×</span><h2 id="of-h">WAS HATTEST DU HEUTE AN?</h2>
    <div class="of-sub" id="of-sub"></div><div id="of-body"></div><div class="of-msg" id="of-msg"></div></div>`;
  document.body.appendChild(ov);

  const NAMES = { jacke: "JACKE", mitte: "PULLI & CO.", drunter: "DRUNTER", hose: "HOSE", extra: "EXTRAS" };
  const INNEN = ["drunter", "mitte", "hose"];
  const AUSSEN = ["jacke", "mitte", "drunter", "hose", "extra"];

  let D = { items: [], vorschlag: [] }, T = null;
  let raus = "", drinnen = [], draussen = [];

  function chips(layers, sel) {
    const by = {};
    (D.items || []).forEach((i) => (by[i.layer] = by[i.layer] || []).push(i));
    return layers.filter((l) => by[l]).map((l) => `<div class="of-grp">${NAMES[l]}</div><div class="of-chips">` +
      by[l].map((i) => `<div class="of-chip${sel.has(i.id) ? " on" : ""}" data-id="${esc(i.id)}">${esc(i.icon || "")} ${esc(i.name)}</div>`).join("") +
      "</div>").join("");
  }
  const gewaehlt = () => [...ov.querySelectorAll(".of-chip.on")].map((c) => c.dataset.id);
  function binden() {
    $("of-body").querySelectorAll(".of-chip").forEach((c) => c.onclick = () => c.classList.toggle("on"));
  }
  const tempZeile = () => T != null ? `Heute draußen gefühlt bis ${Math.round(T)} °. ` : "";

  // --- Schritt 1: wo warst du? ---------------------------------------------------------------
  function schrittWo() {
    $("of-h").textContent = "WIE WAR DEIN TAG?";
    $("of-sub").textContent = "Warst du heute draußen? Danach weiß ich, ob ich aus deiner Antwort überhaupt was übers Wetter lernen darf.";
    $("of-body").innerHTML = `<div class="of-wo">
      <div class="of-w" data-r="nie"><i>🏠</i><div><b>Nur drinnen</b><small>Den ganzen Tag im Warmen geblieben</small></div></div>
      <div class="of-w" data-r="kurz"><i>🚪</i><div><b>Kurz raus</b><small>Zur Schule, zum Bus, schnell was holen</small></div></div>
      <div class="of-w" data-r="viel"><i>🌳</i><div><b>Viel draußen</b><small>Längere Zeit unterwegs oder im Freien</small></div></div></div>`;
    $("of-msg").textContent = "";
    $("of-body").querySelectorAll("[data-r]").forEach((b) => b.onclick = () => { raus = b.dataset.r; schrittDrinnen(); });
  }

  // --- Schritt 2: drinnen --------------------------------------------------------------------
  function schrittDrinnen() {
    $("of-h").textContent = "WAS HATTEST DU DRINNEN AN?";
    $("of-sub").textContent = raus === "nie"
      ? "Tipp an, was du heute zuhause anhattest."
      : "Erst das, was du im Haus anhattest – gleich frag ich noch, was draußen dazukam.";
    const vor = new Set(drinnen.length ? drinnen : (D.vorschlag || []).filter((id) => {
      const i = (D.items || []).find((x) => x.id === id); return i && INNEN.includes(i.layer);
    }));
    $("of-body").innerHTML = chips(INNEN, vor) +
      `<div class="of-row"><div class="of-btn ok" id="of-weiter">Weiter</div></div>
       <span class="of-zur" id="of-zur">‹ zurück</span>`;
    binden();
    $("of-zur").onclick = schrittWo;
    $("of-weiter").onclick = () => {
      drinnen = gewaehlt();
      if (!drinnen.length) { $("of-msg").textContent = "Tipp erst an, was du anhattest."; return; }
      $("of-msg").textContent = "";
      if (raus === "nie") { draussen = []; schrittUrteil(); } else schrittDraussen();
    };
  }

  // --- Schritt 3: draußen --------------------------------------------------------------------
  function schrittDraussen() {
    $("of-h").textContent = "UND DRAUSSEN?";
    $("of-sub").textContent = tempZeile() + "Was hattest du an, als du rausgegangen bist? Jacke und Mütze dazu, und was du drinnen anhattest, kannst du abwählen, wenn du dich umgezogen hast.";
    const vor = new Set(draussen.length ? draussen : [...drinnen, ...(D.vorschlag || []).filter((id) => {
      const i = (D.items || []).find((x) => x.id === id); return i && (i.layer === "jacke" || i.layer === "extra");
    })]);
    $("of-body").innerHTML = chips(AUSSEN, vor) +
      `<div class="of-row"><div class="of-btn ok" id="of-weiter">Weiter</div></div>
       <span class="of-zur" id="of-zur">‹ zurück</span>`;
    binden();
    $("of-zur").onclick = schrittDrinnen;
    $("of-weiter").onclick = () => {
      draussen = gewaehlt();
      if (!draussen.length) { $("of-msg").textContent = "Tipp an, was du draußen anhattest."; return; }
      $("of-msg").textContent = ""; schrittUrteil();
    };
  }

  // --- Schritt 4: hat's gepasst? -------------------------------------------------------------
  function schrittUrteil() {
    const innen = raus === "nie";
    $("of-h").textContent = innen ? "WAR DAS ANGENEHM?" : "HAT'S DRAUSSEN GEPASST?";
    $("of-sub").textContent = innen
      ? "Wie war dir damit zuhause?"
      : tempZeile() + (raus === "kurz" ? "Du warst nur kurz draußen – das zähle ich beim Lernen nur halb." : "");
    $("of-body").innerHTML = `<div class="of-row">
      <div class="of-btn" data-v="-1">🥶 Zu kalt</div><div class="of-btn ok" data-v="0">👍 Passt</div><div class="of-btn" data-v="1">🥵 Zu warm</div></div>
      <span class="of-zur" id="of-zur">‹ zurück</span>`;
    $("of-zur").onclick = () => (innen ? schrittDrinnen() : schrittDraussen());
    $("of-body").querySelectorAll("[data-v]").forEach((b) => b.onclick = () => {
      let r = "";
      try {
        r = A.outfitSave(JSON.stringify(drinnen), JSON.stringify(draussen), +b.dataset.v, T == null ? NaN : T, raus);
      } catch (e) { r = "Konnte ich gerade nicht speichern."; }
      $("of-body").innerHTML = "";
      $("of-sub").textContent = "";
      $("of-msg").textContent = r;
      setTimeout(() => (ov.hidden = true), 2400);
    });
  }

  function open() {
    try { D = JSON.parse(A.outfitData()) || {}; } catch (e) { D = { items: [], vorschlag: [] }; }
    T = typeof D.t === "number" ? D.t : null;
    raus = ""; drinnen = []; draussen = [];
    schrittWo();
    ov.hidden = false;
  }
  $("of-x").onclick = () => (ov.hidden = true);
  window.JOutfit = { open };

  const prev = window.jarvis && window.jarvis.onEvent;
  if (window.jarvis) window.jarvis.onEvent = function (type, data) {
    if (type === "outfit_ask") { open(); return; }
    if (type === "outfit_t") {   // Wetter und Vorschlag kommen nach (das Netz darf die Abfrage nicht aufhalten)
      const d = typeof data === "string" ? JSON.parse(data) : (data || {});
      if (ov.hidden) return;
      if (typeof d.t === "number") T = d.t;
      if (d.items && d.items.length) D.items = d.items;
      if (d.vorschlag) D.vorschlag = d.vorschlag;
      // Nachträglich nur auffrischen, wo die Temperatur auch steht
      const h = $("of-h").textContent;
      const nichtsGetippt = !ov.querySelector(".of-chip.on");
      if (h === "UND DRAUSSEN?") schrittDraussen();
      else if (h === "HAT'S DRAUSSEN GEPASST?") schrittUrteil();
      else if (h === "WAS HATTEST DU DRINNEN AN?" && nichtsGetippt) schrittDrinnen();
      return;
    }
    return prev && prev.call(window.jarvis, type, data);
  };
})();

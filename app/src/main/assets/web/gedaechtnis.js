/* Gedächtnis ansehen (Wunsch 09.12.): Was Lumi über dich weiß – Fakten, Erlebtes, offene Fäden, seine Meinungen.
   Antippen = ändern oder löschen. Fakten gehen auch an den PC (Memory.kt), der Verlauf bleibt auf dem Handy (Verlauf.kt). */
(() => {
  const A = window.Android || {};
  if (!A.gedaechtnis) return;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const css = document.createElement("style");
  css.textContent = `
.gd-ov{position:fixed;inset:0;z-index:10005;background:hsl(calc(var(--tonT,264) - 4) 40% 2%);display:none;flex-direction:column;font-family:system-ui,sans-serif}
.gd-ov.on{display:flex}
.gd-hd{display:flex;align-items:center;gap:10px;padding:14px 16px 8px}
.gd-hd b{flex:1;font:700 13px/1 system-ui;letter-spacing:.2em;color:hsl(calc(var(--ton,333) + 1) 88% 66%)}
.gd-x{all:unset;cursor:pointer;width:34px;height:34px;border-radius:50%;border:1px solid hsl(calc(var(--ton,333) - 1) 88% 28%);color:hsl(calc(var(--ton,333) - 5) 88% 72%);display:flex;align-items:center;justify-content:center;font-size:17px}
.gd-tabs{display:flex;gap:6px;padding:0 16px 8px;overflow-x:auto;scrollbar-width:none}
.gd-tabs span{flex:0 0 auto;padding:7px 12px;border-radius:99px;font-size:13px;font-weight:600;color:hsl(var(--ton,333) 60% 79%);border:1px solid hsl(calc(var(--ton,333) - 1) 88% 28%)}
.gd-tabs span.on{color:hsl(calc(var(--tonT,264) - 5) 50% 6%);background:hsl(var(--ton,333) 88% 80%);border-color:transparent}
.gd-body{flex:1;overflow-y:auto;padding:4px 16px 24px}
.gd-in{width:100%;box-sizing:border-box;font-size:15px;padding:11px 12px;border-radius:12px;border:1px solid hsl(calc(var(--ton,333) + 1) 88% 63%);background:rgba(0,0,0,.45);color:#faeffa;outline:none}
.gd-note{font-size:12.5px;line-height:1.45;color:hsl(var(--tonH,300) 25% 63%);margin:6px 2px 12px}
.gd-h{font:700 11.5px/1 system-ui;letter-spacing:.15em;color:hsl(calc(var(--ton,333) - 1) 60% 66%);margin:16px 2px 8px}
.gd-it{padding:11px 12px;border-radius:13px;background:rgba(0,0,0,.3);border:1px solid hsl(var(--ton,333) 88% 73% / .14);margin-bottom:7px;color:hsl(calc(var(--tonH,300) + 8) 56% 89%);font-size:14.5px;line-height:1.45;cursor:pointer}
.gd-it small{display:block;font-size:11.5px;color:hsl(var(--tonH,300) 25% 58%);margin-top:3px}
.gd-it.offen{border-color:rgba(255,190,90,.4)}
.gd-it .th{font-weight:700;color:#ffd27a}
.gd-ed textarea{width:100%;box-sizing:border-box;min-height:70px;font-size:15px;padding:10px;border-radius:10px;border:1px solid hsl(161 69% 37%);background:rgba(0,0,0,.45);color:#faeffa;outline:none;resize:vertical;margin-top:6px}
.gd-ed .r{display:flex;gap:8px;margin-top:8px}
.gd-b{all:unset;flex:1;text-align:center;padding:10px;border-radius:11px;font-weight:700;font-size:14px;cursor:pointer;border:1px solid hsl(calc(var(--ton,333) - 1) 88% 28%);color:hsl(var(--ton,333) 60% 79%)}
.gd-b.ok{background:hsl(calc(var(--ton,333) + 1) 88% 63%);color:#0d0715;border-color:transparent}
.gd-b.weg{color:#ff8a6a;border-color:rgba(255,138,106,.4)}
.gd-leer{text-align:center;padding:26px 10px;color:hsl(var(--tonH,300) 23% 46%);font-size:14px}`;
  document.head.appendChild(css);

  const ov = document.createElement("div"); ov.className = "gd-ov";
  ov.innerHTML = `<div class="gd-hd"><b>GEDÄCHTNIS</b><button class="gd-x" id="gd-x">✕</button></div>
    <div class="gd-tabs" id="gd-tabs"></div><div class="gd-body" id="gd-body"></div>`;
  document.body.appendChild(ov);
  const TABS = [["du", "Über dich"], ["erlebt", "Erlebt"], ["offen", "Offene Fäden"], ["haltung", "Ihre Meinung"]];
  let tab = "du", such = "";
  document.getElementById("gd-x").addEventListener("click", () => ov.classList.remove("on"));

  const daten = () => { try { return JSON.parse(A.gedaechtnis() || "{}"); } catch (e) { return {}; } };
  const passt = (t) => !such || String(t).toLowerCase().includes(such);

  function male() {
    const d = daten(), f = d.fakten || [], v = d.verlauf || [];
    const erlebt = v.filter((x) => x.art !== "haltung" && !x.offen), offen = v.filter((x) => x.offen), halt = v.filter((x) => x.art === "haltung");
    const zahl = { du: f.length, erlebt: erlebt.length, offen: offen.length, haltung: halt.length };
    document.getElementById("gd-tabs").innerHTML = TABS.map(([k, n]) => `<span data-t="${k}" class="${k === tab ? "on" : ""}">${n} · ${zahl[k]}</span>`).join("");
    document.querySelectorAll("#gd-tabs [data-t]").forEach((e) => e.addEventListener("click", () => { tab = e.dataset.t; male(); }));
    let h = `<input class="gd-in" id="gd-such" type="search" placeholder="🔍 Suchen" value="${esc(such)}" style="margin:4px 0 8px">`;
    if (tab === "du") {
      h += `<div style="display:flex;gap:8px"><input class="gd-in" id="gd-neu" placeholder="Etwas, das sie sich merken soll"><button class="gd-b ok" id="gd-dazu" style="flex:0 0 auto;padding:10px 14px">Merken</button></div>
        <div class="gd-note">Antippen zum Ändern oder Löschen. Fakten gelten auch am PC.</div>`;
      const kern = f.filter((x) => x.kern && passt(x.text)), kurz = f.filter((x) => !x.kern && passt(x.text));
      h += kern.length ? `<div class="gd-h">DAUERHAFT</div>` + kern.map((x) => item("f", x.text, x.text)).join("") : "";
      h += kurz.length ? `<div class="gd-h">GERADE AKTUELL</div>` + kurz.map((x) => item("f", x.text, x.text)).join("") : "";
      if (!kern.length && !kurz.length) h += `<div class="gd-leer">${such ? "Nichts gefunden." : "Noch nichts gemerkt."}</div>`;
    } else {
      const l = (tab === "erlebt" ? erlebt : tab === "offen" ? offen : halt).filter((x) => passt(x.text + " " + (x.thema || "")));
      h += `<div class="gd-note">${tab === "erlebt" ? "Was passiert ist – daran erinnert sie sich im Gespräch." : tab === "offen" ? "Hier fehlt noch, wie es ausgegangen ist. Sie fragt einmal von selbst nach." : "Was sie selbst von Dingen hält. Bleibt, bis du es änderst."}</div>`;
      h += l.length ? l.map((x) => item("v", x.id, (x.thema ? `<span class="th">${esc(x.thema)}:</span> ` : "") + esc(x.text), x.wann, x.offen, x.text)).join("") : `<div class="gd-leer">${such ? "Nichts gefunden." : "Noch nichts."}</div>`;
    }
    const b = document.getElementById("gd-body"); b.innerHTML = h;
    const s = document.getElementById("gd-such");
    s.addEventListener("input", () => { such = s.value.trim().toLowerCase(); const pos = s.selectionStart; male(); const n = document.getElementById("gd-such"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} });
    const neu = document.getElementById("gd-neu"), dazu = document.getElementById("gd-dazu");
    if (dazu) { const go = () => { const t = neu.value.trim(); if (!t) return; try { A.gedFaktDazu(t); } catch (e) {} male(); }; dazu.addEventListener("click", go); neu.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); }); }
    b.querySelectorAll("[data-gd]").forEach((e) => e.addEventListener("click", () => bearbeiten(e)));
  }

  function item(art, key, html, wann, offen, roh) {
    const inner = art === "f" ? esc(html) : html;
    return `<div class="gd-it ${offen ? "offen" : ""}" data-gd="${art}" data-k="${esc(key)}" data-roh="${esc(roh != null ? roh : key)}">${inner}${wann ? `<small>${esc(wann)}${offen ? " · offen" : ""}</small>` : ""}</div>`;
  }

  function bearbeiten(el) {
    if (el.querySelector(".gd-ed")) return;
    const art = el.dataset.gd, key = el.dataset.k, roh = el.dataset.roh;
    el.innerHTML = `<div class="gd-ed"><textarea>${esc(roh)}</textarea><div class="r"><button class="gd-b weg" data-a="weg">Löschen</button><button class="gd-b" data-a="ab">Abbrechen</button><button class="gd-b ok" data-a="ok">Speichern</button></div></div>`;
    const ta = el.querySelector("textarea"); ta.addEventListener("click", (e) => e.stopPropagation()); setTimeout(() => ta.focus(), 50);
    el.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", (e) => {
      e.stopPropagation();
      const a = b.dataset.a, t = ta.value.trim();
      try {
        if (a === "weg") { if (art === "f") A.factForget(key); else A.gedVerlaufWeg(key); }
        else if (a === "ok" && t && t !== roh) { if (art === "f") A.factEdit(key, t); else A.gedVerlaufAendern(key, t); }
      } catch (er) {}
      male();
    }));
  }

  function open() { ov.classList.add("on"); such = ""; male(); }
  window.JGedaechtnis = { open };
  // Kachel in den Einstellungen
  const go = document.getElementById("si-ged");
  if (go) go.addEventListener("click", open);
  const prevBack = window.jarvis && window.jarvis.back;
  if (window.jarvis) window.jarvis.back = function () { if (ov.classList.contains("on")) { ov.classList.remove("on"); return true; } return prevBack ? prevBack.call(window.jarvis) : false; };
})();

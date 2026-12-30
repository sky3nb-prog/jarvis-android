/* Lern-Einstellungen (Wunsch 10.12.): ⚙ oben rechts im Lernen – Schule & Bücher, Fächer, Stundenplan,
   in der Lern-App zusätzlich Updates (wie in Vector) und Konto. Läuft in beiden Apps. */
(() => {
  const A = window.Android || {};
  const L = window.JLernenIntern;
  if (!L) return;
  const { esc, zeig } = L;
  const $ = (id) => document.getElementById(id);
  const $b = () => $("ln-body");
  const lernApp = () => !!window.LERNAPP;

  const css = document.createElement("style");
  css.textContent = `
.ls-card{border-radius:16px;padding:13px 14px;margin-bottom:10px;background:linear-gradient(165deg,rgba(244,75,151,.12),rgba(0,0,0,.28));border:1px solid rgba(248,142,190,.16)}
.ls-card h4{margin:0 0 3px;font:700 15px/1.2 system-ui,sans-serif;color:hsl(calc(var(--tonH,300) + 8) 56% 89%);display:flex;align-items:center;gap:8px}
.ls-card h4 i{font-style:normal;font-size:18px}
.ls-card p{margin:0 0 10px;font-size:12.5px;line-height:1.45;color:hsl(var(--tonH,300) 25% 63%)}
.ls-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid rgba(248,142,190,.09)}
.ls-row:first-of-type{border-top:0}
.ls-row > div:first-child{flex:1;font-size:14px;color:hsl(var(--ton,333) 60% 82%)}
.ls-row small{display:block;font-size:12px;color:hsl(var(--tonH,300) 25% 58%);margin-top:2px;line-height:1.35}
.ls-btn{all:unset;cursor:pointer;flex:0 0 auto;padding:9px 13px;border-radius:11px;font:700 13px/1 system-ui;color:hsl(var(--ton,333) 88% 82%);border:1px solid hsl(calc(var(--ton,333) - 1) 88% 30%)}
.ls-btn.ok{background:hsl(calc(var(--ton,333) + 1) 88% 63%);color:#0d0715;border-color:transparent}
.ls-sw{flex:0 0 auto;width:46px;height:27px;border-radius:99px;background:rgba(255,255,255,.12);position:relative;cursor:pointer;transition:background .2s}
.ls-sw::after{content:"";position:absolute;top:3px;left:3px;width:21px;height:21px;border-radius:50%;background:#f4d7f4;transition:left .2s}
.ls-sw.on{background:hsl(calc(var(--ton,333) + 1) 88% 63%)}.ls-sw.on::after{left:22px;background:#fff}
.ls-fa{display:flex;flex-wrap:wrap;gap:6px}
.ls-fa span{display:inline-flex;align-items:center;gap:6px;padding:7px 8px 7px 12px;border-radius:99px;font-size:13.5px;color:hsl(var(--ton,333) 60% 83%);background:hsl(var(--h,160) 45% 20% / .55);border:1px solid hsl(var(--h,160) 55% 45% / .45)}
.ls-fa span.plan{padding-right:12px;opacity:.75}
.ls-fa b{all:unset;cursor:pointer;width:20px;height:20px;border-radius:50%;text-align:center;font:700 12px/20px system-ui;color:#ffb5a0;background:rgba(0,0,0,.35)}
.ls-tt{display:grid;grid-template-columns:22px repeat(5,1fr);gap:4px;margin-top:4px}
.ls-tt .h{font:700 11px/1 system-ui;text-align:center;color:hsl(var(--tonH,300) 25% 58%);padding:4px 0}
.ls-tt .h.heute{color:hsl(calc(var(--ton2,185) - 1) 79% 72%)}
.ls-tt .n{font-size:10.5px;color:hsl(var(--tonH,300) 23% 46%);display:flex;align-items:center;justify-content:center}
.ls-tt button{all:unset;box-sizing:border-box;cursor:pointer;min-height:40px;border-radius:9px;padding:4px 3px;text-align:center;display:flex;flex-direction:column;justify-content:center;
 background:rgba(255,255,255,.04);border:1px dashed rgba(248,142,190,.15)}
.ls-tt button.f{background:hsl(var(--h) 45% 22% / .8);border:1px solid hsl(var(--h) 55% 45% / .55)}
.ls-tt button b{font:700 11px/1.15 system-ui;color:#faeffa;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ls-tt button small{font-size:9.5px;color:hsl(var(--tonH,300) 25% 65%);margin-top:2px}
.ls-tt button.add b{color:hsl(var(--ton,333) 60% 71%);font-size:15px}
.ls-ed{position:fixed;inset:0;z-index:10010;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center}
.ls-edb{width:100%;max-width:480px;box-sizing:border-box;padding:16px 16px calc(16px + env(safe-area-inset-bottom));border-radius:20px 20px 0 0;background:hsl(calc(var(--tonT,264) - 4) 36% 7%);border-top:1px solid rgba(248,142,190,.25)}
.ls-edb .t{font:700 15px/1.2 system-ui;color:#faeffa;margin-bottom:10px}
.ls-zeit{display:flex;gap:8px;margin:10px 0}.ls-zeit label{flex:1;font-size:12px;color:hsl(var(--tonH,300) 25% 63%)}
.ls-zeit input{display:block;width:100%;box-sizing:border-box;margin-top:4px;font-size:16px;padding:10px;border-radius:10px;border:1px solid hsl(161 69% 37%);background:rgba(0,0,0,.45);color:#faeffa;color-scheme:dark}
.ls-st{font-size:13px;line-height:1.45;color:hsl(var(--ton,333) 60% 82%);padding:9px 11px;border-radius:11px;background:rgba(0,0,0,.3);margin-bottom:4px}`;
  document.head.appendChild(css);

  const hue = (f) => { let h = 0; for (const c of String(f).toLowerCase()) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  const J = (f, d) => { try { return JSON.parse(f() || "") || d; } catch (e) { return d; } };
  const TAGE = [["mo", "Mo"], ["di", "Di"], ["mi", "Mi"], ["do", "Do"], ["fr", "Fr"]];
  const VORSCHLAG = ["Mathe", "Deutsch", "Englisch", "Französisch", "Latein", "Spanisch", "Bio", "Chemie", "Physik", "Geschichte", "Erdkunde", "Gemeinschaftskunde", "WBS", "Religion", "Ethik", "Informatik", "NwT", "Kunst", "Musik", "Sport"];
  let zurueckZu = null;

  // ---------------------------------------------------------------- Seite
  function open(zurueck) {
    if (zurueck) zurueckZu = zurueck;
    const zu = zurueckZu || L.start;
    const sc = J(() => A.uebenSchule && A.uebenSchule(), {});
    const scT = [sc.klasse ? "Klasse " + sc.klasse : "", sc.schulart, sc.land].filter(Boolean).join(" · ");
    const alle = J(() => A.lernUebersicht(), {}).faecher || [];
    const eigen = J(() => A.lernFaecherEigen && A.lernFaecherEigen(), []);
    let h = `<div class="ls-card"><h4><i>🏫</i>Meine Schule</h4>
        <div class="ls-row"><div>${scT ? esc(scT) : "Noch nicht eingetragen"}<small>${sc.buecher ? "Bücher: " + esc(sc.buecher.split("\n").join(" · ").slice(0, 90)) : "Bundesland, Schulart, Klasse und Bücher – dann passt alles zu deinem Unterricht."}</small></div>
        <button class="ls-btn" id="ls-schule">${scT ? "Ändern" : "Eintragen"}</button></div></div>`;
    h += `<div class="ls-card"><h4><i>📚</i>Fächer</h4><p>Die tauchen überall beim Lernen zur Auswahl auf. Fächer aus dem Stundenplan kommen von selbst dazu.</p>
        <div class="ls-fa">${alle.map((f) => { const own = eigen.some((e) => e.toLowerCase() === f.toLowerCase());
          return `<span class="${own ? "" : "plan"}" style="--h:${hue(f)}">${esc(f)}${own ? `<b data-weg="${esc(f)}">✕</b>` : ""}</span>`; }).join("") || `<small style="color:hsl(160 25% 58%)">Noch keine</small>`}</div>
        <div style="display:flex;gap:8px;margin-top:10px"><input class="ln-in" id="ls-fneu" placeholder="Neues Fach" style="padding:10px 12px;font-size:15px"><button class="ls-btn ok" id="ls-fdazu">Dazu</button></div>
        <div class="ln-chips" style="margin-top:8px">${VORSCHLAG.filter((v) => !alle.some((f) => f.toLowerCase() === v.toLowerCase())).slice(0, 10).map((v) => `<button class="ln-chip" data-vor="${esc(v)}" style="padding:6px 10px;font-size:12.5px">+ ${esc(v)}</button>`).join("")}</div></div>`;
    h += `<div class="ls-card"><h4><i>🗓️</i>Stundenplan</h4><p>Stunde antippen zum Eintragen. ${lernApp() ? "Ist die App mit Vector verbunden, gilt derselbe Plan in beiden." : "Derselbe Plan wie unter Einstellungen → Schule."}</p><div id="ls-tt"></div></div>`;
    if (lernApp()) {
      h += `<div class="ls-card"><h4><i>⬆️</i>Updates</h4><div class="ls-st" id="ls-ust">…</div>
          <div class="ls-row"><div>Selbst aktualisieren<small>Holt neue Versionen im Hintergrund und spielt sie ein, sobald du die App verlässt.</small></div><div class="ls-sw" id="ls-uauto"></div></div>
          <div class="ls-row" id="ls-uerl"><div>Erlaubnis geben<small>Einmal „Unbekannte Apps installieren“ für Vector Lernen erlauben.</small></div><button class="ls-btn" id="ls-uallow">Öffnen</button></div>
          <div class="ls-row"><div>Jetzt nachsehen<small>Prüft sofort, ob es eine neue Version gibt.</small></div><button class="ls-btn" id="ls-ucheck">Prüfen</button></div>
          <div class="ls-row"><div>Jetzt updaten<small>Lädt die neueste Version und spielt sie gleich ein – die App schließt dabei kurz.</small></div><button class="ls-btn ok" id="ls-unow">Updaten</button></div></div>`;
      const k = J(() => A.keysGet && A.keysGet(), {});
      const zeile = (art, name, link, beispiel) => `<div class="ls-row" style="flex-wrap:wrap"><div>${name}<small>${k[art] ? (k[art + "Eigen"] ? "Dein eigener: " : "Eingebaut: ") + esc(k[art]) : "Noch keiner"}</small></div>
          ${k[art + "Eigen"] ? `<button class="ls-btn" data-kweg="${art}">Entfernen</button>` : ""}
          <div style="flex:1 1 100%;display:flex;gap:8px;margin-top:6px"><input class="ln-in" data-kin="${art}" placeholder="${beispiel}" autocomplete="off" autocapitalize="off" spellcheck="false" style="padding:10px 12px;font-size:14px"><button class="ls-btn ok" data-kok="${art}">Speichern</button></div>
          <small style="flex:1 1 100%;font-size:12px;margin-top:4px"><a href="${link}" style="color:hsl(var(--ton,333) 88% 75%)">Kostenlos holen ›</a></small></div>`;
      h += `<div class="ls-card"><h4><i>🔑</i>KI-Schlüssel</h4><p>Damit liest und rechnet die App. Eigene Schlüssel sind kostenlos und haben Vorrang. Gemini liest Fotos am besten, Groq ist schnell, NVIDIA springt ein, wenn Groq hakt.</p>
          ${zeile("gemini", "Gemini (Google)", "https://aistudio.google.com/apikey", "AIza…")}${zeile("groq", "Groq", "https://console.groq.com/keys", "gsk_…")}${zeile("nvidia", "NVIDIA", "https://build.nvidia.com/settings/api-keys", "nvapi-…")}
          ${k.nvidia ? `<div class="ls-row"><div>NVIDIA zuerst<small>Sonst springt NVIDIA nur ein, wenn Groq hakt.</small></div><div class="ls-sw${k.nvidiaZuerst ? " on" : ""}" id="ls-nvfirst"></div></div>` : ""}
          <div class="ls-st" id="ls-kmsg" style="display:none;margin-top:8px"></div></div>`;
      const mail = (() => { try { return A.kontoMail ? A.kontoMail() : ""; } catch (e) { return ""; } })();
      const verb = (() => { try { return A.verbunden && A.verbunden(); } catch (e) { return false; } })();
      h += `<div class="ls-card"><h4><i>👤</i>Konto</h4><div class="ls-row"><div>${esc(mail || "angemeldet")}<small>${verb ? "Verbunden mit Vector – Stapel, Trainings und Plan werden geteilt." : "Nicht mit Vector auf diesem Handy verbunden."}</small></div></div></div>`;
    }
    zeig("EINSTELLUNGEN", h, `<button class="ln-b ok" id="ls-fertig">Fertig</button>`, zu);
    $("ls-fertig").addEventListener("click", () => zu());
    $("ls-schule").addEventListener("click", () => window.JUeben && window.JUeben.schule(() => open()));
    const dazu = (n) => { n = String(n || "").trim(); if (!n) return; try { A.lernFachDazu(n); } catch (e) {} open(); };
    $("ls-fdazu").addEventListener("click", () => dazu($("ls-fneu").value));
    $("ls-fneu").addEventListener("keydown", (e) => { if (e.key === "Enter") dazu($("ls-fneu").value); });
    $b().querySelectorAll("[data-vor]").forEach((e) => e.addEventListener("click", () => dazu(e.dataset.vor)));
    $b().querySelectorAll("[data-weg]").forEach((e) => e.addEventListener("click", () => { try { A.lernFachWeg(e.dataset.weg); } catch (er) {} open(); }));
    plan();
    if (lernApp()) updates();
    $b().querySelectorAll("[data-kok]").forEach((b) => b.addEventListener("click", () => {
      const art = b.dataset.kok, v = $b().querySelector(`[data-kin="${art}"]`).value;
      let r = ""; try { r = A.keySet(art, v); } catch (e) { r = "Ging nicht."; }
      if (r) { const m = $("ls-kmsg"); m.style.display = ""; m.textContent = "✕ " + r; return; }
      open();
      const m = $("ls-kmsg"); if (m) { m.style.display = ""; m.textContent = "✓ Gespeichert – ab jetzt nutzt die App deinen Schlüssel."; }
    }));
    if ($("ls-nvfirst")) $("ls-nvfirst").onclick = () => { const an = !$("ls-nvfirst").classList.contains("on"); try { A.nvZuerst(an); } catch (e) {} $("ls-nvfirst").classList.toggle("on", an); };
    $b().querySelectorAll("[data-kweg]").forEach((b) => b.addEventListener("click", () => { try { A.keyWeg(b.dataset.kweg); } catch (e) {} open(); }));
  }

  // ---------------------------------------------------------------- Stundenplan
  let P = {};
  const mins = (t) => { const m = /^(\d{1,2}):(\d{2})/.exec(t || ""); return m ? +m[1] * 60 + +m[2] : -1; };
  function plan() {
    P = J(() => A.getPlan && A.getPlan(), {});
    const el = $("ls-tt"); if (!el) return;
    const heute = ["", "mo", "di", "mi", "do", "fr", ""][new Date().getDay()];
    const rows = Math.max(0, ...TAGE.map(([k]) => (P[k] || []).length));
    let h = `<div class="ls-tt"><div></div>` + TAGE.map(([k, n]) => `<div class="h${k === heute ? " heute" : ""}">${n}</div>`).join("");
    for (let i = 0; i <= rows; i++) {
      h += `<div class="n">${i < rows ? i + 1 : ""}</div>`;
      TAGE.forEach(([k]) => {
        const l = (P[k] || [])[i];
        if (l) { const f = (l.fach || "").trim(); h += `<button class="${f ? "f" : ""}" ${f ? `style="--h:${hue(f)}"` : ""} data-d="${k}" data-i="${i}"><b>${f ? esc(f) : "+"}</b><small>${esc(l.von || "")}</small></button>`; }
        else if (i === (P[k] || []).length) h += `<button class="add" data-d="${k}" data-i="${i}"><b>＋</b></button>`;
        else h += `<div></div>`;
      });
    }
    el.innerHTML = h + `</div>`;
    el.querySelectorAll("button[data-d]").forEach((b) => b.addEventListener("click", () => stunde(b.dataset.d, +b.dataset.i)));
  }
  function stunde(d, i) {
    const Lz = P[d] = P[d] || [], neu = i >= Lz.length, vor = Lz[Lz.length - 1];
    const l = neu ? { von: vor ? vor.bis : "07:50", bis: "", fach: "" } : Object.assign({}, Lz[i]);
    if (neu && vor && mins(vor.bis) >= 0) { const m = mins(vor.bis) + 45; l.bis = String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }
    if (neu && !vor) l.bis = "08:35";
    const faecher = J(() => A.lernUebersicht(), {}).faecher || [];
    const ed = document.createElement("div"); ed.className = "ls-ed";
    ed.innerHTML = `<div class="ls-edb"><div class="t">${TAGE.find((x) => x[0] === d)[1]} · ${i + 1}. Stunde</div>
      <input class="ln-in" id="ls-sf" placeholder="Fach, z. B. Mathe" value="${esc(l.fach)}" autocomplete="off">
      <div class="ln-chips" style="margin-top:8px">${[...new Set([...faecher, ...VORSCHLAG])].slice(0, 16).map((f) => `<button class="ln-chip" data-c="${esc(f)}" style="padding:6px 10px;font-size:12.5px">${esc(f)}</button>`).join("")}<button class="ln-chip" data-c="Frei" style="padding:6px 10px;font-size:12.5px">Frei</button></div>
      <div class="ls-zeit"><label>von<input id="ls-sv" type="time" value="${esc(l.von)}"></label><label>bis<input id="ls-sb" type="time" value="${esc(l.bis)}"></label></div>
      <div style="display:flex;gap:8px">${neu ? "" : `<button class="ln-b" id="ls-sx" style="color:#ff9a7a">Löschen</button>`}<button class="ln-b" id="ls-sn">Abbrechen</button><button class="ln-b ok" id="ls-so">Speichern</button></div></div>`;
    $("ln-body").closest(".ln-ov").appendChild(ed);
    const f = ed.querySelector("#ls-sf");
    ed.querySelectorAll("[data-c]").forEach((c) => c.addEventListener("click", () => { f.value = c.dataset.c; }));
    const weg = () => ed.remove();
    ed.addEventListener("click", (e) => { if (e.target === ed) weg(); });
    ed.querySelector("#ls-sn").addEventListener("click", weg);
    const speichern = () => { try { P.v = 2; A.setPlan(JSON.stringify(P)); } catch (e) {} weg(); plan(); };
    const x = ed.querySelector("#ls-sx"); if (x) x.addEventListener("click", () => { Lz.splice(i, 1); speichern(); });
    ed.querySelector("#ls-so").addEventListener("click", () => {
      l.fach = f.value.trim(); l.von = ed.querySelector("#ls-sv").value || l.von; l.bis = ed.querySelector("#ls-sb").value || l.bis;
      if (neu) Lz.push(l); else Lz[i] = l;
      if (l.fach && l.fach !== "Frei") { try { A.lernFachDazu(l.fach); } catch (e) {} }
      speichern();
      open();
    });
  }

  // ---------------------------------------------------------------- Updates (nur Lern-App)
  const TXT = (r) => {
    if (!r) return "";
    if (r === "aktuell") return "✓ Du hast schon die neueste Version.";
    if (r.startsWith("holt:")) return "⬇️ Lade Build " + r.split(":")[1] + " …";
    if (r.startsWith("installiert:")) return "✓ Build " + r.split(":")[1] + " wird eingespielt – die App startet gleich neu.";
    if (r.startsWith("laedt:")) return "✓ Build " + r.split(":")[1] + " ist geladen und kommt, sobald du die App verlässt.";
    if (r.startsWith("gefunden:")) return "Build " + r.split(":")[1] + " ist da – tipp auf „Updaten“.";
    if (r === "erlaubnis") return "Es gibt ein Update, aber die Erlaubnis fehlt noch – tipp auf „Öffnen“.";
    if (r === "ratenlimit") return "⏳ GitHub blockt gerade kurz – in einer Stunde nochmal.";
    if (r === "fehler") return "✕ Ging gerade nicht – kein Internet?";
    return "";
  };
  function updates() {
    const u = J(() => A.updGet && A.updGet(), {});
    const st = $("ls-ust"); if (!st) return;
    st.textContent = `Version ${u.version || "?"}` + (u.pending ? ` · Build ${u.pending} wartet` : "") + (TXT(u.result) ? " · " + TXT(u.result) : "");
    $("ls-uauto").classList.toggle("on", !!u.auto);
    $("ls-uerl").style.display = u.can ? "none" : "";
    $("ls-uauto").onclick = () => { const an = !$("ls-uauto").classList.contains("on"); try { A.updSet(an); } catch (e) {} $("ls-uauto").classList.toggle("on", an); };
    $("ls-uallow").onclick = () => { try { A.updAllow(); } catch (e) {} };
    const los = (inst) => { st.textContent = inst ? "Suche und lade das Update …" : "Schaue nach …"; try { A.updNow(!!inst); } catch (e) {} };
    $("ls-ucheck").onclick = () => los(false);
    $("ls-unow").onclick = () => los(true);
  }
  const vor = window.jarvis && window.jarvis.onEvent;
  if (window.jarvis) window.jarvis.onEvent = function (type, data) {
    if (type === "updresult") { const st = $("ls-ust"), t = TXT((data && data.result) || ""); if (st && t) st.textContent = t; if (!st) return vor && vor.call(window.jarvis, type, data); return; }
    return vor && vor.call(window.jarvis, type, data);
  };
  window.addEventListener("focus", () => { if ($("ls-ust")) updates(); if ($("ls-tt")) plan(); });

  window.JLernSet = { open };
  const g = $("ln-set"); if (g) g.addEventListener("click", () => open(L.start));
})();

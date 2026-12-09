/* Vector Lernen (Testversion): Anmelden mit dem Jarvis-Konto, dann direkt das Lernen. Nach 20 Mal Öffnen ist Schluss. */
(() => {
  const A = window.Android || {};
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const la = $("la");
  let neu = false, offen = false;

  const prev = window.jarvis.onEvent;
  window.jarvis.onEvent = function (type, data) {
    if (type === "test") { zeigen(data || {}); return; }
    if (type === "test_wieder") { try { A.testCheck(); } catch (e) {} return; }
    if (type === "lern_tausch") {   // frischer Stand vom großen Vector: Übersicht neu zeichnen, aber nie mitten im Üben
      const tt = document.getElementById("ln-tt");
      if (offen && tt && tt.textContent === "LERNEN" && window.JLernenIntern) window.JLernenIntern.start();
      return;
    }
    if (type === "test_reset") { const f = $("la-f"); if (f) f.textContent = (data && data.text) || "Mail ist unterwegs."; return; }
    return prev && prev.call(window.jarvis, type, data);
  };
  // Zurück-Taste: erst innerhalb vom Lernen zurück, ganz oben nichts tun (App bleibt offen)
  const backVorher = window.jarvis.back;
  window.jarvis.back = function () {
    const z = document.getElementById("ln-zur");
    if (offen && z && z.style.visibility !== "hidden") { z.click(); return true; }
    return backVorher ? backVorher.call(window.jarvis) : false;
  };

  function laden(t) { la.style.display = "flex"; la.innerHTML = `<div class="la-ring"></div><div class="la-sub" style="margin-top:14px">${esc(t)}</div>`; }

  function login(fehler) {
    offen = false; la.style.display = "flex";
    if (window.JLernen) window.JLernen.close();
    la.innerHTML = `<div class="la-logo">VECTOR</div><div class="la-sub">Lernen · Testversion</div>
      <div class="la-box">
        <input class="la-in" id="la-mail" type="email" placeholder="E-Mail (Jarvis-Konto)" autocomplete="email">
        <input class="la-in" id="la-pw" type="password" placeholder="Passwort" autocomplete="current-password">
        <div class="la-f" id="la-f">${esc(fehler || "")}</div>
        <button class="la-b ok" id="la-los">${neu ? "Konto anlegen" : "Anmelden"}</button>
        <button class="la-b leise" id="la-neu">${neu ? "Ich habe schon ein Konto" : "Noch kein Konto? Neu anlegen"}</button>
        ${neu ? "" : `<button class="la-b leise" id="la-vg">Passwort vergessen</button>`}
        <div class="la-note">Zum Ausprobieren: Nach dem Anmelden kannst du Vector Lernen 20 Mal öffnen. Danach ist die Testphase vorbei.</div>
      </div>`;
    $("la-los").addEventListener("click", () => {
      const m = $("la-mail").value.trim(), p = $("la-pw").value;
      if (!m || p.length < 6) { $("la-f").textContent = "E-Mail und Passwort (mindestens 6 Zeichen) bitte."; return; }
      laden(neu ? "Lege dein Konto an …" : "Melde dich an …");
      try { A.testLogin(m, p, neu); } catch (e) { login("Ging gerade nicht."); }
    });
    $("la-neu").addEventListener("click", () => { neu = !neu; login(); });
    const vg = $("la-vg"); if (vg) vg.addEventListener("click", () => { const m = $("la-mail").value.trim(); if (!m) { $("la-f").textContent = "Erst die E-Mail eintragen."; return; } try { A.testReset(m); } catch (e) {} });
  }

  function aus(d) {
    offen = false; if (window.JLernen) window.JLernen.close();
    la.style.display = "flex";
    la.innerHTML = `<div class="la-gross">🎓</div><div class="la-t">Die Testphase ist vorbei</div>
      <div class="la-p">Du hast Vector Lernen ${d.max || 20} Mal geöffnet – danke fürs Ausprobieren!<br>Mehr gibt es in dieser Testversion nicht.</div>
      <div class="la-note">${esc(d.email || "")}</div>`;
  }

  function offline(d) {
    la.style.display = "flex";
    la.innerHTML = `<div class="la-gross">📡</div><div class="la-t">Kein Internet</div><div class="la-p">${esc(d.text || "")}</div>
      <button class="la-b ok" id="la-nochmal" style="max-width:280px;margin-top:20px">Nochmal</button>`;
    $("la-nochmal").addEventListener("click", () => { laden("Prüfe …"); try { A.testCheck(); } catch (e) {} });
  }

  function lernen(d) {
    la.style.display = "none";
    if (!offen && window.JLernen) {
      offen = true;
      window.JLernen.open({});
      const t = document.createElement("div"); t.className = "la-test";
      const verb = (() => { try { return A.verbunden && A.verbunden(); } catch (e) { return false; } })();
      t.textContent = (verb ? "Verbunden mit Vector · " : "") + (d.besitzer ? "ohne Limit" : d.rest > 0 ? `Testversion · noch ${d.rest} Mal öffnen` : "Testversion · das war das letzte Mal");
      document.body.appendChild(t); setTimeout(() => { t.style.opacity = "0"; setTimeout(() => t.remove(), 700); }, 3200);
    }
    // Selbst-Update braucht einmal die Erlaubnis „Unbekannte Apps installieren“ – höchstens einmal am Tag fragen
    try {
      const heute = new Date().toDateString();
      if (A.updKann && !A.updKann() && localStorage.getItem("upd_gefragt") !== heute) {
        localStorage.setItem("upd_gefragt", heute);
        const d = document.createElement("div"); d.className = "la-upd";
        d.innerHTML = `<b>Automatische Updates</b><span>Damit sich Vector Lernen selbst aktualisiert, einmal „Unbekannte Apps installieren“ erlauben.</span>
          <div><button class="la-b leise" data-n>Später</button><button class="la-b ok" data-j>Erlauben</button></div>`;
        document.body.appendChild(d);
        d.querySelector("[data-n]").addEventListener("click", () => d.remove());
        d.querySelector("[data-j]").addEventListener("click", () => { d.remove(); try { A.updErlauben(); } catch (e) {} });
      }
    } catch (e) {}
  }

  function zeigen(d) {
    if (d.state === "login") return login(d.fehler);
    if (d.state === "aus") return aus(d);
    if (d.state === "offline") return offline(d);
    if (d.state === "ok") return lernen(d);
  }

  // Lernen schließen = in dieser App einfach wieder die Übersicht (es gibt nichts anderes)
  if (window.JLernen) {
    const zu = window.JLernen.close;
    window.JLernen.close = function () { zu(); if (offen) setTimeout(() => window.JLernen.open({}), 30); };
  }

  laden("Einen Moment …");
  try { A.testCheck(); } catch (e) { login(); }
})();

// Einstellungen → Leute & Anrufe → „Karte beim Klingeln“: Textblöcke pflegen und ausprobieren. Speichert sofort (Anruf.kt).
(function () {
  const A = window.Android, box = document.getElementById("anruf-ed"); if (!A || !box) return;
  const GR = [["anfang", "Anfang", "z. B. Moin {name}"], ["grund", "Grund", "z. B. bin beim Training"], ["danach", "Und dann", "z. B. ich ruf dich um 8 an"]];
  const css = document.createElement("style");
  css.textContent = `
#anruf-ed .an-t{font-size:15px;font-weight:600;margin:18px 0 2px;color:var(--g-txt,#eafff7)}#anruf-ed .an-t:first-child{margin-top:4px}
#anruf-ed .an-l{font-size:13px;margin:12px 0 6px;color:var(--g-dim,hsl(var(--ton,160) 25% 70%))}
#anruf-ed .note{margin-bottom:9px}#anruf-ed .an-r{display:flex;flex-wrap:wrap;gap:7px}
#anruf-ed .an-c{display:inline-flex;align-items:center;max-width:100%;box-sizing:border-box;border-radius:20px;border:1px solid rgba(255,255,255,.17);background:rgba(255,255,255,.08);color:var(--g-txt,#eafff7);font-size:14px;line-height:1.3}
#anruf-ed .an-c span{padding:9px 2px 9px 13px;overflow-wrap:anywhere;cursor:pointer}#anruf-ed .an-c.nur span{cursor:default}
#anruf-ed .an-c.on{background:hsl(calc(var(--ton,160) - 1) 70% 62%);border-color:transparent;color:#03211a}
#anruf-ed .an-c button{all:unset;cursor:pointer;padding:9px 12px 9px 8px;opacity:.65;font-size:13px}
#anruf-ed .an-n{display:flex;gap:7px;margin-top:8px}#anruf-ed .an-n input{flex:1;min-width:0;font-size:16px;padding:10px 13px;border-radius:15px;border:1px solid rgba(255,255,255,.13);background:rgba(255,255,255,.075);color:var(--g-txt,#eafff7);outline:none;box-sizing:border-box}
#anruf-ed .an-n .sbtn{flex:none;align-self:center}
#anruf-ed .an-v{display:flex;gap:10px;align-items:center;margin-top:12px;padding:12px 6px 12px 14px;border-radius:16px;background:rgba(0,0,0,.24);font-size:15px;line-height:1.4;color:var(--g-txt,#eafff7)}
#anruf-ed .an-v div{flex:1;min-width:0;overflow-wrap:anywhere}#anruf-ed .an-v button{all:unset;cursor:pointer;width:44px;height:44px;text-align:center;font-size:20px;color:hsl(calc(var(--ton,160) - 1) 80% 66%);flex:none}`;
  document.head.appendChild(css);
  let S = null, n = 0, wahl = {};
  const el = (k, t) => { const e = document.createElement("div"); e.className = k; if (t != null) e.textContent = t; return e; };
  const sichern = (o) => { try { A.anrufSetze(JSON.stringify(o)); } catch (e) {} };
  const probe = (art) => { try { return A.anrufProbe(art, JSON.stringify(Object.assign({ name: "Max", n: n++ }, wahl))) || ""; } catch (e) { return ""; } };
  function vorschau(art, leer) {
    const v = el("an-v"), t = el(""), b = document.createElement("button"); b.textContent = "↻"; b.setAttribute("aria-label", "Andere Formulierung");
    const neu = () => { t.textContent = (art === "eigen" && !wahl.grund && !wahl.danach ? "" : probe(art)) || leer; };
    b.onclick = neu; v.append(t, b); neu(); v.neu = neu; return v;
  }
  function gruppe(ziel, k, label, tipp, waehlbar, danach) {
    if (label) ziel.append(el("an-l", label));
    const r = el("an-r"); ziel.append(r);
    const male = () => {
      r.textContent = "";
      S.bloecke[k].forEach((t, i) => {
        const c = el("an-c" + (waehlbar ? (wahl[k] === t ? " on" : "") : " nur")), s = document.createElement("span"), x = document.createElement("button");
        s.textContent = t; x.textContent = "✕"; x.setAttribute("aria-label", "„" + t + "“ löschen");
        if (waehlbar) s.onclick = () => { wahl[k] = wahl[k] === t ? "" : t; male(); danach(); };
        x.onclick = () => { S.bloecke[k].splice(i, 1); if (wahl[k] === t) wahl[k] = ""; sichern({ bloecke: S.bloecke }); male(); danach(); };
        c.append(s, x); r.append(c);
      });
    };
    male();
    const z = el("an-n"), f = document.createElement("input"), p = el("sbtn", "Dazu"); f.type = "text"; f.placeholder = tipp; f.maxLength = 160; z.append(f, p); ziel.append(z);
    const dazu = () => { const t = f.value.trim(); if (!t || S.bloecke[k].includes(t)) return; if (S.bloecke[k].length >= 12) { f.value = ""; f.placeholder = "Höchstens 12, lösch erst einen"; return; } S.bloecke[k].push(t); f.value = ""; sichern({ bloecke: S.bloecke }); male(); danach(); };
    p.onclick = dazu; f.addEventListener("keydown", (e) => { if (e.key === "Enter") dazu(); });
  }
  function zeig() {
    try { S = JSON.parse(A.anrufStand()); } catch (e) { S = null; } if (!S || !S.bloecke) return;
    wahl = { anfang: S.bloecke.anfang[0] || "", grund: S.bloecke.grund[0] || "", danach: S.bloecke.danach[0] || "" };
    box.textContent = "";
    const t = el("srow"); t.innerHTML = "<div>Karte ausprobieren<small>Zeigt sie, als würde Max anrufen. Schickt nichts. Zur Seite wischen schließt sie, hoch und runter verschiebt sie.</small></div>";
    const tb = el("sbtn", "Zeigen"); t.append(tb); tb.onclick = () => { if (A.anrufTest() === false) tb.textContent = "Erst „Über anderen Apps“ erlauben"; }; box.append(t);
    // 1) Eigene Nachricht
    box.append(el("an-t", "Eigene Nachricht"), el("note", "Diese Blöcke tippst du beim Klingeln an. {name} wird zum Vornamen. Die ersten 6 je Gruppe stehen auf der Karte."));
    const v1 = vorschau("eigen", "Tipp Blöcke an, dann siehst du die Nachricht");
    GR.forEach(([k, l, tipp]) => gruppe(box, k, l, tipp, true, () => v1.neu())); box.append(v1);
    const ki = el("srow"); ki.innerHTML = "<div>In meinem Stil umformulieren<small>Dann klingt sie jedes Mal anders. Inhalt und Zeiten bleiben. Aus: geht genau so raus wie in der Vorschau.</small></div>";
    const sw = el("sw" + (S.ki ? " on" : "")); ki.append(sw); sw.onclick = () => { S.ki = !S.ki; sw.classList.toggle("on", S.ki); sichern({ ki: S.ki }); }; box.append(ki);
    // 2) Kann gerade nicht
    box.append(el("an-t", "Kann gerade nicht"), el("note", "Ohne Grund. Er nimmt jedes Mal einen anderen Satz.")); const v2 = vorschau("kurz", ""); gruppe(box, "kurz", "", "Neuer Satz", false, () => v2.neu()); box.append(v2);
    // 3) Vector sagt ab
    box.append(el("an-t", "Vector sagt ab"), el("note", "Er stellt sich als dein Assistent vor. Läuft ein Modus wie Schule oder Gaming, nennt er den. Sonst nimmt er einen Grund von hier."));
    const nf = el("f"), nl = document.createElement("label"), ni = document.createElement("input"); nl.textContent = "Dein Name in der Nachricht"; ni.type = "text"; ni.value = S.ich || ""; ni.placeholder = "Dein Vorname"; ni.maxLength = 40; nf.append(nl, ni); box.append(nf);
    const v3 = vorschau("vector", ""); ni.addEventListener("input", () => { sichern({ ich: ni.value }); v3.neu(); });
    gruppe(box, "vector", "Gründe (nach deinem Namen)", "z. B. ist gerade beim Sport", false, () => v3.neu()); box.append(v3);
  }
  zeig();
  document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest('[data-go="leute"]')) zeig(); });
})();

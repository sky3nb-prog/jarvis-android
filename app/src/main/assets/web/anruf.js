// Einstellungen → Leute & Anrufe → „Was er bei Anrufen schreibt“: Vorgaben für alle, pro Person und pro Situation. Speichert sofort (Anruf.kt).
(function () {
  const A = window.Android, box = document.getElementById("anruf-ed"); if (!A || !box) return;
  const css = document.createElement("style");
  css.textContent = `
#anruf-ed .an-t{font-size:15px;font-weight:600;margin:18px 0 2px;color:var(--g-txt,#faeffa)}#anruf-ed .an-t:first-child{margin-top:4px}
#anruf-ed .an-l{font-size:13px;margin:12px 0 6px;color:var(--g-dim,hsl(var(--tonH,300) 25% 70%))}
#anruf-ed .note{margin-bottom:9px}#anruf-ed .an-r{display:flex;flex-wrap:wrap;gap:7px}
#anruf-ed .an-c{display:inline-flex;align-items:center;max-width:100%;box-sizing:border-box;border-radius:20px;border:1px solid rgba(255,255,255,.17);background:rgba(255,255,255,.08);color:var(--g-txt,#faeffa);font-size:14px;line-height:1.3}
#anruf-ed .an-c span{padding:9px 2px 9px 13px;overflow-wrap:anywhere;cursor:pointer}#anruf-ed .an-c.nur span{cursor:default}
#anruf-ed .an-c.on{background:hsl(calc(var(--ton,333) - 1) 88% 74%);border-color:transparent;color:#130a1f}
#anruf-ed .an-c button{all:unset;cursor:pointer;padding:9px 12px 9px 8px;opacity:.65;font-size:13px}
#anruf-ed .an-n{display:flex;gap:7px;margin-top:8px}#anruf-ed .an-n input{flex:1;min-width:0;font-size:16px;padding:10px 13px;border-radius:15px;border:1px solid rgba(255,255,255,.13);background:rgba(255,255,255,.075);color:var(--g-txt,#faeffa);outline:none;box-sizing:border-box}
#anruf-ed .an-n .sbtn{flex:none;align-self:center}
#anruf-ed .an-v{display:flex;gap:10px;align-items:center;margin-top:12px;padding:12px 6px 12px 14px;border-radius:16px;background:rgba(0,0,0,.24);font-size:15px;line-height:1.4;color:var(--g-txt,#faeffa)}
#anruf-ed .an-v div{flex:1;min-width:0;overflow-wrap:anywhere}#anruf-ed .an-v button{all:unset;cursor:pointer;width:44px;height:44px;text-align:center;font-size:20px;color:hsl(calc(var(--ton2,185) - 1) 79% 66%);flex:none}
#anruf-ed .an-p{border-top:1px solid rgba(255,255,255,.1)}#anruf-ed .an-p>.kopf{display:flex;align-items:center;gap:10px;padding:13px 0;cursor:pointer}
#anruf-ed .an-p>.kopf div{flex:1;min-width:0}#anruf-ed .an-p>.kopf b{display:block;font-size:15px;font-weight:600;color:var(--g-txt,#faeffa)}
#anruf-ed .an-p>.kopf small{display:block;font-size:13px;margin-top:2px;color:var(--g-dim,hsl(var(--tonH,300) 25% 70%));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#anruf-ed .an-p>.kopf i{font-style:normal;color:var(--g-dim,#7fe7f0);transition:transform .2s}#anruf-ed .an-p.auf>.kopf i{transform:rotate(90deg)}
#anruf-ed .an-p>.in{display:none;padding-bottom:14px}#anruf-ed .an-p.auf>.in{display:block}
#anruf-ed textarea{width:100%;min-height:64px;box-sizing:border-box;resize:vertical;font:16px/1.4 inherit;font-family:inherit}
#anruf-ed .an-weg{color:#ff9a86;font-size:14px;padding:10px 0 0;cursor:pointer}`;
  document.head.appendChild(css);
  let S = null, nr = 0; const wartet = {};
  const el = (k, t) => { const e = document.createElement("div"); e.className = k; if (t != null) e.textContent = t; return e; };
  const sichern = (o) => { try { A.anrufSetze(JSON.stringify(o)); } catch (e) {} };
  const prev = window.jarvis && window.jarvis.onEvent;
  if (window.jarvis) window.jarvis.onEvent = function (t, d) { if (t === "anruf_probe") { const f = wartet[d && d.id]; if (f) { delete wartet[d.id]; f(d.text); } return; } return prev && prev.call(window.jarvis, t, d); };

  /** Beispiel ansehen: antippen, er formuliert eins; nochmal antippen, dann klingt es anders. */
  function beispiel(art, name, lage) {
    const v = el("an-v"), t = el("", "Tipp auf den Pfeil, dann schreib ich ein Beispiel."), b = document.createElement("button"); b.textContent = "↻"; b.setAttribute("aria-label", "Beispiel zeigen");
    b.onclick = () => { const id = "p" + ++nr; t.textContent = "Schreibt …"; wartet[id] = (x) => { t.textContent = x || "Ging gerade nicht."; }; setTimeout(() => { if (wartet[id]) { delete wartet[id]; t.textContent = "Dauert zu lange. Nochmal?"; } }, 25000);
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();   // erst speichern, was noch im Feld steht
      try { A.anrufProbe(id, art, name(), lage()); } catch (e) { t.textContent = "Ging gerade nicht."; } };
    v.append(t, b); return v;
  }
  function feld(label, wert, tipp, lang, ab) {
    const f = el("f"), l = document.createElement("label"), i = document.createElement(lang ? "textarea" : "input"); l.textContent = label; if (!lang) i.type = "text"; i.value = wert || ""; i.placeholder = tipp; i.maxLength = lang ? 400 : 80;
    i.addEventListener("change", () => ab(i.value.trim())); i.addEventListener("blur", () => ab(i.value.trim())); f.append(l, i); return f;
  }
  function klappe(titel, klein, bauen) {
    const p = el("an-p"), k = el("kopf"), t = el(""), b = document.createElement("b"), s = document.createElement("small"), i = document.createElement("i"), inn = el("in"); b.textContent = titel; s.textContent = klein; i.textContent = "›"; t.append(b, s); k.append(t, i); p.append(k, inn);
    k.onclick = () => { if (!inn.firstChild) bauen(inn, s, b); p.classList.toggle("auf"); }; p.kopf = k; return p;
  }
  function gruppe(ziel, k, tipp) {
    const r = el("an-r"); ziel.append(r);
    const male = () => { r.textContent = ""; S.bloecke[k].forEach((t, i) => { const c = el("an-c nur"), s = document.createElement("span"), x = document.createElement("button"); s.textContent = t; x.textContent = "✕"; x.setAttribute("aria-label", "„" + t + "“ löschen");
      x.onclick = () => { S.bloecke[k].splice(i, 1); sichern({ bloecke: S.bloecke }); male(); }; c.append(s, x); r.append(c); }); };
    male();
    const z = el("an-n"), f = document.createElement("input"), p = el("sbtn", "Dazu"); f.type = "text"; f.placeholder = tipp; f.maxLength = 160; z.append(f, p); ziel.append(z);
    const dazu = () => { const t = f.value.trim(); if (!t || S.bloecke[k].includes(t)) return; if (S.bloecke[k].length >= 12) { f.value = ""; f.placeholder = "Höchstens 12, lösch erst einen"; return; } S.bloecke[k].push(t); f.value = ""; sichern({ bloecke: S.bloecke }); male(); };
    p.onclick = dazu; f.addEventListener("keydown", (e) => { if (e.key === "Enter") dazu(); });
  }
  const LEER = "Noch nichts eingetragen, dann gilt „Für alle“";
  function mensch(p, ziel) {
    const kl = () => p.text || (p.schule ? "Schule: " + p.schule : p.gruss) || LEER, weg = () => sichern({ leute: S.leute });
    const e = klappe(p.name, kl(), (inn, s) => {
      const ab = (k) => (w) => { if (p[k] === w) return; p[k] = w; s.textContent = kl(); weg(); };
      inn.append(feld("Begrüßung", p.gruss, "z. B. Hi Mama", false, ab("gruss")), feld("Das soll drinstehen (Stichworte reichen)", p.text, "z. B. beim Sport, ruf um 8 zurück, wenn wichtig schreiben", true, ab("text")),
        feld("In der Schule stattdessen", p.schule, "z. B. im Unterricht, in der Pause melden", true, ab("schule")), beispiel("eigen", () => p.name, () => ""));
      const w = el("an-weg", p.name + " entfernen"); w.onclick = () => { S.leute = S.leute.filter((x) => x !== p); weg(); e.remove(); }; inn.append(w);
    });
    ziel.append(e); return e;
  }
  function zeig() {
    try { S = JSON.parse(A.anrufStand()); } catch (e) { S = null; } if (!S || !S.bloecke) return;
    box.textContent = "";
    const t = el("srow"); t.innerHTML = "<div>Karte ausprobieren<small>Zeigt sie, als würde Max anrufen. Schickt nichts.</small></div>";
    const tb = el("sbtn", "Zeigen"); t.append(tb); tb.onclick = () => { if (A.anrufTest() === false) tb.textContent = "Erst „Über anderen Apps“ erlauben"; }; box.append(t);
    // 1) Eigene Nachricht
    box.append(el("an-t", "Eigene Nachricht"), el("note", "Du gibst nur Stichworte vor, sie schreibt daraus jedes Mal eine andere Nachricht in deinem Stil. Gilt auch, wenn sie einen Anruf von selbst wegdrückt."));
    const alle = klappe("Für alle", S.text || "Ohne Vorgabe sagt sie kurz ab", (inn, s) => inn.append(
      feld("Begrüßung", S.gruss, "Leer = wechselt ab. {name} wird zum Vornamen", false, (w) => { if (w === S.gruss) return; S.gruss = w; sichern({ gruss: w }); }),
      feld("Das soll drinstehen (Stichworte reichen)", S.text, "z. B. gerade beschäftigt, ruf später zurück", true, (w) => { if (w === S.text) return; S.text = w; s.textContent = w || "Ohne Vorgabe sagt sie kurz ab"; const h = document.getElementById("set-absage"); if (h) h.value = w; sichern({ text: w }); }),
      beispiel("eigen", () => "Max", () => ""))); box.append(alle);
    box.append(el("an-l", "Für bestimmte Leute"));
    const leute = el(""); S.leute.forEach((p) => mensch(p, leute)); box.append(leute);
    const z = el("an-n"), f = document.createElement("input"), dl = document.createElement("datalist"), p = el("sbtn", "Dazu"); f.type = "text"; f.placeholder = "Name wie in deinen Kontakten"; f.maxLength = 80; dl.id = "an-namen"; f.setAttribute("list", dl.id);
    (S.namen || []).forEach((n) => { const o = document.createElement("option"); o.value = n; dl.append(o); }); z.append(f, dl, p); box.append(z);
    const dazu = () => { const n = f.value.trim(); if (!n || S.leute.some((x) => x.name.toLowerCase() === n.toLowerCase())) return; const m = { name: n, gruss: "", text: "", schule: "" }; S.leute.push(m); f.value = ""; f.blur(); sichern({ leute: S.leute }); mensch(m, leute).kopf.click(); };
    p.onclick = dazu; f.addEventListener("keydown", (e) => { if (e.key === "Enter") dazu(); });
    box.append(el("an-l", "Je nach Situation"));
    S.lagen.forEach((l) => box.append(klappe(l.n, l.still ? "Drückt nur weg, ohne Nachricht" : l.text || LEER, (inn, s) => {
      if (l.still) inn.append(el("note", "In diesem Modus schickt sie nichts, wenn sie selbst wegdrückt. Ändern kannst du das im Modi-Fenster unter „Anrufe“."));
      inn.append(feld("Das soll drinstehen (Stichworte reichen)", l.text, "z. B. im Unterricht, melde mich in der Pause", true, (w) => { if (w === l.text) return; l.text = w; if (!l.still) s.textContent = w || LEER; sichern({ lage: { id: l.id, text: w } }); }), beispiel("eigen", () => "Max", () => l.id)); })));
    // 2) und 3)
    box.append(el("an-l", "Die anderen beiden Knöpfe"));
    box.append(klappe("Kann gerade nicht", "Ohne Grund, jedes Mal ein anderer Satz", (inn) => { gruppe(inn, "kurz", "Neuer Satz"); inn.append(beispiel("kurz", () => "Max", () => "")); }));
    box.append(klappe("Lumi sagt ab", "Stellt sich als deine Assistentin vor", (inn) => {
      inn.append(feld("Dein Name in der Nachricht", S.ich, "Dein Vorname", false, (w) => { if (w === S.ich) return; S.ich = w; sichern({ ich: w }); }), el("an-l", "Gründe (nach deinem Namen). Läuft ein Modus wie Schule, nennt sie den.")); gruppe(inn, "vector", "z. B. ist gerade beim Sport"); inn.append(beispiel("vector", () => "Max", () => "")); }));
  }
  zeig();
  document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest('[data-go="leute"]')) zeig(); });
})();

// Zum Musikscreen: Songtext zum Mitsingen (LRCLIB), Liste (Warteschlange, Bibliothek, öffentliche Playlists) und Interpret (Deezer).
(function () {
  "use strict";
  const M = window.JMusikScreen, $ = (id) => document.getElementById(id); if (!M) return;
  const S = $("mscreen"), B = $("ms-blatt"), BI = $("ms-bi"), TX = $("ms-text"), TI = $("ms-ti");
  const el = (tag, k, text, tu) => { const e = document.createElement(tag); if (k) e.className = k; if (text !== undefined && text !== null) e.textContent = text; if (tu) e.addEventListener("click", tu); return e; };
  const key = (s) => (s && s.titel ? s.titel + "|" + (s.kuenstler || "") : ""), glatt = (t) => M.kern(t).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const zahl = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1).replace(".", ",") + " Mio." : n >= 1e4 ? Math.round(n / 1e3) + " Tsd." : String(n || 0));
  let jetzt = null;

  // ================= Songtext =================
  const texte = new Map(); let lied = null, zeile = -2, folgen = 0, versatz = 0, tk = "";
  function lrc(t) {   // [mm:ss.xx] Zeile, auch mehrere Zeiten vor einer Zeile
    const z = []; let off = 0;
    for (const r of t.split(/\r?\n/)) { const o = /^\[offset:\s*([+-]?\d+)/i.exec(r); if (o) { off = +o[1] / 1000; continue; } const zt = [...r.matchAll(/\[(\d+):(\d+(?:[.:]\d+)?)\]/g)]; if (!zt.length) continue; const s = r.replace(/\[[^\]]*\]/g, "").replace(/<[^>]*>/g, "").trim(); for (const m of zt) z.push({ t: +m[1] * 60 + parseFloat(m[2].replace(":", ".")) - off, s }); }
    z.sort((a, b) => a.t - b.t); while (z.length && !z[z.length - 1].s) z.pop(); if (z.length && z[0].t > 6) z.unshift({ t: 0, s: "" }); return z.filter((x, i) => x.s || !z[i + 1] || z[i + 1].t - x.t > 3);
  }
  async function suchText(s) {
    const L = "https://lrclib.net/api/", q = (o) => new URLSearchParams(o).toString(), k = M.erster(s.kuenstler), d = s.dauer || 0;
    const passt = (x) => !d || Math.abs((x.duration || 0) - d) <= 3;
    const aus = (x) => x.instrumental ? { art: "ohne" } : x.syncedLyrics && passt(x) ? { art: "lauf", z: lrc(x.syncedLyrics) } : x.plainLyrics || x.syncedLyrics ? { art: "fest", andere: !passt(x), z: (x.plainLyrics || x.syncedLyrics.replace(/\[[^\]]*\]/g, "")).split(/\r?\n/).map((v) => ({ s: v.trim() })) } : null;
    let netz = false, bester = null;
    if (d) { const r = await M.hol(L + "get?" + q({ artist_name: k, track_name: s.titel, album_name: s.album || "", duration: Math.round(d) })); netz = r.code > 0; try { if (r.code === 200) bester = aus(JSON.parse(r.text)); } catch (e) {} if (bester && bester.art !== "fest") return bester; }
    for (const t of [...new Set([s.titel, M.kern(s.titel)])]) { const r = await M.hol(L + "search?" + q({ artist_name: k, track_name: t })); netz = netz || r.code > 0; let l = []; try { l = JSON.parse(r.text); } catch (e) {} if (!Array.isArray(l)) l = [];
      l.sort((a, b) => (b.syncedLyrics && passt(b) ? 1 : 0) - (a.syncedLyrics && passt(a) ? 1 : 0) || Math.abs((a.duration || 0) - d) - Math.abs((b.duration || 0) - d));
      const a = l.length ? aus(l[0]) : null; if (a && a.art === "lauf") return a; bester = bester || a; }
    return bester || { art: netz ? "nix" : "netz" };
  }
  function hinweis(gross, klein, knopf, tu) { TI.textContent = ""; const h = el("div", "mt-leer"); h.append(el("b", "", gross), el("span", "", klein || "")); if (knopf) h.append(el("button", "ms-pille", knopf, tu)); TI.append(h); }
  async function ladText(nochmal) {
    const s = jetzt, k = key(s); lied = null; zeile = -2; folgen = 0; tk = k; $("mt-folg").classList.remove("on"); $("mt-zeit").classList.remove("on");
    if (!k) return hinweis("Gerade läuft nichts", "Starte einen Song, dann hole ich den Text.");
    if (nochmal) texte.delete(k);
    if (!texte.has(k)) { hinweis("Ich suche den Text …"); const r = await suchText(s); if (r.art !== "netz") { texte.set(k, r); if (texte.size > 30) texte.delete(texte.keys().next().value); } if (tk !== k) return; mal(r, k); } else mal(texte.get(k), k);
  }
  function mal(r, k) {
    if (r.art === "netz") return hinweis("Ich komme gerade nicht ans Netz", "", "Nochmal versuchen", () => ladText(true));
    if (r.art === "nix") return hinweis("Keinen Text gefunden", "Für diesen Song hat noch niemand einen eingetragen.", "Nochmal suchen", () => ladText(true));
    if (r.art === "ohne") return hinweis("Hier singt niemand", "Der Song ist ohne Gesang.");
    TI.textContent = ""; lied = r; versatz = 0; try { versatz = +(JSON.parse(localStorage.getItem("vector_musik_versatz") || "{}")[k]) || 0; } catch (e) {}
    if (r.art === "fest") TI.append(el("div", "mt-hin", r.andere ? "Text von einer anderen Version, deshalb läuft er nicht mit." : "Für diesen Song gibt es nur den Text ohne Zeiten."));
    r.dom = r.z.map((z, i) => { const d = el("div", "mz" + (z.s ? "" : " pause") + (r.art === "fest" ? " fest" : "")); if (!z.s) { if (r.art === "lauf") for (let n = 0; n < 3; n++) d.append(el("i", "", "♪")); }
      else z.s.split(/\s+/).forEach((w, n) => { if (n) d.append(" "); d.append(el("span", "", w)); });
      if (r.art === "lauf") { d.dataset.i = i; let ges = 0; const g = [...d.children].map((c) => { const v = Math.max(2, c.textContent.length) + 1; ges += v; return v; }); let a = 0; z.teile = [...d.children].map((c, n) => { const von = a / ges; a += g[n]; return { c, von, bis: a / ges, f: -1 }; });
        const next = r.z[i + 1] ? r.z[i + 1].t : z.t + 6; z.lang = Math.max(.35, z.s ? Math.min((next - z.t) * .94, 1 + z.s.length * .13) : next - z.t); }   // Wörter innerhalb der Zeile sind geschätzt, LRCLIB kennt nur Zeilen
      TI.append(d); return d; });
    TI.append(el("div", "mt-quelle", "Text: lrclib.net")); $("mt-zeit").classList.toggle("on", r.art === "lauf"); versatzText(); TX.scrollTop = 0; zeile = -2;
  }
  function mitte(sanft) { const d = lied && lied.dom && lied.dom[Math.max(0, zeile)]; if (d) TX.scrollTo({ top: d.offsetTop - TX.clientHeight * .36 + d.offsetHeight / 2, behavior: sanft ? "smooth" : "auto" }); }
  function lauf(pos) {
    if (!lied || lied.art !== "lauf") return; const t = pos + versatz + .12, z = lied.z; let i = zeile >= 0 && z[zeile] && z[zeile].t <= t ? zeile : -1; while (i + 1 < z.length && z[i + 1].t <= t) i++;
    if (i !== zeile) { const weit = zeile < -1 || Math.abs(i - zeile) > 4; if (zeile >= 0 && lied.dom[zeile]) { lied.dom[zeile].classList.remove("an"); for (const w of z[zeile].teile) { w.f = -1; w.c.style.removeProperty("--f"); } }
      lied.dom.forEach((d, n) => d.classList.toggle("war", n < i)); zeile = i; if (i >= 0) lied.dom[i].classList.add("an"); if (performance.now() > folgen) mitte(!weit); }
    if (folgen && performance.now() > folgen) { folgen = 0; $("mt-folg").classList.remove("on"); mitte(true); }
    if (i >= 0) { const p = Math.min(1, (t - z[i].t) / z[i].lang); for (const w of z[i].teile) { const f = Math.round(Math.max(0, Math.min(1, (p - w.von) / (w.bis - w.von))) * 50) * 2; if (f !== w.f) { w.f = f; w.c.style.setProperty("--f", f + "%"); } } }
  }
  const frei = () => { if (lied && lied.art === "lauf") { folgen = performance.now() + 4000; $("mt-folg").classList.add("on"); } };
  TX.addEventListener("touchmove", frei, { passive: true }); TX.addEventListener("wheel", frei, { passive: true });
  $("mt-folg").addEventListener("click", () => { folgen = 0; $("mt-folg").classList.remove("on"); mitte(true); });
  TI.addEventListener("click", (e) => { const d = e.target.closest(".mz"); if (!d || !lied || lied.art !== "lauf") return; const z = lied.z[+d.dataset.i]; if (M.stand().spulen === false) return M.toast("Bei dieser App kann ich nicht spulen."); folgen = 0; $("mt-folg").classList.remove("on"); M.ctl("seek", Math.max(0, z.t - versatz)); });
  function versatzText() { $("mt-v").textContent = versatz ? (versatz > 0 ? "+" : "−") + Math.abs(versatz).toFixed(1).replace(".", ",") + " s" : "Text passt"; }
  const schieb = (d) => { versatz = Math.max(-15, Math.min(15, Math.round((versatz + d) * 10) / 10)); versatzText(); try { const o = JSON.parse(localStorage.getItem("vector_musik_versatz") || "{}"); if (versatz) o[tk] = versatz; else delete o[tk]; const n = Object.keys(o); if (n.length > 100) delete o[n[0]]; localStorage.setItem("vector_musik_versatz", JSON.stringify(o)); } catch (e) {} };
  $("mt-sp").addEventListener("click", () => schieb(-.3)); $("mt-fr").addEventListener("click", () => schieb(.3));
  function textAn(an) { S.classList.toggle("text", an); $("ms-tk").classList.toggle("on", an); M.wachen(); M.lumi(); if (an) { if (tk !== key(jetzt) || !lied) ladText(); else { zeile = -2; } } }
  $("ms-tk").addEventListener("click", () => textAn(!S.classList.contains("text")));

  // ================= Blatt von unten (Liste und Interpret) =================
  let stapel = [], malNr = 0;
  function zeig(titel, bau) { stapel.push({ titel, bau }); malBlatt(); B.classList.add("on"); }
  function malBlatt() { const s = stapel[stapel.length - 1]; if (!s) return; const n = ++malNr; $("mb-titel").textContent = s.titel; $("mb-z").style.visibility = stapel.length > 1 ? "" : "hidden"; BI.textContent = ""; BI.scrollTop = 0; BI.onscroll = null; s.bau(BI, () => n === malNr && B.classList.contains("on")); }
  function zu() { if (!B.classList.contains("on")) return false; B.classList.remove("on"); B.style.transform = ""; malNr++; stapel = []; return true; }
  const zurueck = () => { if (B.classList.contains("on")) { if (stapel.length > 1) { stapel.pop(); malBlatt(); } else zu(); return true; } if (S.classList.contains("text")) { textAn(false); return true; } return false; };
  $("mb-z").addEventListener("click", zurueck); $("mb-x").addEventListener("click", zu);
  { let y = null; const K = $("mb-kopf"); K.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; y = e.clientY; K.setPointerCapture(e.pointerId); B.style.transition = "none"; }); K.addEventListener("pointermove", (e) => { if (y !== null) B.style.transform = `translateY(${Math.max(0, e.clientY - y)}px)`; });
    const ab = (e) => { if (y === null) return; const d = e.clientY - y; y = null; B.style.transition = ""; B.style.transform = ""; if (d > 90) zu(); }; K.addEventListener("pointerup", ab); K.addEventListener("pointercancel", ab); }
  const warte = (o, t) => { const w = el("div", "mb-warte", t || "Einen Moment …"); o.append(w); return w; };
  function reihe(s, tu, nr) {
    const d = el("div", "mr", null, tu), b = el("div", "mr-b"); if (s.ico) { const i = el("img"); i.loading = "lazy"; i.src = s.ico; b.append(i); } else b.append(nr ? String(nr) : "♪");
    const t = el("div", "mr-t"); t.append(el("b", "", s.titel), el("small", "", s.kuenstler || "")); d.append(b, t); if (s.dauer) d.append(el("em", "", M.mmss(s.dauer))); if (s.pfeil) d.append(el("em", "gr", "›")); d.dataset.g = glatt(s.titel); d.dataset.q = s.q === undefined ? "" : s.q; return d;
  }
  function markier() { const st = M.stand(), g = st.leer ? "" : glatt(st.titel), q = M.liste()[M.platz()]; BI.querySelectorAll(".mr[data-g]").forEach((d) => { const hier = d.dataset.q !== "" ? !!q && String(q.q) === d.dataset.q : !!g && d.dataset.g === g && !d.classList.contains("ordner"); d.classList.toggle("an", hier); }); }

  // Song starten: der Reihe nach probieren, was die App kann. Nach jedem Versuch nachsehen, ob er wirklich läuft.
  let startNr = 0;
  async function starte(s) {
    const n = ++startNr, zielt = glatt(s.titel), laeuft = async () => { for (let i = 0; i < 9; i++) { await new Promise((r) => setTimeout(r, 300)); if (n !== startNr) return true; const st = M.stand(); if (!st.leer && glatt(st.titel) === zielt) return true; } return false; };
    if (s.q !== undefined) { if (M.spiel({ art: "q", wert: String(s.q) }) && await laeuft()) return; }
    if (s.mid) { if (M.spiel({ art: "mid", wert: s.mid })) return; }
    const st = M.stand(), url = s.id ? "https://www.deezer.com/track/" + s.id : "";
    M.toast("Ich starte „" + s.titel + "“ …");
    if (url && st.uri && M.spiel({ art: "uri", wert: url }) && await laeuft()) return;
    if (st.suche && M.spiel({ art: "suche", wert: s.titel + " " + M.erster(s.kuenstler), titel: s.titel, kuenstler: M.erster(s.kuenstler) }) && await laeuft()) return;
    if (n !== startNr) return;
    if (url) M.spiel({ art: "link", wert: url }); else M.toast("Deezer lässt mich diesen Song nicht starten.");
  }
  const songAus = (t) => ({ id: t.id, titel: t.title, kuenstler: t.artist ? t.artist.name : "", dauer: t.duration, ico: t.album ? t.album.cover_small || t.album.cover_medium : "" });

  // ---- Liste ----
  let listen = [], tab = "", qTitel = "", regalGeht = null; try { listen = JSON.parse(localStorage.getItem("vector_musik_listen") || "[]"); } catch (e) {}
  const merkListen = () => { try { localStorage.setItem("vector_musik_listen", JSON.stringify(listen)); } catch (e) {} };
  function reiter(o) {
    const r = el("div", "mb-reiter"), t = (id, n) => { const b = el("button", tab === id ? "on" : "", n, () => { tab = id; malBlatt(); }); r.append(b); };
    if (M.liste().length) t("q", "Läuft gerade"); t("herz", "♥ Favoriten"); if (regalGeht !== false) t("regal", "Meine Musik"); listen.forEach((l) => t("p" + l.id, l.t)); t("+", "+ Playlist"); o.append(r); setTimeout(() => { const a = r.querySelector(".on"); if (a) r.scrollLeft = a.offsetLeft - 60; }, 0);
  }
  function listeAuf() { tab = M.liste().length ? "q" : tab && tab !== "q" ? tab : listen.length ? "p" + listen[0].id : regalGeht !== false ? "regal" : "+"; stapel = []; zeig("Liste", bauListe); }
  function bauListe(o, lebt) {
    reiter(o); const I = el("div"); o.append(I);
    if (tab === "q") { const l = M.liste(); if (qTitel) I.append(el("div", "mb-klein", qTitel)); l.forEach((s, i) => I.append(reihe(s, () => starte(s), i + 1))); markier(); const a = I.querySelector(".an"); if (a) o.scrollTop = a.offsetTop - o.clientHeight * .35; }
    else if (tab === "herz") bauHerz(I);
    else if (tab === "regal") bauRegal(I, lebt, "");
    else if (tab === "+") bauNeu(I, lebt);
    else bauPlaylist(I, lebt, listen.find((l) => "p" + l.id === tab), true);
  }
  function bauHerz(o) {
    const l = window.JMusikHerz ? window.JMusikHerz.liste() : []; if (!l.length) return o.append(el("p", "mb-text", "Noch leer. Tipp im Musikscreen auf das Herz, dann steht der Song hier."));
    l.forEach((s, i) => { const d = reihe(s, () => starte(s), i + 1), b = el("button", "mr-herz", "♥"); b.setAttribute("aria-label", "Aus den Favoriten entfernen"); b.addEventListener("click", (e) => { e.stopPropagation(); window.JMusikHerz.raus(s); malBlatt(); }); d.append(b); o.append(d); }); markier();
  }
  async function bauRegal(o, lebt, ort) {
    const w = warte(o, "Ich frage Deezer …"), r = await M.regal(ort); if (!lebt()) return; w.remove();
    if (!r.ok) { if (!ort) { regalGeht = false; o.append(el("p", "mb-text", "Deezer gibt deine Bibliothek nicht an andere Apps weiter (" + (r.warum || "abgelehnt") + "). Füg deine Playlist stattdessen über „+ Playlist“ hinzu.")); } else o.append(el("p", "mb-text", "Diesen Ordner gibt Deezer nicht frei.")); return; }
    regalGeht = true; if (!r.l.length) return o.append(el("p", "mb-text", "Hier ist nichts drin."));
    r.l.forEach((s, i) => { const d = reihe({ ...s, pfeil: s.ordner }, () => (s.ordner ? zeig(s.titel, (p, l2) => bauRegal(p, l2, s.mid)) : starte(s)), s.ordner ? 0 : i + 1); if (s.ordner) d.classList.add("ordner"); o.append(d); }); markier();
  }
  async function bauPlaylist(o, lebt, p, meine) {
    if (!p) return; const kopf = el("div", "mb-aktion"); kopf.append(el("button", "ms-pille voll", "▶ In Deezer abspielen", () => M.spiel({ art: "link", wert: "https://www.deezer.com/" + (p.art || "playlist") + "/" + p.id + "?autoplay=true" })));
    if (meine) kopf.append(el("button", "ms-pille", "Entfernen", () => { listen = listen.filter((x) => x !== p); merkListen(); tab = listen.length ? "p" + listen[0].id : "+"; malBlatt(); })); o.append(kopf);
    const L = el("div"); o.append(L); let n = 0, fertig = false, laedt = false;
    const mehr = async () => { if (laedt || fertig) return; laedt = true; const w = warte(L), j = await M.dz((p.art || "playlist") + "/" + p.id + "/tracks?limit=100&index=" + n); if (!lebt()) return; w.remove(); laedt = false;
      if (!j || !j.data) { fertig = true; if (!n) L.append(el("p", "mb-text", "Die Playlist kann ich nicht lesen. Ist sie in Deezer auf „öffentlich“ gestellt, und hast du Internet?")); return; }
      for (const t of j.data) { const s = songAus(t); if (!s.ico && p.ico) s.ico = p.ico; L.append(reihe(s, () => starte(s), ++n)); } if (!j.next || !j.data.length) fertig = true; markier(); };
    await mehr(); if (lebt()) BI.onscroll = () => { if (BI.scrollTop + BI.clientHeight > BI.scrollHeight - 900) mehr(); };
  }
  function bauNeu(o, lebt) {
    o.append(el("p", "mb-text", "In Deezer: Playlist öffnen → Teilen → Link kopieren und hier einfügen. Die Playlist muss öffentlich sein. Mit dem Link zu deinem Profil hole ich alle öffentlichen auf einmal."));
    const f = el("div", "mb-feld"), i = el("input"); i.type = "url"; i.placeholder = "Link aus Deezer"; i.autocomplete = "off"; const b = el("button", "ms-pille voll", "Hinzufügen"), m = el("p", "mb-text"); f.append(i, b); o.append(f, m);
    b.addEventListener("click", async () => {
      const u = (/https:\/\/\S+/.exec(i.value.trim()) || [""])[0]; if (!/^https:\/\/(www\.deezer\.com|link\.deezer\.com|deezer\.page\.link)\//.test(u)) { m.textContent = "Das ist kein Deezer-Link."; return; }
      b.disabled = true; m.textContent = "Ich schaue nach …"; const muster = /(playlist|profile|user)(?:\/|%2F)(\d+)/i; let t = muster.exec(u);
      if (!t) { const r = await M.hol(u); t = muster.exec(r.url || "") || muster.exec(r.text || ""); }
      let neu = []; if (t && t[1].toLowerCase() === "playlist") { const p = await M.dz("playlist/" + t[2]); if (p && p.id) neu = [p]; } else if (t) { const p = await M.dz("user/" + t[2] + "/playlists?limit=100"); neu = p && p.data || []; }
      if (!lebt()) return; b.disabled = false; if (!neu.length) { m.textContent = t ? "Da sehe ich nichts Öffentliches. Stell die Playlist in Deezer auf „öffentlich“ und versuch es nochmal." : "In dem Link finde ich keine Playlist."; return; }
      for (const p of neu) { listen = listen.filter((x) => String(x.id) !== String(p.id)); listen.push({ id: p.id, t: p.title, ico: p.picture_small || "" }); } merkListen(); tab = "p" + neu[0].id; malBlatt();
    });
  }
  $("ms-lk").addEventListener("click", listeAuf);

  // ---- Interpret ----
  $("ms-kuen").addEventListener("click", () => { if (jetzt && jetzt.kuenstler) { stapel = []; const s = { ...jetzt }; zeig(M.erster(s.kuenstler), (o, lebt) => bauInterpret(o, lebt, s)); } });
  async function bauInterpret(o, lebt, s, id) {
    const w = warte(o); let mit = [];
    if (!id) { const t = await M.sucheDz(s); if (t) { const g = await M.dz("track/" + t.id); mit = g && g.contributors || []; id = t.artist.id; } else { const a = await M.dz("search/artist?limit=1&q=" + encodeURIComponent(M.erster(s.kuenstler))); if (a && a.data && a.data[0]) id = a.data[0].id; } }
    if (!lebt()) return; if (!id) { w.textContent = "Zu diesem Interpreten finde ich gerade nichts."; return; }
    const [a, top, alb, aehn] = await Promise.all([M.dz("artist/" + id), M.dz("artist/" + id + "/top?limit=10"), M.dz("artist/" + id + "/albums?limit=30"), M.dz("artist/" + id + "/related?limit=12")]);
    if (!lebt()) return; w.remove(); if (!a) { o.append(el("p", "mb-text", "Ich komme gerade nicht an die Infos.")); return; }
    $("mb-titel").textContent = a.name; const k = el("div", "mi-kopf"), i = el("img"); i.src = a.picture_big || a.picture_medium || ""; const t = el("div"); t.append(el("b", "", a.name), el("small", "", zahl(a.nb_fan) + " Fans · " + (a.nb_album || 0) + " Alben und Singles"), el("button", "ms-pille voll", "In Deezer öffnen", () => M.spiel({ art: "link", wert: "https://www.deezer.com/artist/" + id }))); k.append(i, t); o.append(k);
    if (mit.length > 1) { const r = el("div", "mb-reiter"); mit.forEach((m) => r.append(el("button", m.id === id ? "on" : "", m.name, () => { if (m.id !== id) zeig(m.name, (p, l2) => bauInterpret(p, l2, s, m.id)); }))); o.append(r); }
    if (top && top.data && top.data.length) { o.append(el("h4", "", "Beliebteste Songs")); top.data.forEach((x, n) => { const y = songAus(x); y.kuenstler = x.contributors && x.contributors.length ? x.contributors.map((c) => c.name).join(", ") : y.kuenstler; o.append(reihe(y, () => starte(y), n + 1)); }); }
    const quer = (n, l, bild, name, klein, tu, rund) => { if (!l || !l.length) return; o.append(el("h4", "", n)); const r = el("div", "mi-quer" + (rund ? " rund" : "")); l.forEach((x) => { const d = el("div", "", null, () => tu(x)), g = el("img"); g.loading = "lazy"; g.src = x[bild] || ""; d.append(g, el("b", "", x[name]), el("small", "", klein(x))); r.append(d); }); o.append(r); };
    const al = alb && alb.data ? [...alb.data].sort((x, y) => (y.release_date || "").localeCompare(x.release_date || "")) : [];
    quer("Alben und Singles", al, "cover_medium", "title", (x) => (x.release_date || "").slice(0, 4), (x) => zeig(x.title, (p, l2) => bauPlaylist(p, l2, { art: "album", id: x.id, ico: x.cover_small })));
    quer("Ähnliche", aehn && aehn.data, "picture_medium", "name", () => "", (x) => zeig(x.name, (p, l2) => bauInterpret(p, l2, s, x.id)), true); markier();
  }

  window.JMusikMehr = { zurueck, lauf, herzNeu() { if (B.classList.contains("on") && tab === "herz" && stapel.length === 1) malBlatt(); },
    song(s) { const k = key(s); if (k === key(jetzt)) { jetzt = s; return; } jetzt = s; if (S.classList.contains("text")) ladText(); if (B.classList.contains("on")) markier(); },
    schlange(t, l) { if (t !== null) { qTitel = t; if (B.classList.contains("on") && stapel.length === 1 && stapel[0].bau === bauListe && tab === "q") { const y = BI.scrollTop; malBlatt(); BI.scrollTop = y; return; } } if (B.classList.contains("on")) markier(); } };
})();

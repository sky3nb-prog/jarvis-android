// Foto, Video oder Datei im Schreibfeld (30.12.): Plus-Knopf, Strg+V oder hineinziehen. Bilder werden hier verkleinert, ein Video wird zu
// Bögen aus Einzelbildern (mit Zeit in der Ecke) plus Ton. Nur bei einem Anhang aktiv – normale Fragen laufen wie immer.
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id), plus = $("tb-plus"), wahl = $("tb-datei"), feld = $("tb-in");
  if (!plus || !wahl) return;
  const TEXT = feld.placeholder, MAX_S = 180;
  let jetzt = null, nr = 0;   // jetzt = {name, art, paket: Promise}
  const uhr = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  const b64 = (url) => url.slice(url.indexOf(",") + 1);
  const lesen = (f, wie) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(Error("Die Datei konnte ich nicht lesen.")); r[wie](f); });
  const melde = (t) => { const r = $("f-jar"); if (r) r.textContent = t; const b = $("tb-reply"); if (b && document.body.dataset.mode !== "fokus") { b.textContent = t; b.classList.add("on"); } };

  function zeigen(a, bild) {
    plus.classList.toggle("da", !!a); plus.classList.toggle("laedt", !!a && !bild && a.art !== "datei");
    plus.style.backgroundImage = bild ? `url(${bild})` : ""; plus.textContent = a ? "✕" : "＋";
    plus.title = a ? "Anhang entfernen" : "Foto, Video oder Datei anhängen (auch Strg+V oder hineinziehen)";
    feld.placeholder = !a ? TEXT : a.art === "datei" ? "Frage dazu, oder leer = zusammenfassen" : "Was willst du wissen? Leer = Was ist das?";
  }
  async function foto(f) {
    let b; try { b = await createImageBitmap(f); } catch (e) { throw Error("Das Foto konnte ich nicht öffnen."); }
    const m = Math.min(1, 1280 / Math.max(b.width, b.height)), c = document.createElement("canvas");
    c.width = Math.max(1, b.width * m); c.height = Math.max(1, b.height * m); c.getContext("2d").drawImage(b, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", .8);
  }
  async function video(f) {
    const v = document.createElement("video"), url = URL.createObjectURL(f); v.muted = true; v.preload = "auto"; v.src = url;
    const warte = (was, ms) => new Promise((ok, no) => { const t = setTimeout(() => no(Error("Das Video kann ich hier nicht abspielen. Am Handy geht es.")), ms); v.addEventListener(was, () => { clearTimeout(t); ok(); }, { once: true }); v.addEventListener("error", () => { clearTimeout(t); no(Error("Das Video kann ich hier nicht abspielen. Am Handy geht es.")); }, { once: true }); });
    try {
      await warte("loadeddata", 15000);
      const ganz = isFinite(v.duration) ? v.duration : 10, d = Math.min(ganz, MAX_S), n = d < 10 ? 8 : d < 30 ? 12 : 16, m = Math.min(1, 640 / Math.max(v.videoWidth, v.videoHeight, 1)), w = Math.round(v.videoWidth * m), h = Math.round(v.videoHeight * m);
      if (!w || !h) throw Error("In dem Video ist kein Bild.");
      const ton = tonspur(f).catch(() => ""), bogen = [];
      for (let i = 0; i < n; i += 4) {
        const c = document.createElement("canvas"); c.width = w * 2 + 8; c.height = (h + 8) * 2; const x = c.getContext("2d"); x.font = "24px sans-serif";
        for (let k = 0; k < 4; k++) {
          const t = (i + k + .5) * d / n, da = warte("seeked", 8000); v.currentTime = t; await da;
          const px = (k % 2) * (w + 8), py = (k >> 1) * (h + 8); x.drawImage(v, px, py, w, h);
          x.fillStyle = "rgba(0,0,0,.75)"; x.fillRect(px, py, 70, 34); x.fillStyle = "#fff"; x.fillText(uhr(t), px + 8, py + 26);
        }
        bogen.push(c.toDataURL("image/jpeg", .76));
      }
      return { bilder: bogen, ton: await ton, hinweis: ganz > MAX_S ? "Angeschaut habe ich nur die ersten 3 Minuten." : "" };
    } finally { v.removeAttribute("src"); URL.revokeObjectURL(url); }
  }
  async function tonspur(f) {   // 16 kHz, eine Spur: mehr braucht die Spracherkennung nicht
    if (f.size > 250e6) return "";
    const roh = await lesen(f, "readAsArrayBuffer"), a = await new OfflineAudioContext(1, 1, 16000).decodeAudioData(roh), n = Math.min(a.length, MAX_S * 16000), aus = new DataView(new ArrayBuffer(44 + n * 2));
    const s = (o, t) => [...t].forEach((c, i) => aus.setUint8(o + i, c.charCodeAt(0))), k = a.getChannelData(0); let laut = 0;
    s(0, "RIFF"); aus.setUint32(4, 36 + n * 2, true); s(8, "WAVEfmt "); aus.setUint32(16, 16, true); aus.setUint16(20, 1, true); aus.setUint16(22, 1, true); aus.setUint32(24, 16000, true); aus.setUint32(28, 32000, true); aus.setUint16(32, 2, true); aus.setUint16(34, 16, true); s(36, "data"); aus.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) { const w = Math.max(-1, Math.min(1, k[i])); laut = Math.max(laut, Math.abs(w)); aus.setInt16(44 + i * 2, w * 32767, true); }
    return laut < .01 ? "" : b64(await lesen(new Blob([aus.buffer]), "readAsDataURL"));
  }
  function nehmen(dateien) {
    const l = [...(dateien || [])]; if (!l.length) return;
    const f = l[0], id = ++nr, art = f.type.startsWith("image/") ? "foto" : f.type.startsWith("video/") ? "video" : "datei";
    const fotos = l.filter((x) => x.type.startsWith("image/")).slice(0, 4), a = { art, name: art === "foto" ? (fotos.length > 1 ? fotos.length + " Fotos" : "Foto") : art === "video" ? "Video" : f.name };
    jetzt = a; zeigen(a); feld.focus();
    a.paket = (async () => {
      if (art === "foto") { const b = []; for (const x of fotos) b.push(await foto(x)); if (jetzt === a) zeigen(a, b[0]); return { bilder: b.map(b64) }; }
      if (art === "video") { const v = await video(f); if (jetzt === a) zeigen(a, v.bilder[0]); return { ...v, bilder: v.bilder.map(b64) }; }
      if (f.size > 40e6) throw Error("Die Datei ist zu groß (höchstens 40 MB)."); return { daten: b64(await lesen(f, "readAsDataURL")) };
    })();
    a.paket.catch((e) => { if (jetzt === a && id === nr) { jetzt = null; zeigen(null); melde(e.message); } });
  }
  plus.addEventListener("click", () => { if (jetzt) { jetzt = null; zeigen(null); } else { wahl.value = ""; wahl.click(); } });
  wahl.addEventListener("change", () => nehmen(wahl.files));
  document.addEventListener("paste", (e) => { const d = e.clipboardData; if (document.activeElement === feld && d && d.files.length) { e.preventDefault(); nehmen(d.files); } });
  document.addEventListener("dragover", (e) => { if (e.dataTransfer && [...e.dataTransfer.types].includes("Files") && !e.target.closest("input[type=file]")) e.preventDefault(); });
  document.addEventListener("drop", (e) => { if (e.defaultPrevented || !e.dataTransfer || !e.dataTransfer.files.length || e.target.closest("input[type=file]")) return; e.preventDefault(); nehmen(e.dataTransfer.files); });
  window.JAnhang = {
    da: () => (jetzt ? jetzt.name : ""),
    senden(text) { const a = jetzt; jetzt = null; zeigen(null); a.paket.then((p) => window.PC.post("anhang", { art: a.art, name: a.name, text, ...p })).catch((e) => melde(e.message)); },
  };
})();

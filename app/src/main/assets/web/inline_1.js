// Antwort kommt als Ereignis "modus_toast" (die App schaltet im Hintergrund, damit die Seite nicht hängt)
window.JModiSend = (t) => { try { const r = window.Android.modusCmd(t); if (r && window.JModiToast) window.JModiToast(r); } catch (e) {} };
window.JModiSaveCfg = (c) => { try { window.Android.setModiCfg(JSON.stringify(c)); } catch (e) {} };
// "Einfach sagen": ein Satz statt zehn Felder. Die App fragt das Modell im Hintergrund und
// meldet sich mit dem Ereignis "modi_sagen" zurueck – darauf warten wir hier.
window.JModiSagen = (text, modus) => new Promise((ok) => {
  let fertig = false;
  const vorher = window.jarvis && window.jarvis.onEvent;
  if (window.jarvis) window.jarvis.onEvent = function (type, data) {
    if (type === "modi_sagen") { fertig = true; window.jarvis.onEvent = vorher; ok(data || {}); return; }
    return vorher && vorher.call(window.jarvis, type, data);
  };
  setTimeout(() => { if (!fertig && window.jarvis) { window.jarvis.onEvent = vorher; ok(null); } }, 25000);
  try { window.Android.modiSagen(text, JSON.stringify(modus || {})); } catch (e) { ok(null); }
});

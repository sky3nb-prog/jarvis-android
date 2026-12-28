// Glas-Look an/aus (Einstellungen → Anzeige). Früh geladen, damit beim Start nichts umspringt.
(function () {
  const an = () => { try { return localStorage.getItem("glas") !== "0"; } catch (e) { return true; } };
  const male = () => document.documentElement.classList.toggle("glas", an());
  window.JGlas = { an, setze(v) { try { localStorage.setItem("glas", v ? "1" : "0"); } catch (e) {} male(); } };
  male();
})();

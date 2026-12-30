// Einstellungen → Unterwegs → Ankunft ankündigen: Restzeit, gelernte Strecke und der Punkt, an dem die Nachricht rausgeht (Ankunft.kt).
(function () {
  const A = window.Android, box = document.getElementById("ankunft-ed"); if (!A || !A.ankunftStand || !box) return;
  const css = document.createElement("style");
  css.textContent = `
#ankunft-ed [hidden]{display:none!important}
#ankunft-ed .ak-l{display:flex;align-items:center;gap:14px;padding:4px 0 12px}
#ankunft-ed .ak-l b{font-size:40px;line-height:1;font-weight:700;color:hsl(var(--ton2,185) 79% 70%);font-variant-numeric:tabular-nums;white-space:nowrap}#ankunft-ed .ak-l b small{font-size:16px;font-weight:600;margin-left:4px}
#ankunft-ed .ak-l div{font-size:15px;line-height:1.4;color:var(--g-txt,#faeffa)}
#ankunft-ed .ak-w{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:10px}#ankunft-ed .ak-w span{padding:9px 14px;border-radius:20px;border:1px solid rgba(255,255,255,.17);background:rgba(255,255,255,.08);font-size:14px;color:var(--g-txt,#faeffa)}
#ankunft-ed .ak-w span.on{background:hsl(calc(var(--ton,333) - 1) 88% 74%);border-color:transparent;color:#130a1f}
#ankunft-ed .ak-k{position:relative;height:300px;border-radius:18px;overflow:hidden;background:#0b0713}#ankunft-ed .ak-k .m{position:absolute;inset:0}
#ankunft-ed .ak-k .leer{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;font-size:14px;color:var(--g-dim,hsl(var(--tonH,300) 25% 70%))}
#ankunft-ed .maplibregl-ctrl-attrib{font-size:10px;color:#333}
.ak-p{pointer-events:none;display:flex;flex-direction:column;align-items:center;font:600 13px/1.25 Roboto,system-ui,sans-serif}
.ak-p span{padding:6px 10px;border-radius:12px;background:hsl(var(--ton,333) 88% 74%);color:#130a1f;white-space:nowrap;box-shadow:0 2px 10px rgba(0,0,0,.5)}
.ak-p i{width:16px;height:16px;margin-top:4px;border-radius:50%;background:hsl(var(--ton,333) 88% 70%);border:3px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.5)}
.ak-p.z span{background:rgba(12,7,20,.85);color:#fff}.ak-p.z i{background:#130a1f}
.ak-p.s{flex-direction:column-reverse}.ak-p.s i{margin:0 0 4px}
.ak-p.h i{background:hsl(var(--ton2,185) 90% 55%);margin:0;width:18px;height:18px}
#ankunft-ed .ak-s{display:flex;align-items:center;gap:12px;padding:14px 0 4px;font-size:15px;color:var(--g-txt,#faeffa)}#ankunft-ed .ak-s div{flex:1}
#ankunft-ed .ak-s button{all:unset;cursor:pointer;width:46px;height:46px;border-radius:50%;text-align:center;font-size:24px;line-height:46px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.17);color:var(--g-txt,#faeffa)}
#ankunft-ed .ak-s output{min-width:62px;text-align:center;font-size:18px;font-weight:700}
#ankunft-ed .ak-i{font-size:14px;line-height:1.5;color:var(--g-dim,hsl(var(--tonH,300) 25% 74%));padding:4px 0}`;
  css.textContent += `
#ankunft-ed .ak-g{position:absolute;right:10px;top:10px;z-index:3;padding:9px 13px;border-radius:16px;background:rgba(12,7,20,.85);color:#fff;font-size:13px;font-weight:600;cursor:pointer}
#ankunft-ed .ak-z{display:flex;flex-wrap:wrap;gap:6px 14px;padding:10px 2px 0;font-size:13px;color:var(--g-dim,hsl(var(--tonH,300) 25% 74%))}#ankunft-ed .ak-z span{display:flex;align-items:center;gap:6px}#ankunft-ed .ak-z i{width:16px;height:5px;border-radius:3px}#ankunft-ed .ak-z i.p{width:9px;height:9px;border-radius:50%}
#ankunft-ed .ak-v{padding-top:10px}#ankunft-ed .ak-v h4{margin:0 0 4px;font-size:14px;color:var(--g-txt,#faeffa)}
#ankunft-ed .ak-v div{display:flex;justify-content:space-between;gap:10px;padding:11px 0;border-top:1px solid rgba(255,255,255,.1);font-size:14px;line-height:1.35;color:var(--g-txt,#faeffa);cursor:pointer}#ankunft-ed .ak-v div small{font-size:13px;text-align:right;color:var(--g-dim,hsl(var(--tonH,300) 25% 74%))}`;
  css.textContent += `
.ak-k .leer{pointer-events:none!important}.ak-k .leer:empty{display:none!important}
#ankunft-ed .ak-g{right:auto;left:10px}
.ak-wg{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:10px 0 2px}.ak-wg::-webkit-scrollbar{display:none}
.ak-wg span{flex:none;padding:10px 14px;border-radius:18px;border:1px solid rgba(255,255,255,.17);background:rgba(255,255,255,.08);font-size:14px;line-height:1.3;color:var(--g-txt,#faeffa);cursor:pointer}.ak-wg span small{display:block;font-size:12.5px;opacity:.8}
.ak-wg span.on{background:hsl(var(--ton2,185) 79% 70%);border-color:transparent;color:#130a1f}
.ak-voll{position:fixed;inset:0;z-index:60;background:#0b0713;display:none}.ak-voll.on{display:block}
.ak-voll .ak-k{position:absolute;inset:0;overflow:hidden}.ak-voll .ak-k .m{position:absolute;inset:0}.ak-voll .ak-g{display:none}
.ak-kopf{position:absolute;z-index:3;left:12px;right:12px;top:calc(env(safe-area-inset-top,0px) + 40px);display:flex;align-items:center;gap:10px;pointer-events:none}
.ak-kopf>*{pointer-events:auto;background:rgba(12,7,20,.85);color:#fff;border-radius:22px;border:1px solid rgba(255,255,255,.14)}
.ak-kopf button{all:unset;flex:none;width:46px;height:46px;border-radius:50%;text-align:center;font-size:24px;line-height:46px;cursor:pointer;background:rgba(12,7,20,.85);color:#fff}.ak-kopf div{padding:10px 16px;font-size:14px;line-height:1.35}.ak-kopf div:empty{display:none}
.ak-fuss{position:absolute;z-index:3;left:0;right:0;bottom:0;padding:12px 12px calc(env(safe-area-inset-bottom,0px) + 30px);background:linear-gradient(transparent,rgba(12,7,20,.92) 34%)}
.ak-fuss .kn{display:flex;gap:8px;flex-wrap:wrap}.ak-fuss .kn button{all:unset;cursor:pointer;padding:11px 12px;border-radius:20px;background:rgba(12,7,20,.85);border:1px solid rgba(255,255,255,.17);color:#fff;font-size:14px;font-weight:600}
.ak-voll .maplibregl-ctrl-bottom-right{bottom:190px}`;
  document.head.appendChild(css);
  box.innerHTML = `<div class="ak-l" hidden><b></b><div></div></div><div class="ak-w" hidden></div><div class="ak-k" hidden><div class="m"></div><div class="leer"></div><div class="ak-g">Karte groß öffnen</div></div><div class="ak-wg" hidden></div>
    <div class="ak-z" hidden><span><i style="background:hsl(var(--ton2,185) 85% 62%)"></i>gewählter Weg</span><span><i style="background:hsl(var(--ton,333) 88% 72%)"></i>nach der Nachricht</span><span><i style="background:rgba(255,255,255,.55)"></i>andere Wege, die er kennt</span><span><i class="p" style="background:#fff"></i>hier hat er nachgeschaut</span><span><i class="p" style="background:hsl(var(--ton,333) 88% 70%)"></i>hier ging eine Nachricht raus</span></div>
    <div class="ak-s"><div>Bescheid geben</div><button aria-label="weniger">−</button><output></output><button aria-label="mehr">+</button></div><div class="ak-i"></div><div class="ak-v" hidden></div>`;
  const voll = document.createElement("div"); voll.className = "ak-voll";
  voll.innerHTML = '<div class="ak-kopf"><button aria-label="zurück">‹</button><div></div></div><div class="ak-fuss"><div class="kn"><button>Ganzer Weg</button><button>Sendepunkt</button><button>Wo bin ich?</button><button>Schräg</button></div><div class="ak-wg"></div></div>';
  document.body.appendChild(voll);
  const q = (s) => box.querySelector(s) || voll.querySelector(s), L = q(".ak-l"), K = q(".ak-k"), leer = q(".leer");
  let S = null, wahl = 0, map = null, bereit = false, marken = [], gross = false, weg_ = -1, gemalt = "", vor = 0, vorBis = 0;
  const offen = () => document.getElementById("settings").classList.contains("on") && document.getElementById("sp-unterwegs").classList.contains("on") && box.offsetWidth > 0 && !document.hidden;   // auch: Kasten aufgeklappt
  const marke = (art, text, ort, anker) => { const e = document.createElement("div"); e.className = "ak-p " + art; if (text) { const s = document.createElement("span"); s.textContent = text; e.appendChild(s); } e.appendChild(document.createElement("i"));
    const m = new maplibregl.Marker({ element: e, anchor: anker, offset: anker === "bottom" ? [0, 11] : anker === "top" ? [0, -11] : [0, 0] }).setLngLat(ort).addTo(map); marken.push(m); return m; };

  const LEER = () => ({ type: "geojson", data: { type: "FeatureCollection", features: [] } });
  const fs = (typ, liste, p) => ({ type: "FeatureCollection", features: liste.map((c) => ({ type: "Feature", properties: p || {}, geometry: { type: typ, coordinates: c } })) });
  function karte(z) {
    if (map || !window.JLage || !JLage.karteLaden) return;
    map = "lädt";
    JLage.karteLaden().then(() => {
      if (!offen()) { map = null; return; }
      const E = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
      map = new maplibregl.Map({ container: q(".m"), attributionControl: { compact: true }, pixelRatio: Math.min(1.75, window.devicePixelRatio || 1), maxPitch: 65, minZoom: .8, fadeDuration: 150,
        center: z.ort, zoom: 12, style: { version: 8, projection: { type: "globe" }, glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
          sources: { sat: { type: "raster", tiles: [E], tileSize: 256, maxzoom: 19, attribution: "Esri, Maxar, Earthstar Geographics" }, ofm: { type: "vector", url: "https://tiles.openfreemap.org/planet", attribution: "OpenFreeMap © OpenMapTiles © OpenStreetMap" },
            weg: LEER(), alle: LEER(), spur: LEER(), raus: LEER() },
          layers: [{ id: "bg", type: "background", paint: { "background-color": "#0b0713" } }, { id: "sat", type: "raster", source: "sat", paint: { "raster-brightness-max": .8 } },
            { id: "alle", type: "line", source: "alle", layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": "#fff", "line-width": 3.5, "line-opacity": .6 } },
            { id: "wegrand", type: "line", source: "weg", layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": "#0b0713", "line-width": 9, "line-opacity": .7 } },
            { id: "weg", type: "line", source: "weg", layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": ["get", "f"], "line-width": 5 } },
            { id: "spur", type: "circle", source: "spur", paint: { "circle-radius": 3.2, "circle-color": "#fff", "circle-stroke-width": 1, "circle-stroke-color": "rgba(0,0,0,.6)" } },
            { id: "raus", type: "circle", source: "raus", paint: { "circle-radius": 5.5, "circle-color": ["get", "f"], "circle-stroke-width": 1.5, "circle-stroke-color": "#fff" } },
            { id: "orte", type: "symbol", source: "ofm", "source-layer": "place", minzoom: 9, filter: ["in", ["get", "class"], ["literal", ["city", "town", "village", "suburb"]]], layout: { "text-field": ["coalesce", ["get", "name:de"], ["get", "name"]], "text-font": ["Noto Sans Bold"], "text-size": 13 }, paint: { "text-color": "#fff", "text-halo-color": "rgba(0,0,0,.88)", "text-halo-width": 1.5 } },
            { id: "strassen", type: "symbol", source: "ofm", "source-layer": "transportation_name", minzoom: 14, layout: { "symbol-placement": "line", "text-field": ["coalesce", ["get", "name:de"], ["get", "name"]], "text-font": ["Noto Sans Regular"], "text-size": 12 }, paint: { "text-color": "#fff", "text-halo-color": "rgba(0,0,0,.88)", "text-halo-width": 1.5 } }] } });
      // Einen anderen Weg direkt auf der Karte antippen
      map.on("click", (e) => { const { x, y } = e.point, f = map.getLayer("alle") ? map.queryRenderedFeatures([[x - 16, y - 16], [x + 16, y + 16]], { layers: ["alle"] })[0] : null; if (f) { weg_ = f.properties.i; zeig(); } });
      map.once("style.load", () => { bereit = true; gemalt = ""; const i = q(".maplibregl-ctrl-attrib"); if (i) { i.removeAttribute("open"); i.classList.remove("maplibregl-compact-show"); } zeig(); });
    }).catch(() => { map = null; leer.textContent = "Die Karte lädt gerade nicht. Prüf dein Internet."; });
  }
  function weg() { klein(); if (map && map.remove) map.remove(); map = null; bereit = false; marken = []; gemalt = ""; }

  function malen(z, W) {
    if (!bereit) return;
    const k = JSON.stringify([z, S.hier, S.spur, W ? z.wege.indexOf(W) : -1]); if (k === gemalt) return;
    const alt = gemalt && JSON.parse(gemalt), neu = !alt || alt[0].name !== z.name; gemalt = k;
    marken.forEach((m) => m.remove()); marken = [];
    const st = getComputedStyle(document.documentElement), ton = st.getPropertyValue("--ton").trim() || 333, ton2 = st.getPropertyValue("--ton2").trim() || 185, F = [];
    if (W) {
      const z = { weg: W.weg, punkt: W.punkt, ort: S.ziele[wahl].ort };
      // vor dem Sendepunkt türkis, danach rosa
      let i = 0, d = 1e9; z.weg.forEach((p, n) => { const e = Math.hypot((p[0] - z.punkt[0]) * .65, p[1] - z.punkt[1]); if (e <= d) { d = e; i = n; } });
      const rest = z.weg.slice(i + 1), an = z.weg.slice(0, Math.max(1, i));
      if (W.strasse) F.push({ type: "Feature", properties: { f: `hsl(${ton2}, 85%, 62%)` }, geometry: { type: "LineString", coordinates: [...an, z.punkt] } });
      if (W.strasse) F.push({ type: "Feature", properties: { f: `hsl(${ton}, 88%, 72%)` }, geometry: { type: "LineString", coordinates: [z.punkt, ...(rest.length ? rest : [z.ort])] } });
      marke("s", "Hier geht die Nachricht raus", z.punkt, "top");
    }
    map.getSource("weg").setData({ type: "FeatureCollection", features: F });
    map.getSource("alle").setData({ type: "FeatureCollection", features: (z.wege || []).map((w, i) => ({ type: "Feature", properties: { i }, geometry: { type: "LineString", coordinates: w.weg } })).filter((f) => z.wege[f.properties.i] !== W && z.wege[f.properties.i].strasse) }); map.getSource("spur").setData(fs("Point", [...(S.spur || []), ...(W && !W.strasse ? W.weg : [])]));
    map.getSource("raus").setData(fs("Point", (z.gesendet || []).map((g) => g.ort).filter(Boolean), { f: `hsl(${ton}, 88%, 70%)` }));
    marke("z", z.name, z.ort, "bottom"); if (S.hier) marke("h", "", S.hier, "center");
    if (neu) blick(gross ? "ganz" : "punkt", 0);
  }
  /** Blick: "punkt" = letztes Stück mit Sendepunkt, "ganz" = alle Wege, "ich" = dein Standort */
  function blick(was, dauer) {
    const z = S && S.ziele[wahl]; if (!bereit || !z) return; const W = (z.wege || [])[aktiv(z)];
    if (was === "ich") { if (S.hier) map.flyTo({ center: S.hier, zoom: 15.5, duration: dauer }); return; }
    const b = new maplibregl.LngLatBounds(z.ort, z.ort); if (W) b.extend(W.punkt);
    if (was === "ganz") (z.wege || []).forEach((w) => w.weg.forEach((p) => b.extend(p)));
    if (S.hier && S.live && S.live.name === z.name) b.extend(S.hier);
    map.fitBounds(b, { padding: gross ? { top: 150, bottom: 230, left: 60, right: 60 } : { top: 70, bottom: 45, left: 90, right: 90 }, maxZoom: 15, duration: dauer, pitch: map.getPitch(), bearing: map.getBearing() });
  }
  const aktiv = (z) => (weg_ >= 0 && weg_ < (z.wege || []).length ? weg_ : z.jetzt || 0);
  function auf() { if (gross || !bereit) return; gross = true; voll.insertBefore(K, voll.firstChild); voll.classList.add("on"); map.resize(); blick("ganz", 0); zeig(); }
  function klein() { if (!gross) return; gross = false; box.insertBefore(K, box.querySelector(".ak-wg")); voll.classList.remove("on"); if (bereit) { map.jumpTo({ pitch: 0, bearing: 0 }); map.resize(); blick("punkt", 0); } }
  const zurueck = window.jSettingsBack; window.jSettingsBack = () => { if (gross) { klein(); return true; } return zurueck ? zurueck() : false; };
  voll.querySelector(".ak-kopf button").addEventListener("click", klein);
  voll.querySelectorAll(".kn button").forEach((b, i) => b.addEventListener("click", () => { if (!bereit) return; if (i === 3) { const s = map.getPitch() > 20; map.easeTo({ pitch: s ? 0 : 60, bearing: 0, duration: 600 }); b.textContent = s ? "Schräg" : "Von oben"; } else blick(["ganz", "punkt", "ich"][i], 700); }));
  /** Die verschiedenen Wege als Knöpfe, unter der kleinen und in der großen Karte */
  function wegKnoepfe(z) {
    const w = z.wege || [], a = aktiv(z), k = JSON.stringify([z.name, w.map((x) => [x.n, x.dauer]), a]);
    document.querySelectorAll("#ankunft-ed .ak-wg, .ak-voll .ak-wg").forEach((e) => { e.hidden = !w.length; if (e.dataset.k === k) return; e.dataset.k = k;
      e.replaceChildren(...w.map((x, i) => { const s = document.createElement("span"), m = document.createElement("small"); s.className = i === a ? "on" : ""; s.textContent = w.length === 1 ? "Dein Weg" : `Weg ${i + 1}`;
        m.textContent = `${Math.round(x.dauer)} Min. · ${x.km.toFixed(1).replace(".", ",")} km · ${x.n}× gefahren`; s.appendChild(m); s.onclick = () => { weg_ = i; zeig(); }; return s; })); });
  }

  function zeig() {
    if (!S || !S.da) return;
    const l = S.live, Z = S.ziele; L.hidden = !l;
    if (l) { const b = L.querySelector("b"); b.hidden = l.rest == null; b.innerHTML = l.rest == null ? "" : l.rest + "<small>Min.</small>"; L.querySelector("div").textContent = l.rest == null ? l.text : `bis ${l.name}. ${l.text}`; }
    if (l && l.name) { const i = Z.findIndex((z) => z.name === l.name); if (i >= 0 && !zeig.gewaehlt) wahl = i; }
    if (wahl >= Z.length) wahl = 0;
    const w = q(".ak-w"); w.hidden = Z.length < 2; const kn = Z.map((z) => z.name).join("|") + wahl;
    if (w.dataset.k !== kn) { w.dataset.k = kn; w.replaceChildren(...Z.map((z, i) => { const s = document.createElement("span"); s.textContent = z.name; s.className = i === wahl ? "on" : ""; s.onclick = () => { wahl = i; weg_ = -1; zeig.gewaehlt = true; zeig(); }; return s; })); }
    if (Date.now() > vorBis) vor = S.vor;
    q("output").textContent = vor + " Min."; q(".ak-s div").textContent = "So lange vor der Ankunft Bescheid geben";
    const z = Z[wahl]; K.hidden = !z; let t = "";
    if (S.unbekannt.length) t += `„${S.unbekannt.join("“, „")}“ fehlt noch unter Orte → Meine Orte. `;
    if (!z) { q(".ak-i").textContent = t || "Trag unten ein, wer Bescheid bekommt. Dann siehst du hier die Strecke."; weg(); return; }
    if (!map) leer.textContent = "Karte lädt …"; else if (bereit) leer.textContent = "";
    if (!z.fahrten) t += `Den Weg zu ${z.name} kenne ich noch nicht. Fahr ihn zweimal mit dem Rad, dann zeige ich ihn hier und erkenne ihn von selbst. Bis dahin frage ich dich unterwegs.`;
    else {
      t += `${z.fahrten} ${z.fahrten === 1 ? "Radfahrt" : "Radfahrten"} gelernt, sonst brauchst du etwa ${Math.round(z.dauer)} Minuten. `;
      t += z.sicher ? "Fährst du diesen Weg mit dem Rad, merke ich es von selbst. Im Auto schicke ich nichts. " : z.fahrten < 2 ? "Noch eine Fahrt, dann erkenne ich den Weg von selbst. Bis dahin frage ich dich. " : `Hier kommst du auch oft vorbei, wenn du woanders hinfährst (${z.andere}-mal). Deshalb frage ich vorher. `;
      t += "Bist du schneller oder langsamer als sonst, verschiebt sich der Punkt ein Stück.";
    }
    const Wa = (z.wege || [])[aktiv(z)]; if (Wa && !Wa.strasse) t += " Für diesen Weg habe ich noch keine passenden Straßen gefunden, deshalb siehst du nur die einzelnen Punkte. Mit Internet versuche ich es weiter.";
    if (z.daneben != null) t += ` Zuletzt lag sie im Schnitt ${z.daneben < .75 ? "unter eine Minute" : z.daneben < 1.5 ? "etwa eine Minute" : "etwa " + Math.round(z.daneben) + " Minuten"} daneben und rechnet das beim nächsten Mal ein.`;
    q(".ak-z").hidden = !z.fahrten; wegKnoepfe(z);
    voll.querySelector(".ak-kopf div").textContent = l && l.rest != null ? `Noch ${l.rest} Min. bis ${l.name}. ${l.text}` : z.name; voll.querySelectorAll(".kn button")[2].hidden = !S.hier;
    const G = z.gesendet || [], V = q(".ak-v"), vk = JSON.stringify(G); V.hidden = !G.length;
    if (V.dataset.k !== vk) { V.dataset.k = vk; const h = document.createElement("h4"); h.textContent = "Hier hat sie Bescheid gegeben";
      V.replaceChildren(h, ...G.slice(0, 6).map((g) => { const d = document.createElement("div"), a = document.createElement("span"), r = document.createElement("small"); a.textContent = `${g.tag}, ${g.um} Uhr`;
        r.textContent = `angesagt ${g.sagt}${g.da ? ", da " + g.da : ""}${g.korr ? ` · ${g.korr}× korrigiert` : ""}`; d.append(a, r); d.onclick = () => { if (bereit && g.ort) { map.flyTo({ center: g.ort, zoom: 16, duration: 700 }); K.scrollIntoView({ block: "center", behavior: "smooth" }); } }; return d; })); }
    q(".ak-i").textContent = t; karte(z); malen(z, (z.wege || [])[aktiv(z)]);
  }
  const hol = () => { try { const s = JSON.parse(A.ankunftStand() || "{}"); if (s.da) { S = s; zeig(); } } catch (e) {} };
  box.querySelectorAll("button").forEach((b, i) => b.addEventListener("click", () => { if (!S) return; vor = Math.max(2, Math.min(10, vor + (i ? 1 : -1))); vorBis = Date.now() + 1500; q("output").textContent = vor + " Min."; try { A.ankunftVorlauf(vor); } catch (e) {} setTimeout(hol, 350); setTimeout(hol, 1700); }));
  q(".ak-g").addEventListener("click", auf);
  let war = false, n = 0;
  setInterval(() => { const o = offen(); if (!o) { if (war) weg(); war = false; zeig.gewaehlt = false; return; } if (!war || ++n % 5 === 0) hol(); if (!war) { setTimeout(hol, 400); setTimeout(hol, 1500); } war = true; }, 600);
})();

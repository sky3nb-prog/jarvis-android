"""
Musik in Vector: was läuft (Titel, Künstler, Cover, Zeit), Steuerung und dein eigenes Musik-Overlay.

- Liest über die Windows-Medienanzeige (dieselbe wie bei den Lautstärketasten). Deezer wird bevorzugt.
- Das HUD bekommt den Stand als Ereignis "musik" (Seite MUSIK unten in der Leiste).
- Das Mini-Overlay ist ein eigenes kleines Fenster (zweiter Prozess:  PC-Assistent.exe --musik <port>,
  siehe pc_musikwin.py, gezeichnet von pc_musikbild.py). Wie es aussieht und sich verhält, baust du in den Einstellungen → Musik zusammen.
  Die Einstellungen dafür liegen in musik_overlay.json.

Braucht winsdk oder winrt-Windows.Media.Control (+ winrt-Windows.Storage.Streams fürs Cover).
Das große Cover (1000×1000) holt es über die öffentliche Deezer-Suche (api.deezer.com, Titel + Künstler).
"""

import asyncio
import base64
import datetime as _dt
import json
import os
import subprocess
import sys
import threading
import time

from pc_apps import base_dir

FILE = "musik_overlay.json"

# Dein Overlay – alles, was du in den Einstellungen → Musik einstellen kannst
STANDARD = {
    "an": True,
    "vorlage": "pille",          # pille | karte | leiste | cover | text
    # Was angezeigt wird
    "cover": True, "titel": True, "kuenstler": True, "album": False, "app": False,
    "fortschritt": True, "zeit": False, "equalizer": True,
    "knoepfe": "hover",          # hover | immer | nie
    "laufschrift": True,         # langer Titel läuft durch
    "drehen": True,              # Cover dreht sich wie eine Platte
    "welle": True,               # Fortschritt schlängelt sich, solange Musik läuft
    "spielereien": True,         # kleine Bewegungen (Songwechsel, Klick, Reinhüpfen)
    # Aussehen
    "groesse": 100,              # 60..180 %
    "breite": 360,               # px bei 100 %
    "ecken": 100,                # 0..100 % Rundung
    "farbe": "cover",            # cover | lumi | teal | blau | orchidee | violett | magenta
    "hintergrund": "dunkel",     # dunkel | farbe | ohne (nur Schrift)
    "deckkraft": 100,            # 30..100 % fürs ganze Fenster
    "leuchten": True,            # Rand in der Akzentfarbe
    "schrift": "normal",         # normal | fett | schmal
    # Ort
    "ort": "oben-mitte",         # oben-links | oben-mitte | oben-rechts | unten-links | unten-mitte | unten-rechts | frei
    "abstand": 10,               # px vom Bildschirmrand
    "x": None, "y": None,        # bei "frei"
    # Verhalten
    "vordergrund": True,         # immer über allen Fenstern
    "zeigen": "immer",           # immer | spielt | wechsel   (wechsel = nur kurz beim neuen Song)
    "wechsel_sek": 6,
    "pause_ausblenden_sek": 0,   # bei Pause nach X Sekunden ausblenden (0 = nie)
    "vollbild_aus": True,        # ausblenden, wenn ein Spiel/Video im Vollbild läuft
    "deezer_vorne_aus": True,    # ausblenden, wenn Deezer selbst vorne ist
    "nur_bei": "",               # nur zeigen, wenn eins dieser Programme vorne ist (Komma, z. B. eurotrucks2, discord)
    "nie_bei": "",               # nie zeigen, wenn eins dieser Programme vorne ist
    "durchklickbar": False,      # Maus geht durchs Overlay hindurch
    "nur_deezer": False,         # nur Deezer, nicht YouTube & Co.
}

LISTEN = {"vorlage": ("pille", "karte", "leiste", "cover", "text"), "knoepfe": ("hover", "immer", "nie"),
          "farbe": ("cover", "lumi", "teal", "blau", "orchidee", "violett", "magenta"),
          "hintergrund": ("dunkel", "farbe", "ohne"), "schrift": ("normal", "fett", "schmal"),
          "ort": ("oben-links", "oben-mitte", "oben-rechts", "unten-links", "unten-mitte", "unten-rechts", "frei"),
          "zeigen": ("immer", "spielt", "wechsel")}
ZAHLEN = {"groesse": (60, 180), "breite": (200, 700), "ecken": (0, 100), "deckkraft": (30, 100), "abstand": (0, 200),
          "wechsel_sek": (2, 30), "pause_ausblenden_sek": (0, 600)}

STATE = {"ok": True, "leer": True}
COVER = {"src": None, "key": None}
ON_CHANGE = None      # vom HUD gesetzt: f(kind, data) schickt ein Ereignis an alle Seiten
_CFG = None
_lock = threading.Lock()


# ------------------------------------------------------------------ Einstellungen
def cfg() -> dict:
    global _CFG
    if _CFG is None:
        c = dict(STANDARD)
        try:
            with open(os.path.join(base_dir(), FILE), encoding="utf-8") as f:
                c.update(_pruefen(json.load(f)))
        except Exception:
            pass
        _CFG = c
    return dict(_CFG)


def _pruefen(neu: dict) -> dict:
    out = {}
    for k, v in (neu or {}).items():
        if k not in STANDARD:
            continue
        std = STANDARD[k]
        if k in LISTEN:
            if v in LISTEN[k]:
                out[k] = v
        elif k in ZAHLEN:
            try:
                lo, hi = ZAHLEN[k]
                out[k] = max(lo, min(hi, int(float(v))))
            except (TypeError, ValueError):
                pass
        elif k in ("x", "y"):
            out[k] = None if v is None else int(v)
        elif isinstance(std, bool):
            out[k] = bool(v)
        elif isinstance(std, str):
            out[k] = str(v or "")[:200]
    return out


def save_cfg(neu: dict) -> dict:
    global _CFG
    with _lock:
        c = cfg()
        c.update(_pruefen(neu))
        _CFG = c
        try:
            with open(os.path.join(base_dir(), FILE), "w", encoding="utf-8") as f:
                json.dump(c, f, ensure_ascii=False, indent=1)
        except Exception:
            pass
    _melden("musik_cfg", c)
    fenster_pruefen()
    return c


def zuruecksetzen() -> dict:
    global _CFG
    _CFG = dict(STANDARD)
    return save_cfg({})


def _melden(kind, data):
    f = ON_CHANGE
    if f:
        try:
            f(kind, data)
        except Exception:
            pass


# ------------------------------------------------------------------ Windows-Medien
def _module():
    for pre in ("winsdk", "winrt"):
        try:
            mc = __import__(f"{pre}.windows.media.control", fromlist=["x"])
            M = mc.GlobalSystemMediaTransportControlsSessionManager
            try:
                ss = __import__(f"{pre}.windows.storage.streams", fromlist=["x"])
                return M, ss.DataReader, ss.Buffer, ss.InputStreamOptions
            except Exception:
                return M, None, None, None
        except Exception:
            continue
    return None, None, None, None


def _sek(td) -> float:
    try:
        if isinstance(td, _dt.timedelta):
            return td.total_seconds()
        return float(getattr(td, "duration", 0)) / 10_000_000
    except Exception:
        return 0.0


def app_name(app_id: str) -> str:
    a = (app_id or "").lower()
    for key, name in (("deezer", "Deezer"), ("spotify", "Spotify"), ("chrome", "Chrome"), ("msedge", "Edge"),
                      ("firefox", "Firefox"), ("opera", "Opera"), ("vlc", "VLC"), ("zune", "Medienwiedergabe")):
        if key in a:
            return name
    return app_id.split("!")[0].split("\\")[-1].replace(".exe", "") if app_id else ""


class _Leser:
    def __init__(self):
        self.M, self.DR, self.Buf, self.ISO = _module()
        self.loop = asyncio.new_event_loop()
        self.mgr = None
        self.sitzung = None

    async def _wahl(self):
        if self.mgr is None:
            self.mgr = await self.M.request_async()
        alle = list(self.mgr.get_sessions() or [])
        dz = [s for s in alle if "deezer" in str(s.source_app_user_model_id or "").lower()]
        if dz:
            # Spielt eine Deezer-Sitzung? Dann die, sonst die erste
            for s in dz:
                try:
                    if int(s.get_playback_info().playback_status) == 4:
                        return s
                except Exception:
                    pass
            return dz[0]
        if cfg().get("nur_deezer"):
            return None
        return self.mgr.get_current_session()

    async def _cover(self, props):
        ref = getattr(props, "thumbnail", None)
        if ref is None or self.Buf is None:
            return None
        st = await ref.open_read_async()
        n = int(st.size)
        if n <= 0 or n > 15_000_000:
            return None
        buf = self.Buf(n)
        res = await st.read_async(buf, n, self.ISO.READ_AHEAD)
        try:
            return bytes(memoryview(res))
        except Exception:
            r = self.DR.from_buffer(res)
            data = bytearray(res.length)
            r.read_bytes(data)
            return bytes(data)

    async def _runde(self):
        global STATE
        s = await self._wahl()
        self.sitzung = s
        if s is None:
            return {"ok": True, "leer": True}
        p = await s.try_get_media_properties_async()
        info = s.get_playback_info()
        spielt = int(getattr(info, "playback_status", 0) or 0) == 4
        tl = s.get_timeline_properties()
        pos, ende = _sek(tl.position), _sek(tl.end_time)
        try:
            upd = tl.last_updated_time
            if spielt and isinstance(upd, _dt.datetime):
                pos += max(0.0, (_dt.datetime.now(upd.tzinfo or _dt.timezone.utc) - upd).total_seconds())
        except Exception:
            pass
        app_id = str(s.source_app_user_model_id or "")
        titel = str(p.title or "")
        kuenstler = str(p.artist or "") or str(getattr(p, "album_artist", "") or "")
        key = f"{app_id}|{titel}|{kuenstler}"
        if key != COVER["key"]:
            COVER["key"] = key
            src = None
            try:
                b = await self._cover(p)
                if b:
                    src = ("data:image/png;base64," if b[:4] == b"\x89PNG" else "data:image/jpeg;base64,") + base64.b64encode(b).decode()
            except Exception:
                pass
            if _GROSS.get(key):
                src = _GROSS[key]
            elif key not in _GROSS and titel:
                threading.Thread(target=_gross_holen, args=(key, titel, kuenstler), daemon=True).start()
            COVER["src"] = src
            COVER["t"] = time.time()
            _melden("musik_cover", {"src": src, "key": key})
        return {"ok": True, "leer": not titel, "titel": titel, "kuenstler": kuenstler,
                "album": str(getattr(p, "album_title", "") or ""), "app": app_name(app_id), "spielt": spielt,
                "pos": round(min(pos, ende) if ende > 0 else pos, 1), "dauer": round(ende, 1), "key": key}

    async def _schleife(self):
        global STATE
        letzt = None
        leer_n = 0
        while True:
            try:
                st = await self._runde()
            except Exception:
                self.mgr = None
                st = {"ok": True, "leer": True}
            # Beim Songwechsel meldet Windows oft kurz "nichts" – erst nach ~2,5 s wirklich als leer melden
            if st.get("leer") and not STATE.get("leer"):
                leer_n += 1
                if leer_n < 3:
                    await asyncio.sleep(0.8)
                    continue
            else:
                leer_n = 0
            STATE = st
            # Nur melden, wenn sich etwas geändert hat (die Zeit rechnen die Seiten selbst weiter),
            # spätestens aber alle 5 Sekunden, damit die Zeitleiste nicht wegläuft.
            vergleich = {k: v for k, v in st.items() if k != "pos"}
            if vergleich != letzt or time.time() - getattr(self, "_t", 0) > 5:
                letzt = vergleich
                self._t = time.time()
                _melden("musik", st)
            await asyncio.sleep(0.8)

    def start(self):
        if self.M is None:
            global STATE
            STATE = {"ok": False, "leer": True, "fehler": "Medien-Erkennung fehlt (Paket winsdk) – einmal build.bat ausführen."}
            return
        def run():
            asyncio.set_event_loop(self.loop)
            self.loop.run_until_complete(self._schleife())
        threading.Thread(target=run, daemon=True).start()

    def befehl(self, was: str, wert=None):
        if self.M is None:
            return False
        async def go():
            s = self.sitzung
            if s is None:
                return
            if was == "play":
                await s.try_toggle_play_pause_async()
            elif was == "next":
                await s.try_skip_next_async()
            elif was == "prev":
                await s.try_skip_previous_async()
            elif was == "seek":
                await s.try_change_playback_position_async(int(max(0.0, float(wert or 0)) * 10_000_000))
        asyncio.run_coroutine_threadsafe(go(), self.loop)
        return True


LESER = None

# ------------------------------------------------------------------ Großes Cover (Deezer)
# Windows bekommt von Deezer nur ein kleines Vorschaubild. Darum fragen wir bei Deezer selbst nach dem
# Album-Cover in 1000×1000 (öffentliche Suche, ohne Konto/Schlüssel). Klappt das nicht, bleibt das kleine.
_GROSS = {}          # key -> data-URL (oder "" = gibt es nicht)


def _norm(t: str) -> str:
    import re
    t = re.sub(r"\s*[\(\[].*?[\)\]]", "", (t or "").lower())        # (Remastered), [Live] …
    t = re.sub(r"\s+-\s+.*$", "", t)                                 # " - Radio Edit"
    return re.sub(r"[^a-z0-9äöüß]+", "", t)


def _gross_holen(key: str, titel: str, kuenstler: str):
    import urllib.parse
    import urllib.request
    if not titel:
        return
    erster = (kuenstler or "").split(",")[0].split(" feat")[0].split(" & ")[0].strip()
    anfragen = [f'artist:"{erster}" track:"{titel}"', f"{erster} {titel}", titel]
    url = None
    for q in anfragen:
        try:
            u = "https://api.deezer.com/search?" + urllib.parse.urlencode({"q": q, "limit": 5})
            d = json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Vector"}), timeout=6).read())
            for h in d.get("data") or []:
                if _norm(h.get("title")) == _norm(titel) or _norm(h.get("title_short")) == _norm(titel):
                    if not erster or _norm((h.get("artist") or {}).get("name")) in (_norm(erster), _norm(kuenstler)):
                        url = (h.get("album") or {}).get("cover_xl") or (h.get("album") or {}).get("cover_big")
                        break
            if url:
                break
        except Exception:
            continue
    src = ""
    if url:
        try:
            b = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Vector"}), timeout=8).read()
            if len(b) > 2000:
                src = "data:image/jpeg;base64," + base64.b64encode(b).decode()
        except Exception:
            pass
    _GROSS[key] = src
    if len(_GROSS) > 60:
        _GROSS.pop(next(iter(_GROSS)))
    if src and COVER.get("key") == key:      # läuft der Song noch? Dann das große Bild zeigen
        COVER["src"] = src
        _melden("musik_cover", {"src": src, "key": key})


# ------------------------------------------------------------------ Overlay-Fenster (zweiter Prozess)
PROC = {"p": None, "port": 0}


def _fenster_start():
    p = PROC.get("p")
    if p and p.poll() is None:
        return
    if not PROC["port"]:
        return
    me = [sys.executable] if getattr(sys, "frozen", False) else \
        [sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "pc_overlay.py")]
    try:
        PROC["p"] = subprocess.Popen(me + ["--musik", str(PROC["port"])], creationflags=0x08000000)
    except Exception as e:
        print(f"Musik-Overlay startet nicht: {e}")


def _fenster_stop():
    p = PROC.get("p")
    if p and p.poll() is None:
        try:
            p.kill()
        except Exception:
            pass
    PROC["p"] = None


def fenster_pruefen():
    """Overlay an oder aus, je nach Einstellung. Stürzt das Fenster ab, startet der Wächter es neu."""
    if cfg().get("an"):
        _fenster_start()
    else:
        _fenster_stop()


def _waechter():
    while True:
        time.sleep(15)
        try:
            fenster_pruefen()
        except Exception:
            pass


def attach(hud):
    """Vom HUD-Server aufgerufen, sobald er läuft."""
    global LESER, ON_CHANGE
    ON_CHANGE = hud.push
    PROC["port"] = hud.port
    if LESER is None:
        LESER = _Leser()
        LESER.start()
        threading.Thread(target=_waechter, daemon=True).start()
        threading.Timer(4, fenster_pruefen).start()   # nach dem Start von Vector


def befehl(was: str, wert=None) -> bool:
    return bool(LESER and LESER.befehl(was, wert))


def api(name: str, qs: dict):
    if name == "musik":
        return {**STATE, "cfg_t": 0}
    if name == "musik_cover":
        if qs and str(qs.get("kurz", "")) in ("1", "['1']"):   # nur Schlüssel + Länge (das Overlay fragt oft)
            return {"key": COVER.get("key"), "n": len(COVER.get("src") or "")}
        return {"src": COVER.get("src"), "key": COVER.get("key")}
    if name == "musik_cfg":
        return {"cfg": cfg(), "std": STANDARD}
    return None


def action(name: str, body: dict):
    if name == "musik_ctl":
        return {"ok": befehl(str(body.get("was") or ""), body.get("wert"))}
    if name == "musik_cfg":
        if body.get("zurueck"):
            return {"cfg": zuruecksetzen()}
        return {"cfg": save_cfg(body.get("cfg") or {})}
    if name == "musik_deezer":
        try:
            os.startfile("deezer://")
        except Exception:
            return {"ok": False}
        return {"ok": True}
    return None


def stop():
    _fenster_stop()

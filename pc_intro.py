"""
Intro-Song (27.12.): der Song, der zu Vector gehört. Läuft zur 3D-Start-Animation im HUD (pc_web/intro.js), der Drop liegt
genau auf der Zündung. Quellen: eigener Klang (im HUD erzeugt), Deezer-Vorschau (30 s, wird jedes Mal frisch geholt und nicht
gespeichert) oder eigene Datei (22 s, intro_song.wav). Am Handy ausgesucht? Dann übernimmt der PC den Song beim nächsten Start.
"""

import base64
import json
import os
import threading
import time
import urllib.parse
import urllib.request

FELDER = ("an", "laut", "quelle", "id", "titel", "kuenstler", "cover", "grund", "einsatz")
SONG = ("id", "titel", "kuenstler", "cover", "grund", "einsatz")
_lock = threading.Lock()


def _pfad(n):
    import pc_apps
    return os.path.join(pc_apps.base_dir(), n)


def conf() -> dict:
    c = {"an": True, "quelle": "klang", "laut": 55}
    try:
        with open(_pfad("intro.json"), encoding="utf-8") as f:
            d = json.load(f)
        if isinstance(d, dict):
            c.update(d)
    except (OSError, ValueError):
        pass
    return c


def setze(neu: dict, t: float = None) -> dict:
    with _lock:
        c = conf()
        if "quelle" in neu:
            for k in SONG:
                c.pop(k, None)
        for k in FELDER:
            if k in neu:
                c[k] = neu[k]
        c["t"] = int(t or time.time())
        with open(_pfad("intro.json"), "w", encoding="utf-8") as f:
            json.dump(c, f, ensure_ascii=False)
    return stand()


def sperre() -> str:
    h = time.localtime().tm_hour
    if h >= 22 or h < 7:
        return "Nachtruhe"
    try:
        import pc_modi
        if pc_modi.quiet():
            return "ein leiser Modus ist an"
    except Exception:
        pass
    try:
        import pc_musik
        if pc_musik.STATE.get("spielt"):
            return "es läuft schon Musik"
    except Exception:
        pass
    return ""


def stand() -> dict:
    return {**conf(), "sperre": sperre()}


def _json(url: str) -> dict:
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Vector"}), timeout=7) as r:
        return json.load(r)


def suche(q: str, n: int = 12) -> list:
    try:
        d = _json("https://api.deezer.com/search?" + urllib.parse.urlencode({"q": q, "limit": n})).get("data") or []
    except Exception:
        return []
    return [{"id": t.get("id"), "titel": t.get("title_short") or t.get("title") or "", "kuenstler": (t.get("artist") or {}).get("name", ""),
             "cover": (t.get("album") or {}).get("cover_medium", "")} for t in d if t.get("preview")]


def audio() -> bytes:
    c = conf()
    try:
        if c["quelle"] == "datei":
            with open(_pfad("intro_song.wav"), "rb") as f:
                return f.read()
        if c["quelle"] == "deezer":
            u = _json(f"https://api.deezer.com/track/{int(c.get('id') or 0)}").get("preview") or ""
            p = urllib.parse.urlparse(u)
            if p.scheme == "https" and (p.hostname or "").endswith(".dzcdn.net"):
                with urllib.request.urlopen(u, timeout=8) as r:
                    return r.read(4_000_000)
    except Exception as e:
        print("Intro-Song nicht geladen:", e)
    return b""


def datei(b64: str, titel: str, einsatz) -> dict:
    b = base64.b64decode(b64)
    if not 1000 < len(b) < 8_000_000:
        raise ValueError("Größe passt nicht")
    with open(_pfad("intro_song.wav"), "wb") as f:
        f.write(b)
    return setze({"quelle": "datei", "titel": str(titel or "")[:80], "einsatz": float(einsatz or -1)})


def _norm(s: str) -> str:
    return "".join(ch for ch in s.lower() if ch.isalnum())


def waehle() -> dict:
    """Vector sucht sich seinen Song selbst aus."""
    import pc_ai
    c = conf()
    alt = f"{c.get('titel')} – {c.get('kuenstler')}" if c["quelle"] == "deezer" else ""
    sys = ("Du bist VECTOR, ein persönlicher KI-Assistent im Stil eines Hologramms: ruhig, schlau, trocken-witzig, stark. Such dir DEINEN Intro-Song aus, "
           "der beim Hochfahren läuft, während du dich aus fliegenden Panzerplatten zusammensetzt. Er braucht einen klaren Aufbau und einen fetten Drop oder Einsatz. "
           "Echter, bekannter Song, den es auf Deezer gibt. Nenne 4 verschiedene, deinen Favoriten zuerst. "
           'Antworte NUR mit JSON {"songs":[{"titel":"","kuenstler":"","grund":"ein kurzer Satz in Ich-Form, warum das dein Song ist"}]}.')
    try:
        r = json.loads(pc_ai.gemini_generate([{"role": "user", "parts": [{"text": "Such dir einen aus." + (f" Dein bisheriger (nimm einen anderen): {alt}" if alt else "")}]}], sys, max_tokens=600))
    except Exception:
        return {"ok": False, "text": "Ich komme gerade nicht an mein Sprachmodell. Gleich nochmal?"}
    for s in (r.get("songs") or [])[:4]:
        k = _norm(str(s.get("kuenstler", "")))
        for t in suche(f"{s.get('titel', '')} {s.get('kuenstler', '')}", 5):
            a = _norm(t["kuenstler"])
            if a and k and (a in k or k in a):
                setze({**t, "quelle": "deezer", "grund": str(s.get("grund", ""))[:140], "einsatz": -1, "an": True})
                return {"ok": True, "text": f"Mein Intro-Song ist jetzt {t['titel']} von {t['kuenstler']}. {s.get('grund', '')}"}
    return {"ok": False, "text": "Ich hab gerade keinen passenden Song gefunden. Nochmal versuchen?"}


def lokal(ab: float, dauer: float):
    """Rückfall, wenn das HUD-Fenster noch keinen Ton abspielen darf: direkt über Python, mit Ausblenden."""
    b = audio()
    if not b:
        return
    import io
    import numpy as np
    import sounddevice as sd
    import soundfile as sf
    d, sr = sf.read(io.BytesIO(b), dtype="float32", always_2d=True)
    d = d[int(max(0, ab) * sr):int((max(0, ab) + min(12, dauer)) * sr)] * (max(0, min(100, conf().get("laut", 55))) / 100) ** 1.6
    n = min(len(d), int(2.2 * sr))
    if n:
        d[-n:] *= np.linspace(1, 0, n, dtype="float32")[:, None]
        with sd.OutputStream(samplerate=sr, channels=d.shape[1], dtype="float32") as o:
            o.write(d)


def vom_handy():
    """Neuere Auswahl vom Handy übernehmen (eigene Dateien bleiben auf dem Gerät, auf dem du sie ausgesucht hast)."""
    try:
        import pc_handy
        c = (pc_handy.ask("intro", wait=12) or {}).get("intro") or {}
        if c.get("t") and c["t"] > conf().get("t", 0) and c.get("quelle") in ("deezer", "klang"):
            setze({k: c[k] for k in SONG + ("quelle", "an") if k in c}, t=c["t"])
            print("Intro-Song vom Handy übernommen:", c.get("titel") or "eigener Klang")
    except Exception as e:
        print("Intro-Song vom Handy ging nicht:", e)

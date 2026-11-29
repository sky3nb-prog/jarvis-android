"""
Das Logbuch im Programm – am PC wie am Handy.

Es liegt nicht im Programm, sondern wird geholt und zwischengespeichert: Es wächst mit jedem Update
um ein Kapitel, mitgeliefert wäre es nach dem ersten Update schon veraltet. So ist es immer das
aktuelle, und die gespeicherte Fassung lässt sich auch ohne Internet lesen – erst wird sie gezeigt,
dann im Hintergrund aktualisiert. Dieselbe Datei, die auch die Handy-App holt.
"""
from __future__ import annotations

import os
import threading
import time
import urllib.request

from pc_apps import base_dir

URL = "https://raw.githubusercontent.com/sky3nb-prog/jarvis-android/seite/logbuch.html"
DATEI = "logbuch.html"
FRISCH = 6 * 3600          # höchstens alle sechs Stunden nachsehen
_stand = {"geprueft": 0.0, "laeuft": False}


def pfad() -> str:
    return os.path.join(base_dir(), DATEI)


def da() -> bool:
    try:
        return os.path.getsize(pfad()) > 1000
    except Exception:
        return False


def _holen() -> bool:
    try:
        req = urllib.request.Request(URL, headers={"User-Agent": "Vector-PC"})
        with urllib.request.urlopen(req, timeout=30) as r:
            roh = r.read()
        if len(roh) < 1000:
            return False
        alt = b""
        if da():
            with open(pfad(), "rb") as f:
                alt = f.read()
        if roh != alt:
            with open(pfad(), "wb") as f:
                f.write(roh)
            print(f"Logbuch aktualisiert ({len(roh) // 1024} kB).")
        return True
    except Exception as e:
        print(f"Logbuch konnte nicht geholt werden: {e}")
        return False


def auffrischen(warten: bool = False) -> bool:
    """Im Hintergrund nachsehen, ob es eine neuere Fassung gibt. warten=True: jetzt und sofort."""
    if _stand["laeuft"]:
        return da()
    if not warten and time.time() - _stand["geprueft"] < FRISCH and da():
        return True
    _stand["laeuft"] = True

    def lauf():
        try:
            _holen()
            _stand["geprueft"] = time.time()
        finally:
            _stand["laeuft"] = False

    if warten:
        lauf()
        return da()
    threading.Thread(target=lauf, daemon=True, name="logbuch").start()
    return da()


def html() -> bytes:
    """Das Logbuch zum Anzeigen. Fehlt es noch, wird es jetzt geholt."""
    if not da():
        auffrischen(warten=True)
    else:
        auffrischen()
    if da():
        with open(pfad(), "rb") as f:
            return f.read()
    return ("<!doctype html><html lang=de><meta charset=utf-8><title>Logbuch</title>"
            "<body style='background:#05090b;color:#9ec4b7;font-family:Segoe UI,sans-serif;padding:40px'>"
            "<h1 style='color:#6fe3d2'>Logbuch</h1><p>Ich komme gerade nicht an das Logbuch. "
            "Sobald wieder Internet da ist, hole ich es – danach liegt es hier und geht auch offline.</p>"
            "</body></html>").encode("utf-8")


def handle(text: str):
    """„Zeig mir das Logbuch“, „öffne das Logbuch“."""
    import re
    if not re.search(r"\blogbuch\b", text or "", re.I):
        return None
    if not re.search(r"\b(zeig|öffne|offne|auf|lies|hol|hole|mach)\w*\b", text or "", re.I):
        return None
    return oeffnen()


ADRESSE = None   # vom Programm gesetzt: () -> Adresse der Logbuch-Seite im HUD-Server


def oeffnen() -> str:
    try:
        import webbrowser
        url = ADRESSE() if ADRESSE else ""
        if not url:
            return "Das HUD läuft gerade nicht, darum kann ich das Logbuch nicht öffnen."
        auffrischen()
        webbrowser.open(url)
        return "Das Logbuch ist offen."
    except Exception as e:
        return f"Das Logbuch ging nicht auf ({e})."

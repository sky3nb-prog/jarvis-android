"""
Zwei Tastenkürzel, damit er nicht nur aufs Weckwort hört.

  GESPRÄCH (einmal drücken)   – er ist an, du redest, danach geht es weiter wie nach dem Weckwort.
  SAGEN (gedrückt halten)     – solange die Taste unten ist, nimmt er auf. Loslassen = fertig. Er führt
                                es still im Hintergrund aus und sagt nichts dazu. Nur wenn etwas schiefgeht,
                                meldet er sich.

Umgesetzt mit GetAsyncKeyState aus ctypes, also ohne zusätzliche Bibliothek und ohne Administrator.
Der Haken daran, und das muss man wissen: die Taste wird nicht abgefangen. Stellst du Strg+W ein, schließt
Strg+W weiterhin den Browser-Tab UND weckt ihn. Darum sind die Vorgaben Kombinationen, die kaum ein
Programm belegt.
"""
from __future__ import annotations

import ctypes
import threading
import time

GESPRAECH = threading.Event()   # einmal gedrückt: Unterhaltung starten
PTT = threading.Event()         # gedrückt gehalten: er nimmt auf

STANDARD_GESPRAECH = "ctrl+alt+v"
STANDARD_SAGEN = "ctrl+alt+space"

# Tastennamen -> Windows-Tastencode
VK = {
    "ctrl": 0x11, "strg": 0x11, "control": 0x11, "shift": 0x10, "umschalt": 0x10,
    "alt": 0x12, "win": 0x5B, "windows": 0x5B, "space": 0x20, "leer": 0x20, "leertaste": 0x20,
    "tab": 0x09, "enter": 0x0D, "esc": 0x1B, "backspace": 0x08, "entf": 0x2E, "einfg": 0x2D,
    "pos1": 0x24, "ende": 0x23, "bild_auf": 0x21, "bild_ab": 0x22,
    "links": 0x25, "oben": 0x26, "rechts": 0x27, "unten": 0x28,
    "ö": 0xC0, "ä": 0xDE, "ü": 0xBA, "ß": 0xDB, "+": 0xBB, "#": 0xBF, "-": 0xBD, ",": 0xBC, ".": 0xBE,
}
for _i in range(1, 25):
    VK[f"f{_i}"] = 0x6F + _i
for _c in "abcdefghijklmnopqrstuvwxyz0123456789":
    VK[_c] = ord(_c.upper())

_an = False
_combo_g: list[int] = []
_combo_p: list[int] = []
_fehler = ""


def parse(s: str) -> list[int]:
    """"ctrl+alt+v" -> [0x11, 0x12, 0x56]. Unbekannte Namen fallen weg."""
    raus = []
    for teil in str(s or "").lower().replace(" ", "").split("+"):
        if not teil:
            continue
        k = VK.get(teil)
        if k is None:
            return []
        if k not in raus:
            raus.append(k)
    return raus


def text(combo: list[int]) -> str:
    rueck = {}
    for name, k in VK.items():
        rueck.setdefault(k, name)
    return "+".join(rueck.get(k, "?") for k in combo)


def _unten(combo: list[int]) -> bool:
    if not combo:
        return False
    try:
        g = ctypes.windll.user32.GetAsyncKeyState
    except Exception:
        return False
    return all(g(k) & 0x8000 for k in combo)


def _lauf():
    war_g = False
    war_p = False
    while _an:
        try:
            g = _unten(_combo_g)
            p = _unten(_combo_p)
            if g and not war_g:
                GESPRAECH.set()
            war_g = g
            # Beim Halten zählt die Flanke: gedrückt -> aufnehmen, losgelassen -> fertig.
            if p and not war_p:
                PTT.set()
            elif war_p and not p:
                PTT.clear()
            war_p = p
        except Exception:
            pass
        time.sleep(0.03)      # 33-mal pro Sekunde: schnell genug fürs Loslassen, unmessbar für die CPU


def start(gespraech: str = "", sagen: str = "") -> str:
    """
    Tastenkürzel setzen und überwachen. Gibt eine Meldung zurück, wenn etwas nicht geht (sonst "").
    Erneuter Aufruf stellt einfach um – der Faden läuft weiter.
    """
    global _an, _combo_g, _combo_p, _fehler
    g = parse(gespraech or STANDARD_GESPRAECH)
    p = parse(sagen or STANDARD_SAGEN)
    schlecht = []
    if not g:
        schlecht.append(f"„{gespraech}“")
    if not p:
        schlecht.append(f"„{sagen}“")
    _combo_g, _combo_p = g, p
    if not hasattr(ctypes, "windll"):
        _fehler = "Tastenkürzel gehen nur unter Windows."
        return _fehler
    if not _an:
        _an = True
        threading.Thread(target=_lauf, daemon=True, name="hotkey").start()
    _fehler = f"Diese Tastenkombination kenne ich nicht: {', '.join(schlecht)}" if schlecht else ""
    return _fehler


def stop():
    global _an
    _an = False


def status() -> dict:
    return {"an": _an, "gespraech": text(_combo_g), "sagen": text(_combo_p), "fehler": _fehler}

"""
Eure gemeinsame Geschichte – der Teil, der aus einem Assistenten einen Freund macht.
Gegenstück am Handy: Verlauf.kt, gleiche Felder, gleiche Regeln.

Warum das nötig war: Im Gedächtnis standen bisher nur Fakten ("mag Döner", "Schwester heißt Lisa").
Fakten machen keinen Freund. Ein Freund weiß, was PASSIERT ist, fragt hinterher nach, wie es
ausgegangen ist, und hat eine eigene Meinung, die morgen noch dieselbe ist. Die drei Dinge liegen hier:

  erlebt   – datierte Momente ("Bio-Arbeit verhauen", "Scania gekauft"), keine Eigenschaften
  offen    – Momente, deren Ausgang noch fehlt. Er fragt von selbst nach. Einmal.
  haltung  – was ER selbst von etwas hält. Einmal gebildet, bleibt es.

Und genauso wichtig: Es kommt nicht alles in jede Anfrage. Dreihundert Erinnerungen gleichzeitig
heißt, dass keine davon auffällt. Hier wird ausgewählt, was zum gerade Gesagten passt.
"""
from __future__ import annotations

import json
import os
import re
import threading
import time

from pc_apps import base_dir

FILE = "verlauf.json"
MAX = 400
_LOCK = threading.Lock()


def path() -> str:
    return os.path.join(base_dir(), FILE)


def _load() -> list:
    try:
        with open(path(), encoding="utf-8") as f:
            d = json.load(f)
        return [x for x in d if isinstance(x, dict)] if isinstance(d, list) else []
    except Exception:
        return []


def _save(liste: list):
    try:
        liste = sorted(liste, key=lambda o: o.get("t", 0))[-MAX:]
        with open(path(), "w", encoding="utf-8") as f:
            json.dump(liste, f, ensure_ascii=False, indent=2)
    except Exception as e:
        print(f"Verlauf konnte nicht gespeichert werden: {e}")


def _clean(t) -> str:
    return " ".join(str(t or "").strip().strip(" ,.!?").split())


def _b36(n: int) -> str:
    z = ""
    while n:
        z = "0123456789abcdefghijklmnopqrstuvwxyz"[n % 36] + z
        n //= 36
    return z or "0"


def _id(p: str, liste: list) -> str:
    """Kurze Kennung, die er aussprechen und zurückgeben kann. WICHTIG: aus der Sekunde allein darf
    sie nicht kommen – wer drei Momente in derselben Sekunde merkt, bekommt sonst dreimal dieselbe
    Kennung, und dann schließt er den falschen Faden."""
    da = {o.get("id") for o in liste}
    grund = p + _b36(int(time.time()) % 100000)
    for i in range(400):
        k = grund if i == 0 else grund + _b36(i)
        if k not in da:
            return k
    return grund + _b36(int(time.time() * 1000) % 1296)


# --- Schreiben ------------------------------------------------------------------------------
def merken(text: str, art: str = "", nachfragen_in: int = 0) -> str:
    """Einen Moment merken. nachfragen_in > 0: der Ausgang fehlt, in so vielen Tagen darf er fragen."""
    t = _clean(text)
    if len(t) < 3:
        return ""
    with _LOCK:
        liste = _load()
        for o in liste:
            if o.get("text", "").lower() == t.lower():
                o["t"] = int(time.time())
                _save(liste)
                return o.get("id", "")
        o = {"id": _id("m", liste), "t": int(time.time()), "text": t, "art": _clean(art)}
        if nachfragen_in > 0:
            o["offen"] = True
            o["faellig"] = int(time.time()) + min(nachfragen_in, 60) * 86400
        liste.append(o)
        _save(liste)
        return o["id"]


def haltung(thema: str, meinung: str) -> None:
    """Eine eigene Haltung festlegen. Die bleibt – darum überschreiben, nicht anhäufen."""
    th, me = _clean(thema), _clean(meinung)
    if len(th) < 2 or len(me) < 2:
        return
    with _LOCK:
        liste = _load()
        for o in liste:
            if o.get("art") == "haltung" and o.get("thema", "").lower() == th.lower():
                o["text"] = me
                o["t"] = int(time.time())
                _save(liste)
                return
        liste.append({"id": _id("h", liste), "t": int(time.time()), "art": "haltung", "thema": th, "text": me})
        _save(liste)


def schliessen(kennung: str, wie: str = "") -> bool:
    """Nachgefragt und Antwort bekommen: Faden zu, der Ausgang wird Teil der Geschichte."""
    k = _clean(kennung)
    with _LOCK:
        liste = _load()
        for o in liste:
            if o.get("id") == k:
                o.pop("offen", None)
                o.pop("faellig", None)
                w = _clean(wie)
                if len(w) > 2:
                    o["text"] = o.get("text", "") + " – " + w
                _save(liste)
                return True
    return False


def vergessen(suche: str) -> int:
    s = _clean(suche).lower()
    if len(s) < 3:
        return 0
    with _LOCK:
        liste = _load()
        bleibt = [o for o in liste if s not in o.get("text", "").lower() and s not in o.get("thema", "").lower()]
        weg = len(liste) - len(bleibt)
        if weg:
            _save(bleibt)
        return weg


def _angeboten(ids: list):
    """Ein Faden wurde ihm vorgelegt. Nach achtmal ohne Antwort ist er erledigt – sonst wird aus
    Interesse Nachbohren."""
    if not ids:
        return
    with _LOCK:
        liste = _load()
        dran = False
        for o in liste:
            if o.get("id") not in ids:
                continue
            o["gefragt"] = o.get("gefragt", 0) + 1
            if o["gefragt"] >= 8:
                o.pop("offen", None)
                o.pop("faellig", None)
            dran = True
        if dran:
            _save(liste)


# --- Lesen ----------------------------------------------------------------------------------
def _worte(s: str) -> set:
    s = str(s or "").lower().replace("ä", "a").replace("ö", "o").replace("ü", "u").replace("ß", "ss")
    return {w for w in re.split(r"[^a-z0-9]+", s) if len(w) >= 4}


def wann(ts: int) -> str:
    d = int((time.time() - (ts or 0)) // 86400)
    if d <= 0:
        return "heute"
    if d == 1:
        return "gestern"
    if d < 7:
        return f"vor {d} Tagen"
    if d < 14:
        return "letzte Woche"
    if d < 60:
        return f"vor {d // 7} Wochen"
    return f"vor {d // 30} Monaten"


def passend(frage: str, n: int = 6) -> list:
    """Die Momente, die zum gerade Gesagten passen. Die zwei neuesten sind immer dabei."""
    momente = [o for o in _load() if o.get("art") != "haltung"]
    if not momente:
        return []
    f = _worte(frage)
    momente.sort(key=lambda o: o.get("t", 0))
    neueste = momente[-2:]
    jetzt = time.time()

    def punkte(o):
        gemeinsam = len(_worte(o.get("text", "") + " " + o.get("art", "")) & f)
        tage = int((jetzt - o.get("t", 0)) // 86400)
        return gemeinsam * 4.0 + max(0, min(14, 14 - tage)) / 3.0 + (2.0 if o.get("offen") else 0.0)

    raus, gesehen = [], set()
    for o in neueste + sorted(momente, key=punkte, reverse=True):
        if o.get("id") in gesehen:
            continue
        if punkte(o) <= 0 and o not in neueste:
            continue
        gesehen.add(o.get("id"))
        raus.append(o)
        if len(raus) >= n:
            break
    return sorted(raus, key=lambda o: o.get("t", 0))


def offene() -> list:
    """Fäden, bei denen der Ausgang fehlt und die Wartezeit um ist. Nach einem Monat erledigt."""
    jetzt = time.time()
    o = [x for x in _load()
         if x.get("offen") and x.get("faellig", 0) <= jetzt and jetzt - x.get("t", 0) < 30 * 86400]
    return sorted(o, key=lambda x: x.get("faellig", 0))


def haltungen(frage: str, n: int = 4) -> list:
    f = _worte(frage)
    h = [o for o in _load() if o.get("art") == "haltung"]
    return [o for o in h if _worte(o.get("thema", "") + " " + o.get("text", "")) & f][:n]


def block(frage: str = "") -> str:
    """Was davon in den Systemtext gehört – ausgewählt, nicht alles."""
    out = []
    m = passend(frage)
    if m:
        out.append("\nEURE GESCHICHTE")
        out.append("Das habt ihr zusammen erlebt. Du redest darüber wie einer, der dabei war: beiläufig, ohne "
                   "Aufzählen, ohne vorzuführen, dass du es weißt. Nur wenn es gerade passt.")
        out += [f"- {wann(o.get('t', 0))}: {o.get('text', '')}" for o in m]
    o = offene()
    if o:
        zeigen = o[:3]
        out.append("\nOFFENE FÄDEN")
        out.append("Da fehlt dir noch, wie es ausgegangen ist. Passt der Moment, frag GENAU EINEN davon kurz "
                   "nach – nicht mehr als einen, und nicht, wenn er gerade erkennbar etwas anderes will oder "
                   "es ihm schlecht geht.")
        out += [f"- [{x.get('id')}] {x.get('text', '')} (seit {wann(x.get('t', 0))})" for x in zeigen]
        out.append("Antwortet er darauf, schließ den Faden mit der Aktion faden_zu. Weicht er aus, lass es "
                   "und frag nicht nochmal.")
        _angeboten([x.get("id") for x in zeigen])
    h = haltungen(frage)
    if h:
        out.append("\nDAS HÄLTST DU DAVON")
        out.append("Deine eigene Meinung, von früher. Du bleibst dabei – es sei denn, er überzeugt dich mit "
                   "einem Argument.")
        out += [f"- {x.get('thema', '')}: {x.get('text', '')}" for x in h]
    return "\n".join(out)


def liste() -> list:
    """Für die Einstellungen: alles zum Ansehen und Löschen, das Neueste zuerst."""
    return [{"id": o.get("id"), "wann": wann(o.get("t", 0)), "art": o.get("art", ""),
             "thema": o.get("thema", ""), "text": o.get("text", ""), "offen": bool(o.get("offen"))}
            for o in sorted(_load(), key=lambda x: x.get("t", 0), reverse=True)]

"""
Marker für den Langzeittest – am PC.

Geht etwas schief, sagt man "Lumi, Marker" (oder "Marker: er hat Discord nicht geöffnet"),
und er schreibt auf, was gerade los war: Zeit, Version, Modus, die letzten Sätze, die Hörwerte,
der letzte Fehler, das laufende Spiel. Eine Zeile je Eintrag in marker.jsonl.

Die Marker vom Handy kommen über die Kopplung hier mit an, damit am Ende alles an einer Stelle
liegt. "Marker schicken" macht daraus einen lesbaren Bericht zum Weitergeben.
"""
from __future__ import annotations

import json
import os
import re
import time

from pc_apps import base_dir

DATEI = "marker.jsonl"
BERICHT = "Lumi-Marker.md"
MAX_ZEILEN = 4000

AUSLOESER = re.compile(
    r"^(?:(?:lumi|vector)[,.!\s]+)?(?:marker|markier(?:e|en)?(?:\s+das|\s+mal)?|merk dir den fehler|"
    r"fehler merken|das war (?:falsch|nicht richtig))\b[:,.!\s]*", re.I)

BEFEHL = re.compile(r"^(?:mach|stell|öffne|starte|spiel|schick|ruf|zeig|sag|lies|such|geh|komm|"
                    r"hör|setz|schalt|nimm|wie |was |wann |wo |warum |wer )", re.I)

_saetze: list[dict] = []
_fehler = {"text": "", "t": 0.0}
_wartet = 0.0


def pfad() -> str:
    return os.path.join(base_dir(), DATEI)


def satz(wer: str, text: str) -> None:
    """Die letzten Sätze mitführen, damit im Marker steht, worum es ging."""
    if not text:
        return
    _saetze.append({"t": time.time(), "wer": wer, "text": str(text)[:500]})
    del _saetze[:-12]


def fehler(text: str) -> None:
    if text:
        _fehler["text"] = str(text)[:400]
        _fehler["t"] = time.time()


def passt(text: str) -> str | None:
    """Marker-Befehl? Gibt den Rest des Satzes zurück (kann leer sein), sonst None."""
    t = (text or "").strip()
    m = AUSLOESER.match(t)
    if not m:
        return None
    return t[m.end():].strip()


def _umstaende() -> dict:
    u = {}
    try:
        import pc_modi
        u["modus"] = pc_modi.current() or "keiner"
    except Exception:
        pass
    try:
        import pc_overlay
        u["version"] = pc_overlay.VERSION
    except Exception:
        pass
    try:
        import pc_ets2
        if pc_ets2.STATE.get("aktiv"):
            u["ets2"] = "läuft"
    except Exception:
        pass
    try:
        import pc_gaming
        _, titel = pc_gaming._foreground()
        if titel:
            u["fenster_vorne"] = titel[:120]
    except Exception:
        pass
    try:
        import pc_assistent
        u["hoeren"] = pc_assistent.pegel_bericht()
    except Exception:
        pass
    try:
        import pc_koennen
        if pc_koennen.LETZTE:
            u["zuletzt_ausgefuehrt"] = list(pc_koennen.LETZTE)[-5:]
    except Exception:
        pass
    return u


def _schreiben(o: dict) -> None:
    try:
        with open(pfad(), "a", encoding="utf-8") as f:
            f.write(json.dumps(o, ensure_ascii=False) + "\n")
        zeilen = [z for z in open(pfad(), encoding="utf-8").read().splitlines() if z.strip()]
        if len(zeilen) > MAX_ZEILEN:
            open(pfad(), "w", encoding="utf-8").write("\n".join(zeilen[-MAX_ZEILEN:]) + "\n")
    except Exception:
        pass


def anzahl() -> int:
    try:
        return sum(1 for z in open(pfad(), encoding="utf-8") if z.strip())
    except Exception:
        return 0


def setzen(was: str = "") -> str:
    global _wartet
    jetzt = time.time()
    o = {
        "t": int(jetzt * 1000),
        "zeit": time.strftime("%Y-%m-%d %H:%M:%S", time.localtime(jetzt)),
        "wo": "PC",
        "was": was,
        "umstaende": _umstaende(),
        "gespraech": list(_saetze),
    }
    if _fehler["text"] and jetzt - _fehler["t"] < 600:
        o["letzter_fehler"] = {"text": _fehler["text"], "vor_sekunden": int(jetzt - _fehler["t"])}
    _schreiben(o)
    n = anzahl()
    if not was:
        _wartet = jetzt + 180
        return f"Marker {n} gesetzt, Sir. Ich habe festgehalten, was gerade lief. Was hätte ich stattdessen tun sollen?"
    return f"Marker {n} gesetzt: {was}"


def nachtragen(text: str) -> bool:
    """Der Satz direkt nach einem Marker ohne Beschreibung gehört noch dazu."""
    global _wartet
    if not _wartet or time.time() > _wartet:
        _wartet = 0.0
        return False
    if not text or BEFEHL.match(text.strip()):
        _wartet = 0.0
        return False
    _wartet = 0.0
    try:
        zeilen = [z for z in open(pfad(), encoding="utf-8").read().splitlines() if z.strip()]
        if not zeilen:
            return False
        o = json.loads(zeilen[-1])
        if o.get("was"):
            return False
        o["was"] = text.strip()
        zeilen[-1] = json.dumps(o, ensure_ascii=False)
        open(pfad(), "w", encoding="utf-8").write("\n".join(zeilen) + "\n")
        return True
    except Exception:
        return False


def vom_handy(eintrag: dict) -> None:
    """Ein Marker, den das Handy gesetzt hat – kommt hier mit in dieselbe Datei."""
    try:
        o = dict(eintrag)
        o.setdefault("wo", "Handy")
        _schreiben(o)
    except Exception:
        pass


def alle() -> list[dict]:
    raus = []
    try:
        for z in open(pfad(), encoding="utf-8"):
            if z.strip():
                try:
                    raus.append(json.loads(z))
                except Exception:
                    pass
    except Exception:
        pass
    raus.sort(key=lambda o: o.get("t", 0))
    return raus


def bericht() -> str:
    a = alle()
    teile = ["# Lumi – Marker aus dem Langzeittest\n"]
    kopf = f"Einträge: {len(a)}"
    if a:
        kopf += f" · von {a[0].get('zeit','?')} bis {a[-1].get('zeit','?')}"
        vom = {}
        for o in a:
            vom[o.get("wo", "?")] = vom.get(o.get("wo", "?"), 0) + 1
        kopf += " · " + ", ".join(f"{k}: {v}" for k, v in sorted(vom.items()))
    teile.append(kopf + "\n")
    for i, o in enumerate(a, 1):
        teile.append(f"## {i}. {o.get('zeit','?')} · {o.get('wo','?')}\n")
        was = o.get("was") or ""
        teile.append(f"**Was schiefging:** {was if was else '_(nichts dazugesagt)_'}\n")
        u = o.get("umstaende") or {}
        if u:
            teile.append("**Umstände:** " + ", ".join(f"{k} {v}" for k, v in u.items()) + "\n")
        g = o.get("gespraech") or []
        if g:
            teile.append("**Kurz davor:**")
            for z in g:
                wer = "Du" if z.get("wer") == "du" else "Lumi"
                teile.append(f"- {wer}: {z.get('text','')}")
            teile.append("")
        lf = o.get("letzter_fehler")
        if lf:
            teile.append(f"**Letzter Fehler:** {lf.get('text','')}\n")
        h = o.get("hoeren")
        if h:
            teile.append(f"**Hören:** {json.dumps(h, ensure_ascii=False)[:600]}\n")
        teile.append("---\n")
    return "\n".join(teile)


def schreiben_bericht() -> str:
    p = os.path.join(base_dir(), BERICHT)
    open(p, "w", encoding="utf-8").write(bericht())
    return p


def handle(text: str) -> str | None:
    """Im Befehlsweg: Marker setzen, zeigen, schicken."""
    rest = passt(text)
    if rest is None:
        if nachtragen(text):
            return "Notiert, Sir. Steht beim letzten Marker."
        return None
    low = rest.lower()
    if low.startswith(("schick", "export", "gib mir", "bericht")):
        if not anzahl():
            return "Es gibt noch keine Marker."
        p = schreiben_bericht()
        try:
            os.startfile(p)   # type: ignore[attr-defined]
        except Exception:
            pass
        return f"{anzahl()} Marker – der Bericht liegt in {p}."
    if low.startswith(("zeig", "liste", "wie viele")):
        return f"Bisher {anzahl()} Marker. Sag „Marker schicken“, dann lege ich dir den Bericht hin."
    if low.startswith(("lösch", "leer", "weg")):
        n = anzahl()
        try:
            os.remove(pfad())
        except Exception:
            pass
        return f"{n} Marker gelöscht."
    return setzen(rest)

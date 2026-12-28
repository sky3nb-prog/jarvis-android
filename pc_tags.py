"""
Zugriff auf die Samsung SmartTags am PC – der Grundstein, noch ohne Funktion obendrauf.

Angemeldet ist nur das Handy (App: Einstellungen → PC & Fernzugriff → SmartTags); der PC fragt es über die Kopplung.
So liegt keine Samsung-Anmeldung auf dem PC. Standorte werden nicht gespeichert und nicht ins Protokoll geschrieben.

alle() -> {"ok": bool, "text": str, "tags": [{"id", "name", "akku"?, "lat"?, "lon"?, "genau"?, "t"? (ms), "zu"?, "fehler"?}]}
Dauert ein paar Sekunden: nicht im Oberflächen-Thread aufrufen.
"""
import json
import time


def alle(max_alt: float = 60) -> dict:
    """Alle Tags mit letztem Standort. max_alt: so alt (Sekunden) darf der Stand vom Handy höchstens sein."""
    import pc_handy
    if not pc_handy.paired():
        return {"ok": False, "text": "Dein Handy ist nicht gekoppelt.", "tags": []}
    r = pc_handy.ask("ctl", wait=40, what="tags_get", max_alt=int(max_alt * 1000))
    if r is None:
        return {"ok": False, "text": pc_handy.not_reached(), "tags": []}
    try:
        d = json.loads(r.get("text") or "")
        return {"ok": bool(d.get("ok")), "text": str(d.get("text") or ""), "tags": [t for t in d.get("tags") or [] if isinstance(t, dict)]}
    except (ValueError, AttributeError):   # ältere App kennt „tags_get“ noch nicht
        return {"ok": False, "text": "Die App am Handy kennt die SmartTags noch nicht – bitte erst updaten.", "tags": []}


def uebersicht() -> dict:
    """Für den Prüfen-Knopf in den Einstellungen."""
    d = alle(0)
    if not d["ok"] or not d["tags"]:
        return {"ok": d["ok"], "text": d["text"]}
    teile = []
    for t in d["tags"]:
        if t.get("fehler"):
            s = "gerade nicht lesbar"
        elif t.get("t"):
            s = time.strftime("zuletzt gesehen %d.%m. %H:%M", time.localtime(t["t"] / 1000))
        else:
            s = "Standort verschlüsselt" if t.get("zu") else "noch kein Standort"
        teile.append(f"{t.get('name') or 'SmartTag'} ({s}" + (f", Akku etwa {t['akku']} %)" if t.get("akku") is not None else ")"))
    return {"ok": True, "text": "✓ " + " · ".join(teile)}

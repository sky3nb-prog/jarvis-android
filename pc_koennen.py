"""
Beibringen und Lückenbuch – der Teil, der ihn mit der Zeit wirklich mehr können lässt.

Vorher ehrlich die Grenze: Er kann sich keine neuen Fähigkeiten selbst schreiben. Gibt es zwischen ihm
und einer Sache keine Schnittstelle, hilft kein Nachfragen. Was aber geht, und zwar richtig gut:

  BEIBRINGEN   "Wenn ich sage Arbeitsmodus, dann öffne Discord, mach VS Code auf und spiel Lofi."
               Wird einmal in Einzelschritte zerlegt und als eigene Regel abgelegt. Ab dann ist das
               ein Befehl wie jeder andere – ohne KI dazwischen, also sofort und immer gleich.

  MERKEN       "Merk dir das als Zockmodus." Nimmt die Schritte, die er GERADE ausgeführt hat, und
               speichert sie unter dem Namen. Das ist der Jarvis-Moment: einmal vormachen genügt.

  LÜCKENBUCH   Jede Bitte, die er nicht erfüllen konnte, wird notiert. Beim dritten Mal sagt er es von
               selbst: "Das haben Sie mich jetzt dreimal gefragt. Von mir aus kann ich es nicht –
               zeigen Sie mir einmal, was ich dafür tun soll, dann merke ich es mir." Das ist das
               "wenn ich ganz oft frage, bringt er sich das bei", nur mit ihm als dem Teil, der die
               eine fehlende Information liefert.

Alles nachlesbar und löschbar: "was hast du gelernt", "vergiss den Arbeitsmodus".
"""
from __future__ import annotations

import json
import os
import re
import threading
import time

from pc_apps import base_dir

FILE = "koennen.json"
_LOCK = threading.Lock()
AB_WANN = 3          # so oft muss eine Lücke kommen, bis er sie anspricht
MAX_REGELN = 200
MAX_LUECKEN = 60

# Die letzten Aktionen, die wirklich ausgeführt wurden – für "merk dir das als …"
LETZTE: list = []


def _path() -> str:
    return os.path.join(base_dir(), FILE)


def _load() -> dict:
    try:
        with open(_path(), encoding="utf-8") as f:
            d = json.load(f)
        if isinstance(d.get("regeln"), list) and isinstance(d.get("luecken"), list):
            return d
    except Exception:
        pass
    return {"regeln": [], "luecken": []}


def _save(d: dict):
    try:
        d["regeln"] = d["regeln"][-MAX_REGELN:]
        d["luecken"] = d["luecken"][-MAX_LUECKEN:]
        with open(_path(), "w", encoding="utf-8") as f:
            json.dump(d, f, ensure_ascii=False, indent=2)
    except Exception as e:
        print(f"Gelerntes konnte nicht gespeichert werden: {e}")


def _norm(t: str) -> str:
    t = str(t or "").lower().strip(" .!?,")
    t = t.replace("ä", "a").replace("ö", "o").replace("ü", "u").replace("ß", "ss")
    t = re.sub(r"\b(bitte|mal|doch|kurz|jetzt|dann)\b", " ", t)
    return re.sub(r"[^a-z0-9 ]", " ", t).strip()
    

def _worte(t: str) -> set:
    return {w for w in _norm(t).split() if len(w) >= 3}


# --- Nachsehen, ob er es schon gelernt hat ------------------------------------------------------
def passt(text: str):
    """
    Gibt die Aktionen einer gelernten Regel zurück, wenn der Satz dazu passt – sonst None.
    Streng genug, dass nicht jeder halbwegs ähnliche Satz eine Regel auslöst: entweder genau so
    gesagt wie beim Beibringen, oder alle bedeutungstragenden Wörter des Auslösers kommen vor.
    """
    n = _norm(text)
    if not n:
        return None
    with _LOCK:
        d = _load()
    for r in d["regeln"]:
        for w in r.get("wenn") or []:
            wn = _norm(w)
            if not wn:
                continue
            if n == wn or n.startswith(wn + " ") or n.endswith(" " + wn):
                return r
            ww = _worte(w)
            if ww and ww <= _worte(text):
                return r
    return None


def treffer_merken(rid: str):
    with _LOCK:
        d = _load()
        for r in d["regeln"]:
            if r.get("id") == rid:
                r["mal"] = int(r.get("mal") or 0) + 1
                r["zuletzt"] = int(time.time())
        _save(d)


# --- Beibringen ----------------------------------------------------------------------------------
SATZ = re.compile(
    r"(?:^|\b)(?:wenn ich (?:sage|sag)|immer wenn ich (?:sage|sag)|bei)\s+[\"„']?(?P<wenn>.{2,60}?)[\"“']?"
    r"\s*[,.]?\s*(?:dann|sollst du|mach|machst du|tu)\s+(?P<dann>.{3,300})$", re.I)
MERKE = re.compile(r"^(?:merk(?:e)? (?:dir )?das als|nenn(?:e)? das|das war(?: der)?)\s+[\"„']?(?P<name>.{2,40}?)[\"“']?$", re.I)


def ist_beibringen(text: str) -> bool:
    return bool(SATZ.search(text or "")) or bool(MERKE.match((text or "").strip(" .!?")))


def _in_aktionen(wunsch: str) -> list:
    """Einen Wunsch in Einzelschritte übersetzen – einmal, beim Beibringen, nicht bei jeder Nutzung."""
    import pc_ai
    import pc_steuerung
    hilfe = pc_steuerung.system_prompt("")
    roh = pc_ai.gemini_generate(
        [{"role": "user", "parts": [{"text": wunsch}]}],
        "Der Nutzer bringt dir einen eigenen Befehl bei. Übersetze NUR, was er getan haben will, in die "
        "Aktionsliste unten. Keine say-Aktion, keine Erklärung, keine Rückfrage – nur die Schritte, in der "
        "Reihenfolge. Antworte als JSON-Array.\n\n" + hilfe,
        json_mode=True, max_tokens=500, timeout=20, fast=True)
    m = re.search(r"\[.*\]", roh, re.S)
    if not m:
        return []
    acts = json.loads(m.group(0))
    if isinstance(acts, dict):
        acts = [acts]
    return [a for a in acts if isinstance(a, dict) and a.get("action") and a.get("action") != "say"]


def beibringen(text: str) -> str | None:
    """"Wenn ich sage X, dann Y" und "merk dir das als X". Gibt die Antwort zurück oder None."""
    t = (text or "").strip(" .!?")
    m = MERKE.match(t)
    if m:
        name = m.group("name").strip()
        if not LETZTE:
            return f"Ich habe gerade nichts gemacht, das ich als „{name}“ merken könnte."
        return _anlegen([name], list(LETZTE), f"Gemerkt. „{name}“ macht ab jetzt dasselbe wie gerade eben.")
    m = SATZ.search(t)
    if not m:
        return None
    wenn = m.group("wenn").strip(" ,.\"„“'")
    dann = m.group("dann").strip()
    if len(wenn) < 2:
        return "Wobei soll ich das machen? Sag es als „wenn ich sage … dann …“."
    try:
        acts = _in_aktionen(dann)
    except Exception as e:
        print("Beibringen:", e)
        return "Das konnte ich gerade nicht in Schritte zerlegen. Sag es nochmal etwas einfacher?"
    if not acts:
        return (f"„{dann}“ kann ich mit dem, was ich habe, nicht zusammensetzen. Sag mir die Einzelschritte, "
                "dann merke ich sie mir.")
    return _anlegen([wenn], acts, f"Gelernt. „{wenn}“ macht ab jetzt {_beschreibe(acts)}.")


def _anlegen(wenn: list, acts: list, antwort: str) -> str:
    with _LOCK:
        d = _load()
        for r in d["regeln"]:                     # schon da? dann ersetzen statt anhäufen
            if _norm((r.get("wenn") or [""])[0]) == _norm(wenn[0]):
                r.update(dann=acts, gelernt=int(time.time()))
                _save(d)
                return antwort.replace("Gelernt.", "Geändert.").replace("Gemerkt.", "Geändert.")
        d["regeln"].append({"id": "r" + str(int(time.time()))[-7:], "wenn": wenn, "dann": acts,
                            "gelernt": int(time.time()), "mal": 0})
        # eine Lücke, die dazu passt, ist damit geschlossen
        d["luecken"] = [l for l in d["luecken"] if not (_worte(l.get("text", "")) & _worte(wenn[0]))]
        _save(d)
    return antwort


def _beschreibe(acts: list) -> str:
    teile = []
    for a in acts[:4]:
        k = a.get("action")
        wert = a.get("name") or a.get("query") or a.get("key") or a.get("text") or a.get("what") or ""
        teile.append(f"{k} {wert}".strip())
    s = ", ".join(teile)
    return s + (" und mehr" if len(acts) > 4 else "")


def vergessen(text: str) -> str | None:
    m = re.match(r"^(?:vergiss|loesch(?:e)?|lösch(?:e)?|nimm raus)\s+(?:den|die|das)?\s*[\"„']?(.{2,40}?)[\"“']?$",
                 (text or "").strip(" .!?"), re.I)
    if not m:
        return None
    suche = _worte(m.group(1))
    if not suche:
        return None
    with _LOCK:
        d = _load()
        weg = [r for r in d["regeln"] if suche & _worte((r.get("wenn") or [""])[0])]
        if not weg:
            return None
        d["regeln"] = [r for r in d["regeln"] if r not in weg]
        _save(d)
    return "Vergessen: " + ", ".join(f"„{(r.get('wenn') or [''])[0]}“" for r in weg) + "."


def liste() -> str:
    with _LOCK:
        d = _load()
    if not d["regeln"]:
        return ("Noch nichts. Sie können mir etwas beibringen: „Wenn ich sage Arbeitsmodus, dann öffne "
                "Discord und spiel Lofi“ – oder erst machen lassen und dann „merk dir das als Arbeitsmodus“.")
    teile = [f"„{(r.get('wenn') or [''])[0]}“ ({_beschreibe(r.get('dann') or [])})" for r in d["regeln"][-8:]]
    return f"Ich habe {len(d['regeln'])} eigene Befehle gelernt. Die letzten: " + "; ".join(teile) + "."


# --- Lückenbuch ----------------------------------------------------------------------------------
def luecke(text: str):
    """Eine Bitte, die er nicht erfüllen konnte. Wird gezählt, nicht kommentiert."""
    t = str(text or "").strip(" .!?")
    if len(t) < 6 or len(t.split()) > 14 or ist_beibringen(t):
        return
    with _LOCK:
        d = _load()
        w = _worte(t)
        for l in d["luecken"]:
            if w and len(w & _worte(l["text"])) >= max(2, len(w) * 2 // 3):
                l["mal"] = int(l.get("mal") or 0) + 1
                l["zuletzt"] = int(time.time())
                _save(d)
                return
        d["luecken"].append({"text": t, "mal": 1, "zuletzt": int(time.time()), "gefragt": 0})
        _save(d)


def faellig():
    """Eine Lücke, die er ansprechen darf: oft genug gefragt, und er hat noch nicht nachgefragt."""
    with _LOCK:
        d = _load()
    for l in sorted(d["luecken"], key=lambda x: -(x.get("mal") or 0)):
        if (l.get("mal") or 0) >= AB_WANN and (l.get("gefragt") or 0) < 2:
            return l
    return None


def angesprochen(text: str):
    with _LOCK:
        d = _load()
        for l in d["luecken"]:
            if l["text"] == text:
                l["gefragt"] = int(l.get("gefragt") or 0) + 1
        _save(d)


def prompt_block() -> str:
    """Was die KI davon wissen muss: gelernte Befehle und eine fällige Lücke."""
    with _LOCK:
        d = _load()
    out = []
    if d["regeln"]:
        out.append("EIGENE BEFEHLE, die er dir beigebracht hat (die führst du genau so aus):")
        out += [f"- „{(r.get('wenn') or [''])[0]}“ -> {_beschreibe(r.get('dann') or [])}" for r in d["regeln"][-12:]]
    l = faellig()
    if l:
        out.append(f"\nOFFENE LÜCKE: Er hat dich {l['mal']}-mal um etwas gebeten, das du nicht kannst: "
                   f"„{l['text']}“. Passt der Moment, sag das EINMAL offen – dass du es von dir aus nicht "
                   "kannst, aber dass er es dir beibringen kann: er sagt einmal, was du dafür tun sollst "
                   "(„wenn ich sage …, dann …“), und ab dann kannst du es. Nicht drängeln, nicht wiederholen.")
    return "\n".join(out)

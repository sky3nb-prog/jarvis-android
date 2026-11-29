"""
Abfragen am PC: Die Lernkarten entstehen am Handy (abfotografieren, lösen, korrigieren lassen) und
kommen über pc_link hierher. Hier wird nur abgefragt – und zwar mit denselben drei Spielarten wie
am Handy: sagen, schreiben, Quiz.

Der Lernstand (welche Karte sitzt, wann sie wieder dran ist) wird hier eigenständig geführt. Er
läuft also nicht mit dem Handy zusammen – wer am PC übt, übt am PC.
"""
import json
import os
import random
import re
import sys
import threading
import time

_lock = threading.Lock()
_teile = {}          # Stapel, die noch stückweise ankommen: id -> {n, teile{i: text}, t}

# Leitner: wie lange eine Karte Pause hat, je Fach (Tage)
PAUSE = [0, 1, 2, 4, 8, 16]


def _file() -> str:
    base = os.path.dirname(sys.executable) if getattr(sys, "frozen", False) else os.path.dirname(os.path.abspath(__file__))
    return os.path.join(base, "abfrage.json")


def _load() -> dict:
    try:
        with open(_file(), encoding="utf-8") as f:
            d = json.load(f)
            return d if isinstance(d, dict) else {}
    except Exception:
        return {}


def _save(d: dict):
    try:
        with open(_file(), "w", encoding="utf-8") as f:
            json.dump(d, f, ensure_ascii=False)
    except Exception as e:
        print(f"Abfrage nicht gespeichert: {e}")


# --- vom Handy annehmen ---------------------------------------------------------------------------
def teil(msg: dict) -> bool:
    """Ein Stück eines Stapels vom Handy. Gibt True zurück, sobald ein Stapel vollständig ist."""
    sid, i, n, s = msg.get("id") or "", int(msg.get("i") or 0), int(msg.get("n") or 1), msg.get("s") or ""
    if not sid:
        return False
    with _lock:
        eintrag = _teile.setdefault(sid, {"n": n, "teile": {}, "t": time.time()})
        eintrag["n"] = n
        eintrag["teile"][i] = s
        if len(eintrag["teile"]) < n:
            return False
        roh = "".join(eintrag["teile"][k] for k in sorted(eintrag["teile"]))
        _teile.pop(sid, None)
    try:
        stapel = json.loads(roh)
    except Exception:
        print(f"Stapel {sid} kam beschädigt an")
        return False
    d = _load()
    stapel_alt = (d.get("stapel") or {}).get(sid) or {}
    # Lernstand behalten, wenn der Stapel nur aufgefrischt wird
    alt_karten = {k.get("f"): k for k in (stapel_alt.get("karten") or [])}
    karten = []
    for k in stapel.get("karten") or []:
        a = alt_karten.get(k.get("f")) or {}
        karten.append({"typ": k.get("typ") or "frage", "wahl": bool(k.get("wahl")),
                       "f": k.get("f") or "", "a": k.get("a") or "", "w": k.get("w") or [],
                       "box": int(a.get("box") or 0), "faellig": float(a.get("faellig") or 0),
                       "rich": int(a.get("rich") or 0), "falsch": int(a.get("falsch") or 0)})
    stapel["karten"] = karten
    d.setdefault("stapel", {})[sid] = stapel
    _save(d)
    print(f"Lernstapel vom Handy: {stapel.get('titel')} ({len(karten)} Karten)")
    return True


def aufraeumen():
    """Angefangene Stapel, die seit einer Stunde nicht fertig geworden sind, wegwerfen."""
    with _lock:
        for k in [k for k, v in _teile.items() if time.time() - v["t"] > 3600]:
            _teile.pop(k, None)


# --- Übersicht ------------------------------------------------------------------------------------
def uebersicht() -> dict:
    d = _load()
    jetzt = time.time()
    raus = []
    for sid, s in (d.get("stapel") or {}).items():
        karten = s.get("karten") or []
        raus.append({"id": sid, "fach": s.get("fach") or "", "titel": s.get("titel") or "Ohne Titel",
                     "art": s.get("art") or "stoff", "ts": s.get("ts") or 0, "karten": len(karten),
                     "faellig": sum(1 for k in karten if (k.get("faellig") or 0) <= jetzt),
                     "sitzt": sum(1 for k in karten if (k.get("box") or 0) >= 3)})
    raus.sort(key=lambda x: (-x["faellig"], -x["ts"]))
    faecher = sorted({x["fach"] for x in raus if x["fach"]})
    return {"stapel": raus, "faecher": faecher}


# --- eine Runde -----------------------------------------------------------------------------------
def runde(fach: str = "", stapel_id: str = "", anzahl: int = 10) -> dict:
    d = _load()
    jetzt = time.time()
    alle = []
    for sid, s in (d.get("stapel") or {}).items():
        if stapel_id and sid != stapel_id:
            continue
        if fach and (s.get("fach") or "").lower() != fach.lower():
            continue
        for i, k in enumerate(s.get("karten") or []):
            alle.append((sid, i, k, s))
    if not alle:
        return {"ok": False, "text": "Dafür habe ich hier keine Karten. Fotografier das Blatt am Handy ab – "
                                     "von dort kommt der Stoff hierher."}
    faellig = [x for x in alle if (x[2].get("faellig") or 0) <= jetzt]
    nimm = faellig or alle
    random.shuffle(nimm)
    nimm.sort(key=lambda x: ((x[2].get("box") or 0), -(x[2].get("falsch") or 0)))
    nimm = nimm[:max(1, min(anzahl, 80))]
    random.shuffle(nimm)
    karten = []
    for sid, i, k, s in nimm:
        frage, antwort = k.get("f") or "", k.get("a") or ""
        # Vokabelpaare mal so, mal andersherum – gewürfelt wird hier und nicht beim Anlegen, sonst
        # kommt dieselbe Karte immer in derselben Richtung und man lernt sie einseitig.
        gedreht = bool(k.get("dreh")) and random.random() < 0.5
        if gedreht:
            frage, antwort = antwort, frage
        opt = [antwort] + ([] if gedreht else list(k.get("w") or []))   # falsche Antworten passen gedreht nicht
        opt = list(dict.fromkeys([o for o in opt if o]))
        random.shuffle(opt)
        karten.append({"stapel": sid, "i": i, "f": frage, "a": antwort, "gedreht": gedreht,
                       "typ": k.get("typ") or "frage", "wahl": bool(k.get("wahl")) and not gedreht,
                       "box": k.get("box") or 0, "quiz": opt})
    erste = nimm[0][3]
    return {"ok": True, "karten": karten,
            "titel": erste.get("titel") if (stapel_id or len({x[0] for x in nimm}) == 1) else "",
            "fach": erste.get("fach") or fach}


def merken(stapel_id: str, i: int, richtig: bool):
    d = _load()
    s = (d.get("stapel") or {}).get(stapel_id)
    if not s:
        return
    try:
        k = (s.get("karten") or [])[int(i)]
    except Exception:
        return
    box = min(len(PAUSE) - 1, int(k.get("box") or 0) + 1) if richtig else 0
    k["box"] = box
    k["rich" if richtig else "falsch"] = int(k.get("rich" if richtig else "falsch") or 0) + 1
    k["faellig"] = time.time() + PAUSE[box] * 86400
    _save(d)


def loeschen(stapel_id: str):
    d = _load()
    if (d.get("stapel") or {}).pop(stapel_id, None) is not None:
        _save(d)


# --- Antwort prüfen -------------------------------------------------------------------------------
_WEG = re.compile(r"\b(der|die|das|ein|eine|einen|einem|einer|dem|den|ist|sind|man|es|zu|von|the|a|an)\b")


def _norm(s: str) -> str:
    s = (s or "").lower().replace("ß", "ss").replace("ä", "ae").replace("ö", "oe").replace("ü", "ue")
    s = _WEG.sub(" ", s)
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9 ]", " ", s)).strip()


def _abstand(a: str, b: str) -> int:
    m = list(range(len(b) + 1))
    for i in range(1, len(a) + 1):
        vorher, m[0] = m[0], i
        for j in range(1, len(b) + 1):
            tmp = m[j]
            m[j] = min(m[j] + 1, m[j - 1] + 1, vorher + (0 if a[i - 1] == b[j - 1] else 1))
            vorher = tmp
    return m[len(b)]


KORR = """Du korrigierst, was ein Schüler beim Abfragen geantwortet hat.

Entscheidend ist der INHALT, nicht der Wortlaut. Er antwortet frei, oft umgangssprachlich und in ganzen Sätzen.
Die vorgegebene „richtige Antwort" ist nur die Formulierung von seinem Blatt – nicht die einzig mögliche.

Richtig (ok = true) ist eine Antwort, die denselben Sachverhalt trifft, auch wenn:
- sie völlig andere Worte benutzt. Beispiel: Frage „Was beschreibt das Bevölkerungswachstum?", vorgegeben
  „Die Geburtenrate ist höher als die Sterberate", er sagt „es sterben wenig Menschen, aber es werden mehr
  geboren" – das ist RICHTIG.
- sie umständlich, umgangssprachlich oder mit einem Beispiel erklärt ist
- der Fachbegriff fehlt, die Sache aber richtig beschrieben wird
- nur ein Teil genannt wird, der aber den Kern trifft
- Rechtschreibung, Grammatik oder Groß- und Kleinschreibung nicht stimmen

Falsch (ok = false) ist sie nur, wenn er die Sache verfehlt, verwechselt oder umdreht – oder so vage bleibt,
dass man nicht erkennen kann, ob er es weiß („irgendwas mit Menschen").

Im Zweifel: eher richtig. Er soll Lust behalten, nicht an Formulierungen scheitern.

Antworte NUR mit JSON:
{"ok":true/false,"text":"ein bis zwei Sätze, direkt an ihn und per du"}
In "text" gehört echter Inhalt, nicht bloß „richtig" oder „falsch":
- bei richtig: bestätigen und ergänzen, was noch dazugehört, oder den Fachbegriff nachliefern, wenn er ihn
  nicht benutzt hat („Genau. Der Fachbegriff dafür ist Geburtenüberschuss.")
- bei falsch: woran es lag und was stattdessen stimmt, konkret („Du hast Sterberate und Geburtenrate
  vertauscht – …")"""


_JA = {"ja", "stimmt", "richtig", "korrekt", "genau", "wahr", "jep", "jap", "yes", "passt", "trifft zu",
       "stimmt genau", "ja stimmt", "ja genau", "ist richtig", "das stimmt"}
_NEIN = {"nein", "stimmt nicht", "falsch", "nicht richtig", "unwahr", "no", "ne", "nee", "trifft nicht zu",
         "ist falsch", "das stimmt nicht", "nein stimmt nicht", "eher nicht"}


def _ja_nein(t: str):
    """True = Zustimmung, False = Ablehnung, None = gar keine Ja/Nein-Antwort."""
    if t in _JA:
        return True
    if t in _NEIN:
        return False
    return None


def _unsicher() -> dict:
    return {"ok": False, "unsicher": True,
            "text": "Das kann ich gerade nicht sicher beurteilen – schau selbst, ob es das trifft."}


def pruefen(frage: str, richtig: str, gesagt: str) -> dict:
    """Ohne Netz wird nur entschieden, was eindeutig richtig ist. Alles andere beurteilt das Modell –
    er antwortet ja in eigenen Worten. Geht das gerade nicht, entscheidet er selbst ("unsicher"),
    statt dass eine richtige Antwort als falsch gezählt wird."""
    g, r = _norm(gesagt), _norm(richtig)
    if not g:
        return {"ok": False, "text": "Da kam nichts an."}
    if g == r:
        return {"ok": True, "text": ""}
    # "Ja" auf eine Stimmt-das-Frage ist dasselbe wie "Stimmt"
    seins, soll = _ja_nein(g), _ja_nein(r)
    if seins is not None and soll is not None:
        return {"ok": seins == soll, "text": "" if seins == soll else "Es ist umgekehrt."}
    if len(r) > 4 and _abstand(g, r) <= max(2, len(r) // 6):
        return {"ok": True, "text": "Fast buchstabengenau – zählt."}
    worte = [w for w in r.split(" ") if len(w) > 3]
    if worte and all(w in g for w in worte):
        return {"ok": True, "text": ""}
    try:
        import pc_ai
        roh = pc_ai.gemini_generate(
            [{"role": "user", "parts": [{"text": f"Frage: {frage}\nVorgegebene richtige Antwort: {richtig}\n"
                                                 f"Seine Antwort: {gesagt}"}]}],
            KORR, json_mode=True, max_tokens=260, timeout=14, fast=True)
        s0, e0 = roh.find("{"), roh.rfind("}")
        antwort = json.loads(roh[s0:e0 + 1] if s0 >= 0 and e0 > s0 else roh)
        if "ok" not in antwort:
            return _unsicher()
        return {"ok": bool(antwort.get("ok")), "text": (antwort.get("text") or "").strip()}
    except Exception:
        return _unsicher()

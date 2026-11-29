"""
Modi – ein Knopf im HUD (und am Handy) öffnet ein Raster: Fokus, Gaming, Chill, Kino, Schule, Gute Nacht, Normal
und eigene Modi. Was jeder Modus macht, stellst du selbst ein (im Raster auf „Bearbeiten“):
  Handy:        Nicht stören / lautlos / normal / nichts ändern
  Nachrichten:  sammeln statt ansagen (in Pausen bzw. danach gesagt)
  Still:        keine Kommentare/Vorschläge von selbst
  Musik:        Lofi, Deezer, eigene YouTube-Suche oder nichts
  Discord:      Sprachkanal betreten (Name)
  Programme:    öffnen (mit Komma)
  Pomodoro:     Lern-/Pausenminuten (z. B. Fokus 25/5), mit Ansage
  PC aus:       am Ende herunterfahren (Gute Nacht)
Einstellungen: modi_cfg in den Einstellungen (PC), das Handy bekommt eine Kopie.
"""
import copy
import json
import os
import re
import threading
import time

ON_CHANGE = None     # vom HUD gesetzt: neuer Zustand -> anzeigen
SAY = None           # vom Programm gesetzt: etwas ansagen (auch wenn gerade gesammelt wird)
SETTINGS = None      # vom Programm gesetzt: () -> Einstellungen
SAVE = None          # vom Programm gesetzt: (key, value) -> speichern

DEFAULT = [
    {"id": "fokus", "n": "Fokus", "i": "◎", "h": 200, "d": "Lernen ohne Ablenkung", "handy": "dnd", "sammeln": True, "still": True,
     "musik": "lofi", "discord": "", "apps": "", "anrufe": "wichtig", "absage": "Lerne gerade, melde mich nachher.", "pomo": True, "lern": 25, "pause": 5, "aus": False},
    {"id": "gaming", "n": "Gaming", "i": "▶", "h": 280, "d": "Discord an, Anrufe weg", "handy": "dnd", "sammeln": False, "still": False,
     "musik": "", "discord": "", "apps": "", "anrufe": "wichtig", "absage": "Bin grad mitten drin, melde mich gleich.", "pomo": False, "lern": 25, "pause": 5, "aus": False},
    {"id": "chill", "n": "Chill", "i": "♪", "h": 160, "d": "Musik an, entspannt", "handy": "normal", "sammeln": False, "still": False,
     "musik": "deezer", "discord": "", "apps": "", "anrufe": "alle", "absage": "", "pomo": False, "lern": 25, "pause": 5, "aus": False},
    {"id": "kino", "n": "Kino", "i": "◐", "h": 320, "d": "Alles leise, nichts stört", "handy": "lautlos", "sammeln": True, "still": True,
     "musik": "", "discord": "", "apps": "", "anrufe": "still", "absage": "Bin im Film, melde mich danach.", "pomo": False, "lern": 25, "pause": 5, "aus": False},
    {"id": "schule", "n": "Schule", "i": "▦", "h": 45, "d": "Alles stumm, nur Uhr", "handy": "stumm", "sammeln": False, "still": True,
     "musik": "", "discord": "", "apps": "", "anrufe": "wichtig", "absage": "Bin in der Schule, melde mich in der Pause.", "pomo": False, "lern": 25, "pause": 5, "aus": False},
    {"id": "nacht", "n": "Gute Nacht", "i": "☾", "h": 230, "d": "Handy still, PC aus", "handy": "dnd", "sammeln": True, "still": True,
     "musik": "", "discord": "", "apps": "", "anrufe": "wichtig", "absage": "Schläft schon, meldet sich morgen.", "pomo": False, "lern": 25, "pause": 5, "aus": True},
]
NORMAL = {"id": "aus", "n": "Normal", "i": "○", "h": 30, "d": "Alles wieder normal"}
STATE = {"mode": "", "since": 0.0, "phase": "", "phase_end": 0.0, "runden": 0}
_timer = {"t": None}

# --- Modus übersteht einen Neustart --------------------------------------------------------------
# Wichtig beim Update: Jarvis startet sich dabei neu. Bis jetzt stand STATE nur im Speicher, also war
# nach jedem Update der Modus weg – mitten im Fokus-Modus ein Update, und danach war der Fokus aus.
# Darum liegt der Modus jetzt in einer Datei und wird beim Start wiederhergestellt. Nach mehr als
# zwölf Stunden nicht mehr: ein Kino-Modus von gestern Abend soll heute früh nicht wieder angehen.
MODUS_FILE = "modus.json"
WIEDER_BIS = 12 * 3600


def _modus_path() -> str:
    from pc_apps import base_dir
    return os.path.join(base_dir(), MODUS_FILE)


def _merken():
    try:
        with open(_modus_path(), "w", encoding="utf-8") as f:
            json.dump({k: STATE[k] for k in ("mode", "since", "phase", "phase_end", "runden")}, f)
    except Exception:
        pass


def wiederherstellen() -> str:
    """
    Beim Start: war ein Modus an, dann ist er wieder an. Die Nebenwirkungen (Handy auf Nicht stören,
    Licht, Discord) werden neu gesetzt, aber ohne Ansage und ohne die Musik neu zu starten – es ist
    kein neuer Modus, es ist derselbe.
    """
    try:
        with open(_modus_path(), encoding="utf-8") as f:
            d = json.load(f)
    except Exception:
        return ""
    mid = str(d.get("mode") or "")
    if not mid or not get(mid):
        return ""
    if time.time() - float(d.get("since") or 0) > WIEDER_BIS:
        return ""
    set_mode(mid, lofi=False, still=True)
    # Pomodoro: die Phase lief weiter, während er neu gestartet hat
    rest = float(d.get("phase_end") or 0) - time.time()
    STATE["runden"] = int(d.get("runden") or 0)
    STATE["since"] = float(d.get("since") or time.time())
    if d.get("phase") and rest > 5:
        _phase(str(d["phase"]), int(rest))
    _push()
    return mid


def modes(all_: bool = False) -> list:
    """Alle Modi mit deinen Einstellungen (Standard + Änderungen + eigene Modi). all_ = auch ausgeblendete."""
    cfg = (SETTINGS() or {}).get("modi_cfg") if SETTINGS else None
    out = copy.deepcopy(DEFAULT)
    if isinstance(cfg, list) and cfg:
        by = {m.get("id"): m for m in cfg if isinstance(m, dict) and m.get("id")}
        s = by.get("schule")   # Wunsch 16.11.: Schulmodus = Handy alles stumm, Jarvis still, nur Uhr (alte Einstellung „lautlos“ übernehmen)
        if s and s.get("handy") == "lautlos" and not (SETTINGS() or {}).get("schule_stumm_v1"):
            s.update(handy="stumm", still=True, d="Alles stumm, nur Uhr")
            if SAVE:
                SAVE("schule_stumm_v1", True)
                SAVE("modi_cfg", [by.get(m.get("id"), m) for m in cfg])
        out = [dict(d, **by.pop(d["id"], {})) for d in out]
        out += [dict(DEFAULT[2], **m) for m in by.values()]   # eigene Modi
    return out if all_ else [m for m in out if not m.get("weg")]


def get(mid: str):
    return next((m for m in modes() if m["id"] == mid), None)


def save_cfg(cfg: list) -> dict:
    # Weißliste. ACHTUNG: was hier fehlt, wird beim Speichern stillschweigend verworfen - genau so
    # sind "anrufe" und "absage" verloren gegangen, nachdem sie eingebaut waren.
    keys = ("id", "n", "i", "h", "d", "handy", "sammeln", "still", "musik", "discord", "apps",
            "pomo", "lern", "pause", "aus", "weg", "anrufe", "absage", "nur", "ton")
    clean = []
    for m in cfg or []:
        if not isinstance(m, dict) or not re.match(r"^[a-z0-9_]{1,20}$", str(m.get("id", ""))) or m.get("id") == "aus":
            continue
        c = {k: m[k] for k in keys if k in m}
        c["n"] = str(c.get("n", ""))[:20] or c["id"]
        c["lern"] = max(5, min(120, int(c.get("lern") or 25)))
        c["pause"] = max(1, min(60, int(c.get("pause") or 5)))
        if "h" in c:
            try:
                c["h"] = int(c["h"]) % 360     # Farbton des Modus, selbst gewählt
            except Exception:
                c.pop("h")
        if c.get("nur") not in (None, "", "fokus", "info", "lage", "steuern"):
            c.pop("nur")
        clean.append(c)
    if SAVE:
        SAVE("modi_cfg", clean)
    threading.Thread(target=lambda: _send_phone_cfg(modes(True) if SETTINGS else clean), daemon=True).start()
    _push()
    return {"ok": True}


def _send_phone_cfg(cfg):
    try:
        import pc_handy
        if pc_handy.paired():
            pc_handy.control("modi_cfg", cfg=cfg)
    except Exception:
        pass


def current() -> str:
    return STATE["mode"]


def hold() -> bool:
    """Nachrichten sammeln statt ansagen?"""
    m = get(STATE["mode"]) if STATE["mode"] else None
    return bool(m and m.get("sammeln") and STATE["phase"] != "pause")


def quiet() -> bool:
    m = get(STATE["mode"]) if STATE["mode"] else None
    return bool(m and m.get("still"))


def snapshot() -> dict:
    return {"mode": STATE["mode"], "since": STATE["since"], "phase": STATE["phase"], "phase_end": STATE["phase_end"],
            "runden": STATE["runden"], "modi": modes() + [NORMAL], "alle": modes(True)}


def _push():
    if ON_CHANGE:
        try:
            ON_CHANGE(snapshot())
        except Exception:
            pass


def _say(t: str):
    if SAY:
        try:
            SAY(t)
        except Exception as e:
            print("Modus-Ansage ging nicht:", e)


def _phone(mid: str, m: dict) -> str:
    try:
        import pc_handy
        if not pc_handy.paired():
            return ""
        return str((pc_handy.control("modus", name=mid, handy=(m or {}).get("handy", "normal"), label=(m or {}).get("n", "")) or {}).get("text") or "")
    except Exception:
        return ""


def _cancel_timer():
    t = _timer["t"]
    if t:
        t.cancel()
    _timer["t"] = None


def _phase(name: str, secs: int):
    _cancel_timer()
    STATE["phase"], STATE["phase_end"] = name, time.time() + secs
    t = threading.Timer(secs, _next_phase)
    t.daemon = True
    t.start()
    _timer["t"] = t
    _push()


def _next_phase():
    m = get(STATE["mode"]) if STATE["mode"] else None
    if not m or not m.get("pomo"):
        return
    if STATE["phase"] == "lernen":
        STATE["runden"] += 1
        n = STATE["runden"]
        _say(f"{n * m['lern']} Minuten geschafft. {m['pause']} Minuten Pause – steh kurz auf, trink was." if n < 4
             else f"Stark, schon {n} Runden. Jetzt {m['pause']} Minuten Pause – oder hör für heute auf, wenn der Kopf voll ist.")
        _phase("pause", m["pause"] * 60)
        _release_held()
    else:
        _say(f"Pause vorbei. Weiter geht's – {m['lern']} Minuten.")
        _phase("lernen", m["lern"] * 60)


def _release_held():
    try:
        import pc_nachrichten
        pc_nachrichten.release_held()
    except Exception as e:
        print("Gesammelte Nachrichten:", e)


def _laeuft_schon(name: str) -> bool:
    """
    Läuft das Programm bereits? Dann lassen wir die Wiedergabe in Ruhe.

    Warum so und nicht "spielt gerade Ton": playpause ist ein UMSCHALTER. Läuft die Musik schon,
    würde das Drücken sie anhalten. Ob Ton läuft, lässt sich ohne zusätzliche Bibliothek nicht
    zuverlässig feststellen – ob das Programm schon lief, schon. Und war es nicht offen, kann es
    auch nichts gespielt haben. Das ist die Frage, die man sicher beantworten kann.
    """
    try:
        import subprocess
        out = subprocess.run(["tasklist", "/fo", "csv", "/nh"], capture_output=True, text=True,
                             timeout=8, creationflags=0x08000000).stdout.lower()
        return name.lower() in out
    except Exception:
        return False


def _music(m: dict, no_music: bool):
    mu = (m.get("musik") or "").strip()
    if not mu or no_music:
        return ""
    try:
        import pc_steuerung
        if mu == "lofi":
            threading.Thread(target=pc_steuerung.youtube, args=("lofi hip hop radio beats to study",), daemon=True).start()
            return "Lofi läuft."
        if mu in ("deezer", "spotify"):
            # Vorher wurde nur die App geöffnet und trotzdem "Musik ist an" gemeldet – das war
            # einfach falsch. Jetzt: öffnen, der App Zeit zum Starten geben, dann Play drücken.
            # Nur wenn nichts läuft: playpause ist ein Umschalter und würde sonst anhalten.
            lief = _laeuft_schon(mu + ".exe")
            pc_steuerung.open_app(mu)
            if lief:
                return "Musik läuft weiter."   # war schon offen: nicht hineinpfuschen

            def _starten():
                time.sleep(7.0)                # der App Zeit geben, bis sie bereit ist
                try:
                    import pyautogui
                    pyautogui.press("playpause")
                except Exception as e:
                    print("Musik starten:", e)

            threading.Thread(target=_starten, daemon=True, name="modus-musik").start()
            return "Musik startet."
        if mu.startswith("youtube:"):
            threading.Thread(target=pc_steuerung.youtube, args=(mu[8:].strip(),), daemon=True).start()
            return ""
    except Exception:
        pass
    return ""


def set_mode(mode: str, from_phone: bool = False, lofi=None, still: bool = False) -> str:
    """
    Modus umschalten. Gibt den Text für Jarvis zurück.
    [still] = nach einem Neustart denselben Modus wieder herstellen: Nebenwirkungen ja, Ansage nein,
    Musik nicht neu starten (sie läuft vielleicht noch).
    """
    mode = (mode or "aus").lower()
    try:
        import pc_rgb
        pc_rgb.set_mode("" if mode == "aus" else mode)   # Beleuchtung folgt dem Modus
    except Exception:
        pass
    old = STATE["mode"]
    runden = STATE["runden"]
    _cancel_timer()
    m = get(mode)
    if not m:
        mode = "aus"
    STATE.update(mode="" if mode == "aus" else mode, since=time.time(), phase="", phase_end=0.0, runden=0 if mode != old else STATE["runden"])
    if mode == "aus":
        p = "" if from_phone else _phone("aus", NORMAL)
        txt = (f"{(get(old) or {}).get('n', 'Modus')} beendet: {runden} Runden geschafft. Gut gemacht. " if old and runden else "") + "Alles wieder normal."
        if old:
            _release_held()
        _merken()
        _push()
        return txt
    parts = [f"{m['n']}-Modus an."]
    p = "" if from_phone else _phone(mode, m)
    if p and m.get("handy") in ("dnd", "lautlos", "stumm"):
        parts.append({"dnd": "Handy ist auf Nicht stören.", "lautlos": "Handy ist lautlos.", "stumm": "Handy ist komplett stumm, Vector meldet sich dort nur per Nachricht auf der Uhr."}[m["handy"]])
    if m.get("discord"):
        try:
            import pc_steuerung
            r = pc_steuerung.discord_join_voice(m["discord"])
            if r and not str(r).startswith("Fehler"):
                parts.append(r)
        except Exception:
            pass
    for a in [x.strip() for x in (m.get("apps") or "").split(",") if x.strip()]:
        try:
            import pc_steuerung
            pc_steuerung.open_app(a)
        except Exception:
            pass
    mtxt = "" if still else _music(m, lofi is False)
    if mtxt:
        parts.append(mtxt)
    if m.get("pomo"):
        _phase("lernen", m["lern"] * 60)
        parts.append(f"{m['lern']} Minuten {'lernen' if mode == 'fokus' else 'konzentriert'}, dann {m['pause']} Minuten Pause.")
    if m.get("sammeln"):
        parts.append("Nachrichten sammle ich solange.")
    if m.get("aus") and not still:
        import pc_alltag
        import pc_steuerung
        pc_steuerung._NIGHT = threading.Timer(14.0, pc_alltag.shutdown_sequence)
        pc_steuerung._NIGHT.start()
        parts.append("Ich speichere alles und fahre den PC gleich herunter – sag „abbrechen“, wenn nicht.")
    if old and not hold():
        _release_held()
    _merken()
    _push()
    return "" if still else " ".join(parts)


# --- Einen Modus einfach ansagen ----------------------------------------------------------------
FELDER = ("n", "i", "d", "handy", "anrufe", "absage", "musik", "discord", "apps",
          "sammeln", "still", "aus", "pomo", "lern", "pause")


def aus_text(beschreibung: str, modus: dict) -> dict:
    """
    Einen Modus aus einem gesprochenen Satz einstellen, statt zehn Felder von Hand auszufüllen.
    "Nachrichten alle sammeln, Handy auf Nicht stören, Musik an, Anrufe alle durchlassen, und sei
    etwas entspannter" -> die passenden Felder. Was er nicht erwähnt, bleibt wie es ist.
    """
    import pc_ai
    jetzt = {k: modus.get(k) for k in FELDER if k in modus}
    hinweis = (
        "Du stellst einen Modus eines Sprachassistenten ein. Der Nutzer beschreibt in einem Satz, wie "
        "der Modus sein soll. Gib NUR die Felder zurück, die er erwähnt – alles andere lässt du weg, "
        "damit es unverändert bleibt. Antworte als JSON-Objekt.\n\n"
        "Felder und erlaubte Werte:\n"
        "n: Name (kurz)  |  i: ein Symbolzeichen  |  d: Beschreibung in wenigen Worten\n"
        "handy: \"stumm\" (alles stumm, nur Uhr) | \"dnd\" (nicht stören) | \"lautlos\" | \"normal\" | \"\" (nichts ändern)\n"
        "anrufe: \"alle\" | \"wichtig\" (nur wichtige Leute) | \"keine\" | \"still\" (klingelt nicht, er sagt nichts)\n"
        "absage: Text, den er einem Anrufer schickt, den er abweist\n"
        "musik: \"\" | \"lofi\" | \"deezer\" | \"spotify\" | \"youtube:<Suchbegriff>\"\n"
        "discord: Name eines Discord-Sprachkanals  |  apps: Programme mit Komma\n"
        "sammeln: true = Nachrichten sammeln statt ansagen\n"
        "still: true = er sagt von selbst nichts\n"
        "aus: true = PC danach herunterfahren\n"
        "pomo: true = Lernen und Pausen ansagen, dazu lern und pause in Minuten\n"
        "ton: wie er in diesem Modus reden soll, in einem Satz (z. B. entspannter, kürzer, "
        "gesprächiger) – NUR wenn er darüber etwas sagt\n\n"
        "So ist der Modus jetzt eingestellt: " + json.dumps(jetzt, ensure_ascii=False))
    roh = pc_ai.gemini_generate([{"role": "user", "parts": [{"text": beschreibung}]}], hinweis,
                                json_mode=True, max_tokens=400, timeout=20, fast=True)
    m = re.search(r"\{.*\}", roh, re.S)
    if not m:
        return {}
    d = json.loads(m.group(0))
    raus = {}
    for k, v in d.items():
        if k in FELDER or k == "ton":
            if k in ("sammeln", "still", "aus", "pomo"):
                v = bool(v)
            elif k in ("lern", "pause"):
                try:
                    v = max(1, min(240, int(v)))
                except Exception:
                    continue
            elif isinstance(v, str):
                v = v.strip()[:200]
            raus[k] = v
    return raus


def sagen(welcher: str, beschreibung: str) -> str:
    """Sprachbefehl: „stell den Chill-Modus so ein: …“"""
    alle = modes(True)
    w = (welcher or "").lower().strip()
    treffer = next((m for m in alle if w and (w in (m.get("n") or "").lower() or w == m.get("id"))), None)
    if not treffer:
        return f"Einen Modus namens „{welcher}“ kenne ich nicht. Es gibt: " + ", ".join(m.get("n", "") for m in alle) + "."
    try:
        neu = aus_text(beschreibung, treffer)
    except Exception as e:
        print("Modus ansagen:", e)
        return "Das konnte ich gerade nicht umsetzen."
    if not neu:
        return "Daraus konnte ich keine Einstellung herauslesen. Sag zum Beispiel: Nachrichten sammeln, Handy auf Nicht stören, Musik Lofi."
    cfg = [dict(m) for m in alle]
    for m in cfg:
        if m.get("id") == treffer.get("id"):
            m.update(neu)
    save_cfg(cfg)
    was = ", ".join(f"{k} = {v}" for k, v in list(neu.items())[:6])
    return f"Eingestellt. {treffer.get('n')}: {was}."


MODUS_SAGEN = re.compile(
    r"\b(?:stell|setz|mach|richte)\w*\s+(?:den|das|die)?\s*(?P<name>[\wäöüß -]{2,24}?)[- ]?modus\s*"
    r"(?:so\s+)?(?:ein|auf)?\s*[:,]?\s*(?P<text>.{6,400})$", re.I)


def from_text(low: str):
    """Sprachbefehl erkennen -> Text oder None. Auch eigene Modi über ihren Namen ("Lern-Modus", "Zeichnen-Modus")."""
    fp = "vom handy" in low
    nolofi = False if re.search(r"ohne (musik|lofi)", low) else None
    if re.search(r"\b(fokus|focus|konzentrations?) ?-?modus\b|ich (muss|will) (jetzt )?lernen\b|pomodoro", low):
        return set_mode("fokus", fp, nolofi)
    if re.search(r"\b(chill|entspann\w*) ?-?modus\b|ich (will|möchte) chillen", low):
        return set_mode("chill", fp)
    if re.search(r"\b(kino|film|serien?) ?-?modus\b", low):
        return set_mode("kino", fp)
    for m in modes():
        if m["id"] in ("fokus", "chill", "kino", "gaming", "schule", "nacht"):
            continue
        n = re.escape(m["n"].lower())
        if re.search(rf"\b{n} ?-?modus\b|\bmodus {n}\b", low):
            return set_mode(m["id"], fp, nolofi)
    if STATE["mode"] and re.search(r"wie lange noch|wie viel zeit", low) and STATE["phase_end"]:
        r = max(0, int((STATE["phase_end"] - time.time()) / 60))
        return f"Noch {r} Minuten {'Pause' if STATE['phase'] == 'pause' else 'konzentriert'}."
    return None

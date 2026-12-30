"""
Nachrichten von wichtigen Leuten am PC (kommen vom Handy, das die WhatsApp-Benachrichtigungen liest).

  "Mama hat dir eine Sprachnachricht geschickt. Soll ich sie vorlesen oder abspielen?"
  -> "abspielen": läuft über die PC-Lautsprecher, WhatsApp geht nicht auf (Spiel läuft weiter)
  -> "vorlesen": Text der Sprachnachricht (am Handy mit Groq Whisper umgewandelt)
  "Willst du antworten, oder soll ich?"
  -> "antworte du"  : Vorschlag -> "Passt das?" -> "ja" = senden / "nein, schreib …"
  -> "ich antworte" : nächster Satz wird genau so geschickt
  -> "antworte: …" / "schreib: …": direkt senden
  -> "nein" / "später": nichts tun
Gesendet wird über die Antworten-Funktion der WhatsApp-Benachrichtigung am Handy (WhatsApp geht nirgends auf);
klappt das nicht, über WhatsApp am PC.
"""

import base64
import os
import re
import tempfile
import threading
import time

PENDING = None            # aktuelle Nachricht + Gesprächsstand
ON_SHOW = None
ASK_FIRST = True   # Nachrichten wichtiger Leute: erst nur fragen ("weiter" oder "egal")
ON_QUIT = None   # vom Programm gesetzt: Programm beenden (Neustart nach einem Update)
ON_STATUS = None          # vom Programm gesetzt: kurze Zwischenmeldung ("Einen Moment …") anzeigen und sagen
_announce = []            # Nachrichten, die noch angesagt werden müssen
_lock = threading.Lock()
ACTIVE_FOR = 180          # so lange (s) gilt eine Antwort wie "abspielen" noch für diese Nachricht

YES = re.compile(r"^(?:ja|jo|jep|klar|passt|genau|ok|okay|gerne|mach|schick(?:'s| es| das| ab)?|abschicken|senden|perfekt|gut so)\b", re.I)
NO = re.compile(r"^(?:nein|nö|ne|nee|lass|später|nicht jetzt|egal|ignorier|vergiss)\b", re.I)


def _idle_seconds() -> float:
    """Wie lange niemand Maus/Tastatur benutzt hat (Windows)."""
    try:
        import ctypes

        class LII(ctypes.Structure):
            _fields_ = [("cbSize", ctypes.c_uint), ("dwTime", ctypes.c_uint)]
        lii = LII()
        lii.cbSize = ctypes.sizeof(LII)
        if ctypes.windll.user32.GetLastInputInfo(ctypes.byref(lii)):
            return (ctypes.windll.kernel32.GetTickCount() - lii.dwTime) / 1000.0
    except Exception:
        pass
    return 0.0


def _whatsapp_vorne() -> bool:
    """Ist WhatsApp am PC gerade im Vordergrund (Desktop-App oder WhatsApp Web im Browser)? Dann siehst du's selbst."""
    try:
        import ctypes
        u = ctypes.windll.user32
        h = u.GetForegroundWindow()
        n = u.GetWindowTextLengthW(h)
        buf = ctypes.create_unicode_buffer(n + 1)
        u.GetWindowTextW(h, buf, n + 1)
        return "whatsapp" in buf.value.lower()
    except Exception:
        return False


# --- WhatsApp gerade benutzt / Chat ignoriert: erst später (gesammelt) Bescheid sagen -----------------------------
QUIET_AFTER_WA = 5 * 60   # so lange nach WhatsApp im Vordergrund keine Einzelansagen
MUTE_CHAT = 5 * 60        # "ignorieren" -> dieser Chat so lange still
_front = {"t": 0.0}       # zuletzt WhatsApp vorne gesehen
_held = []                # zurückgehaltene Nachrichten
_mute = {}                # Chat-Schlüssel -> stumm bis


def _ck(m: dict) -> str:
    return str(m.get("key") or m.get("chat") or m.get("sender") or "").lower()


def _mode_hold() -> bool:
    try:
        import pc_modi
        return pc_modi.hold()
    except Exception:
        return False


def read(key: str):
    """Vom Handy: Chat wurde gelesen oder beantwortet (Benachrichtigung weg / eigene Antwort) -> nicht mehr ansagen."""
    if not key:
        return
    with _lock:
        _held[:] = [m for m in _held if _ck(m) != key]
        for a in list(_announce):
            if a.get("kind") == "held":
                a["msgs"] = [m for m in a.get("msgs", []) if _ck(m) != key]
                a["names"] = list(dict.fromkeys(_who(m) for m in a["msgs"]))
                if not a["msgs"]:
                    _announce.remove(a)
            elif a.get("kind") not in ("say", "offer") and _ck(a) == key:
                _announce.remove(a)
    print(f"Chat {key}: schon gelesen/beantwortet – keine Ansage")


def release_held():
    """Fokus-Pause oder Modus vorbei: Gesammeltes gleich sagen (die Wache prüft alle 3 Sekunden)."""
    _front["t"] = min(_front["t"], time.time() - QUIET_AFTER_WA)


def _watch_front():
    """Merkt sich, wann WhatsApp zuletzt vorne war, und sagt danach gesammelt Bescheid."""
    while True:
        try:
            now = time.time()
            if _whatsapp_vorne():
                if not _front.get("since"):
                    _front["since"] = now
                _front["t"] = now
                if now - _front["since"] >= 4:   # du schaust gerade in WhatsApp: was davor kam, hast du gesehen
                    with _lock:
                        _held[:] = [m for m in _held if m.get("t", 0) > _front["since"]]
            else:
                _front["since"] = 0
            with _lock:
                ready = [] if _mode_hold() else [m for m in _held if now - _front["t"] >= QUIET_AFTER_WA and _mute.get(_ck(m), 0) <= now]
                for m in ready:
                    _held.remove(m)
            if ready and _idle_seconds() < 20 * 60:
                names = []
                for m in ready:
                    w = _who(m)
                    if w not in names:
                        names.append(w)
                with _lock:
                    _announce.append({"kind": "held", "msgs": ready, "names": names, "t": now})
        except Exception as e:
            print("WhatsApp-Wache:", e)
        time.sleep(3)


threading.Thread(target=_watch_front, daemon=True, name="wa-vorne").start()


def _is_test(msg: dict) -> bool:
    """Test-Chat aus den Einstellungen („test_chat“, z. B. die Zweitnummer)."""
    try:
        import pc_settings
        t = re.sub(r"[^\w ]", " ", str(pc_settings.load().get("test_chat") or "").lower()).strip()
        if not t:
            return False
        for k in ("chat", "sender"):
            v = re.sub(r"[^\w ]", " ", str(msg.get(k) or "").lower()).strip()
            if v and (v == t or v.startswith(t + " ")):
                return True
            import difflib   # Tippfehler im Kontaktnamen (z. B. „Aelx“ statt „Alex“)
            if v and len(t) >= 4 and difflib.SequenceMatcher(None, v.split(" ")[0], t.split(" ")[0]).ratio() >= 0.8:
                return True
    except Exception:
        pass
    return False


def _setting(k: str, d=""):
    try:
        import pc_settings
        return pc_settings.load().get(k, d) or d
    except Exception:
        return d


def _always(msg: dict) -> bool:
    """Chats, die er IMMER vorliest (Einstellung „wa_immer“) – auch beim Zocken, bei offenem WhatsApp, im Fokus-Modus."""
    names = [re.sub(r"[^\w ]", " ", x.lower()).strip() for x in str(_setting("wa_immer", "")).split(",") if x.strip()]
    for k in ("chat", "sender"):
        v = re.sub(r"[^\w ]", " ", str(msg.get(k) or "").lower()).strip()
        if v and any(v == n or v.startswith(n + " ") for n in names):
            return True
    return False


def _gaming() -> bool:
    """Läuft gerade ein Spiel / Gaming-Modus? (dann gilt „beim Zocken“)"""
    try:
        import pc_gaming
        if pc_gaming.current_game():
            return True
    except Exception:
        pass
    try:
        import pc_modi
        return str(pc_modi.current() or "").lower() in ("gaming", "zocken")
    except Exception:
        return False


TAKEOVER = {}   # Chat (klein) -> bis wann Jarvis das Gespräch selbst führt („Übernimm den Chat mit Alex“)


def _norm_name(x) -> str:
    return re.sub(r"[^\w ]", " ", str(x or "").lower()).strip()


def takeover(name: str, on: bool = True) -> str:
    n = _norm_name(name)
    if not on:
        if n:
            for k in [k for k in TAKEOVER if k == n or k.startswith(n) or n.startswith(k)]:
                TAKEOVER.pop(k, None)
        else:
            TAKEOVER.clear()
        return "Okay, du übernimmst wieder."
    if not n:
        return "Welchen Chat soll ich übernehmen?"
    TAKEOVER[n] = time.time() + 3 * 3600
    return (f"Okay, ich übernehme den Chat mit {name} und antworte selbst in deinem Stil – über WhatsApp hier am PC. "
            "Ich sag dir kurz, was ich geschrieben hab. „Ich übernehme wieder“ stoppt es.")


def _taken(msg: dict) -> bool:
    import difflib
    now = time.time()
    for k, until in list(TAKEOVER.items()):
        if until < now:
            TAKEOVER.pop(k, None); continue
        for f in ("chat", "sender"):
            v = _norm_name(msg.get(f))
            if v and (v == k or difflib.SequenceMatcher(None, v.split(" ")[0], k.split(" ")[0]).ratio() >= 0.8):
                return True
    return False


def _auto_reply(msg: dict):
    try:
        m = dict(msg)
        d = _draft(m)
        if not d:
            return
        r = send(m, d)
        print(f"Übernommen ({m.get('chat')}): {r}")
        with _lock:
            _announce.append({"kind": "say", "force": True, "text": f"Ich hab {_who(m)} geantwortet: {d}", "t": time.time()})
    except Exception as e:
        print("Chat übernehmen:", e)


def incoming(msg: dict):
    """Vom Handy: {sender, chat, text, voice, transcript, audio(b64 ogg), key}."""
    if msg.get("kind") not in ("say", "offer", "held") and _taken(msg):   # Jarvis führt das Gespräch selbst
        threading.Thread(target=_auto_reply, args=(msg,), daemon=True).start()
        return
    if msg.get("kind") not in ("say", "offer", "held") and (msg.get("test") or _is_test(msg) or _always(msg)):   # Test-Chat / „immer vorlesen“
        msg["force"] = True; msg["test"] = True
    if msg.get("kind") not in ("say", "offer", "held") and not msg.get("test"):
        now = time.time()
        mode = _setting("wa_beim_zocken", "ansagen")
        if mode != "ansagen" and _gaming():   # beim Zocken/Discord: einstellbar
            if mode == "nie":
                print(f"Nachricht von {msg.get('sender')}: beim Zocken aus – keine Ansage")
                return
            with _lock:
                _held.append(dict(msg, t=now)); del _held[:-15]
            print(f"Nachricht von {msg.get('sender')}: beim Zocken – später gesammelt")
            return
        if _whatsapp_vorne() and _idle_seconds() < 120:   # du bist gerade in WhatsApp: siehst du selbst
            print(f"Nachricht von {msg.get('sender')}: WhatsApp ist vorne – keine Ansage")
            return
        if _mute.get(_ck(msg), 0) > now or now - _front["t"] < QUIET_AFTER_WA or _mode_hold():   # Chat ignoriert / WhatsApp gerade erst zu / Fokus, Kino
            with _lock:
                _held.append(dict(msg, t=now)); del _held[:-15]
            print(f"Nachricht von {msg.get('sender')}: zurückgehalten (später gesammelt)")
            return
    for k in ("sender", "chat", "text", "transcript"):
        if isinstance(msg.get(k), str):
            msg[k] = re.sub(r"[\u200e\u200f\u202a-\u202e]", "", msg[k]).strip()
    if not msg.get("force") and _idle_seconds() > 20 * 60:   # niemand am PC: nicht in den leeren Raum reden
        print(f"Nachricht von {msg.get('sender')}: PC unbenutzt, keine Ansage")
        return
    if msg.get("kind") == "offer" and msg.get("action") not in ("update", "shutdown"):   # Angebote, die er nie annimmt: gar nicht erst
        import pc_lernen
        if not pc_lernen.allowed("angebot:" + str(msg.get("action") or msg.get("title") or "offer")):
            print("Angebot pausiert (wird nie angenommen):", msg.get("title"))
            return
    with _lock:
        _announce.append(dict(msg, t=time.time()))
        del _announce[:-5]
    if msg.get("kind") in ("say", "offer"):
        print(f"Ansage vom Handy: {msg.get('question') or msg.get('text')}")
    else:
        print(f"Nachricht von {msg.get('sender')} ({'Sprachnachricht' if msg.get('voice') else 'Text'}) – wird angesagt")


def take_announce() -> bool:
    """Für die Hörschleife: gibt es etwas anzusagen? Dann läuft "__nachricht__" wie ein Befehl."""
    with _lock:
        return bool(_announce)


def announce_still() -> bool:
    """
    Ist die nächste Ansage eine reine Durchsage? (ETS2-Hinweise zum Beispiel.)
    Dann wird sie gesagt und sonst nichts: kein Gong, kein Unterbrechen, kein Weiterhören.
    Du sollst im Spiel weiterreden können, ohne dass er das für einen Befehl hält.
    """
    with _lock:
        return bool(_announce and _announce[0].get("ohne_antwort"))


def awaiting() -> bool:
    return PENDING is not None and time.time() - PENDING.get("t", 0) < ACTIVE_FOR


def _end(t: str) -> str:
    t = str(t or "").strip()
    return t if t.endswith((".", "!", "?", "…")) else t + "."


def _who(m: dict) -> str:
    s, c = str(m.get("sender") or "").strip(), str(m.get("chat") or "").strip()
    return f"{s} in {c}" if c and s and c.lower() != s.lower() else (s or c or "Jemand")


def announce_text() -> str:
    global PENDING
    with _lock:
        if not _announce:
            return "Keine neue Nachricht."
        m = _announce.pop(0)
    m["t"] = time.time()
    if m.get("kind") == "say":   # Briefing, Begrüßung, "jetzt los" …
        PENDING = None
        return m.get("text") or "…"
    PENDING = m
    if m.get("kind") == "held":   # gesammelt: "Du hast Nachrichten von Alex und Mama bekommen."
        m["stage"] = "held"
        n = m.get("names") or []
        wer = n[0] if len(n) == 1 else ", ".join(n[:-1]) + " und " + n[-1]
        anz = len(m.get("msgs") or [])
        return f"Übrigens, du hast {'eine Nachricht' if anz == 1 else f'{anz} Nachrichten'} von {wer} bekommen. Soll ich sie vorlesen, oder ignorieren?"
    if m.get("kind") == "offer":   # "Dein Wochenrückblick ist da. Soll ich ihn vorlesen?"
        import pc_lernen
        lk = "angebot:" + str(m.get("action") or m.get("title") or "offer")
        if m.get("action") not in ("update", "shutdown") and not pc_lernen.allowed(lk):   # nimmt er eh nie an
            PENDING = None
            return "Okay."
        m["stage"] = "offer"; m["lern"] = lk
        if m.get("action") not in ("update", "shutdown"):
            pc_lernen.shown(lk)
        return m.get("question") or "Soll ich?"
    if ASK_FIRST and m.get("kind") not in ("say", "offer") and not m.get("test"):   # erst nur fragen – "egal" verwirft sie (bleibt in WhatsApp ungelesen)
        m["stage"] = "ask"
        art = "Sprachnachricht" if m.get("voice") else "Nachricht"
        return f"Neue {art} von {_who(m)} – soll ich weitermachen, oder ist sie egal?"
    return _content(m)


def _content(m: dict) -> str:
    if m.get("voice"):
        m["stage"] = "voice"
        return f"{_who(m)} hat dir eine Sprachnachricht geschickt. Soll ich sie vorlesen oder abspielen?"
    m["stage"] = "after"
    return f"Nachricht von {_who(m)}: {_end(m.get('text', ''))} Willst du antworten, oder soll ich?"


def _play(m: dict) -> str:
    data = m.get("audio")
    if not data:
        return "Die Sprachnachricht selbst habe ich nicht bekommen. Soll ich sie vorlesen?"
    path = os.path.join(tempfile.gettempdir(), "jarvis_sprachnachricht.ogg")
    with open(path, "wb") as f:
        f.write(base64.b64decode(data))
    try:
        import sounddevice as sd
        import soundfile as sf
        audio, rate = sf.read(path, dtype="float32")
        sd.play(audio, rate)
        sd.wait()   # bis zum Ende, danach kommt die Frage
        return ""
    except Exception as e:
        print(f"Abspielen über soundfile ging nicht ({e}), nehme den Standard-Player")
        try:
            os.startfile(path)   # type: ignore[attr-defined]
            time.sleep(min(60, max(4, len(data) / 4000)))
        except Exception:
            return "Abspielen ging nicht. Soll ich sie vorlesen?"
        return ""


def _transcribe(m: dict) -> str:
    """Sprachnachricht am PC in Text umwandeln (Groq Whisper), falls das Handy keinen Text mitgeschickt hat."""
    if m.get("transcript") or not m.get("audio"):
        return m.get("transcript") or ""
    try:
        import json
        import urllib.request
        import uuid
        import pc_ai
        key = pc_ai.groq_key()
        if not key:
            return ""
        audio = base64.b64decode(m["audio"])
        t = umwandeln(audio)
        if t:
            m["transcript"] = t
            return t
    except Exception as e:
        print(f"Sprachnachricht umwandeln ging nicht: {e}")
    return ""


def umwandeln(audio: bytes, name: str = "sprachnachricht.ogg", typ: str = "audio/ogg") -> str:
    """Ton -> Text über Groq (Whisper)."""
    try:
        import json
        import urllib.request
        import uuid
        import pc_ai
        key = pc_ai.groq_key()
        if not key:
            return ""
        for model in ("whisper-large-v3-turbo", "whisper-large-v3"):
            b = "----jarvis" + uuid.uuid4().hex
            parts = []
            for k, v in (("model", model), ("language", "de"), ("response_format", "json")):
                parts.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
            parts.append(f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="{name}"\r\n'
                         f'Content-Type: {typ}\r\n\r\n'.encode() + audio + b"\r\n")
            parts.append(f"--{b}--\r\n".encode())
            req = urllib.request.Request("https://api.groq.com/openai/v1/audio/transcriptions", data=b"".join(parts),
                                         headers={"Authorization": f"Bearer {key}", "User-Agent": "Jarvis",
                                                  "Content-Type": f"multipart/form-data; boundary={b}"})
            try:
                with urllib.request.urlopen(req, timeout=40) as r:
                    t = json.loads(r.read().decode("utf-8")).get("text", "").strip()
                    if t:
                        return t
            except Exception as e:
                print(f"Sprachnachricht umwandeln mit {model} ging nicht: {e}")
    except Exception as e:
        print(f"Sprachnachricht umwandeln ging nicht: {e}")
    return ""


def wa_style(text: str) -> str:
    """Wie er schreibt: keine Punkte, Kommas, Strichpunkte, Doppelpunkte oder Gedankenstriche – ? ! und Emojis bleiben.
    Uhrzeiten (12:30), Zahlen (2,5) und Bindestriche in Wörtern (E-Mail) bleiben."""
    t = str(text or "").strip().strip('"„“')
    t = re.sub(r"\s+[–—-]+\s+", " ", t)              # Gedankenstriche
    t = re.sub(r"[–—]", " ", t)
    t = re.sub(r"(?<!\d)[.,;:](?!\d)", " ", t)       # Satzzeichen, aber nicht in 12:30 oder 2,5
    t = re.sub(r"(?<=\d)[.,;:](?=\s|$)", " ", t)     # "um 5." am Ende
    t = re.sub(r"\.{2,}|…", " ", t)
    t = re.sub(r"\s*\n\s*", " ", t)          # eine durchgehende Nachricht, keine Zeilenumbrüche/"Häppchen"
    t = re.sub(r"[ \t]{2,}", " ", t)
    t = re.sub(r" +([?!])", r"\1", t)
    return t.strip()


def _stil_file() -> str:
    import os, sys
    base = os.path.dirname(sys.executable) if getattr(sys, "frozen", False) else os.path.dirname(os.path.abspath(__file__))
    return os.path.join(base, "schreibstil.json")


def _stil_load() -> list:
    try:
        import json
        with open(_stil_file(), encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return []


def stil_lernen(text: str):
    """Echte Nachrichten von ihm (selbst geschrieben/diktiert) als Stil-Beispiele merken."""
    t = (text or "").strip()
    if len(t) < 2 or t.startswith("(") or len(t) > 300:
        return
    try:
        import json
        a = [x for x in _stil_load() if x != t] + [t]
        with open(_stil_file(), "w", encoding="utf-8") as f:
            json.dump(a[-300:], f, ensure_ascii=False)
    except Exception:
        pass


def _draft(m: dict, wish: str = "") -> str:
    """Antwortvorschlag in seinem Namen. wish = Wunsch dazu ("auf Altdeutsch", "kürzer", "sag dass ich gleich komme")."""
    import pc_ai
    content = (_transcribe(m) if m.get("voice") else "") or m.get("text") or ""
    if m.get("voice") and not m.get("transcript"):
        content = "(eine Sprachnachricht, deren Inhalt ich nicht kenne)"
    verlauf = m.get("verlauf") or []
    for v in verlauf:   # was er selbst geschrieben hat, ist sein echter Stil
        if v.get("von") == "ich" and not str(v.get("text", "")).startswith("("):
            stil_lernen(str(v.get("text", "")))
    import random
    _all = _stil_load()
    stil = _all[-8:] + random.sample(_all[:-8], min(12, max(0, len(_all) - 8)))   # neueste + gemischte ältere
    sys_ = ("Du schreibst für den Nutzer eine kurze WhatsApp-Antwort in seinem Namen, so dass niemand merkt, dass "
            "sie nicht von ihm ist. Ich-Form, locker. Lies den bisherigen Verlauf: die Antwort muss zum Gespräch passen "
            "(worauf bezieht sich die neue Nachricht? auf seine letzte Nachricht oder Sprachnachricht?). "
            "Erfinde nichts über IHN (keine Pläne, Orte, Gefühle oder Erlebnisse von ihm). "
            "Ist eine Sachfrage dabei (Schule, Wissen, Fakten – z. B. 'wie geht die pq-Formel'), beantworte sie WIRKLICH RICHTIG, "
            "kurz und in seinem Ton – erfinde dort NICHTS und rate nicht, eine echte Sachfrage ist etwas anderes als Erfinden über sein Leben. "
            "Nur wenn wirklich unklar ist, worauf sich die Nachricht überhaupt bezieht, antworte kurz und neutral (z. B. 'Ok 👍', 'Alles klar') "
            "statt zu raten. "
            + ("Schreib GENAU in seinem Stil – Länge, Ton, Groß-/Kleinschreibung, Abkürzungen, Satzzeichen, Emojis wie in diesen echten "
               "Nachrichten von ihm: " + " | ".join(stil) + ". " if stil else "Wie ein Jugendlicher an Familie und Freunde, höchstens ein Emoji, meist 1 bis 2 Sätze. ")
            + (f"Was du über diese Person weißt (nutze es für Ton und Inhalt): {m.get('person')}. " if m.get("person") else "")
            + "WICHTIG: Er schreibt OHNE Punkt, Komma, Doppelpunkt und Bindestrich/Gedankenstrich – höchstens ? oder !. "
            + "GENAU EINE zusammenhängende Nachricht, EINE Zeile, KEIN Zeilenumbruch, keine Leerzeile, nicht mehrere kurze Häppchen "
            "hintereinander (nicht 'ja ja' dann neue Zeile 'haha' dann neue Zeile ein Emoji – das ist EINE Nachricht, kurz). "
            "Höchstens EIN Emoji, und auch das nur wenn's zu ihm passt – lieber keins als zu viele. "
            + "Wenn ein Wunsch angegeben ist, setze ihn genau um (Sprache, Stil, Länge, Inhalt). Gib nur den Antworttext zurück, sonst nichts.")
    prompt = ""
    if verlauf:
        prompt += "Bisheriger Verlauf (älteste zuerst):\n" + "\n".join(
            f"{'ER (der Nutzer)' if v.get('von') == 'ich' else v.get('von')}: {v.get('text')}" for v in verlauf[:-1]) + "\n\n"
    prompt += f"Neue Nachricht von {_who(m)}: {content}"
    if m.get("draft"):
        prompt += f"\nBisheriger Vorschlag: {m['draft']}"
    if wish:
        prompt += f"\nWunsch des Nutzers für die Antwort: {wish}"
    try:
        out = pc_ai.gemini_generate([{"role": "user", "parts": [{"text": prompt}]}],
                                    sys_, json_mode=False, max_tokens=300, timeout=15, fast=True)
        return wa_style(re.sub(r'^["„“]|["“”]$', "", (out or "").strip()))
    except Exception as e:
        print(f"Antwortvorschlag ging nicht: {e}")
        return ""


# "antworte auf Altdeutsch", "mach's kürzer", "netter", "sag noch, dass …" = Wunsch an den Vorschlag, kein Nachrichtentext
WISH = re.compile(r"^(?:auf|in|im|mit|ohne|als|so|kurz|kürzer|länger|netter|nett|freundlich\w*|lustig\w*|locker\w*|förmlich\w*|"
                  r"ernst\w*|höflich\w*|cooler|anders|nochmal|noch mal|neu|besser|mehr|weniger|englisch|deutsch|\w+deutsch|"
                  r"frag\w*|sag noch|schreib noch|und noch|aber)\b", re.I)
CHANGE = re.compile(r"^(?:mach(?:'s| es| das| sie)?|formulier\w*(?: es| das)?|änder\w*(?: es| das)?|schreib(?:'s| es| das| sie) |"
                    r"nimm|lieber|eher)\b", re.I)


def _propose(m: dict, wish: str = ""):
    if ON_STATUS:
        try:
            ON_STATUS("Einen Moment, ich formuliere …")
        except Exception:
            pass
    d = _draft(m, wish)
    if not d:
        m["stage"] = "dictate"
        return "Mir fällt gerade nichts Gutes ein. Was soll ich schreiben?"
    m.update(stage="confirm", draft=d)
    return f"Ich würde schreiben: {_end(d)} Passt das?"


def _literal(text: str, m: dict) -> str:
    """Diktierter Text; "dass er anrufen soll" wird zu einer richtigen Nachricht."""
    if re.match(r"^dass\b", text, re.I) or re.search(r"\bdass\b", text[:12], re.I):
        try:
            import pc_messages
            return pc_messages._rephrase(re.sub(r"^dass\s+", "", text, flags=re.I), str(m.get("sender") or ""), False)
        except Exception:
            pass
    stil_lernen(text)   # selbst diktiert = sein Stil
    return wa_style(text)


def send(m: dict, text: str) -> str:
    """Antwort senden: zuerst übers Handy (Benachrichtigung, nichts geht auf), sonst WhatsApp am PC."""
    import pc_handy
    text = wa_style(text)
    if m.get("voice_reply"):   # „… als Sprachnachricht“: Jarvis spricht die Antwort und schickt sie über WhatsApp am PC
        import pc_wavoice
        return pc_wavoice.send(str(m.get("chat") or m.get("sender") or ""), text, raw=True)
    if pc_handy.paired() and m.get("key"):
        r = pc_handy.ask("wa_reply", wait=20, key=m.get("key"), chat=m.get("chat"), text=text)
        if r and r.get("ok"):
            return f"Geschickt: {text}"
    try:
        import pc_messages
        return pc_messages.send_whatsapp(str(m.get("chat") or m.get("sender")), text)
    except Exception as e:
        return f"Senden ging nicht: {e}"


def handle(text: str):
    """Antworten auf eine Ansage. None = gehört nicht hierher."""
    global PENDING
    if text == "__nachricht__":
        return announce_text()
    if not awaiting():
        return None
    m, low = PENDING, (text or "").lower().strip(" .!?")
    m["t"] = time.time()
    # „antworte du, aber als Sprachnachricht“ – merken und aus dem Wunsch nehmen
    VR = r"[,\s]*(?:aber |und )?(?:schick(?:'s| es)? |mach(?:'s| es| das)? |antworte )?(?:als|per|mit einer|mit|in einer|eine) sprach ?nachricht\b|[,\s]*sprich (?:es|das) (?:ein|auf)\b"
    if re.search(VR, low):
        m["voice_reply"] = True
        text = re.sub(VR, "", text, flags=re.I).strip(" ,.")
        low = text.lower().strip(" .!?") or "ja"
        if m.get("stage") == "confirm" and low in ("ja", "aber", "und"):
            text, low = "ja", "ja"
    print(f"Nachrichten-Dialog ({m.get('stage')}): {text}")
    if m.get("stage") == "held":
        if re.search(r"\begal\b|ignorier|vergiss|unwichtig|nicht wichtig|nein|nö|nee|lass", low):
            PENDING = None
            for x in m.get("msgs") or []:
                _mute[_ck(x)] = time.time() + MUTE_CHAT
            return "Okay, ignoriert."
        if YES.match(low) or re.search(r"weiter|lies|vorlesen|zeig|sag|erzähl", low):
            PENDING = None
            with _lock:   # einzeln ansagen (ohne Zurückhalten)
                for x in (m.get("msgs") or [])[::-1]:
                    _announce.insert(0, dict(x, t=time.time()))
            return "Okay."
        return None
    if m.get("stage") == "ask":
        if re.search(r"\begal\b|ignorier|vergiss|unwichtig|nicht wichtig|später|nein|nö|nee|lass", low):
            PENDING = None
            _mute[_ck(m)] = time.time() + MUTE_CHAT   # weitere Nachrichten aus diesem Chat 5 Min. still, danach gesammelt
            return "Okay, ignoriert."
        if YES.match(low) or re.search(r"weiter|lies|vorlesen|was schreibt|zeig|sag|abspiel|anhör|erzähl", low):
            if re.search(r"abspiel|anhör|spiel", low) and m.get("voice"):
                m["stage"] = "voice"
                return _play(m)
            if re.search(r"lies|vorlesen", low) and m.get("voice"):
                m["stage"] = "voice"
                return handle("vorlesen")
            return _content(m)
        return None
    if m.get("stage") == "offer":
        if YES.match(low) or re.search(r"\b(?:vorlesen|lies|zeig|öffne|mach)\b", low):
            PENDING = None
            if m.get("lern"):
                import pc_lernen
                pc_lernen.used(m["lern"])
            if m.get("action") == "shutdown":
                import pc_alltag
                return pc_alltag.shutdown_sequence()
            if m.get("action") == "update" and ON_QUIT:
                import pc_update
                return pc_update.restart(ON_QUIT)
            if ON_SHOW and m.get("text"):
                try:
                    ON_SHOW(m.get("title") or "Vector", m["text"])
                except Exception:
                    pass
            return m.get("text") or "Okay."
        if NO.match(low):
            PENDING = None
            return "Okay, " + ("der PC bleibt an." if m.get("action") == "shutdown" else "dann beim nächsten Mal." if m.get("action") == "update" else "später.")
        return None
    # "antworte/schreib ihm: …" – Rest ist entweder der Text oder ein Wunsch ("auf Altdeutsch")
    direct = re.match(r"^(?:dann\s+|ok(?:ay)?\s+|ja\s+)?(?:antworte|antwort|schreib|schreibe|sag|sende)\w*\s*(?:ihm|ihr|ihnen|zurück)?\s*[:,]?\s+(.{2,})$",
                      text.strip(), re.I)
    rest = direct.group(1).strip() if direct else ""
    if direct and re.match(r"^du\b", rest, re.I):   # "antworte du (auf Englisch)"
        return _propose(m, re.sub(r"^du\b[,\s]*", "", rest, flags=re.I))
    if m.get("stage") == "voice":
        if re.search(r"abspiel|anmach|anhör|play|spiel", low):
            r = _play(m)
            m["stage"] = "after"
            return (r + " " if r else "") + "Willst du antworten, oder soll ich?"
        if re.search(r"vorles|lies|transkri|text", low):
            m["stage"] = "after"
            t = _transcribe(m) or "Ich konnte sie leider nicht in Text umwandeln."
            return f"{m.get('sender')} sagt: {_end(t)} Willst du antworten, oder soll ich?"
        if NO.match(low):
            PENDING = None
            return "Okay, später."
        m["stage"] = "after"   # gleich zur Antwort ("antworte du") – sonst unten weiter
    if m.get("stage") == "dictate":
        PENDING = None
        return send(m, _literal(rest or text.strip(), m))
    if m.get("stage") == "confirm":
        if YES.match(low) and not CHANGE.match(low):
            PENDING = None
            return send(m, m.get("draft", ""))
        nm = re.match(r"^(?:nein|nee|ne|nö)[,.!]?\s*(?:schreib|antworte|sag)\w*\s*(?:stattdessen\s+)?[:,]?\s*(.{2,})$", text.strip(), re.I)
        if nm and not WISH.match(nm.group(1)):
            PENDING = None
            return send(m, _literal(nm.group(1).strip(), m))
        if re.match(r"^(?:nein|nee|ne|nö)\W*$", low):
            m["stage"] = "dictate"
            return "Okay. Was soll ich stattdessen schreiben?"
        if NO.match(low) and len(low.split()) <= 3:
            PENDING = None
            return "Okay, ich schicke nichts."
        if direct and not WISH.match(rest) and not CHANGE.match(text.strip()):
            PENDING = None
            return send(m, _literal(rest, m))
        # alles andere ist ein Änderungswunsch: "auf Altdeutsch", "mach's kürzer", "sag noch, dass ich später komme"
        wish = re.sub(r"^(?:nein|nee|ne|nö)[,.!]?\s*", "", text.strip(), flags=re.I)
        return _propose(m, wish)
    # stage "after": antworten?
    if direct:
        if WISH.match(rest) or CHANGE.match(rest):
            return _propose(m, rest)
        PENDING = None
        return send(m, _literal(rest, m))
    if re.search(r"\b(?:antworte du|schreib du|mach du|du antwortest|antworte mal|antworte für mich|schlag was vor|du)\b", low) \
            and not re.search(r"\bich\b", low):
        return _propose(m, re.sub(r"^.*?\b(?:antworte du|schreib du|mach du|du antwortest|du)\b[,\s]*", "", text, flags=re.I).strip())
    if re.search(r"\b(?:ich antworte|ich schreib|ich sag dir|ich diktier)\w*", low) or YES.match(low):
        m["stage"] = "dictate"
        return "Was soll ich schreiben?"
    if NO.match(low):
        PENDING = None
        return "Okay, ich lass es."
    return None

"""
Sprachassistent mit Weckwort (Windows). Baut auf pc_steuerung.py auf.

Beide Dateien müssen im selben Ordner liegen.
Setup:  pip install pyautogui sounddevice numpy SpeechRecognition
Start:  python pc_assistent.py

Ablauf: Sag das Weckwort, gleich danach den Befehl ("Jarvis, öffne Discord")
oder erst das Weckwort, auf den Piepton warten und dann den Befehl sagen.
Für freie Sätze ("mach mir was Entspanntes an") brauchst du GEMINI_API_KEY.

HINWEIS: Die Spracherkennung läuft über den kostenlosen Google-Dienst.
Dabei wird alles, was das Mikrofon als Sprache erkennt, zur Texterkennung
an Google gesendet, auch Sätze ohne Weckwort. Wer das nicht möchte, nutzt
besser eine Offline-Erkennung (kann ich dir einbauen).
"""

import collections
import os
import queue
import re
import sys
import time

import numpy as np
import sounddevice as sd
import speech_recognition as sr

import pc_cancel
import pc_steuerung
from pc_steuerung import ask_ai, handle_fixed
import pc_ai

# --- Einstellungen ----------------------------------------------------------
WAKE_WORDS = ["lumi"]  # hier dein Weckwort (auch mehrere Schreibweisen) eintragen


def wake_norm(s: str) -> str:
    """
    Lautschrift-artig vereinfachen, damit gleich klingende Schreibweisen gleich werden.
    Die Spracherkennung schreibt "Lumie" oder "Lummi", eingestellt ist aber "Lumi". Ein reiner Textvergleich findet das nie, und bei einem Abstandsvergleich ist
    schon ein Buchstabe vom Toleranzbudget weg, bevor es überhaupt um Verhören geht.
    """
    s = s.lower()
    for a, b in (("ä", "e"), ("ö", "o"), ("ü", "u"), ("ß", "s"), ("sch", "j"), ("ch", "j"),
                 ("v", "w"), ("ph", "f"), ("c", "k"), ("q", "k"), ("y", "i"), ("ie", "i"), ("z", "ts")):
        s = s.replace(a, b)
    s = re.sub(r"(.)\1+", r"\1", s)
    s = re.sub(r"\b(?:hei|he|hai)(?=lumi)", "", s)   # „Heilumi“ = „Hey Lumi“ zusammengezogen
    return re.sub(r"[^a-z0-9 ]", " ", s).strip()


def _abstand(a: str, b: str) -> int:
    d = list(range(len(b) + 1))
    for i in range(1, len(a) + 1):
        prev, d[0] = d[0], i
        for j in range(1, len(b) + 1):
            prev, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, prev + (0 if a[i - 1] == b[j - 1] else 1))
    return d[len(b)]


def wake_treffer(text: str, words=None, toleranz: int = 1):
    """
    Steckt das Weckwort im Text? Gibt (Weckwort, Rest dahinter) zurück, sonst (None, "").
    Prüft auch zwei Wörter zusammen ("vek tor") – die Erkennung trennt das Wort gern.
    """
    words = words or WAKE_WORDS
    toks = [t for t in wake_norm(text or "").split(" ") if t]
    if not toks:
        return None, ""
    roh = (text or "").split()
    for w in words:
        ziel = wake_norm(w).replace(" ", "")
        if not ziel:
            continue
        # Kurze Namen wie Lumi ohne Toleranz: mit einem Buchstaben Abstand wären auch „Lumpi“, „Umi“ oder „Limi“ gemeint
        tol = 0 if len(ziel) <= 5 else max(0, toleranz)
        if ziel == "lumi":
            toks = ["lumi" if t in ("lomi", "lumy", "lume") else t for t in toks]
        for i in range(len(toks)):
            for span in (1, 2):
                if i + span > len(toks):
                    continue
                kand = "".join(toks[i:i + span])
                if abs(len(kand) - len(ziel)) > tol + 1:
                    continue
                if _abstand(kand, ziel) <= tol:
                    return w, " ".join(roh[i + span:]).strip(" ,.!?")
    return None, ""
LANGUAGE = "de-DE"
RATE = 16000
BLOCK = 1600  # 0,1 Sekunden pro Block
SILENCE_BLOCKS = 7  # 0,7 s Stille beendet einen Satz
MAX_BLOCKS = 150  # maximal 15 s pro Satz
LONG_SILENCE_BLOCKS = 18  # nach dem Aktivierungswort: 1,8 s Pause erlaubt (Einstellung "Nachdenkpause"), damit lange Sätze nicht abreißen
LONG_MAX_BLOCKS = 600     # und bis zu 60 s am Stück
MIN_THRESHOLD = 300  # Mindestlautstärke, ab der Sprache erkannt wird

# --- Grundrauschen laufend mitmessen ------------------------------------------------------------
# calibrate() misst einmal beim Start, in einem ruhigen Zimmer. Macht später ein Spiel Sound über die
# Boxen, liegt das Rauschen über dieser Schwelle: dann hört er ununterbrochen "Sprache", nimmt 15
# Sekunden Motorgeräusch auf und kommt nie dazu, DICH zu hören. Genau das war im ETS-Modus kaputt.
# Darum läuft das Grundrauschen jetzt mit. Gemessen wird es als Minimum der letzten Sekunden –
# Sprache hat Lücken, Rauschen nicht, also ist das Minimum das Rauschen, auch während man redet.
_PEGEL = collections.deque(maxlen=50)      # letzte 5 Sekunden
# jetzt = aktueller Pegel, grund = Grundrauschen, thr = daraus errechnete Schwelle, max = laut gemessen.
# Die Einstellungen lesen das, damit man beim Einstellen SIEHT, was das Mikrofon liefert, statt zu raten.
MESSUNG = {"jetzt": 0.0, "grund": 0.0, "thr": 0.0, "max": 0.0, "gesagt": 0.0, "t": 0.0}

# Von den Einstellungen gesetzt:
EMPFINDLICHKEIT = 5     # 1 = unempfindlich (nur laut), 10 = sehr empfindlich
SCHWELLE_FEST = 0       # 0 = automatisch; sonst genau dieser Wert, egal was gemessen wird


def messung() -> dict:
    return dict(MESSUNG)


def _schwelle(block: bytes, basis: float) -> float:
    """
    Ab welchem Pegel gilt es als Sprache?

    Automatisch heißt: etwas über dem Grundrauschen, und das Grundrauschen ist das Minimum der
    letzten fünf Sekunden (Sprache hat Lücken, Rauschen nicht). Das muss so sein, weil sonst im
    lauten Spiel durchgehend "Sprache" erkannt wird – aber bei einem Mikrofon mit hohem
    Grundrauschen kann die Schwelle genau dadurch ÜBER die eigene Stimme steigen, und dann hört er
    gar nichts mehr. Darum gibt es den Regler: er verschiebt die Automatik, und ein fester Wert
    schaltet sie ganz ab.
    """
    p = rms(block)
    _PEGEL.append(p)
    MESSUNG["jetzt"] = p
    if p > MESSUNG["max"] or time.time() - MESSUNG["t"] > 20:
        MESSUNG["max"] = p
        MESSUNG["t"] = time.time()
    if SCHWELLE_FEST and SCHWELLE_FEST > 0:
        MESSUNG["thr"] = float(SCHWELLE_FEST)
        if len(_PEGEL) >= 12:
            MESSUNG["grund"] = min(_PEGEL)
        return float(SCHWELLE_FEST)
    if len(_PEGEL) < 12:
        return max(MIN_THRESHOLD, basis)
    grund = min(_PEGEL)
    MESSUNG["grund"] = grund
    # Regler: 5 ist die Mitte, 1 macht die Schwelle fast doppelt so hoch, 10 halbiert sie.
    f = max(0.35, 1.0 + (5 - int(EMPFINDLICHKEIT or 5)) * 0.15)
    # In einem ruhigen Raum bleibt es GENAU wie vorher. Die Anpassung ist für den Fall gedacht, dass
    # ein Spiel über die Boxen läuft - sie darf in der Stille nichts verändern, sonst behebt sie ein
    # Problem und schafft ein anderes. Genau das ist heute passiert: am PC ging das Weckwort nicht
    # mehr, weil die Schwelle mitgewandert ist, wo es gar nichts zu wandern gab.
    if grund < 400:
        thr = max(MIN_THRESHOLD * (f if f < 1 else 1.0), MIN_THRESHOLD)
    else:
        thr = max(MIN_THRESHOLD, min(grund * 2.2 * f, grund + 700.0 * f))
    MESSUNG["thr"] = thr
    if abs(thr - MESSUNG["gesagt"]) > max(250.0, MESSUNG["gesagt"] * 0.4):
        MESSUNG["gesagt"] = thr
        print(f"Hörschwelle: {thr:.0f} (Grundrauschen {grund:.0f}, Regler {EMPFINDLICHKEIT})")
    # Diagnose: "er hat mich gehört, aber es hat nicht gereicht" ist von "er hört gar nichts" sonst
    # nicht zu unterscheiden. Beides zu sehen ist der halbe Weg zur richtigen Einstellung.
    if thr * 0.55 < p <= thr and time.time() - MESSUNG.get("knapp", 0) > 4:
        MESSUNG["knapp"] = time.time()
        print(f"Knapp zu leise: Pegel {p:.0f}, Schwelle {thr:.0f} – Regler höher stellen oder näher ans Mikrofon.")
    return thr
INPUT_DEVICE = None  # None = Standardmikrofon; sonst Nummer aus "py pc_assistent.py --geraete"


# --- Hilfsfunktionen --------------------------------------------------------
def rms(block: bytes) -> float:
    a = np.frombuffer(block, dtype=np.int16).astype(np.float32)
    return float(np.sqrt(np.mean(a * a))) if a.size else 0.0


def beep():
    try:
        import winsound

        winsound.Beep(880, 150)
    except Exception:
        print("\a", end="")


def drain(q: queue.Queue):
    while not q.empty():
        try:
            q.get_nowait()
        except queue.Empty:
            break


def calibrate(q: queue.Queue) -> float:
    print("Messe Umgebungslautstärke, bitte kurz ruhig sein ...")
    levels = []
    end = time.time() + 1.5
    while time.time() < end:
        try:
            levels.append(rms(q.get(timeout=1)))
        except queue.Empty:
            pass
    ambient = sum(levels) / len(levels) if levels else 0
    threshold = max(MIN_THRESHOLD, ambient * 2.5)
    print(f"Grundrauschen: {ambient:.0f}, Schwelle: {threshold:.0f}")
    return threshold


def pegel_bericht():
    """Alle 20 Sekunden eine Zeile mit den gemessenen Werten – damit man beim Einstellen nicht rät."""
    if time.time() - MESSUNG.get("bericht", 0) < 20:
        return
    MESSUNG["bericht"] = time.time()
    print(f"Pegel: jetzt {MESSUNG['jetzt']:.0f}, Grundrauschen {MESSUNG['grund']:.0f}, "
          f"Schwelle {MESSUNG['thr']:.0f}, lauteste Spitze {MESSUNG['max']:.0f}")


def listen_utterance(
    q: queue.Queue,
    threshold: float,
    max_wait: float | None = None,
    on_progress=None,
    progress_every: int = 8,
    long_pause=None,
):
    """Wartet auf Sprache und gibt die Rohdaten eines Satzes zurück.

    on_progress(rohdaten) wird während des Sprechens etwa alle 0,8 s mit dem
    bisher Aufgenommenen aufgerufen (für die Live-Anzeige)."""
    pre = collections.deque(maxlen=3)
    frames: list[bytes] = []
    speaking = False
    silence = 0
    since_progress = 0
    start = time.time()
    gen = pc_cancel.GEN
    while True:
        if pc_cancel.changed(gen):  # per X abgebrochen: Aufnahme verwerfen
            return None
        try:
            block = q.get(timeout=1)
        except queue.Empty:
            if max_wait and not speaking and time.time() - start > max_wait:
                return None
            continue
        loud = rms(block) > _schwelle(block, threshold)
        if not speaking:
            pegel_bericht()
            pre.append(block)
            if loud:
                speaking = True
                frames = list(pre)
                silence = 0
            elif max_wait and time.time() - start > max_wait:
                return None
        else:
            frames.append(block)
            since_progress += 1
            if on_progress and since_progress >= progress_every:
                since_progress = 0
                on_progress(b"".join(frames))
            silence = 0 if loud else silence + 1
            lng = bool(long_pause and long_pause())   # Aktivierungswort erkannt: ausreden lassen
            if silence >= (LONG_SILENCE_BLOCKS if lng else SILENCE_BLOCKS) or len(frames) >= (LONG_MAX_BLOCKS if lng else MAX_BLOCKS):
                return b"".join(frames)


def listen_while(q: queue.Queue, haelt, max_s: float = 90.0) -> bytes | None:
    """
    Aufnehmen, solange [haelt]() True ist – fürs Gedrückthalten einer Taste.
    Keine Pausenerkennung: DU entscheidest mit der Taste, wann der Satz zu Ende ist. Darum darf man
    hier auch mitten im Satz nachdenken, ohne dass er abschneidet.
    Was beim Drücken schon im Puffer lag, wird mitgenommen (sonst fehlt das erste Wort).
    """
    frames: list[bytes] = []
    start = time.time()
    while haelt() and time.time() - start < max_s:
        try:
            frames.append(q.get(timeout=0.2))
        except queue.Empty:
            pass
    # Nachlauf: die letzten Blöcke sind beim Loslassen noch unterwegs
    end = time.time() + 0.3
    while time.time() < end:
        try:
            frames.append(q.get(timeout=0.1))
        except queue.Empty:
            break
    raw = b"".join(frames)
    return raw if len(raw) >= RATE else None      # unter einer halben Sekunde: nur angetippt


def transcribe(recognizer: sr.Recognizer, raw: bytes, quiet: bool = False) -> str:
    audio = sr.AudioData(raw, RATE, 2)
    t0 = time.time()
    try:
        text = recognizer.recognize_google(audio, language=LANGUAGE)
        if not quiet:
            print(f"Zeit: Spracherkennung {time.time() - t0:.1f} s")
        return text
    except sr.UnknownValueError:
        if not quiet:
            print("(Sprache erkannt, aber nicht verstanden)")
        return ""
    except sr.RequestError as e:
        if not quiet:
            print(f"Spracherkennung nicht erreichbar: {e}")
        return ""


def execute(command: str, ai_available: bool):
    print(f"Befehl: {command}")
    result = handle_fixed(command)
    if result is None:
        result = (
            ask_ai(command)
            if ai_available
            else "Das verstehe ich nur mit Gemini-Schlüssel (freie Sätze)."
        )
    print(result)


# --- Hauptschleife ----------------------------------------------------------
def main():
    if "--geraete" in sys.argv:
        print(sd.query_devices())
        return
    ai_available = pc_ai.available()
    recognizer = sr.Recognizer()
    q: queue.Queue = queue.Queue()

    def callback(indata, frames, t, status):
        q.put(bytes(indata))

    with sd.RawInputStream(
        samplerate=RATE,
        blocksize=BLOCK,
        dtype="int16",
        channels=1,
        device=INPUT_DEVICE,
        callback=callback,
    ):
        try:
            print("Mikrofon:", sd.query_devices(INPUT_DEVICE, "input")["name"])
        except Exception:
            pass
        threshold = calibrate(q)
        print(f"Bereit. Weckwort: {', '.join(WAKE_WORDS)}. KI-Modus: {'an' if ai_available else 'aus'}. Beenden mit Strg+C.")
        try:
            while True:
                raw = listen_utterance(q, threshold)
                text = transcribe(recognizer, raw).lower()
                if not text:
                    continue
                print(f"Gehört: {text}")
                wake = next((w for w in WAKE_WORDS if w in text), None)
                if not wake:
                    continue
                command = text.split(wake, 1)[1].strip(" ,.!?")
                if not command:
                    beep()
                    print("Ich höre ...")
                    raw = listen_utterance(q, threshold, max_wait=6)
                    if raw is None:
                        continue
                    command = transcribe(recognizer, raw).strip()
                    if not command:
                        continue
                execute(command, ai_available)
                drain(q)
                if pc_steuerung.QUIT_REQUESTED:
                    print("Beendet.")
                    break
        except KeyboardInterrupt:
            print("Beendet.")


if __name__ == "__main__":
    main()

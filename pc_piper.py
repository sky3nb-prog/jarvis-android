"""
Schnelle Stimme am PC – läuft komplett auf dem PC (Piper, kostenlos, kein Internet nötig, ein Satz in ~0,2 s).
Wie die Stimme am Handy: keine Wartezeit auf einen Online-Dienst. Beim ersten Start lädt Jarvis Piper (≈ 25 MB) und
die deutsche Stimme „Thorsten“ (≈ 65 MB) einmal in den Ordner „piper“ neben dem Programm; danach geht alles offline.
Ein Piper-Prozess bleibt im Hintergrund geladen, damit jeder Satz sofort kommt.
"""
import json
import os
import shutil
import subprocess
import threading
import time
import urllib.request
import zipfile

import pc_lumi_stimme
from pc_apps import base_dir

PIPER_ZIP = "https://github.com/rhasspy/piper/releases/download/2023.11.14-2/piper_windows_amd64.zip"
VOICE = "de_DE-thorsten-medium"   # aktuelle Stimme (Einstellung „piper_voice“)
BASE_URL = "https://huggingface.co/rhasspy/piper-voices/resolve/v1.0.0/de/de_DE/"
# Deutsche Stimmen zur Auswahl (werden erst geladen, wenn du sie auswählst)
VOICES = [("Thorsten (männlich, Standard)", "de_DE-thorsten-medium"),
          ("Lumi (weiblich, lebendig)", "lumi"),
          ("Lumi klar (weiblich, etwas ruhiger)", "lumi-klar"),
          ("Lumi sanft (weiblich, tiefer)", "lumi-sanft"),
          ("Thorsten HD (männlich, natürlicher)", "de_DE-thorsten-high"),
          ("Karlsson (männlich)", "de_DE-karlsson-low"),
          ("Pavoque (männlich, tief)", "de_DE-pavoque-low"),
          ("Kerstin (weiblich)", "de_DE-kerstin-low"),
          ("Ramona (weiblich)", "de_DE-ramona-low"),
          ("Eva (weiblich, sehr schnell)", "de_DE-eva_k-x_low")]


def set_voice(v: str):
    global VOICE
    if v and any(v == x for _, x in VOICES):
        VOICE = v


def _voice_url(v: str, ext: str) -> str:
    _, name, q = v.split("-", 2)
    return f"{BASE_URL}{name}/{q}/{v}{ext}?download=true"
NO_WINDOW = 0x08000000
STATE = {"status": "", "busy": False}
_proc = {"p": None, "lock": threading.Lock()}


def folder() -> str:
    # Ordner nur mit einfachen Buchstaben (der Programmordner liegt unter „الصور“ – damit kommt Piper nicht zurecht)
    la = os.environ.get("LOCALAPPDATA") or ""
    if la and la.isascii():
        return os.path.join(la, "JarvisPiper")
    return os.path.join(base_dir(), "piper")


def exe() -> str:
    return os.path.join(folder(), "piper", "piper.exe")


def model(v: str = "") -> str:
    return os.path.join(folder(), (v or VOICE) + ".onnx")


def ready(v: str = "") -> bool:
    """Ist die (gewählte) Stimme geladen?"""
    v = v or VOICE
    if v in pc_lumi_stimme.STIMMEN:
        return pc_lumi_stimme.ready(folder())
    return os.path.exists(exe()) and os.path.exists(model(v)) and os.path.exists(model(v) + ".json")


def jetzt() -> str:
    """Womit er gerade spricht: die gewählte Stimme oder, solange die noch lädt, Thorsten. "" = keine da."""
    return next((v for v in (VOICE, "de_DE-thorsten-medium") if ready(v)), "")


def _get(url: str, dst: str):
    tmp = dst + ".part"
    req = urllib.request.Request(url, headers={"User-Agent": "Jarvis-PC"})
    with urllib.request.urlopen(req, timeout=60) as r, open(tmp, "wb") as f:
        shutil.copyfileobj(r, f, 1 << 20)
    os.replace(tmp, dst)


def install():
    """Einmal herunterladen (im Hintergrund beim Start). Ohne Erfolg bleibt die Online-Stimme."""
    while STATE["busy"]:
        time.sleep(0.5)
    if ready():
        return
    STATE["busy"] = True
    try:
        os.makedirs(folder(), exist_ok=True)
        if VOICE in pc_lumi_stimme.STIMMEN:
            pc_lumi_stimme.install(folder(), lambda t: STATE.update(status=t))
            STATE["status"] = "bereit" if ready() else "unvollständig"
            print("Lumis Stimme:", STATE["status"])
            return
        if not os.path.exists(exe()):
            STATE["status"] = "lade Piper …"
            z = os.path.join(folder(), "piper.zip")
            _get(PIPER_ZIP, z)
            with zipfile.ZipFile(z) as zf:
                zf.extractall(folder())
            os.remove(z)
        for ext in (".onnx", ".onnx.json"):
            p = os.path.join(folder(), VOICE + ext)
            if not os.path.exists(p):
                STATE["status"] = "lade Stimme …"
                _get(_voice_url(VOICE, ext), p)
        STATE["status"] = "bereit" if ready() else "unvollständig"
        print("Schnelle Stimme (Piper):", STATE["status"])
    except Exception as e:
        STATE["status"] = f"Download ging nicht: {e}"
        print("Schnelle Stimme (Piper):", e)
    finally:
        STATE["busy"] = False


def install_async():
    threading.Thread(target=install, daemon=True, name="piper-install").start()


def _start(length_scale: float, v: str):
    p = _proc["p"]
    if p and p.poll() is None and getattr(p, "_ls", None) == length_scale and getattr(p, "_m", None) == model(v):
        return p
    if p:
        try:
            p.kill()
        except Exception:
            pass
    out = os.path.join(folder(), "out")
    os.makedirs(out, exist_ok=True)
    p = subprocess.Popen([exe(), "--model", model(v), "--json-input", "--output_dir", out, "--length_scale", f"{length_scale:.2f}",
                          "--sentence_silence", "0.15"],
                         stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                         cwd=os.path.dirname(exe()), creationflags=NO_WINDOW, text=True, encoding="utf-8", bufsize=1)
    p._ls = length_scale
    p._m = model(v)
    _proc["p"] = p
    return p


def synth(text: str, rate: int = 0, timeout: float = 8.0) -> str:
    """Text -> Pfad zu einer WAV. rate -10..10 (Sprechtempo wie in den Einstellungen)."""
    v = jetzt()
    if not v:
        raise RuntimeError("Piper ist noch nicht da")
    try:
        import pc_laut
        text = pc_laut.laut(text) or text   # „Sir“, „WhatsApp“, „Update“ … richtig aussprechen
    except Exception:
        pass
    ls = max(0.6, min(1.4, 1.0 - rate * 0.035))
    out = os.path.join(folder(), "out", f"s{int(time.time() * 1000)}_{threading.get_ident() % 1000}.wav")
    if v in pc_lumi_stimme.STIMMEN:
        try:
            os.makedirs(os.path.dirname(out), exist_ok=True)
            pc_lumi_stimme.synth(folder(), v, text, rate, out)
            _cleanup()
            return out
        except Exception as e:
            STATE["status"] = f"Lumis Stimme ging nicht: {e}"
            print(STATE["status"])
            v = "de_DE-thorsten-medium"
            if not ready(v):
                raise
    with _proc["lock"]:
        p = _start(ls, v)
        p.stdin.write(json.dumps({"text": text, "output_file": out}, ensure_ascii=True) + "\n")
        p.stdin.flush()
        res = {}

        def rd():
            try:
                res["line"] = p.stdout.readline()
            except Exception as e:
                res["err"] = e
        t = threading.Thread(target=rd, daemon=True)
        t.start()
        t.join(timeout)
        if t.is_alive() or not os.path.exists(out):
            try:
                p.kill()
            except Exception:
                pass
            _proc["p"] = None
            raise RuntimeError("Piper hat nicht geantwortet")
    _cleanup()
    return out


def _cleanup():
    d = os.path.join(folder(), "out")
    try:
        fs = sorted((os.path.join(d, f) for f in os.listdir(d)), key=os.path.getmtime)
        for f in fs[:-40]:
            os.remove(f)
    except Exception:
        pass


def warm():
    """Beim Start einmal laden, damit der erste Satz sofort kommt."""
    if jetzt():
        try:
            synth("Bereit.", 0, 20)
        except Exception as e:
            print("Piper-Start:", e)

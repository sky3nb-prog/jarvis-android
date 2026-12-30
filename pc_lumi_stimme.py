"""
Lumis Stimme am PC (Supertonic 3, läuft komplett auf dem PC, kein Internet beim Sprechen).
Dieselbe Stimme wie am Handy (PiperPhone.kt). Beim ersten Auswählen lädt Vector einmal die Rechenbibliothek
sherpa-onnx (≈ 17 MB, offizielles PyPI-Paket, Prüfsumme fest eingetragen) und das Stimmmodell (≈ 125 MB) in den Stimmen-Ordner.
Die Bibliothek wird direkt angesprochen (ctypes), deshalb muss am Programm-Bauen nichts geändert werden.
Modell: Supertone Inc., Lizenz OpenRAIL-M; sherpa-onnx: Apache 2.0.
"""
import ctypes as C
import hashlib
import json
import os
import shutil
import tarfile
import threading
import urllib.request
import wave
import zipfile

VERSION = "1.13.8"   # gehört zu den Strukturen unten, nur zusammen ändern
BIB_URL = "https://files.pythonhosted.org/packages/94/38/64356ad97f68fffcf01fe7545407ad18a2ea86c1ffae5b0950f7fac73638/sherpa_onnx_core-1.13.8-py3-none-win_amd64.whl"
BIB_SHA = "5579e80196d516e6dae23c8f629292ce3142ab8869925d32b94612fd86f93733"
MODELL = "sherpa-onnx-supertonic-3-tts-int8-2026-05-11"
MODELL_URL = f"https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/{MODELL}.tar.bz2"
# Kennung (dieselbe am Handy) -> Sprecherin im Modell
STIMMEN = {"lumi": 1, "lumi-klar": 0, "lumi-sanft": 2}
SCHRITTE = 5         # gemessen: genauso verständlich wie 8, aber fast doppelt so schnell
TEILE = ("duration_predictor.int8.onnx", "text_encoder.int8.onnx", "vector_estimator.int8.onnx", "vocoder.int8.onnx",
         "tts.json", "unicode_indexer.bin", "voice.bin")
DLLS = ("onnxruntime.dll", "sherpa-onnx-c-api.dll")

_s, _f, _i = C.c_char_p, C.c_float, C.c_int32


def _st(name, *felder):
    return type(name, (C.Structure,), {"_fields_": [(f"a{n}", t) for n, t in enumerate(felder)]})


# Aufbau wie in c-api.h von sherpa-onnx 1.13.8
_Vits = _st("Vits", _s, _s, _s, _s, _f, _f, _f, _s)
_Matcha = _st("Matcha", _s, _s, _s, _s, _s, _f, _f, _s)
_Kokoro = _st("Kokoro", _s, _s, _s, _s, _f, _s, _s, _s)
_Kitten = _st("Kitten", _s, _s, _s, _s, _f)
_Zip = _st("Zip", _s, _s, _s, _s, _s, _s, _f, _f, _f, _f)
_Pocket = _st("Pocket", _s, _s, _s, _s, _s, _s, _s, _i)
_Super = _st("Super", _s, _s, _s, _s, _s, _s, _s)


class _Modell(C.Structure):
    _fields_ = [("vits", _Vits), ("num_threads", _i), ("debug", _i), ("provider", _s), ("matcha", _Matcha), ("kokoro", _Kokoro),
                ("kitten", _Kitten), ("zipvoice", _Zip), ("pocket", _Pocket), ("supertonic", _Super)]


class _Config(C.Structure):
    _fields_ = [("model", _Modell), ("rule_fsts", _s), ("max_num_sentences", _i), ("rule_fars", _s), ("silence_scale", _f)]


class _Audio(C.Structure):
    _fields_ = [("samples", C.POINTER(_f)), ("n", _i), ("sample_rate", _i)]


class _Gen(C.Structure):
    _fields_ = [("silence_scale", _f), ("speed", _f), ("sid", _i), ("reference_audio", C.POINTER(_f)), ("reference_audio_len", _i),
                ("reference_sample_rate", _i), ("reference_text", _s), ("num_steps", _i), ("extra", _s)]


_lib = None
_tts = None
_lock = threading.Lock()


def ready(ordner: str) -> bool:
    return (all(os.path.exists(os.path.join(ordner, "sherpa-" + VERSION, d)) for d in DLLS)
            and all(os.path.exists(os.path.join(ordner, MODELL, t)) for t in TEILE))


def _laden(url: str, ziel: str, melde, was: str):
    req = urllib.request.Request(url, headers={"User-Agent": "Jarvis-PC"})
    with urllib.request.urlopen(req, timeout=60) as r, open(ziel, "wb") as f:
        ganz, da = int(r.headers.get("Content-Length") or 0), 0
        while True:
            b = r.read(1 << 20)
            if not b:
                break
            f.write(b)
            da += len(b)
            if ganz:
                melde(f"lade {was} … {da * 100 // ganz} %")
    if ganz and da != ganz:
        raise RuntimeError("Download abgebrochen")


def install(ordner: str, melde=lambda t: None):
    bib = os.path.join(ordner, "sherpa-" + VERSION)
    if not all(os.path.exists(os.path.join(bib, d)) for d in DLLS):
        z = os.path.join(ordner, "sherpa.part")
        _laden(BIB_URL, z, melde, "Sprachmotor")
        with open(z, "rb") as f:
            if hashlib.sha256(f.read()).hexdigest() != BIB_SHA:
                f.close()
                os.remove(z)
                raise RuntimeError("Prüfsumme der Bibliothek stimmt nicht")
        os.makedirs(bib, exist_ok=True)
        with zipfile.ZipFile(z) as zf:
            for n in zf.namelist():
                if os.path.basename(n) in DLLS:
                    with zf.open(n) as a, open(os.path.join(bib, os.path.basename(n)), "wb") as b:
                        shutil.copyfileobj(a, b)
        os.remove(z)
    if not all(os.path.exists(os.path.join(ordner, MODELL, t)) for t in TEILE):
        z = os.path.join(ordner, "lumi.part")
        _laden(MODELL_URL, z, melde, "Lumis Stimme")
        melde("entpacke …")
        neu = os.path.join(ordner, MODELL + ".neu")
        shutil.rmtree(neu, ignore_errors=True)
        os.makedirs(neu)
        with tarfile.open(z, "r:bz2") as t:   # nur die bekannten Dateien, erst am Ende an den richtigen Ort
            for m in t:
                n = os.path.basename(m.name)
                if m.isfile() and n in TEILE:
                    with t.extractfile(m) as a, open(os.path.join(neu, n), "wb") as b:
                        shutil.copyfileobj(a, b)
        shutil.rmtree(os.path.join(ordner, MODELL), ignore_errors=True)
        os.replace(neu, os.path.join(ordner, MODELL))
        os.remove(z)


def _bibliothek(ordner: str):
    global _lib
    if _lib is None:
        bib = os.path.join(ordner, "sherpa-" + VERSION)
        # Erst unsere onnxruntime mit vollem Pfad: Windows bringt eine eigene, zu alte gleichen Namens mit
        for d in DLLS:
            lib = C.CDLL(os.path.join(bib, d))
        lib.SherpaOnnxGetVersionStr.restype = _s
        if (lib.SherpaOnnxGetVersionStr() or b"").decode() != VERSION:
            raise RuntimeError("falsche Version des Sprachmotors")
        lib.SherpaOnnxCreateOfflineTts.restype = C.c_void_p
        lib.SherpaOnnxCreateOfflineTts.argtypes = [C.POINTER(_Config)]
        g = lib.SherpaOnnxOfflineTtsGenerateWithConfig
        g.restype = C.POINTER(_Audio)
        g.argtypes = [C.c_void_p, _s, C.POINTER(_Gen), C.c_void_p, C.c_void_p]
        lib.SherpaOnnxDestroyOfflineTtsGeneratedAudio.argtypes = [C.POINTER(_Audio)]
        lib.SherpaOnnxDestroyOfflineTtsGeneratedAudio.restype = None
        _lib = lib
    return _lib


def synth(ordner: str, stimme: str, text: str, rate: int, ziel: str):
    """Text -> WAV-Datei. rate -10..10 wie bei den anderen Stimmen."""
    global _tts
    with _lock:
        lib = _bibliothek(ordner)
        if _tts is None:
            c = _Config()
            m = os.path.join(ordner, MODELL)
            for n, t in enumerate(TEILE):
                setattr(c.model.supertonic, f"a{n}", os.path.join(m, t).encode("utf-8"))
            c.model.num_threads = max(2, min(4, (os.cpu_count() or 4) // 2))
            c.model.provider = b"cpu"
            c.max_num_sentences = 1
            c.silence_scale = 0.2
            _tts = lib.SherpaOnnxCreateOfflineTts(C.byref(c)) or None
            if _tts is None:
                raise RuntimeError("Lumis Stimme startet nicht")
        g = _Gen(silence_scale=0.2, speed=max(0.7, min(1.6, 1.05 * (1.0 + rate * 0.035))), sid=STIMMEN[stimme], num_steps=SCHRITTE,
                 extra=json.dumps({"lang": "de"}).encode())
        a = lib.SherpaOnnxOfflineTtsGenerateWithConfig(_tts, text.encode("utf-8"), C.byref(g), None, None)
        if not a:
            raise RuntimeError("Lumis Stimme hat nichts geliefert")
        try:
            import numpy as np
            x = np.ctypeslib.as_array(a.contents.samples, shape=(a.contents.n,)).copy()
            sr = a.contents.sample_rate
        finally:
            lib.SherpaOnnxDestroyOfflineTtsGeneratedAudio(a)
    with wave.open(ziel, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())

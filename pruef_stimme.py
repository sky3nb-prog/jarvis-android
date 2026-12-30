"""Prüfung für stimme.yml: Stimmen laden und sprechen lassen (Windows)."""
import time
import wave

import pc_piper

for v in ("de_DE-thorsten-medium", "lumi", "lumi-klar", "lumi-sanft"):
    pc_piper.set_voice(v)
    if v == "lumi":
        assert pc_piper.jetzt() == "de_DE-thorsten-medium", "solange Lumi lädt, soll Thorsten sprechen"
    pc_piper.install()
    assert pc_piper.ready() and pc_piper.jetzt() == v, pc_piper.STATE
    for _ in range(2):
        t = time.time()
        p = pc_piper.synth("Hallo, ich bin da. Was kann ich für dich tun?", 0, 60)
        dt = time.time() - t
        with wave.open(p, "rb") as w:
            sek, hz = w.getnframes() / w.getframerate(), w.getframerate()
        print(v, f"{dt:.2f} s gerechnet, {sek:.1f} s Ton, {hz} Hz", flush=True)
    assert sek > 1.5 and (hz == 44100) == v.startswith("lumi"), "falsche Stimme"
assert "ging nicht" not in pc_piper.STATE["status"], pc_piper.STATE
print("alles gut")

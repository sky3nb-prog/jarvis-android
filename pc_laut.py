"""
Englische und eigene Wörter so umschreiben, wie man sie spricht – nur für die Stimmen, die auf dem Gerät laufen.
Die lesen alles nach deutschen Regeln: „Sir“ wird sonst „Sier“, „YouTube“ „Ju-tube“, „Update“ mit englischem Rest.
Gegenstück am Handy: Laut.kt – gleiche Liste, gleiche Reihenfolge. Nur zum Sprechen, auf dem Bildschirm bleibt alles.
"""
import re

LAUT = [
    ("Sir", "Sör"), ("Skyler", "Skailer"), ("Jarvis", "Dscharwis"), ("Friday", "Freidey"),
    ("Whats ?App", "Wottsäpp"), ("You ?Tube", "Juhtjuhb"), ("Spotify", "Spottifei"), ("Deezer", "Diehser"), ("Groq", "Grock"),
    ("Snap ?chat", "Snäpptschätt"), ("Tik ?Tok", "Ticktock"), ("Instagram", "Instagramm"), ("Euro Truck Simulator", "Juro Track Simulejter"),
    ("Pe Ce", "Pehzeh"), ("Ka I", "Kah-Ih"), ("WLAN", "Wehlahn"), ("USB", "Uh-Es-Beh"), ("GPS", "Geh-Peh-Es"), ("ETA", "Eh-Teh-Ah"),
    ("Updates", "Appdehts"), ("Update", "Appdeht"), ("Downloads", "Daunlohds"), ("Download", "Daunlohd"), ("E-?Mails", "Ihmehls"), ("E-?Mail", "Ihmehl"),
    ("Mails", "Mehls"), ("Mail", "Mehl"), ("Smartphone", "Smartfohn"), ("Laptop", "Läpptop"), ("online", "onnlein"), ("offline", "offlein"),
    ("Chats", "Tschätts"), ("Chat", "Tschätt"), ("Timer", "Teimer"), ("Playlists?", "Pläjlist"), ("Gaming", "Gähming"), ("Games?", "Gehm"),
    ("Livestream", "Leifstriem"), ("Stream", "Striem"), ("Team", "Tiem"), ("Songs?", "Song"), ("Screenshots?", "Skrihnschott"),
    ("Bluetooth", "Bluhtuhs"), ("Mountainbike", "Mauntenbeik"), ("E-?Bike", "Ihbeik"), ("Bike", "Beik"), ("Apps", "Äpps"), ("App", "Äpp"),
    ("Feedback", "Fiedbäck"), ("Bug", "Bagg"), ("cool", "kuhl"), ("okay", "okeh"), ("Master", "Mahster"), ("Level", "Lewel"), ("Browser", "Brauser"),
    ("Homework", "Hohmwörk"), ("Dashboard", "Däschbord"), ("Display", "Displäj"), ("Headset", "Hedsett"),
]
_RE = [(re.compile(r"\b" + a + r"\b", re.I if a.islower() else 0), b) for a, b in LAUT]


# „A8“, „B 295“, „S1“: Buchstabe und Zahl zusammen verschlucken die Stimmen („die 8“)
_BUCHSTABE = dict(A="Ah", B="Beh", C="Zeh", E="Eh", G="Geh", K="Kah", L="Ell", M="Emm", R="Err", S="Ess", U="Uh")
_STRASSE = re.compile(r"(?<![^\W_])([ABCEGKLMRSU]) ?(\d{1,4})(?![^\W_])")


def laut(text: str) -> str:
    t = _STRASSE.sub(lambda m: _BUCHSTABE[m.group(1)] + " " + m.group(2), text or "")
    for r, b in _RE:
        t = r.sub(b, t)
    return t

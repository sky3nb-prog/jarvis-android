"""
Text so umschreiben, dass eine Stimme ihn richtig ausspricht und richtig betont.

Warum das nötig ist: Fast alles, was nach "schlechter Stimme" klingt, ist in Wahrheit schlechter Text.
Piper liest "1200 km" als "eins zwei null null k m", "18:30" als "achtzehn Doppelpunkt dreißig" und
"z. B." als "z punkt b punkt". Das ist kein Stimmproblem, das löst keine bessere Stimme – das löst man,
indem man der Stimme ausgeschriebenen Text gibt. Und weil Pausen in einer Sprachausgabe an der
Zeichensetzung hängen, wird hier auch die Betonung gemacht: Kommas und Punkte an die richtige Stelle.

Gilt nur für das, was GESPROCHEN wird. Auf dem Bildschirm steht weiter "18:30" und "12 km".
Gegenstück am Handy: Sprechen.kt – gleiche Regeln, gleiche Reihenfolge.
"""
from __future__ import annotations

import re

EINER = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf",
         "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"]
ZEHNER = {2: "zwanzig", 3: "dreißig", 4: "vierzig", 5: "fünfzig", 6: "sechzig", 7: "siebzig",
          8: "achtzig", 9: "neunzig"}
MONATE = ["", "Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September",
          "Oktober", "November", "Dezember"]
# Die Stunde, die man bei "halb" nennt: halb sieben = 6:30
STUNDE = ["zwölf", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf"]


def zahl(n: int) -> str:
    """Ganze Zahl in Worten. 'eins' allein, 'ein' vor hundert/tausend – sonst klingt es falsch."""
    if n < 0:
        return "minus " + zahl(-n)
    if n < 20:
        return EINER[n]
    if n < 100:
        z, e = divmod(n, 10)
        return ZEHNER[z] if e == 0 else ("ein" if e == 1 else EINER[e]) + "und" + ZEHNER[z]
    if n < 1000:
        h, r = divmod(n, 100)
        # "hundertachtzig", nicht "einhundertachtzig" - gesprochen sagt das niemand
        return ("" if h == 1 else EINER[h]) + "hundert" + (zahl(r) if r else "")
    if n < 1000000:
        t, r = divmod(n, 1000)
        return ("" if t == 1 else zahl(t)) + "tausend" + (zahl(r) if r else "")
    if n < 1000000000:
        m, r = divmod(n, 1000000)
        return ("eine Million" if m == 1 else zahl(m) + " Millionen") + (" " + zahl(r) if r else "")
    mi, r = divmod(n, 1000000000)
    return ("eine Milliarde" if mi == 1 else zahl(mi) + " Milliarden") + (" " + zahl(r) if r else "")


def ordnung(n: int, dativ: bool = True) -> str:
    """
    1. -> erste, 3. -> dritte … [dativ] entscheidet die Endung, und die lässt sich ohne Grammatik
    nicht sicher bestimmen: "am dritteN Dezember", aber "die zweitE Stunde". Darum zwei Formen –
    Datumsangaben bekommen -n, alles andere -e. Das trifft die häufigen Fälle.
    """
    sonder = {1: "erste", 3: "dritte", 7: "siebte", 8: "achte"}
    g = sonder[n] if n in sonder else zahl(n) + ("te" if n < 20 else "ste")
    return g + "n" if dativ else g


def uhrzeit(h: int, m: int) -> str:
    """So, wie man es sagt: halb sieben, Viertel nach drei, zehn vor acht, sieben Uhr."""
    h %= 24
    if m == 0:
        return f"{STUNDE[h % 12]} Uhr"
    naechste = STUNDE[(h + 1) % 12]
    if m == 30:
        return f"halb {naechste}"
    if m == 15:
        return f"Viertel nach {STUNDE[h % 12]}"
    if m == 45:
        return f"Viertel vor {naechste}"
    if m < 30:
        return f"{zahl(m)} nach {STUNDE[h % 12]}"
    return f"{zahl(60 - m)} vor {naechste}"


# Abkürzungen, die eine Stimme buchstabiert statt liest
KURZ = [
    (r"\bz\.\s?B\.", "zum Beispiel"), (r"\bu\.\s?a\.", "unter anderem"), (r"\bd\.\s?h\.", "das heißt"),
    (r"\busw\.", "und so weiter"), (r"\betc\.", "et cetera"), (r"\bca\.", "circa"), (r"\bbzw\.", "beziehungsweise"),
    (r"\bggf\.", "gegebenenfalls"), (r"\bevtl\.", "eventuell"), (r"\binkl\.", "inklusive"), (r"\bexkl\.", "exklusive"),
    (r"\bNr\.", "Nummer"), (r"\bS\.\s?(?=\d)", "Seite "), (r"\bStr\.", "Straße"), (r"\bmin\.", "mindestens"),
    (r"\bmax\.", "maximal"), (r"\bvgl\.", "vergleiche"), (r"\bggü\.", "gegenüber"), (r"\bAufg\.", "Aufgabe"),
]
# Namen, die falsch gelesen werden
NAMEN = [
    (r"\bETS\s?2\b", "E T S zwei"), (r"\bETS\b", "E T S"), (r"\bGTA\b", "G T A"), (r"\bPC\b", "Pe Ce"),
    (r"\bKI\b", "Ka I"), (r"\bURL\b", "U Er El"), (r"\bSMS\b", "Es Em Es"), (r"\bOK\b", "okay"),
    (r"\bWhatsApp\b", "Whats App"), (r"\bYouTube\b", "You Tube"), (r"\bkmh\b", "Stundenkilometer"),
    (r"\bkm/h\b", "Stundenkilometer"), (r"\bEUR\b", "Euro"), (r"\bGrad C\b", "Grad"),
]
# Einheiten nur dann ausschreiben, wenn eine Zahl davor steht
EINHEIT = [
    (r"(\d)\s?km\b", r"\1 Kilometer"), (r"(\d)\s?cm\b", r"\1 Zentimeter"), (r"(\d)\s?mm\b", r"\1 Millimeter"),
    (r"(\d)\s?m\b", r"\1 Meter"), (r"(\d)\s?kg\b", r"\1 Kilo"), (r"(\d)\s?g\b", r"\1 Gramm"),
    (r"(\d)\s?l\b", r"\1 Liter"), (r"(\d)\s?ml\b", r"\1 Milliliter"), (r"(\d)\s?h\b", r"\1 Stunden"),
    (r"(\d)\s?Min\b", r"\1 Minuten"), (r"(\d)\s?Sek\b", r"\1 Sekunden"),
    (r"(\d)\s?%", r"\1 Prozent"), (r"(\d)\s?°C?", r"\1 Grad"), (r"(\d)\s?€", r"\1 Euro"),
]


def sprechbar(text: str) -> str:
    """Schriftdeutsch -> gesprochenes Deutsch. Reihenfolge ist wichtig: erst Uhrzeiten und Daten,
    dann Einheiten, dann einzelne Zahlen – sonst wird aus 18:30 'achtzehn Uhr Doppelpunkt dreißig'."""
    t = str(text or "")
    if not t.strip():
        return ""

    # Zeichen, die eine Stimme vorliest oder an denen sie stolpert
    t = re.sub(r"[*#`_~|]", " ", t)
    t = t.replace("&", " und ").replace("@", " at ").replace("+", " plus ")
    t = re.sub(r"https?://\S+", " ein Link ", t)
    t = re.sub(r"\.{3,}|…", " … ", t)

    for muster, ersatz in KURZ + NAMEN:
        t = re.sub(muster, ersatz, t)

    # Uhrzeiten: 18:30, 7.05 Uhr
    # (?:\s+Uhr)? statt \s*(Uhr)?: sonst schluckt \s* das Leerzeichen zum nächsten Wort und es
    # kommt "um zwölf Uhrist Mittag" heraus.
    t = re.sub(r"\b(\d{1,2}):(\d{2})(?::\d{2})?(?:\s+Uhr)?\b",
               lambda m: uhrzeit(int(m.group(1)), int(m.group(2))), t)
    # Volles Datum: 29.11.2026 / 29.11.
    t = re.sub(r"\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b",
               lambda m: f"{ordnung(int(m.group(1)))} {MONATE[int(m.group(2))]} {zahl(int(m.group(3)))}"
               if 1 <= int(m.group(2)) <= 12 else m.group(0), t)
    t = re.sub(r"\b(\d{1,2})\.(\d{1,2})\.(?!\d)",
               lambda m: f"{ordnung(int(m.group(1)))} {MONATE[int(m.group(2))]}"
               if 1 <= int(m.group(2)) <= 12 else m.group(0), t)
    # 2026-11-29
    t = re.sub(r"\b(\d{4})-(\d{2})-(\d{2})\b",
               lambda m: f"{ordnung(int(m.group(3)))} {MONATE[int(m.group(2))]} {zahl(int(m.group(1)))}"
               if 1 <= int(m.group(2)) <= 12 else m.group(0), t)

    for muster, ersatz in EINHEIT:
        t = re.sub(muster, ersatz, t)

    # Lange Ziffernfolgen sind Nummern, keine Zahlen: einzeln sprechen
    t = re.sub(r"\b\d{7,}\b", lambda m: " ".join(EINER[int(c)] for c in m.group(0)), t)
    # Geld sagt man anders als eine Kommazahl
    t = re.sub(r"\b(\d+),(\d{2})\s*(?:€|Euro)\b",
               lambda m: f"{zahl(int(m.group(1)))} Euro" + (f" {zahl(int(m.group(2)))}" if int(m.group(2)) else ""), t)
    # Kommazahlen
    t = re.sub(r"\b(\d+),(\d+)\b",
               lambda m: f"{zahl(int(m.group(1)))} Komma " + " ".join(EINER[int(c)] for c in m.group(2)), t)
    # Tausenderpunkte weg (1.200 -> 1200), aber nur echte Dreiergruppen
    t = re.sub(r"\b(\d{1,3})\.(\d{3})\b", r"\1\2", t)
    # Ordnungszahlen: "am 3. Dezember", "die 2. Stunde"
    t = re.sub(r"\b(\d{1,2})\.\s(?=[A-ZÄÖÜ][a-zäöü])", lambda m: ordnung(int(m.group(1)), dativ=False) + " ", t)
    # Alles, was jetzt noch an Zahlen übrig ist
    t = re.sub(r"-?\d+", lambda m: zahl(int(m.group(0))) if abs(int(m.group(0))) < 10**12 else m.group(0), t)

    # Betonung: Pausen entstehen in einer Sprachausgabe an der Zeichensetzung. Sehr lange Sätze
    # ohne Komma liest sie in einem Zug herunter – darum zerlegen wir sie an den Bindewörtern.
    def atem(satz: str) -> str:
        if len(satz) < 90:
            return satz
        # Nur vor Nebensätzen - ein Komma vor "und" klingt gesprochen nach einem Stolperer.
        return re.sub(r"\s+(weil|damit|obwohl|wenn|dass|denn|aber|sondern)\s+", r", \1 ", satz, count=2)

    t = " ".join(atem(s) for s in re.split(r"(?<=[.!?])\s+", t))
    t = re.sub(r"\s+([,.!?;:])", r"\1", t)
    t = re.sub(r",\s*,", ",", t)
    return re.sub(r"[ \t]{2,}", " ", t).strip()

"""„Dreh dich mal“, „wink mal“, „tanz“ … – Lumi macht es sofort, ohne die KI zu fragen. Dieselben Sätze wie in Geste.kt."""
import random
import re

FUELL = set("mal bitte nochmal noch einmal jetzt doch kurz kannst könntest würdest magst willst du lumi vector hey und los schnell für mich mir uns auch gerne dann zeig zeige".split())
MUSTER = [
    ("avatar_aus", r"(?:(?:mach|beende|schließ|verlass)(?:e|st|n)? )?(?:den )?avatar ?(?:modus )?(?:aus|beenden|zu|schließen|weg)|(?:beende|schließ|verlass)(?:e|st)? den avatar ?modus|normale ansicht"),
    ("avatar", r"(?:(?:mach|starte|öffne|geh|wechsel|schalte?)(?:e|st|n)? )?(?:den |in den |zum )?avatar ?(?:modus)?(?: an| ein| starten| auf)?|nur (?:du|lumi|dich)|mach dich groß"),
    ("dreh", r"dreh(?:e|st|en)? dich(?: um| im kreis| rum| herum| eine runde| ne runde| um dich selbst)?|dich(?: im kreis| um)? drehen|(?:mach )?eine? (?:drehung|pirouette)|pirouette"),
    ("handstand", r"(?:mach(?:e|st|en)? )?(?:einen |ein |nen )?hand ?stand(?: machen)?"),
    ("rad", r"(?:(?:mach|schlag)(?:e|st|en)? )?(?:ein )?rad(?: schlagen| machen)?"),
    ("salto", r"(?:(?:mach|spring)(?:e|st|en)? )?(?:einen |ein |nen )?(?:salto|überschlag|rolle|flip|backflip)(?: machen| rückwärts| vorwärts)?"),
    ("bein", r"(?:heb|hebe|hoch)(?:st|en)? (?:mit dem |das |dein |ein |deine )?(?:linkes |rechtes |linke |rechte )?beine?(?: hoch| an)?|(?:das |dein |ein )?(?:linkes |rechtes )?beine? (?:heben|hoch(?:heben)?)|steh(?:e|en)? auf einem bein|kick(?:e|en)?|(?:dein|deine|ein) (?:linkes |rechtes )?beine?"),
    ("hocke", r"(?:hock|setz|knie)(?:e|st)? dich(?: hin| runter)?|dich (?:hin)?(?:hocken|setzen|knien|hinsetzen|hinhocken|hinknien)|(?:geh |in die )+(?:hocke|knie)|(?:mach )?(?:eine )?(?:kniebeugen?|hocke)|sitz(?: machen)?"),
    ("arme", r"(?:heb|hebe|streck|nimm)(?:e|st|en)? (?:die |deine |beide )?(?:arme|hände)(?: hoch| in die luft| nach oben)?|(?:die |deine )?(?:arme|hände) (?:hoch|heben|hochheben|nach oben)|(?:deine |beide )(?:arme|hände)"),
    ("arm", r"(?:heb|hebe|streck|nimm)(?:e|st|en)? (?:die |deine |den |deinen |eine |einen )?(?:linke |rechte |linken |rechten )?(?:arm|hand)(?: hoch| in die luft| nach oben)?|(?:die |den )?(?:arm|hand) (?:hoch|heben)|meld(?:e)? dich"),
    ("klatsch", r"klatsch(?:e|en|st)?(?: in die hände)?|applaus|applaudier(?:e|en)?"),
    ("zwinker", r"zwinker(?:e|n|st)?(?: zu)?"),
    ("lauf", r"(?:lauf|geh|renn|jogg|marschier)(?:e|en|st)?(?: ein stück| auf der stelle| los| umher| herum| rum)?"),
    ("streck", r"streck(?:e|st)? dich|dich strecken"),
    ("traurig", r"(?:guck|schau|sei)(?:e|st)? (?:ganz )?traurig|traurig (?:gucken|schauen|sein)|wein(?:e|en|st)?"),
    ("kratzarm", r"kratz(?:e|st|en)? (?:dich |dir )?(?:mal )?(?:am|den|deinen) arm"),
    ("kratz", r"kratz(?:e|st|en)?(?: dich| dir)?(?: am kopf| den kopf| hinterm ohr)?|dich kratzen"),
    ("gaehn", r"gähn(?:e|en|st)?|bist du müde"),
    ("schlaf", r"(?:schlaf|penn)(?:e|en|st)?(?: ein| kurz)?|leg(?:e)? dich (?:hin|schlafen)|dich hinlegen"),
    ("wink", r"wink(?:e|en|st)?|sag hallo|winke winke"),
    ("tanz", r"tanz(?:e|en|t)?(?: was| etwas| eine runde)?|(?:mach )?einen tanz"),
    ("verbeug", r"verbeug(?:e|st)? dich|dich verbeugen|(?:mach )?eine verbeugung"),
    ("freu", r"freu(?:e)? dich|dich freuen"),
    ("spring", r"(?:spring|hüpf)(?:e|en|st)?(?: hoch| in die luft| rum)?|(?:mach )?einen (?:luft)?sprung"),
    ("nick", r"nick(?:e|en|st)?(?: mit dem kopf)?"),
    ("schuettel", r"schüttel(?:e|n|st)? (?:den|deinen) kopf|(?:den|deinen) kopf schütteln"),
    ("trick", r"(?:mach )?(?:einen |ein )?(?:trick|kunststück)"),
    ("ganz", r"dich ganz|dich(?: komplett| von oben bis unten)|ganz zeigen|dich ganz zeigen"),
    ("da", r"dich|komm (?:her|raus|zu|zurück|vor)|lass dich (?:sehen|blicken)|wo bist|dich zeigen"),
    ("weg", r"geh (?:weg|rein)|versteck(?:e)? dich|dich verstecken|geh in die kugel"),
    ("bleib", r"bleib(?: hier| da| immer da| stehen| bei)"),
    ("kugel", r"nur (?:die|deine) kugel|nur (?:der|den) globus"),
]
ANTWORT = {
    "avatar": ["Hier bin ich.", "Dann nur wir zwei."],
    "avatar_aus": ["Alles klar."],
    "dreh": ["Bitte sehr.", "Einmal rundherum.", "Na, wie sehe ich aus?"],
    "handstand": ["Achtung, Kopf nach unten!", "Festhalten!"],
    "rad": ["Und hopp!"],
    "salto": ["Und Salto!"],
    "bein": ["Schau, ganz ohne umzufallen.", "So?"],
    "hocke": ["Na gut, kurz ausruhen.", "So bequem?"],
    "arme": ["Hurra!"],
    "arm": ["Hier!"],
    "klatsch": ["Bravo!"],
    "zwinker": ["Ich doch nicht."],
    "lauf": ["Ein bisschen Bewegung schadet nie."],
    "streck": ["Ahh, das tut gut."],
    "traurig": ["Hm."],
    "kratzarm": ["Da juckt es."],
    "kratz": ["Schon besser."],
    "gaehn": ["Verzeihung. Langer Tag."],
    "schlaf": ["Nur fünf Minuten …"],
    "wink": ["Hallo!", "Huhu!"],
    "tanz": ["Na gut, aber nur kurz.", "Musik wäre noch besser."],
    "verbeug": ["Stets zu Diensten."],
    "freu": ["Juhu!"],
    "spring": ["Hopp!"],
    "nick": ["Jawohl."],
    "schuettel": ["Nein, nein, nein."],
    "trick": ["Pass auf."],
    "ganz": ["Hier bin ich."],
    "da": ["Hier bin ich."],
    "weg": ["Bin dann mal weg. Ruf mich einfach."],
    "bleib": ["Dann bleibe ich hier."],
    "kugel": ["Gut, dann siehst du nur noch meine Kugel."],
}
MELDE = None   # setzt pc_webhud: schickt die Geste an das HUD


def erkenne(text: str):
    """Name der Geste oder None. Nur, wenn der ganze Satz darauf passt – „dreh die Musik auf“ ist keine."""
    w = re.sub(r"[^a-zäöüß ]", " ", (text or "").lower()).split()
    if not w or len(w) > 9:
        return None
    roh = " ".join(w)
    kern = " ".join(x for x in w if x not in FUELL)
    if re.fullmatch(r"wo bist du|nur du|zeig (mir )?nur dich|lass dich (mal )?(sehen|blicken)", roh):
        return "avatar" if "nur" in roh else "da"
    if kern == "dich" and not re.search(r"\bzeige?\b", roh):
        return None
    return next((n for n, m in MUSTER if re.fullmatch(m, kern)), None)


def mach(name: str) -> bool:
    """Von der KI ausgesucht (Aktion "geste"), wenn der Satz frei formuliert war."""
    if name not in ANTWORT:
        return False
    if MELDE:
        MELDE(name)
    return True


def handle(text: str):
    g = erkenne(text)
    if not g:
        return None
    if MELDE:
        MELDE(g)
    return random.choice(ANTWORT[g])

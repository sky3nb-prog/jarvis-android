"""
Einstellungen des Assistenten (Datei einstellungen.json neben dem Programm).

Man ändert sie bequem im HUD über das Zahnrad oben links, oder per Sprache:
"Jarvis, öffne deine Einstellungen". Die Datei kann man auch von Hand bearbeiten.
"""

import json
import os

from pc_apps import base_dir

FILE = "einstellungen.json"

# Farbthemen für HUD und Overlay: Name -> Farbton-Verschiebung in Grad (Cyan ist die Grundfarbe)
THEMES = {"Cyan": 0, "Blau": 25, "Violett": 70, "Rosa": 125, "Rot": 160, "Orange": -165, "Gold": -147, "Grün": -60}
CORNERS = ["oben links", "oben rechts", "unten links", "unten rechts"]

# Schnellstart-Knöpfe im HUD: (Symbol, Beschriftung, Befehl, der beim Klick ausgeführt wird)
DEFAULT_BUTTONS = [
    ("D", "Discord", "öffne discord"),
    ("♪", "Musik", "musik"),
    ("S", "Steam", "öffne steam"),
    ("C", "Chrome", "öffne chrome"),
    ("W", "Windows", "öffne einstellungen"),
    ("«", "Zurück", "eins zurück"),
    ("▶", "Play/Pause", "pause"),
    ("»", "Weiter", "eins weiter"),
    ("⏻", "Beenden", "beende dich"),
]

DEFAULTS = {
    "wake_words": ["lumi"],  # mehrere Schreibweisen möglich, falls er dich oft anders versteht
    # Tastenkürzel: einmal drücken = Unterhaltung, gedrückt halten = sagen und still ausführen.
    # Absichtlich nicht ctrl+w oder ctrl+s: die Taste wird nicht abgefangen, und dann würde ctrl+w
    # weiterhin den Browser-Tab schließen. Umstellen kann man es in den Einstellungen.
    # Hoerschwelle: 5 ist die Mitte. Hoeher = empfindlicher (hoert leiser gesprochenes), niedriger =
    # nur lauteres. hoer_fest ueberschreibt die Automatik ganz, 0 = Automatik an.
    "hoer_empfindlich": 5,
    "hoer_fest": 0,
    "hotkey_reden": "ctrl+alt+v",
    "hotkey_sagen": "ctrl+alt+space",
    "language": "de-DE",
    "input_device": None,  # None = Standard-Mikrofon, sonst Name des Mikrofons
    "output_device": None,  # None = Windows-Standard, sonst Name des Ausgabegeräts (z. B. Elgato Wave Link)
    "followup_seconds": 5,  # so lange hört er nach einem Befehl weiter zu, ohne Aktivierungswort (0 = aus)
    "speak": True,  # Antworten laut sprechen
    "voice_engine": "auto",
    "tt_bedeutung": "",   # TimeTree-Farben: {"Name der Farbe": "Mama"} als JSON, eingetragen am Handy
    "piper_voice": "de_DE-thorsten-medium",   # Stimme für „Schnell“ (pc_piper.VOICES)  # "auto" = Online-Stimme (nie Windows); "edge" nur online; "windows" nur offline
    "edge_voice": "de-DE-KillianNeural",  # Online-Stimme (siehe Einstellungen)
    "windows_voice": "",  # leer = automatisch eine deutsche Männerstimme
    "voice_pitch": -3,  # Tonhöhe -10 (tiefer) bis 10 (höher)
    "voice_rate": 0,  # Sprechtempo -10 bis 10
    "chime_volume": 45,  # Lautstärke des Wecksounds 0 bis 100
    "voice_volume": 100,
    "discord_channels": [],  # Sprachkanäle, genauer Name  # eigene Lautstärke von Jarvis' Stimme 10 bis 100
    "early_chime": True,  # Wecksound schon beim Weckwort mitten im Satz
    "overlay_style": "neu",  # "neu" = 3D-Kugel mit Nervenstrang, "klein" = alter Kreis, "gross" = Leuchtrahmen + Textfeld
    "overlay_v2": False,
    "boot_animation": True,
    # Beleuchtung (RGB) über OpenRGB: Tastatur, Maus, Mainboard, RAM, Grafikkarte folgen seiner Farbe und seinem Zustand
    "hud_bg": "strang",         # Hintergrund: "strang" (gewachsener Nervenstrang) oder "bahnen" (Datenbahnen)
    "hud_glas": True,           # durchsichtiger Glas-Look (aus = der flache Look von vorher)
    "hud_raster": False,        # modulares HUD: Widgets im Raster, selbst anordnen
    "hud_widgets": "",          # welche Widgets auf welcher Seite – die Anordnung rechnet das HUD selbst
    "lumi": "kommt",       # kommt | immer | aus – die Figur, die beim Reden aus der Kugel tritt
    "akzent": "#C45CFF",   # zweite Farbe: sein Kern, Zustand, Pegel – und die Beleuchtung
    "rgb_on": False,
    "rgb_host": "127.0.0.1",
    "rgb_port": 6742,
    "rgb_profil": "",      # dein eigenes OpenRGB-Profil für „mach die Beleuchtung normal“ (leer = Lumi-vorher)

    "msg_ask_first": True,
    "kommentare": True,
    "lieblingskanaele": "",   # neue Videos melden (YouTube-Kanäle, mit Komma)
    "steam_id": "",   # leer = vom angemeldeten Steam   # Nachricht wichtiger Leute: erst "Neue Nachricht von … – weiter oder egal?"  # Iron-Man-Start nach dem Anmelden (Vollbild-Hologramm, Klick/Esc überspringt)     # einmalig auf das neue Overlay umgestellt
    "orb_size": 68,  # Größe des kleinen Kreises in Pixeln
    "orb_corner": "oben links",  # Ecke des kleinen Kreises
    "accent": "Cyan",  # Farbthema (siehe THEMES)
    "hud_alpha": 100,  # Durchsichtigkeit des HUD-Fensters in Prozent (40 bis 100)
    "hud_animation": True,  # Animationen im HUD (aus = ruhiger und sparsamer)
    "hud_buttons": None,  # eigene Schnellstart-Knöpfe: Liste aus [Symbol, Beschriftung, Befehl]
    "assistant_name": "Lumi",  # Name, der im HUD steht und mit dem er sich vorstellt
    "address_as": "",  # wie er dich anspricht, z. B. "Sir" oder dein Name
    "greet_on_start": False,  # beim Start kurz begrüßen
    "show_hud_on_start": True,
    "hud_topmost": False,  # HUD immer im Vordergrund
    "hud_width": 1180,  # Fensterbreite des HUD (ändert sich beim Größe-Ziehen von selbst)
    "show_weather": True,
    "weather_city": "Karlsruhe",
    "show_notifications": True,
    "show_pc_temps": True,
    "timetree_enabled": False,  # TimeTree-Termine über das Tool timetree-exporter holen (inoffiziell)
    "timetree_email": "",
    "timetree_password_enc": "",  # mit Windows verschlüsselt (pc_secret)
    "timetree_code": "",
    "announce_events": True,  # beim Start die Termine von heute ansagen
    "gcal_enabled": False,  # TimeTree-Termine in einen Google-Kalender eintragen
    "gcal_client_id": "",
    "gcal_client_secret_enc": "",
    "gcal_refresh_enc": "",
    "gcal_calendar_id": "",
    "gcal_calendar_name": "",
    "calendar_url": "",  # geheime iCal-Adresse des Google-Kalenders (nur lesen)
    "autostart": False,  # mit Windows starten
    "confirm_messages": False,  # Nachrichten (WhatsApp, Discord) vor dem Senden zurückfragen
    "show_performance": True,  # Karte "Leistung" (CPU, RAM, GPU, Datenträger, Netzwerk) im HUD
    "gemini_api_key": "",  # Schlüssel von aistudio.google.com/apikey (liegt nur hier auf deinem PC)
    "gemini_model": "auto",  # "auto" = Jarvis sucht selbst ein passendes Modell
    "nvidia_key_enc": "",  # NVIDIA (build.nvidia.com), mit Windows verschlüsselt
    "nvidia_first": False,
    "groq_key_enc": "",  # kostenloser Ersatz (console.groq.com), mit Windows verschlüsselt
    "eleven_key_enc": "",  # ElevenLabs-Schlüssel, mit Windows verschlüsselt (pc_secret)
    "eleven_voice": "onwK4e9ZLuTAKqWW03F9",  # Stimmen-ID (Standard: Daniel)
    "eleven_voice_name": "Daniel – britisch, ruhig, souverän",
    "eleven_model": "eleven_flash_v2_5",
    "briefing_on_start": True,  # beim Start ein kurzes Lage-Briefing (Weltlage) sprechen
    "globe_auto_open": True,  # bei "wie ist die Lage" den Globus öffnen
    "globe_fullscreen": False,  # Globus gleich im Vollbild öffnen
    "globe_theme": "Glut",  # Farben des Globus: Glut, Blau, Radar, Violett
    "globe_style": "Hologramm",  # (alt) Stil des früheren Globus
    "map_style": "Satellit",  # Weltlage-Karte: Satellit (echte Bilder) oder Dunkel (in deiner Farbe)
    "map_labels": True,  # Ortsnamen auf der Karte
    "home_city": "",  # dein Standort: Mitte der Karte und lokale Nachrichten
    "hud_mode": "info",  # HUD: "info" (Kugel mit allen Infos) oder "fokus" (nur die Kugel)
    "hud_style": "neu",  # "neu" = wie am Handy (eigenes Fenster, 3D, Satelliten-Globus), "klassisch" = bisheriges HUD
    "meine_orte": "",   # "Oma: Musterstraße 5, Musterstadt" je Zeile (gleich wie am Handy)
    "meine_wege": "",   # "Waldweg: 52.50, 13.40" je Zeile
    "route_an": "",     # Google-Maps-Link per WhatsApp an diesen Kontakt
    "wichtige_leute": "",   # Namen wie in WhatsApp, mit Komma: deren Nachrichten sagt Jarvis an
    "ets2_quicksave": "f5",
    "bildschirm_fern": False,  # PC-Bildschirm von unterwegs (Tailscale) ansehen erlauben
    "webcam_fern": False,    # Webcam von unterwegs (Tailscale) ansehen erlauben  # Taste fürs Schnellspeichern in ETS2 (wenn du weggehst)
    "absage_text": "",      # Anruf-Butler: leer = "Kann gerade nicht, rufe später zurück."
    "hud_layout": "pc",  # "pc" = Leiste oben, "handy" = wie die App (Fokus, Info, Lage, Steuern unten)
    "sphere_color": "Gold",  # Farbe der Kugel: Gold, Cyan, Rot, Grün, Violett, Weiß
    "hud_borderless": False,  # (nicht mehr benutzt) HUD hat wieder die normale, eingefärbte Titelleiste
    "lage_places": ["Seoul", "New York"],  # Lieblingsorte für die Lage (Verwandtschaft, Urlaub ...), oben im Lage-Screen
    "lage_spin": True,  # Erde im Lage-Screen langsam drehen (mit echtem Tag und Nacht)
    "lage_orbits": True,  # echte Satelliten (ISS, Hubble ...) um die Erde, wenn man sie ganz sieht
    "themen_selbst": [],  # eigene Interessen für "Für dich" (gelernte kommen von selbst dazu)
    "lage_sat_tour": True,  # beim Briefing im Lage-Screen ins Satellitenbild umschalten und nah an die Orte zoomen
    "persona": "sarkastisch",  # Persönlichkeit: sarkastisch, butler, locker
    "home_address": "",  # deine Adresse (Start für Routen, wenn das Handy keinen Standort schickt)
    "phone_channel": "telegram",  # Routen usw. aufs Handy: "telegram" (Bot), "whatsapp" (an dich selbst) oder "ntfy"
    "my_number": "",  # deine WhatsApp-Nummer
    "telegram_token_enc": "",  # Schlüssel von Jarvis' Telegram-Bot (@BotFather), mit Windows verschlüsselt
    "telegram_chat": "",  # dein Chat mit dem Bot (wird beim ersten "Start" gemerkt)
    "ntfy_topic": "",  # geheimer Kanal für Nachrichten aufs Handy (wird beim ersten Start erzeugt)
    "loc_topic": "",  # geheimer Kanal, über den das Handy (OwnTracks) seinen Standort schickt
    "pause_lang": 1.8,   # Sekunden Pause, die beim Reden (nach dem Aktivierungswort) erlaubt sind, bevor er antwortet
    "sticker_wahl": "",   # ausgewählter Sticker (Datei im Ordner „Sticker“), siehe pc_sticker
    "modi_cfg": [],   # eigene Einstellungen der Modi (leer = Standard), siehe pc_modi
    "steam_api_key_enc": "",  # freiwillig, für Steam-Erfolge im Gaming-Rückblick (mit Windows verschlüsselt)
    "discord_hoerbar": False,  # Jarvis zusätzlich auf ein zweites Gerät (Discord-Mikro) -> Freunde und Clips hören ihn
    "discord_device": "",
    "auto_new": [],  # Einstellungen, die mit einem Update neu dazukamen (automatisch erkannt)
    "seen_new": [],  # neue Einstellungen, die schon angeschaut wurden (für den "Neu"-Punkt)
}


def path() -> str:
    return os.path.join(base_dir(), FILE)


# Diese Felder stehen nur verschlüsselt (Windows) in einstellungen.json – im Programm sind sie ganz normal lesbar
SECRET_FIELDS = ("gemini_api_key", "calendar_url")


def _unseal(v):
    if isinstance(v, str) and v.startswith("P:"):
        try:
            import pc_secret
            return pc_secret.unprotect(v[2:]) or ""
        except Exception:
            return ""
    return v


def _seal(v):
    if isinstance(v, str) and v and not v.startswith("P:"):
        try:
            import pc_secret
            r = pc_secret.protect(v)
            if r and pc_secret.unprotect(r) == v:
                return "P:" + r
        except Exception:
            pass
    return v


def name_neu(n: str) -> str:
    """Seit 30.12.2026 heißt sie Lumi. Der alte Name (auch von einem Gerät mit älterem Stand) wird überall ersetzt."""
    return "Lumi" if (n or "").replace(".", "").strip().lower() in ("", "vector", "vektor") else n


def _umzug(data: dict):
    data["assistant_name"] = name_neu(data.get("assistant_name"))
    w = [str(x).strip().lower() for x in data.get("wake_words") or [] if str(x).strip()]
    if any(x in ("vector", "vektor") for x in w) and "lumi" not in w:   # das alte Wort bleibt als zweites, bis er es selbst löscht
        data["wake_words"] = ["lumi"] + w
    if data.get("globe_theme") in ("Vector", "Lumi"):
        data["globe_theme"] = "Blau"


def load() -> dict:
    data = dict(DEFAULTS)
    try:
        with open(path(), encoding="utf-8") as f:
            stored = json.load(f)
        for key, value in stored.items():
            if key in DEFAULTS:
                data[key] = _unseal(value) if key in SECRET_FIELDS else value
        # Neu durch ein Update: steht in den Standardwerten, aber noch nicht in deiner Einstellungsdatei -> roter Punkt
        fresh = [k for k in DEFAULTS if k not in stored and k not in ("auto_new", "seen_new", "overlay_v2")]
        if fresh:
            data["auto_new"] = list(dict.fromkeys(list(data.get("auto_new") or []) + fresh))
    except Exception:
        pass
    if not data.get("overlay_v2"):   # Update: einmal auf das neue Overlay umstellen (zurück geht in den Einstellungen)
        data["overlay_style"], data["overlay_v2"] = "neu", True
    if not isinstance(data["wake_words"], list) or not data["wake_words"]:
        data["wake_words"] = list(DEFAULTS["wake_words"])
    _umzug(data)
    if not isinstance(data.get("hud_buttons"), list):   # z. B. nach einem Konto-Abgleich mit älterem/kaputtem Stand
        data["hud_buttons"] = list(DEFAULTS["hud_buttons"])
    return data


def save(data: dict) -> bool:
    try:
        with open(path(), "w", encoding="utf-8") as f:
            json.dump({k: (_seal(data[k]) if k in SECRET_FIELDS else data[k]) for k in DEFAULTS if k in data}, f, ensure_ascii=False, indent=2)
        return True
    except Exception as e:
        print(f"Einstellungen konnten nicht gespeichert werden: {e}")
        return False

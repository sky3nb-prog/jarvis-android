"""
ETS2-Beifahrer: liest die Telemetrie aus dem Spiel (Plugin "scs-sdk-plugin" von RenCloud, liegt als
scs-telemetry.dll in ETS2\\bin\\win_x64\\plugins – build.bat legt es dort hin) über den gemeinsamen Speicher
"Local\\SCSTelemetry".

Dezent: Er sagt nur etwas, wenn es wichtig ist –
  - Tank bei 15 % (mit Reichweite und Restkilometern bis zum Ziel)
  - etwa 60 und 20 Minuten vor der Ruhezeit
  - Auftrag abgeliefert (Lohn, Kilometer), Strafzettel
Fragen gehen jederzeit: "wie weit noch?", "wie viel Sprit?", "wann muss ich schlafen?", "was verdiene ich?".
Tankstellen und Schlafplätze: Er kennt alle aus der Spielkarte (pc_web/ets2_karte.geo – rund 1.950 Tankstellen und
3.400 Rast-/Parkplätze, ausgelesen aus den ETS2-Spieldateien über das Projekt "TruckSim Maps"). Dazu merkt er sich jede
Stelle, an der du tankst oder schläfst (ets2_orte.json). Wird der Tank knapp oder die Ruhezeit kommt, sagt er dir die nächste voraus –
"wo ist die nächste Tankstelle?" / "wo kann ich schlafen?" geht auch, "merk dir die Tankstelle hier" ebenso.
Die Fahrtenseite im HUD zeigt alles live (STATE).
"""

import ctypes
import json
import math
import os
import re
import sys
import threading
import time

MMF = "Local\\SCSTelemetry"
SIZE = 32 * 1024
S = 64  # Länge der meisten Texte

b, ui, i32, f, d, ull, ll, c = (ctypes.c_bool, ctypes.c_uint32, ctypes.c_int32, ctypes.c_float, ctypes.c_double,
                                ctypes.c_uint64, ctypes.c_int64, ctypes.c_char)


def _st(name, fields):
    return type(name, (ctypes.Structure,), {"_fields_": fields})


# Spiegel des Speicher-Layouts aus scs-telemetry-common.hpp (Plugin-Version 1.12), Teil bis Zone 12
Map = _st("Map", [
    ("sdkActive", b), ("ph1", c * 3), ("paused", b), ("ph2", c * 3),
    ("time", ull), ("simulatedTime", ull), ("renderTime", ull), ("mpOffset", ll),
    # Zone 2 (40): unsigned int
    ("plugin_rev", ui), ("ver_major", ui), ("ver_minor", ui), ("game", ui), ("tel_major", ui), ("tel_minor", ui),
    ("time_abs", ui),
    ("gears", ui), ("gears_reverse", ui), ("retarderSteps", ui), ("wheelCount", ui), ("selectorCount", ui),
    ("time_abs_delivery", ui), ("maxTrailer", ui), ("unitCount", ui), ("plannedDistanceKm", ui),
    ("shifterSlot", ui), ("retarderBrake", ui), ("auxFront", ui), ("auxRoof", ui), ("wheelSubst", ui * 16),
    ("hsPos", ui * 32), ("hsMask", ui * 32),
    ("jobDeliveredDeliveryTime", ui), ("jobStartingTime", ui), ("jobFinishedTime", ui),
    ("buffer_ui", c * 48),
    # Zone 3 (500): int
    ("restStop", i32), ("gear", i32), ("gearDashboard", i32), ("hsResulting", i32 * 32), ("jobDeliveredXp", i32),
    ("buffer_i", c * 56),
    # Zone 4 (700): float
    ("scale", f),
    ("fuelCapacity", f), ("fuelWarningFactor", f), ("adblueCapacity", f), ("adblueWarningFactor", f),
    ("airPressureWarning", f), ("airPressureEmergency", f), ("oilPressureWarning", f), ("waterTempWarning", f),
    ("batteryWarning", f), ("engineRpmMax", f), ("gearDifferential", f), ("cargoMass", f), ("wheelRadius", f * 16),
    ("gearRatiosFwd", f * 24), ("gearRatiosRev", f * 8), ("unitMass", f),
    ("speed", f), ("engineRpm", f), ("userSteer", f), ("userThrottle", f), ("userBrake", f), ("userClutch", f),
    ("gameSteer", f), ("gameThrottle", f), ("gameBrake", f), ("gameClutch", f), ("cruiseControlSpeed", f),
    ("airPressure", f), ("brakeTemperature", f), ("fuel", f), ("fuelAvgConsumption", f), ("fuelRange", f),
    ("adblue", f), ("oilPressure", f), ("oilTemperature", f), ("waterTemperature", f), ("batteryVoltage", f),
    ("lightsDashboard", f), ("wearEngine", f), ("wearTransmission", f), ("wearCabin", f), ("wearChassis", f),
    ("wearWheels", f), ("odometer", f), ("routeDistance", f), ("routeTime", f), ("speedLimit", f),
    ("wSusp", f * 16), ("wVel", f * 16), ("wSteer", f * 16), ("wRot", f * 16), ("wLift", f * 16), ("wLiftOff", f * 16),
    ("jobDeliveredCargoDamage", f), ("jobDeliveredDistanceKm", f), ("refuelAmount", f),
    ("cargoDamage", f), ("buffer_f", c * 28),
    # Zone 5 (1500): bool
    ("wSteerable", b * 16), ("wSimulated", b * 16), ("wPowered", b * 16), ("wLiftable", b * 16),
    ("isCargoLoaded", b), ("specialJob", b),
    ("parkBrake", b), ("motorBrake", b), ("airWarn", b), ("airEmerg", b), ("fuelWarning", b), ("adblueWarning", b),
    ("oilWarn", b), ("waterWarn", b), ("batteryWarn", b), ("electricEnabled", b), ("engineEnabled", b), ("wipers", b),
    ("blLA", b), ("blRA", b), ("blLO", b), ("blRO", b), ("lPark", b), ("lLow", b), ("lHigh", b), ("lBeacon", b),
    ("lBrake", b), ("lReverse", b), ("lHazard", b), ("cruiseControl", b), ("wOnGround", b * 16), ("shifterToggle", b * 2),
    ("diffLock", b), ("liftAxle", b), ("liftAxleInd", b), ("trLiftAxle", b), ("trLiftAxleInd", b),
    ("autoparkUsed", b), ("autoloadUsed", b), ("buffer_b", c * 25),
    # Zone 6 (1640): fvector
    ("fv_config", f * (9 + 48)), ("fv_truck", f * 18), ("buffer_fv", c * 60),
    # Zone 7 (2000): fplacement
    ("fp", f * 12), ("buffer_fp", c * 152),
    # Zone 8 (2200): dplacement
    ("coordX", d), ("coordY", d), ("coordZ", d), ("rotX", d), ("rotY", d), ("rotZ", d), ("buffer_dp", c * 52),
    # Zone 9 (2300): Texte
    ("truckBrandId", c * S), ("truckBrand", c * S), ("truckId", c * S), ("truckName", c * S), ("cargoId", c * S),
    ("cargo", c * S), ("cityDstId", c * S), ("cityDst", c * S), ("compDstId", c * S), ("compDst", c * S),
    ("citySrcId", c * S), ("citySrc", c * S), ("compSrcId", c * S), ("compSrc", c * S), ("shifterType", c * 16),
    ("plate", c * S), ("plateCountryId", c * S), ("plateCountry", c * S), ("jobMarket", c * 32),
    ("fineOffence", c * 32), ("ferrySrc", c * S), ("ferryDst", c * S), ("ferrySrcId", c * S), ("ferryDstId", c * S),
    ("trainSrc", c * S), ("trainDst", c * S), ("trainSrcId", c * S), ("trainDstId", c * S), ("buffer_s", c * 20),
    # Zone 10 (4000)
    ("jobIncome", ull), ("buffer_ull", c * 192),
    # Zone 11 (4200)
    ("jobCancelledPenalty", ll), ("jobDeliveredRevenue", ll), ("fineAmount", ll), ("tollgatePay", ll), ("ferryPay", ll),
    ("trainPay", ll), ("buffer_ll", c * 52),
    # Zone 12 (4300): Ereignisse (werden bei jedem Ereignis umgeschaltet)
    ("onJob", b), ("jobFinished", b), ("jobCancelled", b), ("jobDelivered", b), ("fined", b), ("tollgate", b),
    ("ferry", b), ("train", b), ("refuel", b), ("refuelPayed", b),
])

STATE = {"aktiv": False}     # für HUD und Fragen
LAST_T = None                 # letzte Rohdaten (für Ortsfragen)
ON_SAY = None                 # vom Programm gesetzt: Ansage (dezent, wie eine Nachricht)
_lock = threading.Lock()


def _s(v: bytes) -> str:
    return v.split(b"\0", 1)[0].decode("utf-8", "replace").strip()


class _View:
    """Nur-Lese-Ansicht auf den Speicher des Plugins (OpenFileMapping: legt nichts an, wenn das Spiel nicht läuft)."""
    def __init__(self, ptr, handle):
        self.ptr, self.handle = ptr, handle

    def read(self):
        return Map.from_buffer_copy(ctypes.string_at(self.ptr, ctypes.sizeof(Map)))


def _open():
    try:
        k = ctypes.windll.kernel32
        k.OpenFileMappingW.restype = ctypes.c_void_p
        k.MapViewOfFile.restype = ctypes.c_void_p
        k.MapViewOfFile.argtypes = [ctypes.c_void_p, ctypes.c_uint32, ctypes.c_uint32, ctypes.c_uint32, ctypes.c_size_t]
        h = k.OpenFileMappingW(0x0004, False, MMF)   # FILE_MAP_READ
        if not h:
            return None
        ptr = k.MapViewOfFile(h, 0x0004, 0, 0, 0)
        if not ptr:
            k.CloseHandle(ctypes.c_void_p(h))
            return None
        return _View(ptr, h)
    except Exception:
        return None


def _read(m):
    return m.read()


def _hm(minutes: float) -> str:
    minutes = max(0, int(round(minutes)))
    h, mi = divmod(minutes, 60)
    if h and mi:
        return f"{h} Stunde{'n' if h != 1 else ''} {mi} Minuten"
    return f"{h} Stunde{'n' if h != 1 else ''}" if h else f"{mi} Minuten"


def snapshot(t) -> dict:
    cap = t.fuelCapacity or 0
    pct = (t.fuel / cap * 100) if cap > 0 else 0
    return {
        "aktiv": bool(t.sdkActive), "pause": bool(t.paused), "spiel": "ATS" if t.game == 2 else "ETS2",
        "kmh": round(abs(t.speed) * 3.6), "limit": round(t.speedLimit * 3.6) if t.speedLimit > 0 else 0,
        "tank_l": round(t.fuel), "tank_pct": round(pct), "reichweite_km": round(t.fuelRange),
        "verbrauch": round(t.fuelAvgConsumption * 100, 1),
        "rest_km": round(t.routeDistance / 1000), "rest_min": round(t.routeTime / 60),
        "ruhe_min": int(t.restStop), "auftrag": bool(t.onJob) or bool(_s(t.cargo)),
        "ladung": _s(t.cargo), "von": _s(t.citySrc), "von_firma": _s(t.compSrc),
        "nach": _s(t.cityDst), "nach_firma": _s(t.compDst), "lohn": int(t.jobIncome),
        "masse_t": round(t.cargoMass / 1000, 1), "schaden": round(t.cargoDamage * 100),
        "lkw": (_s(t.truckBrand) + " " + _s(t.truckName)).strip(), "km_gesamt": round(t.odometer),
        "abgabe_min": int(t.time_abs_delivery) - int(t.time_abs) if t.time_abs_delivery else 0,
    }


# --- Gelernte Orte: Tankstellen und Schlafplätze -----------------------------------------------------------
def _orte_file() -> str:
    base = os.path.dirname(sys.executable) if getattr(sys, "frozen", False) else os.path.dirname(os.path.abspath(__file__))
    return os.path.join(base, "ets2_orte.json")


def _orte_load() -> dict:
    try:
        with open(_orte_file(), encoding="utf-8") as fh:
            d = json.load(fh)
            d.setdefault("orte", []); d.setdefault("faktor", 0.0)
            return d
    except Exception:
        return {"orte": [], "faktor": 0.0}


ORTE = _orte_load()
_started = {}   # Spielstart: Zeit und ob die Kurzinfo schon gesagt wurde
_trail = []          # letzte Positionen (x, z) für die Fahrtrichtung
_cal = {"odo": None, "x": None, "z": None, "wkm": 0.0, "okm": 0.0}


def _orte_save():
    try:
        with open(_orte_file(), "w", encoding="utf-8") as fh:
            json.dump(ORTE, fh)
    except Exception as e:
        print("ETS2-Orte speichern ging nicht:", e)


_karte = None
_str_zelle = None   # Kachel, für die die Straßen zuletzt geschickt wurden
_staedte = []
_faehren = []   # [Name, x, z, "f" Fähre | "z" Zug (Tunnel)]


def karte() -> list:
    """Alle Tankstellen ("tank") und Schlafplätze ("schlaf") der ETS2-Karte als Liste von Dicts (wie ORTE)."""
    global _karte
    if _karte is None:
        _karte = []
        root = getattr(sys, "_MEIPASS", os.path.dirname(os.path.abspath(__file__)))
        try:
            with open(os.path.join(root, "pc_web", "ets2_karte.geo"), encoding="utf-8") as fh:
                for a, x, z in json.load(fh)["orte"]:
                    _karte.append({"art": "tank" if a == "t" else "schlaf", "x": x, "z": z, "spiel": "ETS2", "karte": True})
                fh.seek(0)
                _all = json.load(fh)
                _staedte[:] = _all.get("staedte", [])
                _faehren[:] = _all.get("faehren", [])
            print(f"ETS2-Karte: {len(_karte)} Tankstellen und Schlafplätze geladen")
        except Exception as e:
            print("ETS2-Karte fehlt:", e)
    return _karte


def _faktor() -> float:
    """Spiel-Kilometer pro Welt-Kilometer (lernt er beim Fahren aus dem Tacho; bis dahin 1)."""
    return ORTE.get("faktor") or (20.0 if STATE.get("spiel") == "ATS" else 19.0)   # Kartenmaßstab ETS2 ~1:19, ATS ~1:20


def remember_place(art: str, t, city: str = "") -> bool:
    """art = "tank" oder "schlaf". Doppelte (unter 400 m) werden nur gezählt."""
    x, z = float(t.coordX), float(t.coordZ)
    game = "ATS" if t.game == 2 else "ETS2"
    for o in ORTE["orte"]:
        if o["art"] == art and o.get("spiel", "ETS2") == game and math.hypot(o["x"] - x, o["z"] - z) < 400:
            o["n"] = o.get("n", 1) + 1; o["t"] = time.time(); _orte_save()
            return False
    ORTE["orte"].append({"art": art, "x": round(x, 1), "z": round(z, 1), "spiel": game, "n": 1, "t": time.time(),
                         "bei": city})
    _orte_save()
    print(f"ETS2: {'neue Tankstelle' if art == 'tank' else 'neuer Schlafplatz'} gemerkt ({len(ORTE['orte'])} Orte)")
    return True


def _heading():
    """Fahrtrichtung aus den letzten ~150 m (x, z) – oder None."""
    if len(_trail) < 2:
        return None
    x1, z1 = _trail[-1]
    for x0, z0 in reversed(_trail[:-1]):
        d = math.hypot(x1 - x0, z1 - z0)
        if d > 60:
            return ((x1 - x0) / d, (z1 - z0) / d)
    return None


def nearest(art: str, t, max_km: float = 0, ahead_only: bool = True):
    """Nächster bekannter Ort dieser Art. -> (km Luftlinie in Spiel-km, Richtung als Text) oder None."""
    x, z = float(t.coordX), float(t.coordZ)
    game = "ATS" if t.game == 2 else "ETS2"
    h = _heading()
    best = None
    for o in ORTE["orte"] + karte():
        if o["art"] != art or o.get("spiel", "ETS2") != game:
            continue
        dx, dz = o["x"] - x, o["z"] - z
        wd = math.hypot(dx, dz)
        km = wd / 1000 * _faktor()
        if km < 0.3 or (max_km and km > max_km):
            continue
        cos = (dx * h[0] + dz * h[1]) / wd if h and wd else 1.0
        if ahead_only and h and cos < 0.2:   # hinter Ihnen oder weit seitlich: nicht vorschlagen
            continue
        score = km * (1.0 if cos > 0.7 else 1.6)
        if best is None or score < best[0]:
            cross = h[0] * dz - h[1] * dx if h else 0      # x = Osten, z = Süden: positiv = rechts
            if not h:
                way = ""
            elif cos > 0.9:
                way = "geradeaus voraus"
            elif cos > 0.2:
                way = "rechts voraus" if cross > 0 else "links voraus"
            else:
                way = "hinter Ihnen"
            best = (score, round(km), way, o)
    return (best[1], best[2], best[3]) if best else None


def _city_near(x: float, z: float, maxd: float = 1500):
    karte()
    if not _staedte:
        return None
    c = min(_staedte, key=lambda c: math.hypot(c[1] - x, c[2] - z))
    return _de(c[0]) if math.hypot(c[1] - x, c[2] - z) < maxd else None


_DE = {"Munich": "München", "Nuremberg": "Nürnberg", "Cologne": "Köln", "Vienna": "Wien", "Prague": "Prag", "Warsaw": "Warschau",
       "Milan": "Mailand", "Venice": "Venedig", "Rome": "Rom", "Brussels": "Brüssel", "Geneva": "Genf", "Zurich": "Zürich",
       "Copenhagen": "Kopenhagen", "Lisbon": "Lissabon", "Naples": "Neapel", "Florence": "Florenz", "Hanover": "Hannover",
       "Dusseldorf": "Düsseldorf", "Gothenburg": "Göteborg", "Moscow": "Moskau", "Kyiv": "Kiew", "Athens": "Athen",
       "Bucharest": "Bukarest", "Belgrade": "Belgrad", "Luxembourg": "Luxemburg", "The Hague": "Den Haag", "Antwerp": "Antwerpen"}


def _de(name: str) -> str:
    return _DE.get(name, name)


def _city_pos(name: str):
    """Zielstadt aus dem Auftrag auf der Karte finden (Namen können deutsch/englisch sein)."""
    karte()
    if not name:
        return None
    n = name.lower().replace("ü", "u").replace("ö", "o").replace("ä", "a").replace("ß", "ss")
    alias = {"hannover": "hanover", "dusseldorf": "dusseldorf", "goteborg": "gothenburg", "athen": "athens", "den haag": "the hague", "antwerpen": "antwerp", "munchen": "munich", "nurnberg": "nuremberg", "koln": "cologne", "wien": "vienna", "prag": "prague", "warschau": "warsaw",
             "mailand": "milan", "venedig": "venice", "rom": "rome", "brussel": "brussels", "genf": "geneva", "zurich": "zurich",
             "kopenhagen": "copenhagen", "lissabon": "lisbon", "neapel": "naples", "turin": "turin", "florenz": "florence", "lyon": "lyon"}
    n = alias.get(n, n)
    for c in _staedte:
        cn = c[0].lower().replace("ü", "u").replace("ö", "o").replace("ä", "a").replace("ß", "ss")
        if cn == n or cn.startswith(n) or n.startswith(cn):
            return c
    return None


def tankplan(t) -> dict:
    """Wo tanke ich am besten? Reichweite gegen Restweg; sonst die Tankstelle, die Sie dem Ziel am nächsten bringt."""
    s = STATE
    rng, rest = s.get("reichweite_km") or 0, s.get("rest_km") or 0
    if not s.get("aktiv"):
        return {"text": ""}
    if rest and rng > rest * 1.15:
        return {"text": f"Du kommst ohne Tanken ans Ziel – Reichweite {rng} km, noch {rest} km.", "ok": True}
    x, z = float(t.coordX), float(t.coordZ)
    dest = _city_pos(s.get("nach", "")) if s.get("auftrag") else None
    f = _faktor()
    best = None
    for o in karte() + ORTE["orte"]:
        if o["art"] != "tank" or o.get("spiel", "ETS2") != ("ATS" if t.game == 2 else "ETS2"):
            continue
        d = math.hypot(o["x"] - x, o["z"] - z) / 1000 * f * 1.25   # Luftlinie -> grob Straßen-km
        if d < 1 or d > max(30, rng * 0.8):
            continue
        if dest:
            left = math.hypot(dest[1] - o["x"], dest[2] - o["z"]) / 1000 * f * 1.25
            score = left + d * 0.15         # möglichst weit Richtung Ziel, aber nicht absurd weit weg
        else:
            h = _heading()
            if h:
                wd = math.hypot(o["x"] - x, o["z"] - z)
                cos = ((o["x"] - x) * h[0] + (o["z"] - z) * h[1]) / wd if wd else 1
                if cos < 0.3:
                    continue
            score = abs(d - rng * 0.6)      # ohne Ziel: etwa bei 60 % der Reichweite
        if best is None or score < best[0]:
            best = (score, round(d), o)
    if not best:
        return {"text": "In Reichweite kenne ich gerade keine passende Tankstelle – frag mich gleich nochmal."}
    _, km, o = best
    bei = _city_near(o["x"], o["z"]) or ""
    txt = f"Tankstopp-Vorschlag: {'bei ' + bei + ', ' if bei else ''}etwa {km} km von hier"
    if dest:
        left = round(math.hypot(dest[1] - o["x"], dest[2] - o["z"]) / 1000 * f * 1.25)
        txt += f", danach noch rund {left} km bis {s.get('nach')}."
    else:
        txt += "."
    if rest and rng < rest:
        txt += f" Ohne Tanken reicht es nicht: Reichweite {rng} km, Ziel {rest} km."
    return {"text": txt, "x": o["x"], "z": o["z"], "km": km, "bei": bei}


def map_data(qs: dict = None) -> dict:
    """Für die Karte im HUD: Truck, Spur, Tankstellen/Rastplätze/Städte in der Nähe, Tankstopp."""
    t = LAST_T
    if t is None or not STATE.get("aktiv"):
        return {"aktiv": False}
    x, z = float(t.coordX), float(t.coordZ)
    R = 9000      # Weltmeter (≈ 170 km im Spiel)
    pois = [[("t" if o["art"] == "tank" else "s"), round(o["x"] - x), round(o["z"] - z)] for o in karte() + ORTE["orte"]
            if abs(o["x"] - x) < R and abs(o["z"] - z) < R]
    cities = [[_de(c[0]), round(c[1] - x), round(c[2] - z)] for c in _staedte if abs(c[1] - x) < R * 2 and abs(c[2] - z) < R * 2]
    h = _heading()
    plan = tankplan(t)
    dest = _city_pos(STATE.get("nach", "")) if STATE.get("auftrag") else None
    nt = nearest("tank", t) or nearest("tank", t, ahead_only=False)
    ns = nearest("schlaf", t) or nearest("schlaf", t, ahead_only=False)
    near = lambda n, w: ({"km": n[0], "way": n[1], "bei": _city_near(n[2]["x"], n[2]["z"]) or ""} if n else None)  # noqa: E731
    # Straßennetz: nur neu schicken, wenn der Truck in eine andere Kachel gefahren ist (sonst jedes Mal 80 kB)
    zelle = f"{int(x // 3000)}:{int(z // 3000)}"
    strassen = None
    global _str_zelle
    if zelle != _str_zelle:
        try:
            import pc_ets2_netz
            strassen = pc_ets2_netz.strassen_um(x, z, R)
            _str_zelle = zelle
        except Exception as e:
            print("ETS2-Straßen:", e)
    return {"aktiv": True, "me": [round(x), round(z)], "h": list(h) if h else None, "trail": [[round(a - x), round(b - z)] for a, b in _trail],
            "strassen": strassen, "str_zelle": zelle,
            "route": ROUTE["pfad"] if str(ROUTE["id"]) != str((qs or {}).get("rid", "")) else None,
            "route_id": ROUTE["id"], "route_km": ROUTE["km"], "route_laeuft": bool(ROUTE["laeuft"]),
            "voraus": [{"art": g["art"], "km": round(g["m"] * _faktor() / 1000.0, 1), "seite": g.get("seite", "")}
                       for g in VORAUS["liste"][:6]],
            "pois": pois[:900], "cities": cities, "plan": plan, "hier": _city_near(x, z, 2500) or "", "faktor": _faktor(),
            "dest": [_de(dest[0]), round(dest[1] - x), round(dest[2] - z)] if dest else None,
            "tank": near(nt, "tank"), "schlaf": near(ns, "schlaf")}


def _speed_kmh() -> float:
    """Schnitt laut Navi (Restweg / Restzeit), sonst 70 km/h."""
    s = STATE
    if s.get("rest_km") and s.get("rest_min"):
        v = s["rest_km"] / max(1, s["rest_min"]) * 60
        if 20 < v < 120:
            return v
    return 70.0


def _real(game_min: float) -> str:
    """Spielzeit -> echte Zeit (Zeitraffer des Spiels, meist 1:19)."""
    sc = float(getattr(LAST_T, "scale", 0) or 0) if LAST_T is not None else 0
    if sc <= 1.5:
        return ""
    m = game_min / sc
    return f"in echt etwa {max(1, round(m))} Minute{'n' if round(m) != 1 else ''}" if m < 90 else f"in echt etwa {_hm(int(m))}"


_ISL = {"sardinien": {"Cagliari", "Olbia", "Sassari", "Oristano", "Nuoro"}, "korsika": {"Ajaccio", "Bastia", "Porto-Vecchio", "Calvi"},
        "sizilien": {"Palermo", "Catania", "Messina", "Siracusa", "Trapani", "Ragusa"}, "kreta": {"Chania", "Heraklion", "Rethymno"}}


def _region(x: float, z: float) -> str:
    """Landmasse: UK, Island, Inseln im Mittelmeer – sonst Festland (Skandinavien hängt über Brücken dran)."""
    karte()
    if not _staedte:
        return "?"
    c = min(_staedte, key=lambda c: math.hypot(c[1] - x, c[2] - z))
    for k, names in _ISL.items():
        if c[0] in names:
            return k
    cc = c[3] if len(c) > 3 else ""
    return {"GB": "uk", "IE": "uk", "IS": "island"}.get(cc, "festland")


def ferry_text(t) -> str:
    """Wann erreiche ich die Fähre? Ist das Ziel auf einer anderen Landmasse (UK, Island, Sardinien …), die Fähre/den Zug
    auf deiner Seite Richtung Ziel; sonst der Hinweis, dass keine nötig ist – plus der Hafen, falls dein Navi trotzdem eine nimmt."""
    karte()
    if not _faehren:
        return "Die Fähren kenne ich noch nicht – die Kartendaten fehlen."
    x, z = float(t.coordX), float(t.coordZ)
    f = _faktor()
    dest = _city_pos(STATE.get("nach", "")) if STATE.get("auftrag") else None
    if not dest:
        return "Dafür brauche ich ein Ziel: Mit einem Auftrag weiß ich, wohin es geht. Dein Navi-Ziel ohne Auftrag sehe ich leider nicht."
    gx, gd = _region(x, z), _region(dest[1], dest[2])
    dd = math.hypot(dest[1] - x, dest[2] - z)
    best = None
    for name, fx, fz, art in _faehren:
        d1 = math.hypot(fx - x, fz - z); d2 = math.hypot(dest[1] - fx, dest[2] - fz)
        if d1 < 300 or d1 > dd or d1 + d2 > dd * 1.35:
            continue
        if gx != gd and _region(fx, fz) != gx:   # Abfahrthafen muss auf deiner Seite liegen
            continue
        if gx == gd and d2 / 1000 * f < 80:     # Hafen direkt am Ziel zählt nicht
            continue
        sc = d1 + d2 if gx != gd else d1 + d2 * 0.3   # übers Wasser: kürzester Gesamtweg
        if best is None or sc < best[0]:
            best = (sc, d1, name, art)
    nach = STATE.get("nach")
    if not best:
        return f"Nach {nach} brauchen Sie keine Fähre – geht über Land." if gx == gd else f"Nach {nach} geht es übers Wasser, aber einen passenden Hafen finde ich gerade nicht."
    _, d1, name, art = best
    km = round(d1 / 1000 * f * 1.25)
    mins = km / _speed_kmh() * 60
    real = _real(mins)
    wo = ("Die Fähre in " if art == "f" else "Der Zug durch den Tunnel in ") + _de(name)
    eta = f"noch etwa {km} Kilometer, ungefähr {_hm(int(mins))} Spielzeit" + (f", {real}" if real else "")
    if gx != gd:
        return f"{wo}: {eta}. Grob geschätzt – den genauen Weg kennt nur dein Navi."
    return f"Zwingend brauchst du nach {nach} keine Fähre (geht über Land). Falls dein Navi trotzdem übers Wasser fährt: {wo}, {eta}."


def _ai_answer(question: str, t) -> str:
    """Alles andere zur Fahrt: die KI bekommt die Live-Daten und antwortet."""
    try:
        import pc_ai
        if not pc_ai.available():
            return ""
        s = dict(STATE)
        x, z = float(t.coordX), float(t.coordZ)
        hier = _city_near(x, z, 4000) or ""
        ctx = (f"Live-Daten aus {s.get('spiel')}: {s.get('kmh')} km/h (erlaubt {s.get('limit') or '?'}), in der Nähe von {hier or 'unbekannt'}. "
               f"Tank {s.get('tank_pct')} % = {s.get('tank_l')} l, Reichweite {s.get('reichweite_km')} km. "
               f"Auftrag: {s.get('ladung') or 'keiner'} von {s.get('von')} nach {s.get('nach')} ({s.get('nach_firma')}), Lohn {s.get('lohn')} €. "
               f"Navi: noch {s.get('rest_km')} km, {s.get('rest_min')} Min. Spielzeit ({_real(s.get('rest_min') or 0)}). "
               f"Ruhezeit in {s.get('ruhe_min')} Min. Spielzeit. Abgabe in {s.get('abgabe_min')} Min. Spielzeit. " + ferry_text(t) + " " + tankplan(t).get("text", ""))
        sys_ = ("Du bist Vector, Beifahrer im Euro Truck Simulator 2. Antworte kurz (1–2 Sätze, Deutsch, du), nur mit den Live-Daten. "
                "Erfinde keine Orte oder Zahlen; wenn etwas nicht in den Daten steht, sag das ehrlich. Du siezt ihn und nennst ihn Sir.")
        out = pc_ai.gemini_generate([{"role": "user", "parts": [{"text": ctx + "\n\nFrage: " + question}]}], sys_, json_mode=False, max_tokens=160, fast=True)
        return (out or "").strip()
    except Exception as e:
        print("ETS2-KI:", e)
        return ""


def _start_brief(s: dict) -> str:
    """Kurz, wenn das Spiel startet (nicht erst im Fahrmodus)."""
    p = [f"{s['spiel']} läuft. Tank {s['tank_pct']} Prozent, Reichweite etwa {s['reichweite_km']} Kilometer."]
    if s.get("ladung"):
        p.append(f"Auftrag: {s['ladung']} nach {s['nach']}" + (f", noch {s['rest_km']} Kilometer." if s.get("rest_km") else "."))
    if s.get("ruhe_min", 0) > 0:
        p.append(f"Schlafen müssen Sie in {_hm(s['ruhe_min'])}.")
    return " ".join(p)


def _place_text(art: str, t, max_km: float = 0) -> str:
    # Erst entlang der Straße schauen: "35 Kilometer, rechts" hilft mehr als "12 Kilometer Luftlinie"
    strecke = next((g for g in VORAUS["liste"] if g["art"] == art and not g.get("ab")), None)
    if strecke:
        o = strecke["ort"]
        bei = f" bei {o['bei']}" if o.get("bei") else ""
        km = max(1, round(strecke["m"] * _faktor() / 1000.0))
        seite = strecke.get("seite") or ""
        pre = "Die nächste Tankstelle" if art == "tank" else "Der nächste Schlafplatz"
        return f"{pre}{bei}: {km} Kilometer auf Ihrer Strecke{', ' + seite if seite else ''}{_umweg(strecke)}."
    n = nearest(art, t, max_km) or nearest(art, t, max_km, ahead_only=False)
    what = "Tankstelle" if art == "tank" else "Schlafplatz"
    if not n:
        cnt = sum(1 for o in ORTE["orte"] if o["art"] == art)
        return (f"Eine {what} in der Nähe kenne ich noch nicht" if art == "tank" else f"Einen {what} in der Nähe kenne ich noch nicht") + \
            (f" – ich habe erst {cnt} gelernt." if cnt else " – ich lerne sie, sobald Sie tanken oder schlafen.")
    km, way, o = n
    if not o.get("bei") and _staedte:   # Ort aus der Karte: nächste Stadt dazusagen
        name, cx, cz = min(_staedte, key=lambda c: math.hypot(c[1] - o["x"], c[2] - o["z"]))[:3]
        if math.hypot(cx - o["x"], cz - o["z"]) < 5000:
            o = dict(o, bei=name)
    bei = f" bei {o['bei']}" if o.get("bei") else ""
    pre = "Die nächste Tankstelle" if art == "tank" else "Der nächste Schlafplatz"
    return f"{pre}{bei}: etwa {km} Kilometer Luftlinie{', ' + way if way else ''}."


def _say(text: str):
    print(f"ETS2: {text}")
    if ON_SAY:
        try:
            ON_SAY(text)
        except Exception as e:
            print(f"ETS2-Ansage ging nicht: {e}")


# --- Eigene Route rechnen ----------------------------------------------------------------------
# ETS2 gibt die Route des Spiel-Navis nicht heraus. TruckNav rechnet sie darum auch selbst – und
# weil wir jetzt denselben Straßengraphen haben, rechnen wir sie eben auch selbst.
ROUTE = {"ziel": "", "pfad": None, "id": 0, "t": 0.0, "laeuft": False, "km": 0}


def _route_pruefen(x: float, z: float):
    """Neu rechnen, wenn ein anderes Ziel ansteht oder der Truck weit daneben fährt."""
    nach = STATE.get("nach") or ""
    if not STATE.get("auftrag") or not nach:
        if ROUTE["pfad"] is not None:
            ROUTE.update(ziel="", pfad=None, km=0, id=ROUTE["id"] + 1)
        return
    if ROUTE["laeuft"]:
        return
    jetzt = time.time()
    neu = nach != ROUTE["ziel"] or ROUTE["pfad"] is None
    if not neu and jetzt - ROUTE["t"] > 45:
        ROUTE["t"] = jetzt
        p = ROUTE["pfad"]
        d = min((x - p[i]) ** 2 + (z - p[i + 1]) ** 2 for i in range(0, len(p), 2))
        neu = d > 1200 ** 2       # über 1,2 km Weltmeter neben der Route → er fährt anders
    if not neu:
        return
    ROUTE.update(ziel=nach, laeuft=True, t=jetzt)
    threading.Thread(target=_route_arbeit, args=(x, z, _heading(), nach),
                     daemon=True, name="ets2-route").start()


def _route_arbeit(x, z, h, nach):
    try:
        ziel = _city_pos(nach)
        if not ziel:
            ROUTE.update(pfad=None, km=0, id=ROUTE["id"] + 1)
            return
        import pc_ets2_netz
        p = pc_ets2_netz.route(x, z, float(ziel[1]), float(ziel[2]), h)
        km = 0
        if p:
            f = _faktor()
            km = round(sum(math.hypot(p[i + 2] - p[i], p[i + 3] - p[i + 1])
                           for i in range(0, len(p) - 2, 2)) * f / 1000.0)
        ROUTE.update(pfad=p or None, km=km, id=ROUTE["id"] + 1, t=time.time())
    except Exception as e:
        print("ETS2-Route:", e)
    finally:
        ROUTE["laeuft"] = False


# --- Was der Straße nach voraus kommt ----------------------------------------------------------
VORAUS = {"t": 0.0, "liste": [], "gesagt": {}}     # fürs HUD und für die Ansagen


def _umweg(g: dict) -> str:
    """Wie weit muss er von seiner Strecke weg? Unter einem halben Kilometer ist das die Zufahrt und kein Umweg."""
    if g.get("ab"):
        return " – liegt nicht an Ihrer Strecke"
    m = g.get("umweg") or 0
    if m >= 600:
        return f" – {round(m / 100) / 10:.1f} Kilometer Abzweig".replace(".", ",")
    return ""


def _voraus_pruefen(s: dict, x: float, z: float):
    """Alle paar Sekunden im Straßennetz nach vorne schauen – im eigenen Faden, damit die
    Telemetrie-Schleife nicht stockt (ein Durchlauf dauert ein paar Hundert Millisekunden)."""
    jetzt = time.time()
    if jetzt - VORAUS["t"] < 4 or VORAUS.get("laeuft"):
        return
    VORAUS["t"] = jetzt
    h = _heading()
    if not h:
        return
    VORAUS["laeuft"] = True
    threading.Thread(target=_voraus_rechnen, args=(dict(s), x, z, h), daemon=True, name="ets2-voraus").start()


def _voraus_rechnen(s: dict, x: float, z: float, h):
    try:
        _voraus_arbeit(s, x, z, h)
    finally:
        VORAUS["laeuft"] = False


def _voraus_arbeit(s: dict, x: float, z: float, h):
    try:
        import pc_ets2_netz
        # nur_route: die Stelle muss an MEINER Straße liegen, nicht irgendwo querab in Luftlinie
        VORAUS["liste"] = pc_ets2_netz.voraus(x, z, h, km=90, nur_route=bool(ROUTE["pfad"]))
    except Exception as e:
        print("ETS2-Vorausschau:", e)
        return
    if not VORAUS["liste"]:
        return
    f = _faktor()

    def naechste(art, nach_m=-1.0):
        """Entfernung in Spielkilometern bis zur nächsten Stelle dieser Art hinter nach_m."""
        for d in VORAUS["liste"]:
            if d["art"] == art and d["m"] > nach_m:
                return d["m"] * f / 1000.0, d
        return None, None

    for g in VORAUS["liste"]:
        art = g["art"]
        if art not in ("tank", "schlaf"):
            continue
        km = g["m"] * f / 1000.0                      # Weltmeter -> Spielkilometer
        schluessel = (art, round(g["ort"]["x"]), round(g["ort"]["z"]))
        stufe = 5 if km <= 5 else 15 if km <= 15 else 0
        if not stufe or VORAUS["gesagt"].get(schluessel) == stufe:
            continue
        uebernaechst, _ = naechste(art, g["m"])

        if art == "tank":
            # Das Entscheidende: reicht der Sprit noch bis zur übernächsten? Wenn nicht, ist hier Schluss.
            reich = s.get("reichweite_km") or 0
            tank = s.get("tank_pct") or 100
            muss = bool(reich and uebernaechst and reich < uebernaechst * 1.15)
            if not muss and tank > 35:
                continue          # genug im Tank und die nächste ist erreichbar – dann schweigt er
            wo = g.get("seite") or ""
            ab = _umweg(g)
            if muss:
                text = (f"Hier müssen Sie tanken: {max(1, round(km))} Kilometer {wo}{ab}. "
                        f"Die nächste kommt erst {round(uebernaechst)} Kilometer weiter, und Sie haben noch "
                        f"{round(reich)} Kilometer im Tank." if stufe == 15 else
                        f"Gleich {wo} raus zum Tanken – die nächste schaffen Sie mit {round(reich)} Kilometern nicht.")
            else:
                text = (f"In {max(1, round(km))} Kilometern {wo} eine Tankstelle{ab}, Sie sind bei {round(tank)} Prozent."
                        if stufe == 15 else f"Gleich {wo} raus, da ist die Tankstelle.")
                if uebernaechst and uebernaechst - km > 60:
                    text += f" Die nächste danach erst in {round(uebernaechst - km)} Kilometern."
        else:
            # Schlafplatz: nur wenn die Ruhezeit drückt und der nächste zu weit weg wäre
            ruhe = s.get("ruhe_min") or 0
            if ruhe <= 0 or ruhe > 60:
                continue
            tempo = max(30.0, float(s.get("kmh") or 70))
            weit = tempo * (ruhe / 60.0)               # so weit kommst du noch, bevor du stehen musst
            muss = bool(uebernaechst and uebernaechst > weit)
            if not muss and ruhe > 30:
                continue
            wo = g.get("seite") or ""
            ab = _umweg(g)
            if muss:
                text = (f"Hier sollten Sie schlafen: Rastplatz in {max(1, round(km))} Kilometern {wo}{ab}. "
                        f"Der nächste liegt {round(uebernaechst)} Kilometer weiter – so weit kommen Sie in "
                        f"{_hm(ruhe)} nicht mehr." if stufe == 15 else
                        f"Gleich {wo} der Rastplatz – der nächste ist zu weit für Ihre Restzeit.")
            else:
                text = (f"In {max(1, round(km))} Kilometern {wo} ein Rastplatz{ab}, schlafen müssen Sie in {_hm(ruhe)}."
                        if stufe == 15 else f"Gleich {wo} ein Rastplatz.")

        VORAUS["gesagt"][schluessel] = stufe
        _say(text)
        break
    if len(VORAUS["gesagt"]) > 40:
        VORAUS["gesagt"].clear()


def _loop(stop: threading.Event):
    global STATE
    m = None
    last = None
    warned = {"fuel": False, "rest60": False, "rest20": False}
    while not stop.is_set():
        if m is None:
            m = _open()
            if m is None:
                STATE = {"aktiv": False}
                _started.clear()
                stop.wait(10)
                continue
        try:
            t = _read(m)
        except Exception:
            m = None
            continue
        if not t.sdkActive or t.time == 0:
            STATE = {"aktiv": False}
            stop.wait(5)
            continue
        s = snapshot(t)
        was = STATE.get("aktiv")
        with _lock:
            STATE = s
        if not was:
            STATE["start"] = time.time()
            _started["t"] = time.time()
        elif _started.get("t"):
            STATE["start"] = _started["t"]
        if _started.get("t") and not _started.get("said") and time.time() - _started["t"] > 8 and not t.paused:
            _started["said"] = True
            try:
                _say(_start_brief(s))
            except Exception:
                pass
        global LAST_T
        LAST_T = t
        x, z = float(t.coordX), float(t.coordZ)
        if not _trail or math.hypot(x - _trail[-1][0], z - _trail[-1][1]) > 20:
            _trail.append((x, z)); del _trail[:-30]
        # Maßstab lernen: Tacho-km gegen Welt-km (nur beim normalen Fahren, nicht Fähre/Zug/Teleport)
        if _cal["odo"] is not None and 1 < s["kmh"] < 140:
            wd = math.hypot(x - _cal["x"], z - _cal["z"]) / 1000; od = float(t.odometer) - _cal["odo"]
            if 0 < od < 1.0 and wd < 2.0:
                _cal["wkm"] += wd; _cal["okm"] += od
                if _cal["okm"] > 5 and _cal["wkm"] > 0.05:
                    ORTE["faktor"] = round(_cal["okm"] / _cal["wkm"], 2)
                    if _cal["okm"] > 40:   # gelegentlich speichern und neu sammeln
                        _orte_save(); _cal["okm"] = _cal["wkm"] = 0.0
        _cal.update(odo=float(t.odometer), x=x, z=z)
        if last is not None:
            # Tanken bezahlt -> Tankstelle merken; Ruhezeit springt hoch -> Schlafplatz merken
            if t.refuelPayed != last.refuelPayed or (t.fuel - last.fuel > max(20.0, (t.fuelCapacity or 400) * 0.08) and abs(t.speed) < 1):
                if remember_place("tank", t, _s(t.citySrc) if not s["auftrag"] else ""):
                    _say("Die Tankstelle merk ich mir.")
            if last.restStop >= 0 and t.restStop - last.restStop > 300:
                if remember_place("schlaf", t):
                    _say("Guten Morgen. Den Schlafplatz merk ich mir.")
            # Ereignisse (die Felder werden bei jedem Ereignis umgeschaltet)
            if t.jobDelivered != last.jobDelivered:
                km = round(t.jobDeliveredDistanceKm)
                _say(f"Auftrag abgeliefert. Du hast {int(t.jobDeliveredRevenue):,} Euro verdient".replace(",", ".")
                     + (f", {km} Kilometer gefahren." if km else "."))
            if t.fined != last.fined and t.fineAmount:
                why = _s(t.fineOffence).replace("_", " ")
                _say(f"Strafzettel: {int(t.fineAmount)} Euro" + (f" wegen {why}." if why else "."))
            if t.jobCancelled != last.jobCancelled and t.jobCancelledPenalty:
                _say(f"Auftrag abgebrochen, Strafe {int(t.jobCancelledPenalty)} Euro.")
        # Voraus auf der Straße: was kommt als Nächstes, und auf welcher Seite
        if s["kmh"] > 15 and not t.paused:
            _voraus_pruefen(s, x, z)
        if not t.paused:
            _route_pruefen(x, z)
        # Tank
        if s["tank_pct"] and s["tank_pct"] <= 15 and not warned["fuel"] and not t.paused and s["kmh"] > 5:
            warned["fuel"] = True
            msg = f"Tank bei {s['tank_pct']} Prozent, das reicht noch etwa {s['reichweite_km']} Kilometer"
            if s["rest_km"]:
                msg += f", bis zum Ziel sind es {s['rest_km']}." if s["rest_km"] > s["reichweite_km"] * 0.85 \
                    else f". Bis zum Ziel sind es {s['rest_km']}, das sollte reichen."
            else:
                msg += "."
            need = not s["rest_km"] or s["rest_km"] > s["reichweite_km"] * 0.85
            _say(msg + (" " + _place_text("tank", t, s["reichweite_km"] or 0) if need else ""))
        if s["tank_pct"] >= 30:
            warned["fuel"] = False
        # Ruhezeit (restStop = Minuten Spielzeit bis zur nächsten Pause; 0/negativ = aus)
        r = s["ruhe_min"]
        if 0 < r <= 60 and not warned["rest60"] and not t.paused:
            warned["rest60"] = True
            _say(f"In etwa einer Stunde Spielzeit müssen Sie schlafen.")
        if 0 < r <= 20 and not warned["rest20"] and not t.paused:
            warned["rest20"] = True
            _say(f"In {r} Minuten müssen Sie schlafen. " + _place_text("schlaf", t, max(20, s["kmh"] * r / 60 * 1.3)))
        if r > 90:
            warned["rest60"] = warned["rest20"] = False
        last = t
        stop.wait(2)


def start(stop: threading.Event):
    threading.Thread(target=lambda: (install_plugin(), _loop(stop)), daemon=True, name="ets2").start()


ASK = re.compile(r"\b(fähre|faehre|hafen|zug\b|tunnel|wann (?:komm|bin|erreich|schaff)|wie lange (?:brauch|noch)|ankunft|ankomm|wo bin ich|welche stadt|nächste stadt|"
                 r"wie viele kilometer|wie weit (?:ist|bis)|route|abgabe|pünktlich|zu spät|"
                 r"wie weit (?:ist es |muss ich )?noch|wie lange (?:fahr ich |dauert es )?noch|wann bin ich da|wie viel sprit|wie viel diesel|wie voll|tank\b|reichweite|"
                 r"wann muss ich schlafen|muss ich (?:bald )?schlafen|ruhezeit|was verdien|mein lohn|den auftrag|mein auftrag|"
                 r"welche ladung|was hab ich geladen|wohin fahr|wo muss ich hin|wie schnell darf|tempolimit|wie viel darf ich|"
                 r"tankstopp|ans ziel|tankstelle|tanken|schlafplatz|rastplatz|raststätte|parkplatz|wo kann ich schlafen|wo schlaf ich|merk dir)", re.I)


def handle(command: str):
    """Fragen zur Fahrt in ETS2. None = gehört nicht hierher (oder das Spiel läuft nicht)."""
    s = STATE
    low = command.lower()
    if not s.get("aktiv"):
        if ASK.search(low) and re.search(r"ets|truck|lkw|fähre|tank|auftrag|ziel|navi|route|rastplatz|tankstelle", low) and _game_front():
            return ("Ich bekomme gerade keine Daten aus dem Spiel. " + (f"Plugin: {PLUGIN_STATUS}. " if PLUGIN_STATUS else "") +
                    "Ist ETS2 schon im Fahrmodus (nicht im Menü)? Sonst einmal das Spiel neu starten – beim Start muss es nach dem Telemetrie-Plugin fragen, dann „OK“.")
        return None
    if not ASK.search(low):
        return None
    parts = []
    t = LAST_T
    if t is not None and re.search(r"fähre|faehre|hafen|\bzug\b|tunnel", low):
        return ferry_text(t)
    if t is not None and re.search(r"merk dir", low) and re.search(r"tank|schlaf|rast|park", low):
        art = "tank" if "tank" in low else "schlaf"
        new = remember_place(art, t)
        return ("Gemerkt." if new else "Die kenne ich schon.") + f" Ich kenne jetzt {sum(1 for o in ORTE['orte'] if o['art'] == art)} " + \
            ("Tankstellen." if art == "tank" else "Schlafplätze.")
    if t is not None and re.search(r"tankstopp|wo (soll|sollte) ich tanken|wo tanke ich am besten|wann (soll|muss) ich tanken|komm ich (ohne tanken )?(bis )?ans ziel", low):
        return tankplan(t).get("text") or None
    if t is not None and re.search(r"tankstelle|wo (kann ich )?tanken", low):
        return _place_text("tank", t)
    if t is not None and re.search(r"schlafplatz|rastplatz|raststätte|parkplatz|wo kann ich schlafen|wo schlaf ich", low):
        return _place_text("schlaf", t)
    if t is not None and re.search(r"wo bin ich|welche stadt|nächste stadt", low):
        c = _city_near(float(t.coordX), float(t.coordZ), 6000)
        parts.append(f"Du bist in der Nähe von {c}." if c else "Gerade zwischen den Städten.")
    if re.search(r"wie weit|wie lange|wann (?:bin|komm|erreich|schaff)|ankunft|ankomm|wo muss ich hin|wohin|wie viele kilometer", low):
        if s["rest_km"]:
            real = _real(s["rest_min"])
            parts.append(f"Noch {s['rest_km']} Kilometer bis {s['nach'] or 'zum Ziel'}, laut Navi {_hm(s['rest_min'])} Spielzeit" + (f", {real}" if real else "") + ".")
            if s.get("abgabe_min") and s["abgabe_min"] > 0:
                parts.append("Das schaffst du pünktlich." if s["abgabe_min"] > s["rest_min"] else f"Knapp: Abgabe ist in {_hm(s['abgabe_min'])} Spielzeit.")
        else:
            parts.append("Im Navi ist gerade kein Ziel eingestellt" + (f" – dein Auftrag geht nach {s['nach']}." if s.get("nach") else "."))
    if re.search(r"sprit|diesel|tank|reichweite", low):
        parts.append(f"Der Tank ist bei {s['tank_pct']} Prozent, {s['tank_l']} Liter, das reicht etwa {s['reichweite_km']} Kilometer.")
    if re.search(r"schlafen|ruhezeit", low):
        r = s["ruhe_min"]
        parts.append(f"Du musst in {_hm(r)} schlafen." if r > 0 else "Die Ruhezeit ist gerade aus.")
    if re.search(r"verdien|lohn|auftrag|ladung", low):
        if s["auftrag"] and s["ladung"]:
            lohn = f"{s['lohn']:,}".replace(",", ".")
            mass = f" ({s['masse_t']} Tonnen)" if s["masse_t"] else ""
            firma = f", {s['nach_firma']}" if s["nach_firma"] else ""
            parts.append(f"Du fährst {s['ladung']}{mass} von {s['von']} nach {s['nach']}{firma}. Dafür gibt es {lohn} Euro.")
        else:
            parts.append("Du hast gerade keinen Auftrag.")
    if re.search(r"wie schnell|tempolimit|wie viel darf", low):
        parts.append(f"Du fährst {s['kmh']}" + (f", erlaubt sind {s['limit']}." if s["limit"] else ", ein Tempolimit sehe ich gerade nicht."))
    if not parts and t is not None:   # Frage zur Fahrt, die ich nicht fest kenne -> KI mit Live-Daten
        a = _ai_answer(command, t)
        if a:
            return a
    return " ".join(parts) or None


def _game_front() -> bool:
    try:
        import pc_gaming
        g = pc_gaming.current_game()
        return bool(g and "Truck" in g["name"])
    except Exception:
        return False


# --- Plugin einmalig installieren ------------------------------------------------------------------------
PLUGIN_URL = "https://github.com/RenCloud/scs-sdk-plugin/releases/download/V.1.12.1/release_v_1_12_1.zip"
PLUGIN_STATUS = ""


def _game_dirs() -> list:
    """Installationsordner von ETS2 und ATS über Steam (Registry + libraryfolders.vdf)."""
    import os
    roots = []
    try:
        import winreg
        for hive, key in ((winreg.HKEY_CURRENT_USER, r"Software\Valve\Steam"), (winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\WOW6432Node\Valve\Steam")):
            try:
                with winreg.OpenKey(hive, key) as k:
                    for name in ("SteamPath", "InstallPath"):
                        try:
                            roots.append(os.path.normpath(winreg.QueryValueEx(k, name)[0]))
                        except OSError:
                            pass
            except OSError:
                pass
    except Exception:
        pass
    roots.append(r"C:\Program Files (x86)\Steam")
    libs = []
    for r in dict.fromkeys(roots):
        libs.append(r)
        try:
            with open(os.path.join(r, "steamapps", "libraryfolders.vdf"), encoding="utf-8", errors="ignore") as fh:
                libs += [p.replace("\\\\", "\\") for p in re.findall(r'"path"\s+"([^"]+)"', fh.read())]
        except OSError:
            pass
    out = []
    for lib in dict.fromkeys(libs):
        for game in ("Euro Truck Simulator 2", "American Truck Simulator"):
            d = os.path.join(lib, "steamapps", "common", game, "bin", "win_x64")
            if os.path.isdir(d) and d not in out:
                out.append(d)
    return out


def install_plugin():
    """Legt scs-telemetry.dll in bin\\win_x64\\plugins von ETS2/ATS, falls sie fehlt."""
    global PLUGIN_STATUS
    import io
    import os
    import urllib.request
    import zipfile
    dirs = _game_dirs()
    if not dirs:
        PLUGIN_STATUS = "ETS2 nicht gefunden"
        return
    missing = [d for d in dirs if not os.path.isfile(os.path.join(d, "plugins", "scs-telemetry.dll"))]
    if not missing:
        PLUGIN_STATUS = "Plugin installiert"
        return
    try:
        data = urllib.request.urlopen(urllib.request.Request(PLUGIN_URL, headers={"User-Agent": "Jarvis-PC"}), timeout=60).read()
        z = zipfile.ZipFile(io.BytesIO(data))
        dlls = [n for n in z.namelist() if n.lower().endswith(".dll")]
        pick = next((n for n in dlls if re.search(r"64", n) and "scs-telemetry" in n.lower()), None) or \
            next((n for n in dlls if "scs-telemetry" in n.lower()), None) or (dlls[0] if dlls else None)
        if not pick:
            PLUGIN_STATUS = "Plugin-Download ohne DLL"
            print(f"ETS2-Plugin: keine DLL im Download ({z.namelist()})")
            return
        blob = z.read(pick)
        for d in missing:
            try:
                os.makedirs(os.path.join(d, "plugins"), exist_ok=True)
                with open(os.path.join(d, "plugins", "scs-telemetry.dll"), "wb") as fh:
                    fh.write(blob)
                print(f"ETS2-Plugin installiert: {d}\\plugins ({pick})")
            except OSError as e:
                print(f"ETS2-Plugin: kein Schreibrecht in {d} ({e})")
                PLUGIN_STATUS = "keine Schreibrechte im Spielordner"
                return
        PLUGIN_STATUS = "Plugin installiert"
    except Exception as e:
        PLUGIN_STATUS = f"Plugin-Download ging nicht: {e}"
        print(f"ETS2-Plugin: {PLUGIN_STATUS}")

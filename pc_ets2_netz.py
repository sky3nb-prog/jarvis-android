"""
Straßennetz der ETS2-Karte: welche Straße ist das hier, was kommt voraus?

Die Datei pc_web/ets2_netz.npz enthält 359.927 Straßenstücke mit 788.321 Stützpunkten,
alles in Spielkoordinaten (dieselben wie coordX/coordZ aus der Telemetrie und wie
ets2_karte.geo). Gebaut aus den Kartendaten, die TruckNav aus den Spieldateien zieht.

  netz()                   -> lädt einmal, danach aus dem Speicher
  strassen_um(x, z, r)     -> Linienzüge in der Nähe, relativ zu (x, z) – fürs Zeichnen
  aufsetzen(x, z, kurs)    -> auf welcher Kante stehe ich, in welche Richtung
  voraus(x, z, kurs, km)   -> wie weit ist es der Straße nach bis zu jedem Punkt voraus
"""
import math
import os
import sys
import threading

_N = None
_lock = threading.Lock()
MAX_KM = 120.0          # weiter als das schauen wir nicht voraus (Weltkilometer)


def _datei() -> str:
    root = getattr(sys, "_MEIPASS", os.path.dirname(os.path.abspath(__file__)))
    return os.path.join(root, "pc_web", "ets2_netz.npz")


def netz():
    """Lädt das Netz beim ersten Aufruf (gut 5 MB, danach im Speicher)."""
    global _N
    if _N is not None:
        return _N or None
    with _lock:
        if _N is not None:
            return _N or None
        try:
            import numpy as np
            d = np.load(_datei())
            n = {k: d[k] for k in d.files}
            n["zelle"] = int(n["zelle"])
            # Nachbarschaft: welche Kanten gehen von welchem Knoten ab
            von = n["von"]
            o = np.argsort(von, kind="stable")
            kn, start = np.unique(von[o], return_index=True)
            n["ab_knoten"] = kn
            n["ab_start"] = start.astype(np.int64)
            n["ab_count"] = np.diff(np.append(start, len(o))).astype(np.int32)
            n["ab_kante"] = o.astype(np.int32)
            n["np"] = np
            _N = n
            print(f"ETS2-Netz: {len(n['von'])} Straßenstücke geladen")
        except Exception as e:
            print("ETS2-Netz nicht geladen:", e)
            _N = {}
    return _N or None


def _zellen(n, x, z, r):
    """Alle Kanten-Nummern in den Gitterzellen um (x, z)."""
    np = n["np"]
    Z = n["zelle"]
    x0, x1 = int(math.floor((x - r) / Z)), int(math.floor((x + r) / Z))
    z0, z1 = int(math.floor((z - r) / Z)), int(math.floor((z + r) / Z))
    raus = []
    for cx in range(x0, x1 + 1):
        for cz in range(z0, z1 + 1):
            k = (cx << 32) + (cz & 0xFFFFFFFF)
            i = int(np.searchsorted(n["gkeys"], k))
            if i < len(n["gkeys"]) and n["gkeys"][i] == k:
                s = int(n["gstart"][i]); c = int(n["gcount"][i])
                raus.append(n["gidx"][s:s + c])
    if not raus:
        return None
    return np.unique(np.concatenate(raus))


def _punkte(n, i):
    s = int(n["pstart"][i]); c = int(n["pn"][i])
    return n["x"][s:s + c], n["z"][s:s + c]


def strassen_um(x: float, z: float, r: float = 9000.0, max_linien: int = 2600) -> list:
    """Linienzüge um (x, z) für die Karte: [[x, z, x, z, ...], ...] in Spielkoordinaten, auf 1 m gerundet.
    Absolut, nicht relativ – sonst wandert die Karte, sobald der Truck weiterfährt."""
    n = netz()
    if not n:
        return []
    np = n["np"]
    kanten = _zellen(n, x, z, r)
    if kanten is None:
        return []
    # Erst alles einsammeln, dann nach Nähe sortieren – sonst schneidet die Obergrenze
    # ausgerechnet die Straßen weg, auf denen der Truck gerade fährt.
    treffer = []
    for i in kanten:
        px, pz = _punkte(n, int(i))
        if px.size < 2:
            continue
        if px.max() < x - r or px.min() > x + r or pz.max() < z - r or pz.min() > z + r:
            continue
        m = px.size // 2
        treffer.append(((float(px[m]) - x) ** 2 + (float(pz[m]) - z) ** 2, int(i)))
    treffer.sort()
    raus = []
    for _, i in treffer[:max_linien]:
        px, pz = _punkte(n, i)
        d = np.empty(px.size * 2, np.int32)
        d[0::2] = px; d[1::2] = pz
        raus.append(d.tolist())
    return raus


def _naechste_kante(n, x, z, r=200.0):
    """(Kante, Punktindex, Abstand) der nächsten Straße – oder None."""
    np = n["np"]
    kanten = _zellen(n, x, z, r)
    if kanten is None:
        return None
    best = None
    for i in kanten:
        px, pz = _punkte(n, int(i))
        dx = px.astype("f8") - x
        dz = pz.astype("f8") - z
        d = dx * dx + dz * dz
        j = int(np.argmin(d))
        if best is None or d[j] < best[2]:
            best = (int(i), j, float(d[j]))
    if best is None or best[2] > r * r:
        return None
    return best[0], best[1], math.sqrt(best[2])


def aufsetzen(x: float, z: float, kurs=None):
    """Auf welcher Kante stehe ich? Gibt (Kante, Punktindex, Abstand, vorwaerts) zurück."""
    n = netz()
    if not n:
        return None
    t = _naechste_kante(n, x, z)
    if not t:
        return None
    i, j, d = t
    vor = True
    if kurs:
        px, pz = _punkte(n, i)
        k = min(j, len(px) - 2)
        rx, rz = float(px[k + 1] - px[k]), float(pz[k + 1] - pz[k])
        L = math.hypot(rx, rz) or 1.0
        vor = (rx / L * kurs[0] + rz / L * kurs[1]) >= 0
    return i, j, d, vor


def orte_setzen(zusatz: list = None):
    """Die Orte der Spielkarte liegen fertig in der Datei. Selbst gemerkte Orte kommen hier dazu."""
    n = netz()
    if not n:
        return 0
    if "orte_an_kante" not in n:
        idx = {}
        kante, punkt, art = n["ort_kante"], n["ort_punkt"], n["ort_art"]
        ox, oz = n["ort_x"], n["ort_z"]
        for i in range(len(kante)):
            e = int(kante[i])
            if e < 0:
                continue
            idx.setdefault(e, []).append((int(punkt[i]),
                {"art": "tank" if art[i] == 0 else "schlaf", "x": int(ox[i]), "z": int(oz[i])}))
        n["orte_an_kante"] = idx
        n["dazu"] = set()
        print(f"ETS2-Netz: {sum(len(v) for v in idx.values())} Orte liegen an der Straße")
    for o in (zusatz or []):
        k = (round(float(o["x"])), round(float(o["z"])))
        if k in n["dazu"]:
            continue
        n["dazu"].add(k)
        t = _naechste_kante(n, float(o["x"]), float(o["z"]), 160.0)
        if t:
            n["orte_an_kante"].setdefault(t[0], []).append((t[1], o))
    return sum(len(v) for v in n["orte_an_kante"].values())


def _seite(px, pz, k, ox, oz, vor):
    """Links oder rechts: Kreuzprodukt aus Fahrtrichtung und Richtung zum Ort."""
    k2 = k + 1 if vor else k - 1
    if k2 < 0 or k2 >= len(px):
        return ""
    rx, rz = float(px[k2] - px[k]), float(pz[k2] - pz[k])
    dx, dz = ox - float(px[k]), oz - float(pz[k])
    return "rechts" if (rx * dz - rz * dx) > 0 else "links"


def _laenge(n, e: int) -> float:
    np = n["np"]
    px, pz = _punkte(n, e)
    return float(np.hypot(np.diff(px.astype("f8")), np.diff(pz.astype("f8"))).sum())


def voraus(x: float, z: float, kurs, km: float = 60.0, hoechstens: int = 24,
           nur_route: bool = False, abzweig_m: float = 1500.0) -> list:
    """
    Was kommt der Straße nach voraus? Liste von
        {"art": "tank"|"schlaf", "m": Weltmeter bis dahin, "seite": "rechts"|"links", "ort": <der Ort>,
         "umweg": Weltmeter, die ab der Strecke abgezweigt werden, "ab": True = überhaupt nicht an der Strecke}
    nach Entfernung sortiert. Ohne Kurs (Truck steht) gibt es nichts – dann ist die Richtung unbekannt.

    nur_route=True: nur Stellen an der gefahrenen Strecke. Rein auf den Routenkanten zu bestehen wäre
    zu streng – Tankstellen und Rastplätze liegen in ETS2 fast immer auf einer kurzen Zufahrt neben
    der Autobahn. Darum darf ab der Route noch bis abzweig_m abgebogen werden, mehr nicht: eine
    Tankstelle, die 3 Kilometer Luftlinie weg ist, aber 20 Kilometer Umweg kostet, hilft niemandem.
    Liegt auf der ganzen Strecke nichts, wird doch frei gesucht und das mit "ab": True gesagt.
    """
    n = netz()
    if not n or not kurs:
        return []
    if "orte_an_kante" not in n:
        orte_setzen()
    anOrt = n.get("orte_an_kante")
    if not anOrt:
        return []
    a = aufsetzen(x, z, kurs)
    if not a:
        return []
    import heapq
    np = n["np"]
    kante, j, ab, vor = a
    # Nur sinnvoll, wenn ich selbst auf der Route stehe – sonst bin ich abgefahren und suche frei
    route = ROUTE_KANTEN if (nur_route and ROUTE_KANTEN and int(kante) in ROUTE_KANTEN) else None
    grenze = min(km, MAX_KM) * 1000.0
    gefunden = []

    def auf_kante(e, d0, abJ=None, richtung=True, umweg=0.0):
        """Geht eine Kante ab und sammelt die Orte darauf ein. Gibt die Länge zurück."""
        px, pz = _punkte(n, e)
        orte = anOrt.get(e)
        if richtung:
            folge = range(abJ if abJ is not None else 0, len(px) - 1)
        else:
            folge = range(abJ if abJ is not None else len(px) - 1, 0, -1)
        d = d0
        for k in folge:
            k2 = k + 1 if richtung else k - 1
            if orte:
                for jj, o in orte:
                    if jj == k2:
                        gefunden.append({"art": o["art"], "m": d, "ort": o, "umweg": round(umweg),
                                         "seite": _seite(px, pz, k, float(o["x"]), float(o["z"]), richtung)})
            d += math.hypot(float(px[k2] - px[k]), float(pz[k2] - pz[k]))
            if d > grenze:
                return None
        return d

    def fertig():
        gef = [g for g in gefunden if g["m"] > 60.0]      # was direkt neben mir liegt, ist nicht "voraus"
        gef.sort(key=lambda g: g["m"])
        raus, gehabt = [], set()
        for g in gef:
            k = (round(g["ort"]["x"]), round(g["ort"]["z"]))
            if k in gehabt:
                continue
            gehabt.add(k)
            raus.append(g)
        return raus[:hoechstens]

    rest = auf_kante(kante, 0.0, j, vor)
    if rest is None:
        return fertig()
    ende = int(n["nach"][kante] if vor else n["von"][kante])
    gesehen = {ende: rest}
    q = [(rest, 0.0, ende)]
    while q and len(gefunden) < hoechstens * 3:
        d0, zweig, kn = heapq.heappop(q)
        if d0 > grenze or d0 > gesehen.get(kn, 1e18) + 1.0:
            continue
        i = int(np.searchsorted(n["ab_knoten"], kn))
        if i >= len(n["ab_knoten"]) or n["ab_knoten"][i] != kn:
            continue
        s = int(n["ab_start"][i]); c = int(n["ab_count"][i])
        for e in n["ab_kante"][s:s + c]:
            e = int(e)
            neu_zweig = 0.0
            if route is not None and e not in route:
                neu_zweig = zweig + _laenge(n, e)
                if neu_zweig > abzweig_m:
                    continue              # das ist ein echter Umweg, nicht mehr "meine Straße"
            d = auf_kante(e, d0, None, True, umweg=zweig)
            if d is None:
                continue
            nk = int(n["nach"][e])
            if d < gesehen.get(nk, 1e18):
                gesehen[nk] = d
                heapq.heappush(q, (d, neu_zweig, nk))
    raus = fertig()
    if not raus and route is not None:
        frei = voraus(x, z, kurs, km, hoechstens, nur_route=False)
        for g in frei:
            g["ab"] = True
        return frei
    return raus


# --- Route rechnen -------------------------------------------------------------------------------
ROUTE_KANTEN: set = set()      # Kanten der zuletzt gerechneten Route – voraus() hält sich daran


def _knoten_xy(n):
    """Mittelpunkt jedes Knotens (aus dem ersten Punkt der abgehenden Kante) – für die Schätzung."""
    if "kn_x" in n:
        return n["kn_x"], n["kn_z"]
    np = n["np"]
    kx = np.zeros(int(max(n["von"].max(), n["nach"].max())) + 1, np.float32)
    kz = np.zeros_like(kx)
    start = n["pstart"]; anz = n["pn"]
    kx[n["von"]] = n["x"][start]
    kz[n["von"]] = n["z"][start]
    letzte = start + anz - 1
    kx[n["nach"]] = n["x"][letzte]
    kz[n["nach"]] = n["z"][letzte]
    n["kn_x"], n["kn_z"] = kx, kz
    return kx, kz


def route(x: float, z: float, zx: float, zz: float, kurs=None, grenze_km: float = 3000.0) -> list:
    """
    Kürzester Weg von (x, z) zum Ziel (zx, zz) über das Straßennetz.
    Gibt den Linienzug in Spielkoordinaten zurück: [x, z, x, z, ...] – leer, wenn nichts geht.
    A* mit Luftlinie als Schätzung, sonst läuft Dijkstra über 200.000 Knoten zu lange.
    """
    global ROUTE_KANTEN
    n = netz()
    if not n:
        return []
    import heapq
    np = n["np"]
    start = aufsetzen(x, z, kurs)
    if not start:
        t = _naechste_kante(n, x, z, 3000.0)
        start = (t[0], t[1], t[2], True) if t else None
    ziel = _naechste_kante(n, zx, zz, 3000.0)
    if not start or not ziel:
        return []
    startKn = int(n["nach"][start[0]] if start[3] else n["von"][start[0]])
    zielKn = int(n["nach"][ziel[0]])
    kx, kz = _knoten_xy(n)
    grenze = grenze_km * 1000.0

    def schaetz(k):
        return math.hypot(float(kx[k]) - zx, float(kz[k]) - zz)

    kosten = {startKn: 0.0}
    woher = {}
    q = [(schaetz(startKn), 0.0, startKn)]
    schritte = 0
    while q:
        _, d0, kn = heapq.heappop(q)
        schritte += 1
        if kn == zielKn or schritte > 400000:
            break
        if d0 > kosten.get(kn, 1e18) or d0 > grenze:
            continue
        i = int(np.searchsorted(n["ab_knoten"], kn))
        if i >= len(n["ab_knoten"]) or n["ab_knoten"][i] != kn:
            continue
        s0 = int(n["ab_start"][i]); c = int(n["ab_count"][i])
        for e in n["ab_kante"][s0:s0 + c]:
            e = int(e)
            px, pz = _punkte(n, e)
            laenge = float(np.hypot(np.diff(px.astype("f8")), np.diff(pz.astype("f8"))).sum())
            nk = int(n["nach"][e])
            d = d0 + laenge
            if d < kosten.get(nk, 1e18):
                kosten[nk] = d
                woher[nk] = (kn, e)
                heapq.heappush(q, (d + schaetz(nk), d, nk))
    if zielKn not in woher and zielKn != startKn:
        ROUTE_KANTEN = set()
        return []
    # Rückwärts aufsammeln
    kanten = []
    kn = zielKn
    schutz = 0
    while kn != startKn and schutz < 20000:
        schutz += 1
        v = woher.get(kn)
        if not v:
            break
        kanten.append(v[1])
        kn = v[0]
    kanten.reverse()
    # Die Kante, auf der ich gerade stehe, gehört dazu – sonst passt die Route nicht zu meiner Position
    ROUTE_KANTEN = {int(e) for e in kanten} | {int(start[0]), int(ziel[0])}
    raus = []
    for e in kanten:
        px, pz = _punkte(n, e)
        for k in range(len(px)):
            a, b = int(px[k]), int(pz[k])
            if raus and raus[-2] == a and raus[-1] == b:
                continue            # Kanten teilen ihre Endpunkte – nicht doppelt schicken
            raus.append(a); raus.append(b)
    return raus

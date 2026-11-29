"""
QR-Code selbst erzeugen – ohne zusätzliche Bibliothek.

Warum selbst: Der Kopplungscode von Hand abtippen ist lästig, ein QR-Code löst das in zwei Sekunden.
Eine Bibliothek dafür wäre eine weitere Abhängigkeit im Bau, und die paar Zeilen hier sind überschaubar
und einmal geschrieben für immer erledigt.

Umfang mit Absicht klein gehalten: Byte-Modus, Fehlerkorrektur M, Versionen 1 bis 6 (bis 108 Zeichen).
Das reicht für Kopplungscodes und kurze Adressen. Ab Version 7 bräuchte es zusätzlich den Versionsblock
in der Matrix – unnötige Komplexität für den Zweck hier.

Geprüft gegen den QR-Decoder von OpenCV, also gegen einen echten Leser und nicht nur gegen sich selbst.
"""
from __future__ import annotations

# (Datenbytes GESAMT, Fehlerkorrekturbytes JE BLOCK, Anzahl Blöcke) für Fehlerkorrektur M
# Achtung: die erste Zahl ist die Gesamtmenge, nicht die je Block. Ab Version 4 gibt es mehrere
# Blöcke, und sie als Blockgröße zu lesen war genau der Fehler, an dem Version 4 bis 6 scheiterten.
VERSIONEN = {
    1: (16, 10, 1),
    2: (28, 16, 1),
    3: (44, 26, 1),
    4: (64, 18, 2),
    5: (86, 24, 2),
    6: (108, 16, 4),
}

# --- Galois-Feld 2^8 (Reed-Solomon) -------------------------------------------------------------
_EXP = [0] * 512
_LOG = [0] * 256
_x = 1
for _i in range(255):
    _EXP[_i] = _x
    _LOG[_x] = _i
    _x <<= 1
    if _x & 0x100:
        _x ^= 0x11D
for _i in range(255, 512):
    _EXP[_i] = _EXP[_i - 255]


def _mul(a: int, b: int) -> int:
    if a == 0 or b == 0:
        return 0
    return _EXP[_LOG[a] + _LOG[b]]


def _generator(n: int) -> list:
    g = [1]
    for i in range(n):
        neu = [0] * (len(g) + 1)
        for j, c in enumerate(g):
            neu[j] ^= c
            neu[j + 1] ^= _mul(c, _EXP[i])
        g = neu
    return g


def _ec(daten: list, n: int) -> list:
    g = _generator(n)
    rest = list(daten) + [0] * n
    for i in range(len(daten)):
        f = rest[i]
        if f:
            for j, c in enumerate(g):
                rest[i + j] ^= _mul(c, f)
    return rest[len(daten):]


# --- Bitfolge ------------------------------------------------------------------------------------
def _bits(text: str, version: int) -> list:
    gesamt = VERSIONEN[version][0]
    roh = text.encode("utf-8")
    b = []
    b += [0, 1, 0, 0]                                   # Byte-Modus
    b += [(len(roh) >> i) & 1 for i in range(7, -1, -1)]  # Länge, 8 Bit (gilt bis Version 9)
    for c in roh:
        b += [(c >> i) & 1 for i in range(7, -1, -1)]
    b += [0] * min(4, gesamt * 8 - len(b))              # Abschluss
    while len(b) % 8:
        b.append(0)
    fuell = [0xEC, 0x11]
    k = 0
    while len(b) < gesamt * 8:
        b += [(fuell[k % 2] >> i) & 1 for i in range(7, -1, -1)]
        k += 1
    return b


def _codewoerter(text: str, version: int) -> list:
    daten_gesamt, ec_bytes, bloecke = VERSIONEN[version]
    je_block = daten_gesamt // bloecke
    b = _bits(text, version)
    alle = [int("".join(str(x) for x in b[i:i + 8]), 2) for i in range(0, len(b), 8)]
    dat = [alle[i * je_block:(i + 1) * je_block] for i in range(bloecke)]
    ecs = [_ec(d, ec_bytes) for d in dat]
    raus = []
    for i in range(je_block):             # Blöcke verschachtelt, so will es der Standard
        for d in dat:
            raus.append(d[i])
    for i in range(ec_bytes):
        for e in ecs:
            raus.append(e[i])
    return raus


# --- Matrix --------------------------------------------------------------------------------------
def _leer(n: int):
    return [[None] * n for _ in range(n)]


def _muster(m: list, version: int):
    n = len(m)

    def block(r0, c0, gr):
        for r in range(gr):
            for c in range(gr):
                rand = r in (0, gr - 1) or c in (0, gr - 1)
                mitte = 2 <= r <= gr - 3 and 2 <= c <= gr - 3
                m[r0 + r][c0 + c] = 1 if (rand or mitte) else 0

    for r0, c0 in ((0, 0), (0, n - 7), (n - 7, 0)):
        block(r0, c0, 7)
        for r in range(-1, 8):            # Trennlinie drumherum
            for c in range(-1, 8):
                rr, cc = r0 + r, c0 + c
                if 0 <= rr < n and 0 <= cc < n and m[rr][cc] is None:
                    m[rr][cc] = 0
    for i in range(8, n - 8):             # Taktlinien
        m[6][i] = m[i][6] = 1 - (i % 2)
    if version >= 2:                      # eine Ausrichtungsmarke (Version 2 bis 6)
        p = 4 * version + 10
        for r in range(-2, 3):
            for c in range(-2, 3):
                rand = max(abs(r), abs(c))
                m[p + r][p + c] = 1 if rand != 1 else 0
    m[n - 8][8] = 1                       # dunkles Modul
    for i in range(9):                    # Platz für die Formatangabe freihalten
        if m[8][i] is None:
            m[8][i] = 2
        if m[i][8] is None:
            m[i][8] = 2
    for i in range(8):
        if m[8][n - 1 - i] is None:
            m[8][n - 1 - i] = 2
        if m[n - 1 - i][8] is None:
            m[n - 1 - i][8] = 2


def _daten_setzen(m: list, cw: list):
    n = len(m)
    bits = [(c >> i) & 1 for c in cw for i in range(7, -1, -1)]
    k = 0
    spalte = n - 1
    auf = True
    while spalte > 0:
        if spalte == 6:                   # Taktspalte überspringen
            spalte -= 1
        reihen = range(n - 1, -1, -1) if auf else range(n)
        for r in reihen:
            for c in (spalte, spalte - 1):
                if m[r][c] is None:
                    m[r][c] = bits[k] if k < len(bits) else 0
                    k += 1
        auf = not auf
        spalte -= 2


_MASKEN = [
    lambda r, c: (r + c) % 2 == 0,
    lambda r, c: r % 2 == 0,
    lambda r, c: c % 3 == 0,
    lambda r, c: (r + c) % 3 == 0,
    lambda r, c: (r // 2 + c // 3) % 2 == 0,
    lambda r, c: (r * c) % 2 + (r * c) % 3 == 0,
    lambda r, c: ((r * c) % 2 + (r * c) % 3) % 2 == 0,
    lambda r, c: ((r + c) % 2 + (r * c) % 3) % 2 == 0,
]


def _format_bits(maske: int) -> list:
    wert = (0b00 << 3) | maske            # Fehlerkorrektur M = 00
    rest = wert << 10
    for i in range(14, 9, -1):
        if rest >> i & 1:
            rest ^= 0b10100110111 << (i - 10)
    bits = ((wert << 10) | rest) ^ 0b101010000010010
    return [(bits >> i) & 1 for i in range(14, -1, -1)]


def _format_setzen(m: list, maske: int):
    n = len(m)
    f = _format_bits(maske)
    # erste Kopie: um die linke obere Marke
    plaetze = [(8, 0), (8, 1), (8, 2), (8, 3), (8, 4), (8, 5), (8, 7), (8, 8),
               (7, 8), (5, 8), (4, 8), (3, 8), (2, 8), (1, 8), (0, 8)]
    for bit, (r, c) in zip(f, plaetze):
        m[r][c] = bit
    # zweite Kopie
    for i in range(7):
        m[n - 1 - i][8] = f[i]
    for i in range(8):
        m[8][n - 8 + i] = f[7 + i]


def _strafe(m: list) -> int:
    n = len(m)
    s = 0
    for reihe in list(m) + [list(x) for x in zip(*m)]:
        lauf = 1
        for i in range(1, n):
            if reihe[i] == reihe[i - 1]:
                lauf += 1
            else:
                if lauf >= 5:
                    s += 3 + (lauf - 5)
                lauf = 1
        if lauf >= 5:
            s += 3 + (lauf - 5)
    for r in range(n - 1):
        for c in range(n - 1):
            v = m[r][c]
            if v == m[r][c + 1] == m[r + 1][c] == m[r + 1][c + 1]:
                s += 3
    muster = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0]
    for reihe in list(m) + [list(x) for x in zip(*m)]:
        for i in range(n - 10):
            if reihe[i:i + 11] == muster or reihe[i:i + 11] == muster[::-1]:
                s += 40
    dunkel = sum(sum(r) for r in m)
    s += 10 * (abs(dunkel * 100 // (n * n) - 50) // 5)
    return s


def version_fuer(text: str) -> int:
    n = len(text.encode("utf-8"))
    for v, (d, _, _b) in sorted(VERSIONEN.items()):
        if n + 3 <= d:                    # +3: Modus und Länge brauchen auch Platz
            return v
    raise ValueError("Text zu lang für diesen kleinen QR-Erzeuger")


def matrix(text: str) -> list:
    """QR-Code als Liste von Reihen mit 0 und 1."""
    v = version_fuer(text)
    cw = _codewoerter(text, v)
    roh = _leer(17 + 4 * v)
    _muster(roh, v)
    frei = [[roh[r][c] is None for c in range(len(roh))] for r in range(len(roh))]
    _daten_setzen(roh, cw)
    beste, bester_wert = None, None
    for mi, f in enumerate(_MASKEN):
        m = [[0 if roh[r][c] == 2 else roh[r][c] for c in range(len(roh))] for r in range(len(roh))]
        for r in range(len(m)):
            for c in range(len(m)):
                if frei[r][c] and f(r, c):
                    m[r][c] ^= 1
        _format_setzen(m, mi)
        w = _strafe(m)
        if bester_wert is None or w < bester_wert:
            beste, bester_wert = m, mi
    m = [[0 if roh[r][c] == 2 else roh[r][c] for c in range(len(roh))] for r in range(len(roh))]
    for r in range(len(m)):
        for c in range(len(m)):
            if frei[r][c] and _MASKEN[bester_wert](r, c):
                m[r][c] ^= 1
    _format_setzen(m, bester_wert)
    return m


def svg(text: str, px: int = 8, rand: int = 4) -> str:
    """QR-Code als SVG – geht direkt in eine Webseite, ohne Bilddatei."""
    m = matrix(text)
    n = len(m)
    gr = (n + 2 * rand) * px
    teile = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{gr}" height="{gr}" viewBox="0 0 {gr} {gr}">',
             f'<rect width="{gr}" height="{gr}" fill="#fff"/>', '<g fill="#000">']
    for r in range(n):
        c = 0
        while c < n:
            if m[r][c]:
                breite = 1
                while c + breite < n and m[r][c + breite]:
                    breite += 1
                teile.append(f'<rect x="{(c + rand) * px}" y="{(r + rand) * px}" '
                             f'width="{breite * px}" height="{px}"/>')
                c += breite
            else:
                c += 1
    teile.append("</g></svg>")
    return "".join(teile)

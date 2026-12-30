"""
Zeichnet dein Musik-Overlay als Bild mit echter Durchsichtigkeit (RGBA) – ohne Webseite.
Das Fenster (pc_musikwin.py) legt das Bild dann pixelgenau auf den Bildschirm.

    m = Maler()
    bild, knoepfe = m.bild(cfg, state, cover, k=1.25, t=time.time(), hover=False, hover_knopf=None)
    # bild: PIL RGBA in echten Bildschirmpixeln, knoepfe: {"prev": (x0,y0,x1,y1), "play": …, "next": …}

Vorlagen: pille, karte, leiste, cover, text  (siehe pc_musik.STANDARD)
"""

import math
import os

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

FEST = {"lumi": (255, 128, 184), "teal": (36, 194, 143), "blau": (60, 155, 255), "orchidee": (218, 112, 214),
        "violett": (139, 92, 255), "magenta": (255, 61, 168)}
SS = 3   # Überabtastung für glatte Kanten


# ------------------------------------------------------------------ Schriften
def _font_datei(gewicht: str) -> str:
    win = os.path.join(os.environ.get("WINDIR", r"C:\Windows"), "Fonts")
    namen = {"normal": ["segoeui.ttf"], "halb": ["seguisb.ttf", "segoeuib.ttf"], "fett": ["segoeuib.ttf"],
             "schmal": ["segoeuisl.ttf", "segoeui.ttf"]}[gewicht]
    for n in namen:
        p = os.path.join(win, n)
        if os.path.exists(p):
            return p
    # zum Testen außerhalb von Windows
    for p in ("/usr/share/fonts/opentype/inter/Inter-SemiBold.otf" if gewicht in ("halb", "fett") else
              "/usr/share/fonts/opentype/inter/Inter-Regular.otf",
              "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
        if os.path.exists(p):
            return p
    return ""


_FONTS = {}


def font(gewicht: str, px: float):
    key = (gewicht, max(6, int(round(px))))
    if key not in _FONTS:
        f = _font_datei(gewicht)
        try:
            _FONTS[key] = ImageFont.truetype(f, key[1]) if f else ImageFont.load_default()
        except Exception:
            _FONTS[key] = ImageFont.load_default()
    return _FONTS[key]


# ------------------------------------------------------------------ Farben
def _hsl(r, g, b):
    r, g, b = r / 255, g / 255, b / 255
    mx, mn = max(r, g, b), min(r, g, b)
    l = (mx + mn) / 2
    if mx == mn:
        return 0.0, 0.0, l
    d = mx - mn
    s = d / (2 - mx - mn) if l > .5 else d / (mx + mn)
    if mx == r:
        h = (g - b) / d + (6 if g < b else 0)
    elif mx == g:
        h = (b - r) / d + 2
    else:
        h = (r - g) / d + 4
    return h / 6, s, l


def _rgb(h, s, l):
    if s == 0:
        v = int(round(l * 255))
        return v, v, v
    q = l * (1 + s) if l < .5 else l + s - l * s
    p = 2 * l - q

    def f(t):
        t %= 1
        if t < 1 / 6:
            return p + (q - p) * 6 * t
        if t < .5:
            return q
        if t < 2 / 3:
            return p + (q - p) * (2 / 3 - t) * 6
        return p
    return tuple(int(round(f(x) * 255)) for x in (h + 1 / 3, h, h - 1 / 3))


def cover_farbe(img):
    """Kräftigste, gut sichtbare Farbe aus dem Cover (wie in musikteil.js)."""
    if img is None:
        return None
    try:
        kl = img.convert("RGB").resize((32, 32))
        eimer = {}
        for (r, g, b) in kl.getdata():
            h, s, l = _hsl(r, g, b)
            if l < .12 or l > .92:
                continue
            k = int(round(h * 24)) % 24
            w = s * s * (1 - abs(l - .55))
            e = eimer.setdefault(k, [0.0, 0.0, 0.0])
            e[0] += w
            e[1] += h * w
            e[2] += s * w
        if not eimer:
            return None
        w, hs, ss = max(eimer.values(), key=lambda e: e[0])
        if w < .4:
            return None
        return _rgb(hs / w, min(1, max(.55, ss / w)), .62)
    except Exception:
        return None


def farben(akzent):
    h, s, _ = _hsl(*akzent)
    return {"ac": akzent, "ac2": _rgb(h, min(1, s), .8), "tief": _rgb(h, min(1, s * .9), .07)}


# ------------------------------------------------------------------ kleine Helfer
def _rund_maske(w, h, r):
    """Weiche Maske (L) für ein Rechteck mit runden Ecken."""
    m = Image.new("L", (w * SS, h * SS), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, w * SS - 1, h * SS - 1), radius=max(0, r * SS), fill=255)
    return m.resize((w, h), Image.LANCZOS)


def _kreis_maske(d):
    m = Image.new("L", (d * SS, d * SS), 0)
    ImageDraw.Draw(m).ellipse((0, 0, d * SS - 1, d * SS - 1), fill=255)
    return m.resize((d, d), Image.LANCZOS)


def _mmss(s):
    s = max(0, int(s or 0))
    return f"{s // 60}:{s % 60:02d}"


def _text_bild(text, fnt, farbe, schatten=False):
    """Text als RGBA-Bild (eng zugeschnitten auf die Zeilenhöhe der Schrift)."""
    asc, desc = fnt.getmetrics()
    w = max(1, int(math.ceil(fnt.getlength(text))) + 2)
    h = asc + desc + 2
    pad = 4 if schatten else 0
    im = Image.new("RGBA", (w + 2 * pad, h + 2 * pad), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if schatten:
        sch = Image.new("RGBA", im.size, (0, 0, 0, 0))
        ImageDraw.Draw(sch).text((pad + 1, pad + 1), text, font=fnt, fill=(0, 0, 0, 230))
        sch = sch.filter(ImageFilter.GaussianBlur(2))
        im = Image.alpha_composite(im, sch)
        im = Image.alpha_composite(im, sch)
        d = ImageDraw.Draw(im)
    d.text((pad, pad), text, font=fnt, fill=farbe)
    return im, pad


# Knopf-Symbole (24er-Raster wie die SVGs im HUD)
_SYM = {
    "prev": [[(6, 5), (8, 5), (8, 19), (6, 19)], [(20, 5), (20, 19), (9, 12)]],
    "next": [[(16, 5), (18, 5), (18, 19), (16, 19)], [(4, 5), (15, 12), (4, 19)]],
    "play": [[(7, 4), (20, 12), (7, 20)]],
    "pause": [[(6, 4), (10, 4), (10, 20), (6, 20)], [(14, 4), (18, 4), (18, 20), (14, 20)]],
}


def _symbol(name, groesse, farbe):
    g = max(4, int(round(groesse)))
    im = Image.new("RGBA", (g * SS, g * SS), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    f = g * SS / 24
    for poly in _SYM[name]:
        d.polygon([(x * f, y * f) for x, y in poly], fill=farbe)
    return im.resize((g, g), Image.LANCZOS)


def _note(g, farbe):
    """Achtelnote als Bild (g = Höhe in px)."""
    g = max(6, int(round(g)))
    im = Image.new("RGBA", (g * SS, g * SS), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    u = g * SS / 24
    d.ellipse((3 * u, 14 * u, 11 * u, 21 * u), fill=farbe)              # Kopf
    d.rectangle((9 * u, 3 * u, 11 * u, 18 * u), fill=farbe)              # Hals
    d.polygon([(9 * u, 3 * u), (19 * u, 7 * u), (19 * u, 11 * u), (11 * u, 7.5 * u)], fill=farbe)   # Fähnchen
    return im.resize((g, g), Image.LANCZOS)


def _kreis(d, farbe):
    im = Image.new("RGBA", (d * SS, d * SS), (0, 0, 0, 0))
    ImageDraw.Draw(im).ellipse((0, 0, d * SS - 1, d * SS - 1), fill=farbe)
    return im.resize((d, d), Image.LANCZOS)


# ------------------------------------------------------------------ Maler
class Maler:
    def __init__(self):
        self._cache = {}
        self._neu, self._nr, self._klick, self._t, self._spiel = 99.0, 0, None, 0.0, True

    def _c(self, key, mach):
        v = self._cache.get(key)
        if v is None:
            if len(self._cache) > 300:
                self._cache.clear()
            v = self._cache[key] = mach()
        return v

    # ---- feste Teile
    def _hintergrund(self, w, h, r, art, f, leuchten, k):
        def mach():
            maske = _rund_maske(w, h, r)
            im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
            if art != "ohne":
                ac, tief = f["ac"], f["tief"]
                verlauf = Image.new("RGBA", (w, h))
                px = verlauf.load()
                for x in range(w):
                    t = x / max(1, w - 1)
                    if art == "farbe":
                        a = (int(ac[0] * .55 + tief[0] * .45), int(ac[1] * .55 + tief[1] * .45), int(ac[2] * .55 + tief[2] * .45))
                        mix = min(1, t / .85)
                        c = tuple(int(a[i] * (1 - mix) + tief[i] * mix) for i in range(3))
                    else:
                        mix = min(1, t / .6)
                        basis = tuple(int(tief[i] * .55 + (5, 9, 9)[i] * .45) for i in range(3))
                        c = tuple(int(basis[i] * (1 - mix) + (5, 9, 9)[i] * mix) for i in range(3))
                    for y in range(h):
                        px[x, y] = c + (255,)
                # Leuchten links (wie radial-gradient)
                if art == "dunkel":
                    glow = Image.new("L", (w, h), 0)
                    gr = int(min(h, w) * .9)
                    ImageDraw.Draw(glow).ellipse((-gr, h // 2 - gr, gr, h // 2 + gr), fill=48)
                    glow = glow.filter(ImageFilter.GaussianBlur(min(h, w) * .4))
                    farbschicht = Image.new("RGBA", (w, h), ac + (255,))
                    verlauf = Image.composite(farbschicht, verlauf, glow)
                verlauf.putalpha(maske)
                im = verlauf
                # Rand
                rand = Image.new("L", (w * SS, h * SS), 0)
                rw = max(1, int(round(1 * k * SS)))
                ImageDraw.Draw(rand).rounded_rectangle((0, 0, w * SS - 1, h * SS - 1), radius=max(0, r * SS),
                                                       outline=255, width=rw)
                rand = rand.resize((w, h), Image.LANCZOS)
                if leuchten:
                    rc, ra = ac, 140
                    # dezenter Innenschein
                    inn = Image.new("L", (w, h), 0)
                    ImageDraw.Draw(inn).rounded_rectangle((0, 0, w - 1, h - 1), radius=r, outline=255, width=max(2, int(4 * k)))
                    inn = ImageChops.multiply(inn.filter(ImageFilter.GaussianBlur(4 * k)), maske).point(lambda v: int(v * .18))
                    im = Image.alpha_composite(im, Image.merge("RGBA", (*Image.new("RGB", (w, h), ac).split(), inn)))
                else:
                    rc, ra = (255, 255, 255), 24
                im = Image.alpha_composite(im, Image.merge("RGBA", (*Image.new("RGB", (w, h), rc).split(), rand.point(lambda v: v * ra // 255))))
            return im
        return self._c(("hg", w, h, r, art, f["ac"], leuchten, round(k, 2)), mach)

    def _cover(self, cover, d, rund, radius, f):
        def mach():
            if cover is None:
                im = Image.new("RGBA", (d, d), (18, 12, 26, 255))
                n = _note(d * .5, f["ac"] + (255,))
                im.alpha_composite(n, ((d - n.width) // 2, (d - n.height) // 2))
            else:
                im = cover.convert("RGBA")
                s = min(im.size)
                im = im.crop(((im.width - s) // 2, (im.height - s) // 2, (im.width - s) // 2 + s, (im.height - s) // 2 + s))
                im = im.resize((d, d), Image.LANCZOS)
            return im
        return self._c(("cv", _ck(cover), d, f["ac"]), mach)

    def _cover_fertig(self, cover, d, rund, radius, f, winkel, k):
        """Cover rund oder mit runden Ecken, mit Ring in Akzentfarbe; bei Platte mit Loch in der Mitte."""
        if self._neu < .55:   # neuer Song: Cover federt rein und dreht dabei auf
            q = self._neu / .55
            e = 1 + 2.7 * (q - 1) ** 3 + 1.7 * (q - 1) ** 2
            merk, self._neu = self._neu, 99.0
            voll = self._cover_fertig(cover, d, rund, radius, f, (winkel - (1 - q) * 200) if rund else 0, k)
            self._neu = merk
            g = max(2, min(d, int(d * max(.05, min(1.0, e if e <= 1 else 2 - e)))))
            kl = voll.resize((g, g), Image.BILINEAR)
            im = Image.new("RGBA", (d, d), (0, 0, 0, 0))
            im.alpha_composite(kl, ((d - g) // 2, (d - g) // 2))
            return im
        roh = self._cover(cover, d, rund, radius, f)
        if rund and winkel:
            roh = roh.rotate(-winkel, resample=Image.BICUBIC)
        maske = self._c(("km", d), lambda: _kreis_maske(d)) if rund else self._c(("rm", d, radius), lambda: _rund_maske(d, d, radius))
        im = roh.copy()
        im.putalpha(ImageChops.multiply(roh.getchannel("A"), maske))

        def ring():
            r = Image.new("L", (d * SS, d * SS), 0)
            dr = ImageDraw.Draw(r)
            bw = max(1, int(1.5 * k * SS))
            if rund:
                dr.ellipse((0, 0, d * SS - 1, d * SS - 1), outline=255, width=bw)
                loch = d * SS * .18
                c = d * SS / 2
                dr.ellipse((c - loch / 2 - bw, c - loch / 2 - bw, c + loch / 2 + bw, c + loch / 2 + bw), outline=255, width=bw)
            else:
                dr.rounded_rectangle((0, 0, d * SS - 1, d * SS - 1), radius=radius * SS, outline=255, width=bw)
            return r.resize((d, d), Image.LANCZOS).point(lambda v: v * 150 // 255)
        rg = self._c(("ring", d, rund, radius, round(k, 2)), ring)
        if rund:   # Loch
            def loch():
                m = Image.new("L", (d * SS, d * SS), 255)
                c, lr = d * SS / 2, d * SS * .09
                ImageDraw.Draw(m).ellipse((c - lr, c - lr, c + lr, c + lr), fill=0)
                return m.resize((d, d), Image.LANCZOS)
            lm = self._c(("loch", d), loch)
            dunkel = Image.new("RGBA", (d, d), (6, 13, 12, 255))
            im = Image.composite(im, Image.alpha_composite(im, dunkel), lm)
            im.putalpha(ImageChops.multiply(im.getchannel("A"), maske))
        farb = Image.new("RGBA", (d, d), f["ac"] + (0,))
        farb.putalpha(rg)
        return Image.alpha_composite(im, farb)

    def _text(self, text, gewicht, px, farbe, schatten):
        return self._c(("tx", text, gewicht, round(px, 1), farbe, schatten),
                       lambda: _text_bild(text, font(gewicht, px), farbe + (255,), schatten))

    def _roll(self, im, y, k):
        """Neuer Song: Schrift rollt von unten rein (self._neu = Sekunden seit dem Wechsel)."""
        self._nr += 1
        q = max(0.0, min(1.0, (self._neu - .05 * self._nr) / .38))
        if q >= 1:
            return im, y
        e = 1 - (1 - q) ** 3
        im = im.copy()
        im.putalpha(im.getchannel("A").point(lambda v: int(v * e)))
        return im, y + (1 - e) * 13 * k

    def _zeile(self, ziel, text, x, y, breite, gewicht, px, farbe, schatten, lauf, t, k):
        """Text in einen Bereich setzen; zu lang = Laufschrift (oder Auslassungspunkte)."""
        if not text or breite < 8:
            return
        im, pad = self._text(text, gewicht, px, farbe, schatten)
        voll = im.width - 2 * pad
        if voll <= breite:
            im, y = self._roll(im, y, k)
            ziel.alpha_composite(im, (int(x - pad), int(y - pad)))
            return
        if lauf:
            weg = voll - breite + 24 * k
            dauer = max(8.0, weg / (18 * k))
            p = (t % dauer) / dauer
            off = 0 if p < .12 else weg if p > .88 else weg * (p - .12) / .76
            teil = im.crop((int(off), 0, int(off) + int(breite) + 2 * pad, im.height))
        else:
            fnt = font(gewicht, px)
            s = text
            while s and fnt.getlength(s + "…") > breite:
                s = s[:-1]
            im, pad = self._text(s.rstrip() + "…", gewicht, px, farbe, schatten)
            im, y = self._roll(im, y, k)
            ziel.alpha_composite(im, (int(x - pad), int(y - pad)))
            return
        # rechts weich ausblenden
        a = teil.getchannel("A")
        fade = Image.linear_gradient("L").rotate(90, expand=True).resize((max(1, int(14 * k)), teil.height))
        fade = fade.transpose(Image.FLIP_LEFT_RIGHT)
        m = Image.new("L", teil.size, 255)
        m.paste(fade, (teil.width - fade.width - pad, 0))
        m.paste(0, (teil.width - pad, 0, teil.width, teil.height))
        if off > 1:
            m.paste(fade.transpose(Image.FLIP_LEFT_RIGHT), (pad, 0))
        teil.putalpha(ImageChops.multiply(a, m))
        teil, y = self._roll(teil, y, k)
        ziel.alpha_composite(teil, (int(x - pad), int(y - pad)))

    def _eq(self, ziel, x, y, w, h, t, spielt, f, k):
        n = 9
        bw = max(2, int(round(3 * k)))
        gap = max(1, int(round(3 * k)))
        gesamt = n * bw + (n - 1) * gap
        x0 = int(x + (w - gesamt) / 2)
        d = ImageDraw.Draw(ziel)
        tick = t * 14.3
        for i in range(n):
            v = (.5 + .5 * math.sin(tick * .13 + i * .9)) * (.45 + .55 * abs(math.sin(tick * .05 + i * 1.7))) if spielt else 0
            bh = max(2, int(h * (.14 + .86 * v)))
            bx = x0 + i * (bw + gap)
            d.rounded_rectangle((bx, y + (h - bh) / 2, bx + bw - 1, y + (h + bh) / 2), radius=bw / 2, fill=f["ac"] + (255,))

    def _knoepfe(self, ziel, cx, cy, k, spielt, f, hover_knopf, klein=False):
        """Zurück · Play/Pause · Weiter um den Mittelpunkt (cx, cy). Gibt Klickflächen zurück."""
        s = .82 if klein else 1.0
        b, bp = int(28 * k * s), int(32 * k * s)
        gap = int(2 * k)
        x = cx - (b + gap + bp + gap + b) / 2
        flaechen = {}
        for name, d in (("prev", b), ("play", bp), ("next", b)):
            x0, y0 = int(x), int(cy - d / 2)
            platz = d
            # Knopf unter der Maus wird größer, gedrückt taucht er kurz ein
            if self._spiel:
                gr = 1.13 if hover_knopf == name else 1.0
                if self._klick and self._klick[0] == name and self._klick[1] < .3:
                    gr *= 1 - .32 * math.sin(self._klick[1] / .3 * math.pi)
                d = min(int(d * gr), ziel.height - 2)
            x0, y0 = max(0, int(x + (platz - d) / 2)), max(0, int(cy - d / 2))
            if name == "play":
                ziel.alpha_composite(_kreis_c(self, d, f["ac"] + (255,)), (x0, y0))
                sym = _symbol("pause" if spielt else "play", d * .47, (12, 7, 20, 255))
            else:
                if hover_knopf == name:
                    ziel.alpha_composite(_kreis_c(self, d, f["ac"] + (60,)), (x0, y0))
                sym = _symbol(name, d * .53, (240, 232, 240, 255))
            ziel.alpha_composite(sym, (x0 + (d - sym.width) // 2, y0 + (d - sym.height) // 2))
            flaechen[name] = (x0, y0, x0 + d, y0 + d)
            x += platz + gap
        return flaechen

    # ---- Hauptfunktion
    def bild(self, cfg, st, cover, k=1.0, t=0.0, hover=False, hover_knopf=None, winkel=0.0,
             neu=None, klick=None):
        """neu = Sekunden seit dem Songwechsel, klick = (Knopf, Sekunden) – für die kleinen Bewegungen."""
        c = cfg
        self._spiel = c.get("spielereien", True)
        self._neu = neu if (neu is not None and self._spiel) else 99.0
        self._nr = 0
        self._klick = klick
        self._t = t
        st = st or {"leer": True}
        leer = bool(st.get("leer")) or st.get("ok") is False
        spielt = bool(st.get("spielt")) and not leer
        akzent = FEST.get(c.get("farbe")) or (cover_farbe_c(self, cover) if c.get("farbe") == "cover" else None) or FEST["lumi"]
        f = farben(tuple(akzent))
        k = k * (c.get("groesse", 100) or 100) / 100
        v = c.get("vorlage", "pille")
        art = c.get("hintergrund", "dunkel")
        ecken = (c.get("ecken", 100) if c.get("ecken") is not None else 100) / 100
        breite = c.get("breite", 360) or 360
        kn_modus = c.get("knoepfe", "hover")
        zeig_knoepfe = kn_modus == "immer" or (kn_modus == "hover" and hover)
        eq_an = c.get("equalizer", True) and not zeig_knoepfe
        schatten = art == "ohne"
        gew_titel = {"fett": "fett", "schmal": "schmal"}.get(c.get("schrift"), "halb")
        titel = ("Medien nicht verfügbar" if st.get("ok") is False else "Gerade läuft nichts") if leer else (st.get("titel") or "")
        unter = []
        if not leer:
            if c.get("kuenstler", True) and st.get("kuenstler"):
                unter.append(st["kuenstler"])
            if c.get("album") and st.get("album"):
                unter.append(st["album"])
            if c.get("app") and st.get("app"):
                unter.append(st["app"])
        unter = " · ".join(unter)
        zeit = ""
        pos, dauer = float(st.get("pos") or 0), float(st.get("dauer") or 0)
        if c.get("zeit") and dauer > 0 and not leer:
            zeit = f"{_mmss(pos)} / {_mmss(dauer)}"
        anteil = (pos / dauer) if dauer > 0 and not leer else 0
        lauf = c.get("laufschrift", True)
        dreh = bool(c.get("drehen", True)) and v in ("pille", "cover", "karte")
        win = winkel if (dreh and spielt) else 0
        zeig_cover = c.get("cover", True) or v == "cover"
        knoepfe = {}
        weiss, grau = (240, 232, 240), (155, 135, 160)

        if v == "pille":
            W, H = int(breite * k), int(64 * k)
            r = int(H / 2 * ecken)
            im = self._hintergrund(W, H, r, art, f, c.get("leuchten", True), k).copy()
            x = int(8 * k)
            if zeig_cover:
                d = int(48 * k)
                cv = self._cover_fertig(cover, d, dreh, int(d / 2 * ecken), f, win, k)
                im.alpha_composite(cv, (x, (H - d) // 2))
                x += d + int(10 * k)
            rechts = int(96 * k) if (eq_an or zeig_knoepfe or kn_modus == "hover") else int(10 * k)
            tw = W - x - rechts - int(6 * k)
            zeilen = [(titel, gew_titel, 14 * k, weiss)] if c.get("titel", True) else []
            if unter:
                zeilen.append((unter, "normal", 12 * k, f["ac2"]))
            if zeit:
                zeilen.append((zeit, "normal", 10.5 * k, grau))
            hs = [font(g, p).getmetrics() for (_, g, p, _) in zeilen]
            gh = sum(a + b for a, b in hs) - (len(hs) - 1) * int(2 * k)
            y = (H - gh) / 2 - 1 * k
            for (txt, g, p, fa), (a, b) in zip(zeilen, hs):
                self._zeile(im, txt, x, y, tw, g, p, fa, schatten, lauf and txt is titel, t, k)
                y += a + b - 2 * k
            rx = W - rechts
            if zeig_knoepfe:
                knoepfe = self._knoepfe(im, rx + rechts / 2 - 2 * k, H / 2, k, spielt, f, hover_knopf)
            elif eq_an and not leer:
                self._eq(im, rx, H * .225, rechts - 6 * k, H * .55, t, spielt, f, k)
            if c.get("fortschritt", True) and not leer:
                self._linie(im, int(32 * k), H - int(6 * k), W - int(64 * k), max(2, int(2.4 * k)), anteil, f, welle=c.get("welle", True) and spielt, k=k)

        elif v == "leiste":
            W, H = int(breite * .95 * k), int(34 * k)
            r = int(10 * k * ecken)
            im = self._hintergrund(W, H, r, art, f, c.get("leuchten", True), k).copy()
            x = int(4 * k)
            if zeig_cover:
                d = int(26 * k)
                im.alpha_composite(self._cover_fertig(cover, d, False, int(6 * k * ecken), f, 0, k), (x, (H - d) // 2))
                x += d + int(8 * k)
            rechts = int(44 * k) if eq_an else int(88 * k) if (zeig_knoepfe or kn_modus == "hover") else int(8 * k)
            tw = W - x - rechts - int(4 * k)
            fnt = font(gew_titel, 12.5 * k)
            a, b = fnt.getmetrics()
            y = (H - (a + b)) / 2
            tb = min(tw * .68, fnt.getlength(titel) + 2) if unter else tw
            if c.get("titel", True):
                self._zeile(im, titel, x, y, tb, gew_titel, 12.5 * k, weiss, schatten, lauf, t, k)
                x2 = x + tb + int(6 * k)
            else:
                x2 = x
            if unter:
                self._zeile(im, "· " + unter + (f"  {zeit}" if zeit else ""), x2, y + 1 * k, x + tw - x2, "normal", 11.5 * k, f["ac2"], schatten, False, t, k)
            if zeig_knoepfe:
                knoepfe = self._knoepfe(im, W - rechts / 2 - 4 * k, H / 2, k, spielt, f, hover_knopf, klein=True)
            elif eq_an and not leer:
                self._eq(im, W - rechts, H * .25, rechts - 6 * k, H * .5, t, spielt, f, k * .8)
            if c.get("fortschritt", True) and not leer:
                lm = Image.new("RGBA", (W, H), (0, 0, 0, 0))
                self._linie(lm, 0, H - max(2, int(2 * k)), W, max(2, int(2 * k)), anteil, f, rund=False)
                lm.putalpha(ImageChops.multiply(lm.getchannel("A"), _rund_maske_c(self, W, H, r)))
                im.alpha_composite(lm)

        elif v == "karte":
            W = int(min(320, max(170, breite * .6)) * k)
            pad = int(12 * k)
            d = W - 2 * pad if not dreh else int((W - 2 * pad) * .78)
            zeilen = [(titel, gew_titel, 15 * k, weiss)] if c.get("titel", True) else []
            if unter:
                zeilen.append((unter, "normal", 12 * k, f["ac2"]))
            if zeit:
                zeilen.append((zeit, "normal", 10.5 * k, grau))
            hs = [font(g, p).getmetrics() for (_, g, p, _) in zeilen]
            th = sum(a + b for a, b in hs)
            H = pad + (d + int(8 * k) if zeig_cover else 0) + th + int(8 * k) + (int(3 * k) + int(8 * k) if c.get("fortschritt", True) else 0) + int(40 * k) + pad
            r = int(20 * k * ecken)
            im = self._hintergrund(W, H, r, art, f, c.get("leuchten", True), k).copy()
            y = pad
            if zeig_cover:
                im.alpha_composite(self._cover_fertig(cover, d, dreh, int(14 * k * ecken), f, win, k), ((W - d) // 2, y))
                y += d + int(8 * k)
            for (txt, g, p, fa), (a, b) in zip(zeilen, hs):
                fw = font(g, p).getlength(txt)
                bx = max(pad, (W - fw) / 2) if fw < W - 2 * pad else pad
                self._zeile(im, txt, bx, y, W - 2 * pad, g, p, fa, schatten, lauf and txt is titel, t, k)
                y += a + b
            y += int(8 * k)
            if c.get("fortschritt", True):
                if not leer:
                    self._linie(im, pad, y, W - 2 * pad, max(2, int(3 * k)), anteil, f, welle=c.get("welle", True) and spielt, k=k)
                y += int(3 * k) + int(8 * k)
            if zeig_knoepfe:
                knoepfe = self._knoepfe(im, W / 2, y + 20 * k, k, spielt, f, hover_knopf)
            elif eq_an and not leer:
                self._eq(im, pad, y + 6 * k, W - 2 * pad, 28 * k, t, spielt, f, k)

        elif v == "cover":
            W = H = int(76 * k)
            r = int(W / 2 * ecken)
            im = self._hintergrund(W, H, r, art, f, c.get("leuchten", True), k).copy()
            p = int(6 * k)
            d = W - 2 * p
            im.alpha_composite(self._cover_fertig(cover, d, dreh or ecken > .99, int(d / 2 * ecken), f, win, k), (p, p))
            if c.get("fortschritt", True) and not leer:
                self._ring(im, W, anteil, f, k)
            if zeig_knoepfe:
                dunkel = Image.new("RGBA", (W, H), (12, 7, 20, 150))
                dunkel.putalpha(ImageChops.multiply(dunkel.getchannel("A"), _rund_maske_c(self, W, H, r)))
                im.alpha_composite(dunkel)
                knoepfe = self._knoepfe(im, W / 2, H / 2, k * .72, spielt, f, hover_knopf)

        else:  # text
            W, H = int(breite * k), int(30 * k)
            r = int(15 * k * ecken)
            im = self._hintergrund(W, H, r, art, f, c.get("leuchten", True) and art != "ohne", k).copy()
            x = int(10 * k)
            note = self._c(("note", int(16 * k), f["ac"]), lambda: _note(16 * k, f["ac"] + (255,)))
            if schatten:
                sch = Image.new("RGBA", note.size, (0, 0, 0, 0))
                sch.putalpha(note.getchannel("A").filter(ImageFilter.GaussianBlur(2)))
                im.alpha_composite(sch, (x + 1, (H - note.height) // 2 + 1))
            im.alpha_composite(note, (x, (H - note.height) // 2))
            fnt = font(gew_titel, 13 * k)
            a, b = fnt.getmetrics()
            y = (H - (a + b)) / 2
            x += note.width + int(6 * k)
            rechts = int(80 * k) if (zeig_knoepfe or kn_modus == "hover") else int(8 * k)
            tw = W - x - rechts
            tb = min(tw * .68, fnt.getlength(titel) + 2) if unter else tw
            if c.get("titel", True):
                self._zeile(im, titel, x, y, tb, gew_titel, 13 * k, weiss, schatten, lauf, t, k)
                x2 = x + tb + int(6 * k)
            else:
                x2 = x
            if unter:
                self._zeile(im, "– " + unter, x2, y + 1 * k, x + tw - x2, "normal", 12 * k, f["ac2"], schatten, False, t, k)
            if zeig_knoepfe:
                knoepfe = self._knoepfe(im, W - rechts / 2 - 2 * k, H / 2, k * .78, spielt, f, hover_knopf)
        return im, knoepfe

    def _linie(self, im, x, y, w, h, anteil, f, rund=True, welle=False, k=1.0):
        d = ImageDraw.Draw(im)
        if welle and anteil > 0:   # gespielter Teil schlängelt sich
            amp = 2.4 * k
            bis = w * min(1, anteil)
            hh = int(2 * amp + h + 4)
            st = Image.new("RGBA", (int(w + 6) * SS, hh * SS), (0, 0, 0, 0))
            sd = ImageDraw.Draw(st)
            m = hh * SS / 2
            sd.rounded_rectangle(((3 + bis) * SS, m - h * SS / 2, (3 + w) * SS, m + h * SS / 2), radius=h * SS / 2, fill=f["ac"] + (60,))
            pkt = []
            q = 0.0
            while q <= bis:
                a = amp * min(1, q / (8 * k), (bis - q) / (12 * k))
                pkt.append(((3 + q) * SS, m + math.sin(q / (5.2 * k) - self._t * 4) * a * SS))
                q += 1.0
            if len(pkt) > 1:
                sd.line(pkt, fill=f["ac"] + (255,), width=int(h * SS), joint="curve")
            rr = h * 1.15 * SS
            sd.ellipse(((3 + bis) * SS - rr, m - rr, (3 + bis) * SS + rr, m + rr), fill=(244, 250, 246, 255))
            st = st.resize((st.width // SS, hh), Image.LANCZOS)
            im.alpha_composite(st, (max(0, int(x - 3)), max(0, int(min(im.height - hh, y + h / 2 - hh / 2)))))
            return
        rr = h / 2 if rund else 0
        d.rounded_rectangle((x, y, x + w, y + h - 1), radius=rr, fill=f["ac"] + (46,))
        if anteil > 0:
            d.rounded_rectangle((x, y, x + max(h, w * min(1, anteil)), y + h - 1), radius=rr, fill=f["ac"] + (255,))

    def _ring(self, im, W, anteil, f, k):
        s = W * SS
        r = Image.new("RGBA", (s, s), (0, 0, 0, 0))
        d = ImageDraw.Draw(r)
        bw = max(2, int(3 * k * SS * .9))
        rand = int(1 * k * SS)
        box = (rand, rand, s - 1 - rand, s - 1 - rand)
        d.ellipse(box, outline=(255, 255, 255, 28), width=bw)
        if anteil > 0:
            d.arc(box, -90, -90 + 360 * min(1, anteil), fill=f["ac"] + (255,), width=bw)
        im.alpha_composite(r.resize((W, W), Image.LANCZOS))


def _kreis_c(m, d, farbe):
    return m._c(("kr", d, farbe), lambda: _kreis(d, farbe))


def _rund_maske_c(m, w, h, r):
    return m._c(("rmk", w, h, r), lambda: _rund_maske(w, h, r))


def cover_farbe_c(m, cover):
    return m._c(("cf", _ck(cover)), lambda: cover_farbe(cover) or FEST["lumi"])


def _ck(cover):
    """Schlüssel fürs Zwischenspeichern: vom Fenster gesetzt (img.info["vkey"]), sonst die Objekt-ID."""
    if cover is None:
        return None
    return cover.info.get("vkey") or id(cover)

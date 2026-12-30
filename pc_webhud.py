"""
Neues HUD (wie am Handy): 3D-Kugel mit Gehirn, Nervenstrang, Satelliten-Globus mit echten Satelliten.

Es läuft als kleine Webseite in einem eigenen Fenster von Microsoft Edge (App-Modus, ohne Adressleiste) – Edge ist
auf jedem Windows dabei und zeichnet über die Grafikkarte, dadurch ist alles flüssig. Jarvis selbst (Sprache, Befehle,
Wave Link ...) bleibt unverändert; dieses Modul ist nur die Brücke:

- ein lokaler Server auf 127.0.0.1 (nur dieser PC) liefert die Seite aus dem Ordner pc_web
- /events schickt Zustände live an die Seite (hört zu, denkt nach, spricht, Text, Lautstärke, "Gehirn", Lage)
- /api/... beantwortet Fragen der Seite (Einstellungen, Zuhause, Termine, Leistung, Lage ...)

Ohne Edge (oder mit "HUD-Stil: Klassisch" in den Einstellungen) gibt es weiter das bisherige HUD.
"""

import json
import os
import queue
import re
import subprocess
import sys
import threading
import time
import urllib.parse
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from pc_apps import base_dir

TITLE = "Lumi HUD"
NO_WINDOW = 0x08000000
SAT_IDS = {25544, 48274, 20580, 40697, 43013}   # ISS, Tiangong, Hubble, Sentinel-2A, NOAA-20


def web_dir() -> str:
    root = getattr(sys, "_MEIPASS", os.path.dirname(os.path.abspath(__file__)))
    return os.path.join(root, "pc_web")


def find_edge():
    cands = []
    for env in ("ProgramFiles(x86)", "ProgramFiles", "LOCALAPPDATA"):
        b = os.environ.get(env)
        if b:
            cands.append(os.path.join(b, "Microsoft", "Edge", "Application", "msedge.exe"))
    for env in ("ProgramFiles", "ProgramFiles(x86)", "LOCALAPPDATA"):
        b = os.environ.get(env)
        if b:
            cands.append(os.path.join(b, "Google", "Chrome", "Application", "chrome.exe"))
    return next((c for c in cands if os.path.exists(c)), None)


def available() -> bool:
    try:
        import pc_hudwin
        own = pc_hudwin.available()
    except Exception:
        own = False
    return (own or find_edge() is not None) and os.path.isdir(web_dir())


# --- kleine Helfer ----------------------------------------------------------------------------------------
_geo = {}


def geocode(q: str):
    q = (q or "").strip()
    if not q:
        return None
    if q.lower() in _geo:
        return _geo[q.lower()]
    hit = None
    try:
        import pc_news
        hit = pc_news.geocode_exact(q)
    except Exception:
        pass
    _geo[q.lower()] = hit
    return hit


def tle_text() -> str:
    """Bahndaten der Satelliten (zweimal am Tag frisch)."""
    path = os.path.join(base_dir(), "satelliten.tle")
    try:
        if time.time() - os.path.getmtime(path) < 12 * 3600:
            with open(path, encoding="utf-8") as f:
                return f.read()
    except Exception:
        pass
    got = {}
    for g in ("stations", "resource", "science"):
        try:
            req = urllib.request.Request(f"https://celestrak.org/NORAD/elements/gp.php?GROUP={g}&FORMAT=tle", headers={"User-Agent": "Jarvis-PC"})
            lines = urllib.request.urlopen(req, timeout=15).read().decode("utf-8", "replace").replace("\r", "").splitlines()
            for i in range(len(lines) - 2):
                if lines[i + 1].startswith("1 ") and lines[i + 2].startswith("2 "):
                    sid = int(lines[i + 1][2:7].strip() or 0)
                    if sid in SAT_IDS and sid not in got:
                        got[sid] = "\n".join((lines[i].strip(), lines[i + 1], lines[i + 2]))
        except Exception:
            pass
    for sid in SAT_IDS - set(got):
        try:
            req = urllib.request.Request(f"https://tle.ivanstanojevic.me/api/tle/{sid}", headers={"User-Agent": "Jarvis-PC"})
            o = json.loads(urllib.request.urlopen(req, timeout=10).read())
            got[sid] = "\n".join((o["name"], o["line1"], o["line2"]))
        except Exception:
            pass
    txt = "\n".join(got.values())
    if txt:
        try:
            with open(path, "w", encoding="utf-8") as f:
                f.write(txt)
        except Exception:
            pass
        return txt
    try:
        with open(path, encoding="utf-8") as f:
            return f.read()
    except Exception:
        return ""


def think_for(text: str) -> list:
    """Welche "Hirnregionen" passen zu einem Befehl (für die Symbole in der Kugel)."""
    low = (text or "").lower()
    kinds = []
    for kind, words in (("videos", r"youtube|video|kanal|kanäle"), ("musik", r"musik|deezer|spotify|song|lied|lauter|leiser|wave ?link"),
                        ("web", r"such|google|internet|nachschauen|schau mal"), ("kalender", r"termin|kalender|morgen|heute an|wecker|timer|erinner"),
                        ("lage", r"lage|weltlage|wo ist|karte|flug"), ("nachrichten", r"nachricht|news|neues|lage"),
                        ("wetter", r"wetter|regen|temperatur|grad|sonne|schnee"), ("gedaechtnis", r"merk|weißt du|erinnerst|vergiss")):
        if re.search(words, low):
            kinds.append(kind)
    return kinds or ["gedaechtnis"]


# --- Taskleiste: das Edge-Fenster zu Jarvis zählen ----------------------------------------------------
APP_ID = "Jarvis.PCAssistent"


def set_app_id(hwnd):
    """Gibt dem Edge-Fenster die App-Kennung von Jarvis. Dann zeigt die Taskleiste das Jarvis-Symbol, und Anheften
    startet PC-Assistent.exe statt Edge. (SHGetPropertyStoreForWindow + IPropertyStore über ctypes.)"""
    try:
        import ctypes
        from ctypes import wintypes

        class GUID(ctypes.Structure):
            _fields_ = [("a", ctypes.c_uint32), ("b", ctypes.c_uint16), ("c", ctypes.c_uint16), ("d", ctypes.c_ubyte * 8)]

        def guid(s):
            import uuid
            u = uuid.UUID(s)
            g = GUID(u.time_low, u.time_mid, u.time_hi_version)
            g.d[:] = list(u.bytes[8:])
            return g

        class PKEY(ctypes.Structure):
            _fields_ = [("fmtid", GUID), ("pid", wintypes.DWORD)]

        class PROPVARIANT(ctypes.Structure):
            _fields_ = [("vt", ctypes.c_ushort), ("r1", ctypes.c_ushort), ("r2", ctypes.c_ushort), ("r3", ctypes.c_ushort),
                        ("p", ctypes.c_void_p), ("p2", ctypes.c_void_p)]

        iid = guid("886d8eeb-8cf2-4446-8d02-cdba1dbdcf99")   # IID_IPropertyStore
        fmt = guid("9f4c2855-9f79-4b39-a8d0-e1d42de1d5f3")   # PKEY_AppUserModel_*
        store = ctypes.c_void_p()
        if ctypes.windll.shell32.SHGetPropertyStoreForWindow(wintypes.HWND(hwnd), ctypes.byref(iid), ctypes.byref(store)) != 0:
            return False
        vtbl = ctypes.cast(ctypes.cast(store, ctypes.POINTER(ctypes.c_void_p))[0], ctypes.POINTER(ctypes.c_void_p))
        SetValue = ctypes.WINFUNCTYPE(ctypes.c_long, ctypes.c_void_p, ctypes.POINTER(PKEY), ctypes.POINTER(PROPVARIANT))(vtbl[6])
        Commit = ctypes.WINFUNCTYPE(ctypes.c_long, ctypes.c_void_p)(vtbl[7])
        Release = ctypes.WINFUNCTYPE(ctypes.c_ulong, ctypes.c_void_p)(vtbl[2])
        keep = []

        def put(pid, text):
            buf = ctypes.create_unicode_buffer(text)
            keep.append(buf)
            pv = PROPVARIANT(31, 0, 0, 0, ctypes.cast(buf, ctypes.c_void_p), None)   # VT_LPWSTR
            SetValue(store, ctypes.byref(PKEY(fmt, pid)), ctypes.byref(pv))

        if getattr(sys, "frozen", False):
            put(2, f'"{sys.executable}"')          # RelaunchCommand: Klick aufs angeheftete Symbol startet Jarvis
            put(3, f"{sys.executable},0")           # RelaunchIconResource
            put(4, "Lumi")                        # RelaunchDisplayNameResource
        put(5, APP_ID)                              # AppUserModel_ID (zuletzt)
        Commit(store)
        Release(store)
        return True
    except Exception as e:
        print(f"Taskleisten-Kennung ging nicht: {e}")
        return False


# --- Server -----------------------------------------------------------------------------------------------

# Schutz des lokalen HUD-Servers: nur das HUD-Fenster selbst darf ihn benutzen. Eine fremde Website im Browser
# (die 127.0.0.1 anfragt) oder ein Trick mit umgeleiteten Namen (DNS-Rebinding) kommt ohne diesen Schlüssel nicht rein.
import secrets as _secrets
TOKEN = os.environ.get("JARVIS_HK") or _secrets.token_urlsafe(32)
os.environ["JARVIS_HK"] = TOKEN   # die Fenster-Prozesse (HUD, Start-Animation) erben ihn


def page_url(port: int, page: str = "hud.html", **q) -> str:
    q["hk"] = TOKEN
    return f"http://127.0.0.1:{port}/{page}?" + urllib.parse.urlencode(q)

class WebHud:
    def __init__(self, ui, run_text):
        self.ui = ui                 # pc_overlay.UI (für Einstellungen, Tk-Warteschlange)
        self.run_text = run_text     # führt einen Text als Befehl aus
        self.clients = []            # Warteschlangen der offenen Seiten
        self.proc = None
        self.port = 0
        self.lage = None
        self._tour = []
        self.open_on_connect = False   # Einstellungen öffnen, sobald die Seite da ist
        self._lock = threading.Lock()
        self._start_server()
        threading.Thread(target=self._levels, daemon=True).start()
        try:   # Musik: was läuft, Seite MUSIK und dein eigenes Musik-Overlay
            import pc_musik
            pc_musik.attach(self)
        except Exception as e:
            print(f"Musik nicht verfügbar: {e}")
        try:
            import pc_handy
            pc_handy.ON_STATUS = lambda d: self.push("phone", {"status": d, "age": 0})
            import pc_modi
            pc_modi.ON_CHANGE = lambda d: self.push("modi", d)
            import pc_geste
            pc_geste.MELDE = lambda name: self.push("geste", {"name": name})
        except Exception:
            pass

    # Ereignisse an alle offenen Seiten
    def push(self, kind: str, data=None):
        msg = json.dumps({"type": kind, "data": data if data is not None else {}}, ensure_ascii=False)
        with self._lock:
            for q in list(self.clients):
                try:
                    q.put_nowait(msg)
                except Exception:
                    pass

    def _levels(self):
        """Lautstärke (Mikrofon, Stimme) an die Kugel – nur wenn eine Seite offen ist."""
        last = -1.0
        while True:
            time.sleep(0.08)
            if not self.clients:
                continue
            try:
                import pc_sphere
                v = round(float(pc_sphere.level()), 2)
            except Exception:
                v = 0.0
            if abs(v - last) >= 0.03:
                last = v
                self.push("level", {"value": v})

    def _start_server(self):
        hud = self

        class H(BaseHTTPRequestHandler):
            def log_message(self, *a):
                pass

            def _send(self, code, body, ctype="application/json; charset=utf-8"):
                b = body if isinstance(body, bytes) else body.encode("utf-8")
                self.send_response(code)
                self.send_header("Content-Type", ctype)
                self.send_header("Content-Length", str(len(b)))
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                self.wfile.write(b)

            def _host_ok(self):
                h = (self.headers.get("Host") or "").lower()
                return h in (f"127.0.0.1:{hud.port}", f"localhost:{hud.port}")

            def _authed(self, qs=None):
                if not self._host_ok():
                    return False
                import hmac as _h
                k = self.headers.get("X-Jarvis-K") or ""
                if not k:
                    for part in (self.headers.get("Cookie") or "").split(";"):
                        n, _, v = part.strip().partition("=")
                        if n == "hk":
                            k = v
                if not k and qs:
                    k = qs.get("hk", "")
                return bool(k) and _h.compare_digest(k, TOKEN)

            def do_GET(self):
                u = urllib.parse.urlparse(self.path)
                qs = dict(urllib.parse.parse_qsl(u.query))
                if not self._host_ok():
                    return self._send(403, "nein", "text/plain")
                if (u.path == "/events" or u.path.startswith("/api/") or u.path.startswith("/phonecam.")
                        or u.path == "/logbuch") and not self._authed(qs):
                    return self._send(403, json.dumps({"error": "kein Zugriff"}))
                if u.path == "/events":
                    return hud._events(self)
                if u.path == "/logbuch":   # Das Logbuch, aus dem Zwischenspeicher
                    import pc_logbuch
                    return self._send(200, pc_logbuch.html(), "text/html; charset=utf-8")
                if u.path == "/phonecam.jpg":   # Einzelbild (Rückfall, falls der Stream nicht geht)
                    import pc_fern
                    return self._send(200, pc_fern.PHONE_FRAME["jpg"], "image/jpeg")
                if u.path == "/phonecam.mjpg":
                    # Strom statt Einzelbilder. Vorher holte das HUD alle 300 ms ein Bild per eigener
                    # Anfrage ab, WÄHREND das Handy alle 350 ms eins hochschob - zwei Schleifen, die
                    # nichts voneinander wissen, also drei Bilder je Sekunde und bis zu 650 ms Verzug.
                    # Genau so macht es die Gegenrichtung (PC-Webcam) schon, und die läuft flüssig.
                    import pc_fern
                    try:
                        self.send_response(200)
                        self.send_header("Content-Type", "multipart/x-mixed-replace; boundary=frame")
                        self.send_header("Cache-Control", "no-store")
                        self.send_header("Connection", "close")
                        self.end_headers()
                        zuletzt = 0.0
                        bis = time.time() + 30 * 60
                        while time.time() < bis:
                            t = pc_fern.PHONE_FRAME.get("t") or 0.0
                            b = pc_fern.PHONE_FRAME.get("jpg") or b""
                            if b and t > zuletzt:
                                zuletzt = t
                                self.wfile.write(b"--frame\r\nContent-Type: image/jpeg\r\nContent-Length: "
                                                 + str(len(b)).encode() + b"\r\n\r\n" + b + b"\r\n")
                                self.wfile.flush()
                            else:
                                time.sleep(0.03)      # nichts Neues da: kurz warten, nicht neu senden
                            if time.time() - t > 10:  # Handy sendet nicht mehr
                                break
                    except Exception:
                        pass
                    return
                if u.path == "/introsong":   # Ton des Intro-Songs (nur fürs eigene HUD)
                    if not self._authed(qs):
                        return self._send(403, "nein", "text/plain")
                    import pc_intro
                    b = pc_intro.audio()
                    return self._send(200 if b else 404, b, "application/octet-stream")
                if u.path.startswith("/api/"):
                    try:
                        return self._send(200, json.dumps(hud.api(u.path[5:], qs), ensure_ascii=False))
                    except Exception as e:
                        return self._send(500, json.dumps({"error": str(e)}))
                path = os.path.normpath(os.path.join(web_dir(), (u.path.lstrip("/") or "hud.html")))
                if not path.startswith(os.path.normpath(web_dir())) or not os.path.isfile(path):
                    return self._send(404, "nicht gefunden", "text/plain")
                ext = os.path.splitext(path)[1].lower()
                ctype = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
                         ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon"}.get(ext, "application/octet-stream")
                with open(path, "rb") as f:
                    data = f.read()
                if ext == ".html" and qs.get("hk") and self._authed(qs):   # Fenster öffnet mit Schlüssel: als Cookie merken
                    self.send_response(200)
                    self.send_header("Content-Type", ctype)
                    self.send_header("Content-Length", str(len(data)))
                    self.send_header("Cache-Control", "no-store")
                    self.send_header("Set-Cookie", f"hk={TOKEN}; Path=/; HttpOnly; SameSite=Strict")
                    self.end_headers()
                    self.wfile.write(data)
                    return
                self._send(200, data, ctype)

            def do_POST(self):
                u = urllib.parse.urlparse(self.path)
                if not self._authed():
                    return self._send(403, json.dumps({"error": "kein Zugriff"}))
                n = int(self.headers.get("Content-Length") or 0)
                try:
                    body = json.loads(self.rfile.read(n) or b"{}")
                except ValueError:
                    body = {}
                try:
                    return self._send(200, json.dumps(hud.action(u.path[5:], body) or {}, ensure_ascii=False))
                except Exception as e:
                    return self._send(500, json.dumps({"error": str(e)}))

        self.server = ThreadingHTTPServer(("127.0.0.1", 0), H)
        self.server.daemon_threads = True
        self.port = self.server.server_address[1]
        threading.Thread(target=self.server.serve_forever, daemon=True).start()

    def _events(self, h):
        q = queue.Queue(maxsize=500)
        with self._lock:
            self.clients.append(q)
        if self.open_on_connect:
            self.open_on_connect = False
            q.put_nowait(json.dumps({"type": "open_settings", "data": {}}))
        try:
            h.send_response(200)
            h.send_header("Content-Type", "text/event-stream")
            h.send_header("Cache-Control", "no-store")
            h.end_headers()
            h.wfile.write(b": hallo\n\n")
            h.wfile.flush()
            while True:
                try:
                    msg = q.get(timeout=15)
                    h.wfile.write(("data: " + msg + "\n\n").encode("utf-8"))
                except queue.Empty:
                    h.wfile.write(b": ping\n\n")
                h.wfile.flush()
        except Exception:
            pass
        finally:
            with self._lock:
                if q in self.clients:
                    self.clients.remove(q)

    # --- Fragen der Seite --------------------------------------------------------------------------------
    def api(self, name: str, qs: dict):
        s = self.ui.settings
        if name.startswith("musik"):
            import pc_musik
            return pc_musik.api(name, qs)
        if name == "konto":
            import pc_konto
            return pc_konto.info()
        if name == "sticker":
            import pc_sticker
            return pc_sticker.listing()
        if name == "settings":
            # Alles, was es in den Standardwerten gibt – sonst fehlt im HUD stillschweigend jede neue
            # Einstellung (so war es bei "Modulares HUD" und der Akzentfarbe). Nur Geheimes bleibt draußen.
            import pc_settings
            geheim = ("_enc", "key", "token", "secret", "password")
            out = {k: s.get(k, v) for k, v in pc_settings.DEFAULTS.items()
                   if not any(g in k for g in geheim)}
            out.update(lage_jump=s.get("globe_auto_open", True), lage_zoom=s.get("lage_sat_tour", True),
                       lage_labels=s.get("map_labels", True), strand=True, background=True)
            return out
        if name == "home":
            hit = (geocode(f"{s.get('home_address')}, {s.get('home_city')}") if s.get("home_address") else None) or geocode(s.get("home_city") or "Berlin")
            return {"lat": hit[0], "lon": hit[1]} if hit else None
        if name == "tle":
            return {"text": tle_text()}
        if name == "phonecam":
            import pc_fern
            return {"live": time.time() - pc_fern.PHONE_FRAME["t"] < 4}
        if name == "feed":   # Mitteilungen (Briefings) vom Handy fürs HUD
            import pc_handy
            r = pc_handy.ask("feed", wait=25) or {}
            return {"list": r.get("list") or [], "items": r.get("items") or {}, "ok": bool(r)}
        if name == "feed_now":   # "Heute", "Morgen", "Nächste Woche", "Letzte Woche" am Handy erstellen lassen
            import pc_handy
            r = pc_handy.ask("feed_now", wait=90, what=str(qs.get("kind") or "heute")) or {}
            return {"id": r.get("feed_id") or "", "text": r.get("text") or ""}
        if name == "systest":   # Test-Knopf neben einem Punkt der Statusseite
            import pc_systemcheck
            return {"text": pc_systemcheck.test(str(qs.get("id") or ""))}
        if name == "core":   # Kernerinnerungen für die Kugel
            import pc_memory
            return {"facts": [f for f in pc_memory.facts() if pc_memory.is_core(f)][-16:]}
        if name == "boot_pending":   # Seite lädt: soll die Start-Animation laufen? (nur einmal)
            p = getattr(self, "boot_pending", False); self.boot_pending = False
            return {"boot": bool(p), "an": bool(self.ui.settings.get("boot_animation", True))}
        if name == "intro":
            import pc_intro
            return pc_intro.stand()
        if name == "intro_suche":
            import pc_intro
            return {"treffer": pc_intro.suche(str(qs.get("q") or ""))}
        if name == "syscheck":   # Statusseite: grüne/rote Punkte (frisch prüfen, wenn älter als 2 Min. oder ?neu=1)
            import pc_systemcheck
            if qs.get("neu") or time.time() - pc_systemcheck.LAST["t"] > 120:
                pc_systemcheck.run()
            return {"t": pc_systemcheck.LAST["t"], "items": pc_systemcheck.LAST["items"], "text": pc_systemcheck.summary()}
        if name == "abfrage":   # Lernkarten vom Handy: Übersicht
            import pc_abfrage
            return pc_abfrage.uebersicht()
        if name == "abfrage_runde":
            import pc_abfrage
            return pc_abfrage.runde(qs.get("fach", ""), qs.get("stapel", ""), int(qs.get("anzahl") or 10))
        if name == "abfrage_pruefen":
            import pc_abfrage
            return pc_abfrage.pruefen(qs.get("frage", ""), qs.get("richtig", ""), qs.get("gesagt", ""))
        if name == "abfrage_merken":
            import pc_abfrage
            pc_abfrage.merken(qs.get("stapel", ""), int(qs.get("i") or 0), qs.get("ok") in ("1", "true", "True"))
            return {"ok": True}
        if name == "abfrage_loeschen":
            import pc_abfrage
            pc_abfrage.loeschen(qs.get("stapel", ""))
            return {"ok": True}
        if name == "ets2_map":   # Karte auf der Fahrt-Seite
            import pc_ets2
            return pc_ets2.map_data(qs)
        if name == "ets2":   # Fahrtenseite (ETS2-Beifahrer)
            import pc_ets2
            return pc_ets2.STATE
        if name == "geocode":
            hit = geocode(qs.get("q", ""))
            return {"lat": hit[0], "lon": hit[1]} if hit else None
        if name == "favorites":
            return s.get("lage_places") or []
        if name == "city":
            return s.get("home_city") or "Berlin"
        if name == "sys":
            return self._sys()
        if name == "termine":
            return self._termine()
        if name == "power":
            return {"on": not self.ui.sleeping()}
        if name == "phone":
            import pc_handy
            d = pc_handy.STATUS
            return {"paired": pc_handy.paired(), "status": d["data"], "age": int(time.time() - d["t"]) if d["t"] else None}
        if name == "modi":
            import pc_modi
            return pc_modi.snapshot()
        if name == "settings_new":
            import pc_websettings
            return pc_websettings.unseen(s)
        if name == "settings_full":
            import pc_websettings
            return pc_websettings.schema(s)
        if name == "themen":
            import pc_themen
            return [t["name"] for t in pc_themen.all_topics(s)]
        return None

    def _sys(self):
        out = {}
        try:
            import psutil
            out.update(cpu=int(psutil.cpu_percent(interval=0.2)), ram=int(psutil.virtual_memory().percent),
                       ram_used=round(psutil.virtual_memory().used / 2**30, 1), ram_total=round(psutil.virtual_memory().total / 2**30))
        except Exception:
            pass
        try:
            import pc_remote
            g = pc_remote._gpu()
            if g:
                out["gpu"] = g
        except Exception:
            pass
        try:
            import pc_link
            out["handy"] = pc_link.STATUS or ""
            out["paired"] = True
        except Exception:
            pass
        return out

    def _termine(self):
        import datetime
        try:
            import pc_calendar
            now = datetime.datetime.now()
            evs = pc_calendar.events_between(now, now + datetime.timedelta(days=7))[:6]
            out = []
            for e in evs:
                st = e["start"]
                day = "heute" if st.date() == now.date() else "morgen" if st.date() == (now + datetime.timedelta(days=1)).date() else st.strftime("%a %d.%m.")
                out.append({"when": day + ("" if e.get("allday") else st.strftime(" %H:%M")), "title": str(e.get("summary") or "")[:40]})
            return out
        except Exception:
            return []

    # --- Aktionen der Seite ---------------------------------------------------------------------------------
    def action(self, name: str, body: dict):
        if name.startswith("musik"):
            import pc_musik
            return pc_musik.action(name, body) or {"ok": False}
        if name == "intro_set":
            import pc_intro
            return pc_intro.setze(body)
        if name == "intro_waehlen":
            import pc_intro
            return pc_intro.waehle()
        if name == "intro_datei":
            import pc_intro
            return pc_intro.datei(str(body.get("b64") or ""), body.get("titel"), body.get("einsatz"))
        if name == "intro_lokal":
            import pc_intro
            threading.Thread(target=pc_intro.lokal, args=(float(body.get("ab") or 0), float(body.get("dauer") or 8)), daemon=True).start()
            return {}
        if name == "boot_done":   # Start-Animation: Gruß sprechen
            import pc_nachrichten, pc_talk
            if not getattr(self, "boot_test", False):   # beim echten Start begrüßt er danach ohnehin
                return {}
            self.boot_test = False
            bad = int(body.get("bad") or 0)
            who = getattr(pc_talk, "ADDRESS", "") or "Sir"
            t = f"Willkommen zurück, {who}. " + (f"{bad} System{'e brauchen' if bad > 1 else ' braucht'} Aufmerksamkeit – sag Statuscheck." if bad else "Alle Systeme bereit.")
            pc_nachrichten.incoming({"kind": "say", "force": True, "text": t})
            return {}
        if name in ("fact_edit", "fact_forget"):   # Karte aus der Kugel: Erinnerung ändern / vergessen
            import pc_memory
            old = str(body.get("old") or "")
            n = pc_memory.forget_exact(old) if old else 0
            if name == "fact_edit" and str(body.get("text") or "").strip():
                pc_memory.remember(str(body["text"]), quiet=True)
                return {"text": "Geändert."}
            return {"text": "Vergessen." if n else "Nicht gefunden."}
        if name == "boot_close":   # Animation fertig: Fenster-Prozess beenden (gegen schwarzes Hängenbleiben)
            import pc_bootwin
            threading.Timer(1.2, pc_bootwin.kill).start()
            return {}
        if name == "test":   # Testknöpfe in der Statusseite
            w = str(body.get("what") or "")
            if w == "boot":
                self.boot_test = True
                import pc_systemcheck
                if pc_systemcheck.BOOT:
                    pc_systemcheck.BOOT()
            elif w == "overlay":   # kleines Overlay einmal durchspielen: zuhören -> sprechen -> fertig
                def demo():
                    self.ui.force_overlay = time.time() + 12   # auch wenn das HUD vorn liegt
                    self.ui.post("Du", "Lumi, wie wird das Wetter?")
                    time.sleep(2.2)
                    self.ui.post("Assistent", "Das ist ein Test vom Overlay – Nervenstrang, Kugel und Text.", 5000, glow=True)
                threading.Thread(target=demo, daemon=True).start()
            elif w == "update":
                import pc_nachrichten
                pc_nachrichten.incoming({"kind": "offer", "force": True, "title": "Test", "question": "Test: So frage ich, wenn ein Update fertig ist. Sag einfach nein."})
            return {}
        if name == "cmd" and str(body.get("text") or "").strip():
            self.run_text(str(body["text"]).strip())
            return {"ok": True}
        if name == "anhang" or (name == "ask" and len(str(body.get("text") or "").strip()) > 1800):   # Foto, Video, Datei, langer Text
            def anhang():
                import pc_anhang
                q = str(body.get("text") or "").strip()
                if name == "ask":
                    zeig, tun = f"Text ({len(q)} Zeichen): {q[:200]} …", lambda: pc_anhang.langes(q)
                else:
                    zeig, tun = f"[{body.get('name') or 'Anhang'}] {q}".strip(), lambda: pc_anhang.frage(body)
                self.ui.post("Du", zeig, glow=True, log=True)
                a = tun()
                pc_anhang.merken(zeig, a)
                self.ui.post("Assistent", a, 20000, glow=True, log=True)
            threading.Thread(target=anhang, daemon=True, name="anhang").start()
            return {"ok": True}
        if name == "ask" and str(body.get("text") or "").strip():   # getippt: still antworten (nur Text)
            self.run_text(str(body["text"]).strip(), True)
            return {"ok": True}
        if name == "mode":
            m = body.get("mode")
            if m in ("fokus", "info", "lage", "steuern", "musik"):
                self.ui.post_setting("hud_mode", m)
            return {"ok": True}
        if name == "lumi_art":   # Auswahl unter der Kugel: wechselt / nur Lumi / nur Kugel
            if body.get("art") in ("kommt", "immer", "aus"):
                self.ui.post_setting("lumi", body["art"])
            return {"ok": True}
        if name == "phone":   # Seite "Steuern": Handy fernsteuern
            threading.Thread(target=self._phone, args=(dict(body),), daemon=True).start()
            return {"ok": True}
        if name == "power":   # Schalter oben rechts: zuhören an/aus
            self.ui.q.put(("listen", bool(body.get("on"))))
            return {"ok": True}
        if name == "show":   # zweiter Start (z. B. über die Taskleiste)
            self.ui.q.put(("hud", "show"))
            return {"ok": True}
        if name == "settings":
            self.push("open_settings")
            return {"ok": True}
        if name == "settings_save":
            import pc_websettings
            vals = body.get("values") or {}
            if vals.get("akzent"):           # Beleuchtung sofort auf die neue Akzentfarbe
                try:
                    import pc_rgb
                    pc_rgb.set_accent(str(vals["akzent"]))
                except Exception:
                    pass
            self.ui.q.put(("apply", pc_websettings.save(self.ui.settings, vals)))
            return {"ok": True}
        if name == "modi_cfg":   # Modi selbst einstellen
            import pc_modi
            return pc_modi.save_cfg(body.get("cfg") or [])
        if name == "modi_sagen":   # Modus beschreiben statt zehn Felder ausfüllen
            import pc_modi
            try:
                return {"ok": True, "felder": pc_modi.aus_text(str(body.get("text") or ""), body.get("modus") or {})}
            except Exception as e:
                return {"ok": False, "text": str(e)}
        if name == "ideen":   # Ideenliste ansehen/löschen
            import pc_ideen
            if body.get("op") == "del":
                items = pc_ideen.all_()
                i = int(body.get("i", -1))
                if 0 <= i < len(items):
                    items.pop(i)
                    pc_ideen.save(items)
            return {"items": pc_ideen.all_()}
        if name == "stundenplan":   # am PC eintragen -> aufs Handy
            import pc_schule
            return pc_schule.handle(body)
        if name == "settings_seen":   # Bereich angeschaut: Punkte weg
            keys = [str(k) for k in body.get("keys") or []]
            seen = list(self.ui.settings.get("seen_new") or [])
            add = [k for k in keys if k not in seen]
            if add:
                self.ui.post_setting("seen_new", seen + add)
            return {"ok": True}
        if name in ("sticker_pick", "sticker_folder", "sticker_stop"):   # Sticker-Auswahl
            import pc_sticker
            if name == "sticker_pick":
                return pc_sticker.pick(str(body.get("name") or ""))
            if name == "sticker_stop":
                pc_sticker.RUN["stop"] = True
                return {"ok": True}
            return pc_sticker.open_folder()
        if name == "konto_reset":
            import pc_konto
            return pc_konto.reset_password(str(body.get("email") or "") or pc_konto.info().get("email", ""))
        if name == "konto_info":
            import pc_konto
            return pc_konto.info()
        if name in ("konto_login", "konto_sync", "konto_logout"):   # Jarvis-Konto (dein PC: nur sichern; Konto-Ausgabe: voll)
            import pc_konto
            if name == "konto_logout":
                if pc_konto.BACKUP:
                    return pc_konto.info()
                pc_konto.logout()
                return pc_konto.info()
            r = pc_konto.login(str(body.get("email") or ""), str(body.get("pw") or ""), bool(body.get("neu"))) if name == "konto_login" else pc_konto.sync_now()
            r["info"] = pc_konto.info()
            if r.get("restart") and not pc_konto.BACKUP:
                threading.Timer(2.5, pc_konto.restart_self).start()
            return r
        if name == "settings_run":
            import pc_websettings
            try:
                return pc_websettings.run(self.ui, str(body.get("name") or ""), body.get("values") or {})
            except Exception as e:
                return {"ok": False, "text": str(e)}
        if name == "getLage":
            threading.Thread(target=self._get_lage, args=(str(body.get("place") or ""), bool(body.get("force"))), daemon=True).start()
            return {"ok": True}
        if name == "note":
            return {"ok": True}
        return {"ok": False}

    def _phone(self, b: dict):
        import pc_handy
        op = b.get("op")
        try:
            if op == "refresh":
                if not pc_handy.refresh_status(bool(b.get("force"))):
                    self.push("phone_reply", {"ok": False, "text": "Dein Handy hat nicht geantwortet. Ist die Lumi-App dort an (Schalter oben rechts)? Wenn ja: Der Kopplungsdienst lässt nur 250 Nachrichten am Tag durch – dann geht es nachts wieder."})
                return
            if op == "ctl":
                r = pc_handy.control(str(b.get("what")), **{k: v for k, v in b.items() if k not in ("op", "what")})
            elif op == "call":
                r = pc_handy.call(str(b.get("who") or ""))
            elif op == "media":
                r = {"ok": True, "text": pc_handy.send_media()}
            else:
                r = pc_handy.command(str(b.get("text") or ""))
        except Exception as e:
            r = {"ok": False, "text": f"Ging nicht: {e}"}
        self.push("phone_reply", r)

    def _get_lage(self, place: str, force: bool):
        import pc_news
        s = self.ui.settings
        try:
            if place == "@fuerdich":
                import pc_themen
                data = pc_themen.fuer_dich()
                if not data:
                    return self.push("lage_error", {"text": "Ich kenne deine Interessen noch nicht gut genug – trag in den Einstellungen unter Weltlage Themen ein oder frag mich einfach Dinge.", "ort": place})
            elif place:
                data = dict(pc_news.get_place(place))
            else:
                data = dict(pc_news.get(max_age=0 if force else pc_news.MAX_AGE) or {})
                if not data:
                    return self.push("lage_error", {"text": "Ich komme gerade an keine Nachrichten.", "ort": place})
                data["ort"] = s.get("home_city") or "Berlin"
                hit = geocode(data["ort"])
                if hit:
                    data["lat"], data["lon"] = hit
            data["stadt"] = s.get("home_city") or "Berlin"
            data.pop("schlagzeilen", None)
            if not place:
                self.lage = data
            self.push("lage", {"data": data, "tour": False})
        except Exception as e:
            self.push("lage_error", {"text": f"Lage nicht erreichbar ({e}).", "ort": place})

    # --- Lage-Tour beim Briefing --------------------------------------------------------------------------
    def tour(self, seconds: float):
        import pc_news
        data = self.lage or pc_news.get(wait=False)
        if not data:
            return
        data = dict(data)
        data.setdefault("stadt", self.ui.settings.get("home_city") or "Berlin")
        data.pop("schlagzeilen", None)
        self.lage = data
        self.push("lage", {"data": data, "tour": True})
        pts = data.get("brennpunkte") or []
        idx = [i for i, p in enumerate(pts) if p.get("im_briefing")][:6] or list(range(min(5, len(pts))))
        for t in self._tour:
            t.cancel()
        self._tour, self._tour_idx, self._tour_done = [], idx, set()
        per = max(4.5, (seconds - 1.0) / max(1, len(idx)))
        for n, i in enumerate(idx):
            t = threading.Timer(2.5 + n * per, self._focus, args=(i, n + 1, len(idx)))
            t.daemon = True
            t.start()
            self._tour.append(t)
        end = threading.Timer(2.5 + len(idx) * per + 2, lambda: self.push("lage_focus", {"i": -1}))
        end.daemon = True
        end.start()
        self._tour.append(end)

    def _focus(self, i, n, of):
        if i in getattr(self, "_tour_done", set()):
            return
        self._tour_done.add(i)
        self.push("lage_focus", {"i": i, "n": n, "of": of})

    def on_text(self, text: str):
        """Jarvis spricht gerade diesen Satz: passt er zu einem Ort der Tour, dorthin fliegen."""
        if not self.lage or not getattr(self, "_tour_idx", None) or not text:
            return
        low = " " + re.sub(r"[^\wäöüß]+", " ", text.lower()) + " "
        pts = self.lage.get("brennpunkte") or []
        best, score = None, 0
        for i in self._tour_idx:
            p = pts[i]
            ort = str(p.get("ort") or "").lower().strip()
            sc = 4 if ort and (" " + ort + " ") in low else 0
            sc += sum(1 for w in re.findall(r"[\wäöüß]{5,}", (str(p.get("titel") or "") + " " + ort).lower()) if " " + w in low)
            if sc > score and i not in self._tour_done:
                best, score = i, sc
        if best is not None and score >= 2:
            self._focus(best, self._tour_idx.index(best) + 1, len(self._tour_idx))

    # --- Fenster --------------------------------------------------------------------------------------------
    def is_visible(self) -> bool:
        # Edge gibt den Start manchmal an einen schon laufenden Edge-Prozess ab, dann ist unser Prozess sofort weg,
        # das Fenster aber da. Darum zählt auch ein gefundenes Fenster.
        if self.proc is not None and self.proc.poll() is None:
            return True
        return bool(self._hwnd())

    def _hwnd(self):
        try:
            import ctypes
            from ctypes import wintypes
            user32 = ctypes.windll.user32
            found = []

            def cb(h, _):
                n = user32.GetWindowTextLengthW(h)
                if n:
                    buf = ctypes.create_unicode_buffer(n + 1)
                    user32.GetWindowTextW(h, buf, n + 1)
                    if buf.value.startswith(TITLE) and user32.IsWindowVisible(h):
                        found.append(h)
                return True
            user32.EnumWindows(ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)(cb), 0)
            return found[0] if found else None
        except Exception:
            return None

    def is_foreground(self) -> bool:
        if not self.is_visible():
            return False
        try:
            import ctypes
            return self._hwnd() == ctypes.windll.user32.GetForegroundWindow()
        except Exception:
            return False

    def show(self):
        if self.is_visible():
            h = self._hwnd()
            if not h and self.proc is not None and self.proc.poll() is None:
                return True   # Fenster ist gerade erst am Aufgehen – nicht noch eins starten
            if h:
                try:
                    import ctypes
                    if ctypes.windll.user32.IsIconic(h):
                        ctypes.windll.user32.ShowWindow(h, 9)   # nur wenn minimiert – Vollbild/maximiert bleibt so
                    ctypes.windll.user32.SetForegroundWindow(h)
                except Exception:
                    pass
            return True
        w = int(self.ui.settings.get("hud_width") or 1280)
        if not getattr(self, "_own_failed", False):
            try:
                import pc_hudwin
                if pc_hudwin.available():
                    # eigenes Fenster: zweiter Prozess derselben exe (gehört zu Jarvis, kein Edge)
                    me = [sys.executable] if getattr(sys, "frozen", False) else \
                        [sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "pc_overlay.py")]
                    self.proc = subprocess.Popen(me + ["--hud", str(self.port), str(max(960, w)), str(int(max(960, w) * 0.62))],
                                                 creationflags=NO_WINDOW)
                    threading.Thread(target=self._watch_own, daemon=True).start()
                    return True
            except Exception as e:
                print(f"Eigenes HUD-Fenster ging nicht ({e}), nehme Edge.")
                self._own_failed = True
        return self._show_edge(w)

    def _watch_own(self):
        """Stürzt das eigene Fenster gleich am Anfang ab (z. B. WebView2 fehlt), einmalig auf Edge ausweichen."""
        p = self.proc
        t0 = time.time()
        while time.time() - t0 < 20:
            if p.poll() is not None:
                if p.returncode != 0 and not self._hwnd():
                    print(f"Eigenes HUD-Fenster beendet sich sofort (Code {p.returncode}), nehme Edge.")
                    self._own_failed = True
                    self._show_edge(int(self.ui.settings.get("hud_width") or 1280))
                return
            if self._hwnd():
                return
            time.sleep(0.3)

    def _show_edge(self, w):
        edge = find_edge()
        if not edge:
            return False
        prof = os.path.join(base_dir(), "hud_profil")
        self.proc = subprocess.Popen([edge, f"--app={page_url(self.port)}", f"--user-data-dir={prof}",
                                      f"--window-size={max(960, w)},{int(max(960, w) * 0.62)}", "--no-first-run",
                                      "--no-default-browser-check", "--disable-features=Translate,msEdgeTranslate",
                                      "--autoplay-policy=no-user-gesture-required", "--force-dark-mode"], creationflags=NO_WINDOW)
        threading.Thread(target=self._color_caption, daemon=True).start()
        return True

    def _color_caption(self):
        """Titelleiste des Edge-Fensters (mit dem X) in den HUD-Farben: fast schwarz mit Teal-Schrift und Teal-Rand."""
        for _ in range(60):   # das Fenster braucht ein paar Sekunden
            time.sleep(0.25)
            h = self._hwnd()
            if h:
                break
        else:
            return
        set_app_id(h)   # gehört in der Taskleiste zu Jarvis (eigenes Symbol, anheftbar) statt zu Edge
        try:
            import ctypes
            dwm = ctypes.windll.dwmapi
            dark = ctypes.c_int(1)
            dwm.DwmSetWindowAttribute(h, 20, ctypes.byref(dark), 4)
            for attr, rgb in ((35, (0x0a, 0x06, 0x02)), (36, (0xff, 0xd6, 0x78)), (34, (0x5a, 0x3e, 0x14))):
                v = ctypes.c_uint(rgb[0] | (rgb[1] << 8) | (rgb[2] << 16))   # 35 Leiste, 36 Schrift, 34 Rand
                dwm.DwmSetWindowAttribute(h, attr, ctypes.byref(v), 4)
        except Exception:
            pass

    def hide(self):
        h = self._hwnd()
        if h:
            try:
                import ctypes
                ctypes.windll.user32.PostMessageW(h, 0x0010, 0, 0)   # WM_CLOSE: Fenster sauber schließen
            except Exception:
                pass
        if self.proc is not None and self.proc.poll() is None:
            try:
                self.proc.terminate()
            except Exception:
                pass
        self.proc = None

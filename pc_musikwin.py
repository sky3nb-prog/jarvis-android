"""
Dein Musik-Overlay als eigenes kleines Fenster.  PC-Assistent.exe --musik <port>

Die Seite (pc_web/musik_mini.html) zeichnet das Overlay so, wie du es in den Einstellungen → Musik gebaut hast,
und meldet hierher: wie groß sie ist und ob sie gerade gezeigt werden will (läuft was? Songwechsel?).
Dieser Prozess kümmert sich um das Fenster: Ort, Größe, Deckkraft, Vordergrund, durchklickbar und
die Regeln, wann es weg soll (Spiel im Vollbild, Deezer vorne, bestimmte Programme).

Runde Form: Das Fenster bekommt genau die Form des Overlays (SetWindowRgn) – außen herum ist kein Fenster,
also auch kein schwarzer Kasten. Deckkraft unter 100 % macht das Fenster als Ganzes durchsichtig.
"""

import ctypes
import json
import os
import sys
import threading
import time
import urllib.request
from ctypes import wintypes

TITLE = "Vector Musik"
KEY = 0x030201          # RGB(1,2,3) als COLORREF (0x00BBGGRR)
user32 = ctypes.windll.user32 if os.name == "nt" else None

GWL_EXSTYLE = -20
WS_EX_LAYERED, WS_EX_TRANSPARENT, WS_EX_TOOLWINDOW, WS_EX_APPWINDOW, WS_EX_NOACTIVATE = 0x80000, 0x20, 0x80, 0x40000, 0x08000000
LWA_COLORKEY, LWA_ALPHA = 0x1, 0x2
HWND_TOPMOST, HWND_NOTOPMOST = -1, -2
SWP_NOACTIVATE, SWP_NOMOVE, SWP_NOSIZE, SWP_SHOWWINDOW = 0x10, 0x2, 0x1, 0x40
SW_HIDE, SW_SHOWNOACTIVATE = 0, 4


class Zustand:
    def __init__(self):
        self.cfg = {}
        self.will = False        # die Seite will gezeigt werden
        self.w, self.h, self.dpr, self.radius = 360, 64, 1.0, 0.0
        self.hwnd = 0
        self.sichtbar = None
        self.letzte_pos = None
        self.eigen_verschoben = 0.0


Z = Zustand()


class Api:
    """Aufrufe aus der Seite: window.pywebview.api.xyz()"""

    def groesse(self, w, h, dpr=1, radius=0, innen_w=0, innen_h=0):
        Z.w, Z.h = max(20, float(w)), max(20, float(h))
        # Maßstab messen: echte Fensterbreite (Pixel) geteilt durch die Breite, die die Seite sieht.
        # devicePixelRatio allein stimmte nicht immer (Fenster war dann zu klein, Overlay abgeschnitten).
        mass = 0.0
        try:
            if Z.hwnd and float(innen_w) > 0:
                r = wintypes.RECT()
                user32.GetClientRect(Z.hwnd, ctypes.byref(r))
                if r.right > 0:
                    mass = r.right / float(innen_w)
        except Exception:
            mass = 0.0
        Z.dpr = mass if 0.5 <= mass <= 4 else max(0.5, float(dpr or 1))
        Z.radius = max(0.0, min(float(radius or 0), min(Z.w, Z.h) / 2))
        anwenden(True)
        form()

    def zeigen(self, ja):
        Z.will = bool(ja)

    def einstellungen(self, c):
        if isinstance(c, dict):
            Z.cfg = c
            stil()
            anwenden(True)
            form()


# ------------------------------------------------------------------ Win32
def _hwnd():
    pid, found = os.getpid(), []

    def cb(h, _):
        p = wintypes.DWORD()
        user32.GetWindowThreadProcessId(h, ctypes.byref(p))
        if p.value == pid:
            n = user32.GetWindowTextLengthW(h)
            buf = ctypes.create_unicode_buffer(n + 1)
            user32.GetWindowTextW(h, buf, n + 1)
            if buf.value == TITLE:
                found.append(h)
        return True
    user32.EnumWindows(ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)(cb), 0)
    return found[0] if found else 0


def _ex(h, add=0, weg=0):
    get = getattr(user32, "GetWindowLongPtrW", user32.GetWindowLongW)
    setl = getattr(user32, "SetWindowLongPtrW", user32.SetWindowLongW)
    get.restype = ctypes.c_ssize_t
    get.argtypes = [wintypes.HWND, ctypes.c_int]
    setl.restype = ctypes.c_ssize_t
    setl.argtypes = [wintypes.HWND, ctypes.c_int, ctypes.c_ssize_t]
    st = get(h, GWL_EXSTYLE)
    neu = (st | add) & ~weg
    if neu != st:
        setl(h, GWL_EXSTYLE, neu)


def stil():
    """Fenster-Eigenschaften. Kein Farbschlüssel mehr: WebView2 zeichnet in ein Fenster mit Farbschlüssel oft
    gar nicht oder schwarz. Die runde Form kommt stattdessen über eine Fensterform (form())."""
    h = Z.hwnd
    if not h:
        return
    c = Z.cfg
    klick = bool(c.get("durchklickbar"))
    deck = max(30, min(100, int(c.get("deckkraft", 100) or 100)))
    durch = klick or deck < 100      # durchklickbar braucht ein Layered-Fenster, Deckkraft auch
    _ex(h, add=WS_EX_TOOLWINDOW | (WS_EX_LAYERED if durch else 0) | (WS_EX_TRANSPARENT if klick else 0),
        weg=WS_EX_APPWINDOW | (0 if durch else WS_EX_LAYERED) | (0 if klick else WS_EX_TRANSPARENT))
    if durch:
        user32.SetLayeredWindowAttributes(h, 0, int(255 * deck / 100), LWA_ALPHA)


def form():
    """Fensterform = Form des Overlays (Pille, Kreis, runde Ecken). Außen herum ist dann einfach nichts."""
    h = Z.hwnd
    if not h:
        return
    W, H = int(-(-Z.w * Z.dpr // 1)), int(-(-Z.h * Z.dpr // 1))
    r = int(round(Z.radius * Z.dpr * 2))
    gdi = ctypes.windll.gdi32
    rgn = gdi.CreateRoundRectRgn(0, 0, W + 1, H + 1, r, r) if r > 1 else gdi.CreateRectRgn(0, 0, W, H)
    user32.SetWindowRgn(h, rgn, True)   # Windows übernimmt die Region, nicht freigeben


def _arbeitsflaeche():
    r = wintypes.RECT()
    user32.SystemParametersInfoW(0x30, 0, ctypes.byref(r), 0)   # SPI_GETWORKAREA (Hauptbildschirm ohne Taskleiste)
    return r.left, r.top, r.right, r.bottom


def anwenden(neu_messen=False):
    h = Z.hwnd
    if not h:
        return
    c = Z.cfg
    W, H = int(-(-Z.w * Z.dpr // 1)), int(-(-Z.h * Z.dpr // 1))   # aufrunden, lieber 1 px zu groß
    l, t, r, b = _arbeitsflaeche()
    a = int(int(c.get("abstand", 10) or 0) * Z.dpr)
    ort = c.get("ort", "oben-mitte")
    if ort == "frei" and c.get("x") is not None and c.get("y") is not None:
        x, y = int(c["x"]), int(c["y"])
    else:
        senk, waag = (ort.split("-") + ["mitte"])[:2] if ort != "frei" else ("oben", "mitte")
        x = l + a if waag == "links" else r - W - a if waag == "rechts" else l + (r - l - W) // 2
        y = t + a if senk == "oben" else b - H - a
    oben = HWND_TOPMOST if c.get("vordergrund", True) else HWND_NOTOPMOST
    Z.letzte_pos = (x, y)
    user32.SetWindowPos(h, oben, x, y, W, H, SWP_NOACTIVATE)


# ------------------------------------------------------------------ Regeln: wann zeigen?
def _exe(hwnd) -> str:
    try:
        pid = wintypes.DWORD()
        user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
        k = ctypes.windll.kernel32
        hp = k.OpenProcess(0x1000, False, pid.value)   # PROCESS_QUERY_LIMITED_INFORMATION
        if not hp:
            return ""
        buf = ctypes.create_unicode_buffer(520)
        n = wintypes.DWORD(520)
        ok = k.QueryFullProcessImageNameW(hp, 0, buf, ctypes.byref(n))
        k.CloseHandle(hp)
        return os.path.basename(buf.value).lower() if ok else ""
    except Exception:
        return ""


def _vollbild(hwnd) -> bool:
    if not hwnd or hwnd == Z.hwnd:
        return False
    cls = ctypes.create_unicode_buffer(64)
    user32.GetClassNameW(hwnd, cls, 64)
    if cls.value in ("Progman", "WorkerW", "Shell_TrayWnd"):
        return False
    r = wintypes.RECT()
    user32.GetWindowRect(hwnd, ctypes.byref(r))
    mon = user32.MonitorFromWindow(hwnd, 2)

    class MI(ctypes.Structure):
        _fields_ = [("cbSize", wintypes.DWORD), ("rcMonitor", wintypes.RECT), ("rcWork", wintypes.RECT), ("dwFlags", wintypes.DWORD)]
    mi = MI()
    mi.cbSize = ctypes.sizeof(MI)
    if not user32.GetMonitorInfoW(mon, ctypes.byref(mi)):
        return False
    m = mi.rcMonitor
    if not (r.left == m.left and r.top == m.top and r.right == m.right and r.bottom == m.bottom):
        return False   # maximierte Fenster ragen ein paar Pixel über den Rand – das ist kein Vollbild
    get = getattr(user32, "GetWindowLongPtrW", user32.GetWindowLongW)
    get.restype = ctypes.c_ssize_t
    st = get(hwnd, -16)   # GWL_STYLE
    return not (st & 0x00C00000)   # mit Titelleiste ist es kein Vollbild


def _liste(s) -> list:
    return [x.strip().lower().replace(".exe", "") for x in str(s or "").replace(";", ",").split(",") if x.strip()]


def soll_sichtbar() -> bool:
    c = Z.cfg
    if not c or not c.get("an", True) or not Z.will:
        return False
    fg = user32.GetForegroundWindow()
    exe = _exe(fg).replace(".exe", "") if fg and fg != Z.hwnd else ""
    if c.get("vollbild_aus", True) and _vollbild(fg):
        return False
    if c.get("deezer_vorne_aus", True) and "deezer" in exe:
        return False
    nie = _liste(c.get("nie_bei"))
    if exe and any(n in exe for n in nie):
        return False
    nur = _liste(c.get("nur_bei"))
    if nur and not (exe and any(n in exe for n in nur)):
        return False
    return True


def _waechter():
    while not Z.hwnd:
        Z.hwnd = _hwnd()
        time.sleep(0.1)
    stil()
    anwenden()
    form()
    zaehler = 0
    gleich, letzt = 0, None
    while True:
        try:
            roh = soll_sichtbar()
            gleich = gleich + 1 if roh == letzt else 1
            letzt = roh
            # Einblenden sofort, Ausblenden erst, wenn es ~1 s so bleibt (sonst flackert es bei jedem Fensterwechsel)
            v = roh if (roh or gleich >= 3 or Z.sichtbar is None) else Z.sichtbar
            if v != Z.sichtbar:
                Z.sichtbar = v
                user32.ShowWindow(Z.hwnd, SW_SHOWNOACTIVATE if v else SW_HIDE)
                if v:
                    anwenden()
                    form()
            zaehler += 1
            if v and zaehler % 10 == 0 and Z.cfg.get("vordergrund", True):   # Spiele drängeln sich gern davor
                user32.SetWindowPos(Z.hwnd, HWND_TOPMOST, 0, 0, 0, 0, SWP_NOACTIVATE | SWP_NOMOVE | SWP_NOSIZE)
        except Exception:
            pass
        time.sleep(0.4)


def _eltern_waechter(port: int, hk: str):
    """Ist Vector weg, geht das Overlay auch."""
    fehler = 0
    while True:
        time.sleep(3)
        try:
            rq = urllib.request.Request(f"http://127.0.0.1:{port}/api/musik", headers={"X-Jarvis-K": hk})
            urllib.request.urlopen(rq, timeout=3).read()
            fehler = 0
        except Exception:
            fehler += 1
            if fehler >= 3:
                os._exit(0)


def _verschoben(x, y, port, hk):
    """Mit der Maus verschoben: Ort wird 'frei' und gemerkt."""
    if Z.letzte_pos and abs(Z.letzte_pos[0] - x) < 3 and abs(Z.letzte_pos[1] - y) < 3:
        return   # das waren wir selbst
    Z.eigen_verschoben = time.time()

    def spaeter(t0):
        time.sleep(0.6)
        if Z.eigen_verschoben != t0:
            return
        r = wintypes.RECT()
        user32.GetWindowRect(Z.hwnd, ctypes.byref(r))
        Z.letzte_pos = (r.left, r.top)
        Z.cfg.update(ort="frei", x=r.left, y=r.top)
        try:
            data = json.dumps({"cfg": {"ort": "frei", "x": r.left, "y": r.top}}).encode()
            rq = urllib.request.Request(f"http://127.0.0.1:{port}/api/musik_cfg", data=data, method="POST",
                                        headers={"X-Jarvis-K": hk, "Content-Type": "application/json"})
            urllib.request.urlopen(rq, timeout=3).read()
        except Exception:
            pass
    threading.Thread(target=spaeter, args=(Z.eigen_verschoben,), daemon=True).start()


def main():
    try:
        ctypes.windll.shcore.SetProcessDpiAwareness(2)
    except Exception:
        pass
    a = sys.argv[sys.argv.index("--musik") + 1:]
    port = int(a[0])
    hk = os.environ.get("JARVIS_HK", "")
    try:
        rq = urllib.request.Request(f"http://127.0.0.1:{port}/api/musik_cfg", headers={"X-Jarvis-K": hk})
        Z.cfg = json.loads(urllib.request.urlopen(rq, timeout=4).read()).get("cfg") or {}
    except Exception:
        Z.cfg = {}
    import urllib.parse
    import webview
    url = f"http://127.0.0.1:{port}/musik_mini.html?" + urllib.parse.urlencode({"hk": hk})
    kw = dict(js_api=Api(), width=360, height=64, min_size=(20, 20), frameless=True, easy_drag=False, on_top=True, resizable=False,
              hidden=True, background_color="#04130e", text_select=False, focus=False)
    win = None
    for weg in ([], ["focus"], ["focus", "text_select"], ["focus", "text_select", "min_size"]):
        try:
            win = webview.create_window(TITLE, url, **{k: v for k, v in kw.items() if k not in weg})
            break
        except TypeError:
            continue
    try:
        win.events.moved += lambda x, y: _verschoben(int(x), int(y), port, hk)
    except Exception:
        pass
    threading.Thread(target=_waechter, daemon=True).start()
    threading.Thread(target=_eltern_waechter, args=(port, hk), daemon=True).start()
    base = os.path.dirname(sys.executable) if getattr(sys, "frozen", False) else os.path.dirname(os.path.abspath(__file__))
    webview.start(gui="edgechromium", private_mode=False, storage_path=os.path.join(base, "musik_fenster"))

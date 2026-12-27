"""
Dein Musik-Overlay als echtes Windows-Fenster.   PC-Assistent.exe --musik <port>

Neu gebaut (ohne Webseite): Das Overlay wird mit Pillow gezeichnet (pc_musikbild.py) und als Bild mit
echter Durchsichtigkeit auf den Bildschirm gelegt (UpdateLayeredWindow, Alpha pro Pixel). Dadurch:
- keine schwarzen Kästen, glatte runde Kanten, "Ohne Hintergrund" ist wirklich nur Schrift
- pixelgenau in jeder Windows-Skalierung (125 %, 150 % …)
- klaut nie den Fokus (WS_EX_NOACTIVATE) und bleibt zuverlässig vorne (TOPMOST)

Daten holt es sich vom HUD-Server in Vector (/api/musik, /api/musik_cover, /api/musik_cfg).
Maus: drüber = Knöpfe (je nach Einstellung), Klick auf Knopf = steuern, sonst ziehen = verschieben (Ort wird "frei").
"""

import base64
import ctypes
import io
import json
import os
import sys
import threading
import time
import urllib.request
from ctypes import wintypes as wt

TITLE = "Vector Musik"
KLASSE = "VectorMusikOverlay"

# ------------------------------------------------------------------ Win32-Grundlagen
user32 = ctypes.WinDLL("user32", use_last_error=True)
gdi32 = ctypes.WinDLL("gdi32")
kernel32 = ctypes.WinDLL("kernel32")

LRESULT = ctypes.c_ssize_t
WNDPROC = ctypes.WINFUNCTYPE(LRESULT, wt.HWND, wt.UINT, wt.WPARAM, wt.LPARAM)

WS_POPUP = 0x80000000
WS_EX_LAYERED, WS_EX_TRANSPARENT, WS_EX_TOOLWINDOW, WS_EX_TOPMOST, WS_EX_NOACTIVATE = 0x80000, 0x20, 0x80, 0x8, 0x08000000
WM_DESTROY, WM_TIMER, WM_MOUSEMOVE, WM_LBUTTONDOWN, WM_LBUTTONUP = 0x2, 0x113, 0x200, 0x201, 0x202
WM_MOUSELEAVE, WM_MOUSEACTIVATE, WM_SETCURSOR, WM_NCLBUTTONDOWN = 0x2A3, 0x21, 0x20, 0xA1
WM_ENTERSIZEMOVE, WM_EXITSIZEMOVE = 0x231, 0x232
HTCAPTION, MA_NOACTIVATE = 2, 3
SW_HIDE, SW_SHOWNOACTIVATE = 0, 4
HWND_TOPMOST, HWND_NOTOPMOST = -1, -2
SWP_NOMOVE, SWP_NOSIZE, SWP_NOACTIVATE = 0x2, 0x1, 0x10
ULW_ALPHA, AC_SRC_OVER, AC_SRC_ALPHA = 2, 0, 1
GWL_EXSTYLE, GWL_STYLE = -20, -16
TME_LEAVE = 2
IDC_ARROW, IDC_HAND = 32512, 32649


class WNDCLASSEXW(ctypes.Structure):
    _fields_ = [("cbSize", wt.UINT), ("style", wt.UINT), ("lpfnWndProc", WNDPROC), ("cbClsExtra", ctypes.c_int),
                ("cbWndExtra", ctypes.c_int), ("hInstance", wt.HINSTANCE), ("hIcon", wt.HICON), ("hCursor", wt.HANDLE),
                ("hbrBackground", wt.HBRUSH), ("lpszMenuName", wt.LPCWSTR), ("lpszClassName", wt.LPCWSTR), ("hIconSm", wt.HICON)]


class BLENDFUNCTION(ctypes.Structure):
    _fields_ = [("BlendOp", ctypes.c_ubyte), ("BlendFlags", ctypes.c_ubyte),
                ("SourceConstantAlpha", ctypes.c_ubyte), ("AlphaFormat", ctypes.c_ubyte)]


class BITMAPINFOHEADER(ctypes.Structure):
    _fields_ = [("biSize", wt.DWORD), ("biWidth", wt.LONG), ("biHeight", wt.LONG), ("biPlanes", wt.WORD),
                ("biBitCount", wt.WORD), ("biCompression", wt.DWORD), ("biSizeImage", wt.DWORD),
                ("biXPelsPerMeter", wt.LONG), ("biYPelsPerMeter", wt.LONG), ("biClrUsed", wt.DWORD), ("biClrImportant", wt.DWORD)]


class BITMAPINFO(ctypes.Structure):
    _fields_ = [("bmiHeader", BITMAPINFOHEADER), ("bmiColors", wt.DWORD * 3)]


class TRACKMOUSEEVENT(ctypes.Structure):
    _fields_ = [("cbSize", wt.DWORD), ("dwFlags", wt.DWORD), ("hwndTrack", wt.HWND), ("dwHoverTime", wt.DWORD)]


class MONITORINFO(ctypes.Structure):
    _fields_ = [("cbSize", wt.DWORD), ("rcMonitor", wt.RECT), ("rcWork", wt.RECT), ("dwFlags", wt.DWORD)]


def _proto(dll, name, res, *args):
    f = getattr(dll, name)
    f.restype = res
    f.argtypes = list(args)
    return f


RegisterClassExW = _proto(user32, "RegisterClassExW", wt.ATOM, ctypes.POINTER(WNDCLASSEXW))
CreateWindowExW = _proto(user32, "CreateWindowExW", wt.HWND, wt.DWORD, wt.LPCWSTR, wt.LPCWSTR, wt.DWORD, ctypes.c_int,
                         ctypes.c_int, ctypes.c_int, ctypes.c_int, wt.HWND, wt.HMENU, wt.HINSTANCE, wt.LPVOID)
DefWindowProcW = _proto(user32, "DefWindowProcW", LRESULT, wt.HWND, wt.UINT, wt.WPARAM, wt.LPARAM)
GetMessageW = _proto(user32, "GetMessageW", wt.BOOL, ctypes.POINTER(wt.MSG), wt.HWND, wt.UINT, wt.UINT)
TranslateMessage = _proto(user32, "TranslateMessage", wt.BOOL, ctypes.POINTER(wt.MSG))
DispatchMessageW = _proto(user32, "DispatchMessageW", LRESULT, ctypes.POINTER(wt.MSG))
PostQuitMessage = _proto(user32, "PostQuitMessage", None, ctypes.c_int)
SetTimer = _proto(user32, "SetTimer", ctypes.c_size_t, wt.HWND, ctypes.c_size_t, wt.UINT, ctypes.c_void_p)
ShowWindow = _proto(user32, "ShowWindow", wt.BOOL, wt.HWND, ctypes.c_int)
SetWindowPos = _proto(user32, "SetWindowPos", wt.BOOL, wt.HWND, wt.HWND, ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int, wt.UINT)
GetWindowRect = _proto(user32, "GetWindowRect", wt.BOOL, wt.HWND, ctypes.POINTER(wt.RECT))
UpdateLayeredWindow = _proto(user32, "UpdateLayeredWindow", wt.BOOL, wt.HWND, wt.HDC, ctypes.POINTER(wt.POINT),
                             ctypes.POINTER(wt.SIZE), wt.HDC, ctypes.POINTER(wt.POINT), wt.COLORREF,
                             ctypes.POINTER(BLENDFUNCTION), wt.DWORD)
GetDC = _proto(user32, "GetDC", wt.HDC, wt.HWND)
CreateCompatibleDC = _proto(gdi32, "CreateCompatibleDC", wt.HDC, wt.HDC)
CreateDIBSection = _proto(gdi32, "CreateDIBSection", wt.HBITMAP, wt.HDC, ctypes.POINTER(BITMAPINFO), wt.UINT,
                          ctypes.POINTER(ctypes.c_void_p), wt.HANDLE, wt.DWORD)
SelectObject = _proto(gdi32, "SelectObject", wt.HGDIOBJ, wt.HDC, wt.HGDIOBJ)
DeleteObject = _proto(gdi32, "DeleteObject", wt.BOOL, wt.HGDIOBJ)
ReleaseCapture = _proto(user32, "ReleaseCapture", wt.BOOL)
SendMessageW = _proto(user32, "SendMessageW", LRESULT, wt.HWND, wt.UINT, wt.WPARAM, wt.LPARAM)
TrackMouseEvent = _proto(user32, "TrackMouseEvent", wt.BOOL, ctypes.POINTER(TRACKMOUSEEVENT))
LoadCursorW = _proto(user32, "LoadCursorW", wt.HANDLE, wt.HINSTANCE, ctypes.c_void_p)
SetCursor = _proto(user32, "SetCursor", wt.HANDLE, wt.HANDLE)
GetForegroundWindow = _proto(user32, "GetForegroundWindow", wt.HWND)
GetClassNameW = _proto(user32, "GetClassNameW", ctypes.c_int, wt.HWND, wt.LPWSTR, ctypes.c_int)
GetWindowThreadProcessId = _proto(user32, "GetWindowThreadProcessId", wt.DWORD, wt.HWND, ctypes.POINTER(wt.DWORD))
MonitorFromWindow = _proto(user32, "MonitorFromWindow", wt.HMONITOR, wt.HWND, wt.DWORD)
MonitorFromPoint = _proto(user32, "MonitorFromPoint", wt.HMONITOR, wt.POINT, wt.DWORD)
GetMonitorInfoW = _proto(user32, "GetMonitorInfoW", wt.BOOL, wt.HMONITOR, ctypes.POINTER(MONITORINFO))
GetModuleHandleW = _proto(kernel32, "GetModuleHandleW", wt.HMODULE, wt.LPCWSTR)
OpenProcess = _proto(kernel32, "OpenProcess", wt.HANDLE, wt.DWORD, wt.BOOL, wt.DWORD)
CloseHandle = _proto(kernel32, "CloseHandle", wt.BOOL, wt.HANDLE)
QueryFullProcessImageNameW = _proto(kernel32, "QueryFullProcessImageNameW", wt.BOOL, wt.HANDLE, wt.DWORD, wt.LPWSTR, ctypes.POINTER(wt.DWORD))
_GetLong = _proto(user32, "GetWindowLongPtrW", ctypes.c_ssize_t, wt.HWND, ctypes.c_int)
_SetLong = _proto(user32, "SetWindowLongPtrW", ctypes.c_ssize_t, wt.HWND, ctypes.c_int, ctypes.c_ssize_t)
try:
    GetDpiForWindow = _proto(user32, "GetDpiForWindow", wt.UINT, wt.HWND)
except AttributeError:
    GetDpiForWindow = None


# ------------------------------------------------------------------ Zustand
class Z:
    port = 0
    hk = ""
    cfg = {}
    st = {"leer": True}
    st_t = time.time()          # wann der Stand ankam (für die Zeit dazwischen)
    cover = None                # PIL-Bild
    cover_key = None
    hwnd = None
    hover = False
    hover_knopf = None
    knoepfe = {}
    gedrueckt = None
    zieht = False
    alpha = 0.0                 # 0..1 (Einblenden)
    sichtbar = False
    regeln_ok = True            # Vollbild / Programme
    wechsel_bis = 0.0
    pause_seit = 0.0
    leer_seit = 0.0
    letzter_titel = None
    war_spielt = None
    winkel = 0.0
    letzt_t = time.time()
    neu_t = 0.0                 # wann der Song gewechselt hat
    neu_key = None
    klick = None                # (Knopf, Zeit)
    rein_t = 0.0                # wann es eingeblendet wurde (für das Reinhüpfen)
    pos = None
    tick = 0
    tracking = False
    maler = None


# ------------------------------------------------------------------ Verbindung zu Vector
def _http(name, data=None, timeout=3):
    url = f"http://127.0.0.1:{Z.port}/api/{name}"
    h = {"X-Jarvis-K": Z.hk}
    if data is not None:
        h["Content-Type"] = "application/json"
        rq = urllib.request.Request(url, data=json.dumps(data).encode(), method="POST", headers=h)
    else:
        rq = urllib.request.Request(url, headers=h)
    return json.loads(urllib.request.urlopen(rq, timeout=timeout).read() or b"null")


def _cover_laden(src):
    from PIL import Image
    if not src:
        return None
    try:
        b = base64.b64decode(src.split(",", 1)[1])
        im = Image.open(io.BytesIO(b))
        im.load()
        im = im.convert("RGBA")
        if max(im.size) > 420:
            im.thumbnail((420, 420), Image.LANCZOS)
        return im
    except Exception:
        return None


def _daten_schleife():
    fehler = 0
    n = 0
    cover_n = None
    while True:
        try:
            st = _http("musik") or {"leer": True}
            fehler = 0
            Z.st, Z.st_t = st, time.time()
            if n % 2 == 0:
                c = (_http("musik_cfg") or {}).get("cfg")
                if c and c != Z.cfg and not Z.zieht:
                    Z.cfg = c
            kurz = _http("musik_cover?kurz=1") or {}
            if (kurz.get("key"), kurz.get("n")) != (Z.cover_key, cover_n):
                voll = _http("musik_cover", timeout=8) or {}
                im = _cover_laden(voll.get("src"))
                if im is not None:
                    im.info["vkey"] = f"{voll.get('key')}|{len(voll.get('src') or '')}"
                Z.cover, Z.cover_key, cover_n = im, voll.get("key"), len(voll.get("src") or "")
        except Exception:
            fehler += 1
            if fehler >= 8:      # Vector ist weg -> Overlay auch
                os._exit(0)
        n += 1
        time.sleep(0.45)


def _sicher(f):
    try:
        f()
    except Exception:
        pass


def _steuern(was):
    threading.Thread(target=lambda: _sicher(lambda: _http("musik_ctl", {"was": was})), daemon=True).start()


def _ort_merken(x, y):
    Z.cfg = {**Z.cfg, "ort": "frei", "x": int(x), "y": int(y)}
    threading.Thread(target=lambda: _sicher(lambda: _http("musik_cfg", {"cfg": {"ort": "frei", "x": int(x), "y": int(y)}})),
                     daemon=True).start()


# ------------------------------------------------------------------ Regeln: wann zeigen?
def _exe(hwnd) -> str:
    try:
        pid = wt.DWORD()
        GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
        hp = OpenProcess(0x1000, False, pid.value)
        if not hp:
            return ""
        buf = ctypes.create_unicode_buffer(520)
        n = wt.DWORD(520)
        ok = QueryFullProcessImageNameW(hp, 0, buf, ctypes.byref(n))
        CloseHandle(hp)
        return os.path.basename(buf.value).lower().replace(".exe", "") if ok else ""
    except Exception:
        return ""


def _vollbild(hwnd) -> bool:
    """Nur echtes Vollbild (Spiel/Video): genau so groß wie der Bildschirm und ohne Titelleiste."""
    if not hwnd or hwnd == Z.hwnd:
        return False
    cls = ctypes.create_unicode_buffer(64)
    GetClassNameW(hwnd, cls, 64)
    if cls.value in ("Progman", "WorkerW", "Shell_TrayWnd", "Shell_SecondaryTrayWnd"):
        return False
    r = wt.RECT()
    GetWindowRect(hwnd, ctypes.byref(r))
    mi = MONITORINFO()
    mi.cbSize = ctypes.sizeof(MONITORINFO)
    if not GetMonitorInfoW(MonitorFromWindow(hwnd, 2), ctypes.byref(mi)):
        return False
    m = mi.rcMonitor
    if (r.left, r.top, r.right, r.bottom) != (m.left, m.top, m.right, m.bottom):
        return False
    return not (_GetLong(hwnd, GWL_STYLE) & 0x00C00000)


def _liste(s):
    return [x.strip().lower().replace(".exe", "") for x in str(s or "").replace(";", ",").split(",") if x.strip()]


def _regeln():
    c = Z.cfg
    fg = GetForegroundWindow()
    if not fg or fg == Z.hwnd:
        return True
    if c.get("vollbild_aus", True) and _vollbild(fg):
        return False
    exe = _exe(fg)
    if c.get("deezer_vorne_aus", True) and "deezer" in exe:
        return False
    if exe and any(n in exe for n in _liste(c.get("nie_bei"))):
        return False
    nur = _liste(c.get("nur_bei"))
    if nur and not (exe and any(n in exe for n in nur)):
        return False
    return True


def _will():
    """Will das Overlay gerade gezeigt werden? (Einstellung 'Wann es da ist')"""
    c, st, jetzt = Z.cfg, Z.st, time.time()
    if not c.get("an", True) or st.get("ok") is False:
        return False
    if Z.hover or Z.zieht:
        return True
    if st.get("leer"):
        if not Z.leer_seit:
            Z.leer_seit = jetzt
        if jetzt - Z.leer_seit > 3:
            return False
    else:
        Z.leer_seit = 0
    titel, spielt = st.get("titel"), bool(st.get("spielt"))
    if not st.get("leer") and (titel != Z.letzter_titel or spielt != Z.war_spielt):
        Z.wechsel_bis = jetzt + float(c.get("wechsel_sek", 6) or 6)
        Z.letzter_titel = titel
    if Z.war_spielt and not spielt:
        Z.pause_seit = jetzt
    if spielt:
        Z.pause_seit = 0
    Z.war_spielt = spielt
    z = c.get("zeigen", "immer")
    if z == "wechsel":
        return jetzt < Z.wechsel_bis
    if z == "spielt" and not spielt:
        return False
    p = float(c.get("pause_ausblenden_sek", 0) or 0)
    if not spielt and p > 0 and Z.pause_seit and jetzt - Z.pause_seit > p:
        return False
    return True


# ------------------------------------------------------------------ Zeichnen & auf den Bildschirm
def _arbeitsflaeche(x=None, y=None):
    mi = MONITORINFO()
    mi.cbSize = ctypes.sizeof(MONITORINFO)
    mon = MonitorFromPoint(wt.POINT(int(x), int(y)), 2) if x is not None else MonitorFromPoint(wt.POINT(0, 0), 1)
    GetMonitorInfoW(mon, ctypes.byref(mi))
    w = mi.rcWork
    return w.left, w.top, w.right, w.bottom


def _ort(W, H, k):
    c = Z.cfg
    ort = c.get("ort", "oben-mitte")
    if ort == "frei" and c.get("x") is not None and c.get("y") is not None:
        l, t, r, b = _arbeitsflaeche(c["x"] + W / 2, c["y"] + H / 2)
        return max(l, min(r - W, int(c["x"]))), max(t, min(b - H, int(c["y"])))
    l, t, r, b = _arbeitsflaeche()
    a = int((c.get("abstand", 10) or 0) * k)
    senk, waag = (ort.split("-") + ["mitte"])[:2] if ort != "frei" else ("oben", "mitte")
    x = l + a if waag == "links" else r - W - a if waag == "rechts" else l + (r - l - W) // 2
    y = t + a if senk == "oben" else b - H - a
    return int(x), int(y)


_dc = {"screen": None, "mem": None}


def _aufsetzen(im, alpha):
    import numpy as np
    W, H = im.size
    a = np.asarray(im, dtype=np.uint8)
    al = a[..., 3:4].astype(np.uint16)
    pre = (a[..., :3].astype(np.uint16) * al // 255).astype(np.uint8)   # Windows will vormultipliziertes Alpha
    bgra = np.empty((H, W, 4), dtype=np.uint8)
    bgra[..., 0], bgra[..., 1], bgra[..., 2], bgra[..., 3] = pre[..., 2], pre[..., 1], pre[..., 0], a[..., 3]
    bgra = np.ascontiguousarray(bgra)
    if _dc["screen"] is None:
        _dc["screen"] = GetDC(None)
        _dc["mem"] = CreateCompatibleDC(_dc["screen"])
    bmi = BITMAPINFO()
    bmi.bmiHeader.biSize = ctypes.sizeof(BITMAPINFOHEADER)
    bmi.bmiHeader.biWidth, bmi.bmiHeader.biHeight = W, -H
    bmi.bmiHeader.biPlanes, bmi.bmiHeader.biBitCount = 1, 32
    bits = ctypes.c_void_p()
    hbmp = CreateDIBSection(_dc["mem"], ctypes.byref(bmi), 0, ctypes.byref(bits), None, 0)
    if not hbmp or not bits.value:
        return
    ctypes.memmove(bits, bgra.ctypes.data, W * H * 4)
    alt = SelectObject(_dc["mem"], hbmp)
    blend = BLENDFUNCTION(AC_SRC_OVER, 0, max(0, min(255, int(alpha))), AC_SRC_ALPHA)
    if Z.zieht:
        ziel = None      # beim Ziehen bestimmt Windows den Ort
    else:
        x, y = _ort(W, H, _k())
        Z.pos = (x, y)
        ziel = wt.POINT(x, y + _huepf(y, H))
    UpdateLayeredWindow(Z.hwnd, _dc["screen"], ctypes.byref(ziel) if ziel else None, ctypes.byref(wt.SIZE(W, H)),
                        _dc["mem"], ctypes.byref(wt.POINT(0, 0)), 0, ctypes.byref(blend), ULW_ALPHA)
    SelectObject(_dc["mem"], alt)
    DeleteObject(hbmp)


def _huepf(y, H) -> int:
    """Beim Einblenden federt das Overlay vom Bildschirmrand rein (0 = steht)."""
    q = (time.time() - Z.rein_t) / .5
    if q >= 1 or not Z.cfg.get("spielereien", True):
        return 0
    e = 1 + 2.7 * (q - 1) ** 3 + 1.7 * (q - 1) ** 2       # läuft kurz übers Ziel hinaus
    l, t, r, b = _arbeitsflaeche()
    oben = y + H / 2 < (t + b) / 2
    return int((1 - e) * H * .7) * (-1 if oben else 1)


def _k():
    try:
        if GetDpiForWindow and Z.hwnd:
            d = GetDpiForWindow(Z.hwnd)
            if d:
                return d / 96.0
    except Exception:
        pass
    return 1.0


def _stand_jetzt():
    st = dict(Z.st)
    if st.get("spielt") and not st.get("leer"):
        st["pos"] = min(float(st.get("dauer") or 0) or 1e9, float(st.get("pos") or 0) + (time.time() - Z.st_t))
    return st


def _exstil():
    klick = bool(Z.cfg.get("durchklickbar"))
    st = _GetLong(Z.hwnd, GWL_EXSTYLE)
    neu = (st | WS_EX_TRANSPARENT) if klick else (st & ~WS_EX_TRANSPARENT)
    if neu != st:
        _SetLong(Z.hwnd, GWL_EXSTYLE, neu)


def _vorne():
    SetWindowPos(Z.hwnd, HWND_TOPMOST if Z.cfg.get("vordergrund", True) else HWND_NOTOPMOST, 0, 0, 0, 0,
                 SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE)


def _takt():
    """Alle 40 ms: Regeln prüfen, ein-/ausblenden, neu zeichnen."""
    Z.tick += 1
    jetzt = time.time()
    dt, Z.letzt_t = min(0.2, jetzt - Z.letzt_t), jetzt
    if Z.tick % 10 == 1:
        Z.regeln_ok = _regeln() or Z.hover or Z.zieht
        _exstil()
        if Z.sichtbar:
            _vorne()     # Spiele drängeln sich gern davor
    soll = _will() and Z.regeln_ok
    ziel = 1.0 if soll else 0.0
    if Z.alpha != ziel:
        Z.alpha = min(1.0, Z.alpha + dt * 5) if ziel > Z.alpha else max(0.0, Z.alpha - dt * 3.5)
    if Z.alpha <= 0.001:
        if Z.sichtbar:
            ShowWindow(Z.hwnd, SW_HIDE)
            Z.sichtbar = False
        return
    st = _stand_jetzt()
    spielt = bool(st.get("spielt")) and not st.get("leer")
    if not Z.sichtbar:
        Z.rein_t = jetzt
    key = None if st.get("leer") else (st.get("titel"), st.get("kuenstler"))
    if key and key != Z.neu_key:
        if Z.neu_key is not None:
            Z.neu_t = jetzt
        Z.neu_key = key
    klick = (Z.klick[0], jetzt - Z.klick[1]) if Z.klick else None
    if spielt:
        Z.winkel = (Z.winkel + dt * 360 / 14) % 360
    # ohne Bewegung reicht ein seltenes Neuzeichnen
    bewegt = spielt or Z.hover or Z.alpha < 1 or not Z.sichtbar or Z.zieht or jetzt - Z.neu_t < .8 or jetzt - Z.rein_t < .7
    if not bewegt and Z.tick % 6:
        return
    try:
        im, kn = Z.maler.bild(Z.cfg, st, Z.cover, k=_k(), t=jetzt, hover=Z.hover, hover_knopf=Z.hover_knopf, winkel=Z.winkel,
                             neu=jetzt - Z.neu_t, klick=klick)
    except Exception as e:
        print(f"Overlay zeichnen: {e}")
        return
    Z.knoepfe = kn
    deck = max(30, min(100, int(Z.cfg.get("deckkraft", 100) or 100))) / 100
    _aufsetzen(im, 255 * deck * Z.alpha)
    if not Z.sichtbar:
        ShowWindow(Z.hwnd, SW_SHOWNOACTIVATE)
        _vorne()
        Z.sichtbar = True


def _treffer(x, y):
    for name, (x0, y0, x1, y1) in (Z.knoepfe or {}).items():
        if x0 <= x <= x1 and y0 <= y <= y1:
            return name
    return None


def _xy(lp):
    return ctypes.c_short(lp & 0xFFFF).value, ctypes.c_short((lp >> 16) & 0xFFFF).value


@WNDPROC
def _wndproc(hwnd, msg, wp, lp):
    try:
        if msg == WM_TIMER:
            _takt()
            return 0
        if msg == WM_MOUSEACTIVATE:
            return MA_NOACTIVATE
        if msg == WM_MOUSEMOVE:
            x, y = _xy(lp)
            Z.hover = True
            Z.hover_knopf = _treffer(x, y)
            if not Z.tracking:
                tme = TRACKMOUSEEVENT(ctypes.sizeof(TRACKMOUSEEVENT), TME_LEAVE, hwnd, 0)
                TrackMouseEvent(ctypes.byref(tme))
                Z.tracking = True
            return 0
        if msg == WM_MOUSELEAVE:
            Z.hover, Z.hover_knopf, Z.tracking = False, None, False
            return 0
        if msg == WM_SETCURSOR:
            SetCursor(LoadCursorW(None, ctypes.c_void_p(IDC_HAND if Z.hover_knopf else IDC_ARROW)))
            return 1
        if msg == WM_LBUTTONDOWN:
            x, y = _xy(lp)
            k = _treffer(x, y)
            if k:
                Z.gedrueckt = k
            else:
                Z.gedrueckt = None
                ReleaseCapture()
                SendMessageW(hwnd, WM_NCLBUTTONDOWN, HTCAPTION, 0)   # Windows zieht das Fenster
            return 0
        if msg == WM_LBUTTONUP:
            x, y = _xy(lp)
            k = _treffer(x, y)
            if k and k == Z.gedrueckt:
                _steuern(k)
                Z.klick = (k, time.time())
                if k == "play":   # gleich umschalten, nicht auf Vector warten
                    Z.st = {**Z.st, "spielt": not Z.st.get("spielt")}
            Z.gedrueckt = None
            return 0
        if msg == WM_ENTERSIZEMOVE:
            Z.zieht = True
            return 0
        if msg == WM_EXITSIZEMOVE:
            Z.zieht = False
            r = wt.RECT()
            GetWindowRect(hwnd, ctypes.byref(r))
            if Z.pos is None or abs(r.left - Z.pos[0]) > 2 or abs(r.top - Z.pos[1]) > 2:
                _ort_merken(r.left, r.top)
            return 0
        if msg == WM_DESTROY:
            PostQuitMessage(0)
            return 0
    except Exception as e:
        print(f"Overlay: {e}")
    return DefWindowProcW(hwnd, msg, wp, lp)


def main():
    try:
        user32.SetProcessDpiAwarenessContext(ctypes.c_void_p(-4))   # pro Monitor (v2)
    except Exception:
        try:
            ctypes.windll.shcore.SetProcessDpiAwareness(2)
        except Exception:
            pass
    a = sys.argv[sys.argv.index("--musik") + 1:]
    Z.port = int(a[0])
    Z.hk = os.environ.get("JARVIS_HK", "")
    try:
        Z.cfg = (_http("musik_cfg", timeout=4) or {}).get("cfg") or {}
    except Exception:
        Z.cfg = {}
    import pc_musikbild
    Z.maler = pc_musikbild.Maler()

    hinst = GetModuleHandleW(None)
    wc = WNDCLASSEXW()
    wc.cbSize = ctypes.sizeof(WNDCLASSEXW)
    wc.lpfnWndProc = _wndproc
    wc.hInstance = hinst
    wc.hCursor = LoadCursorW(None, ctypes.c_void_p(IDC_ARROW))
    wc.lpszClassName = KLASSE
    RegisterClassExW(ctypes.byref(wc))
    Z.hwnd = CreateWindowExW(WS_EX_LAYERED | WS_EX_TOOLWINDOW | WS_EX_TOPMOST | WS_EX_NOACTIVATE, KLASSE, TITLE,
                             WS_POPUP, 0, 0, 10, 10, None, None, hinst, None)
    if not Z.hwnd:
        print(f"Musik-Overlay: Fenster ging nicht ({ctypes.get_last_error()})")
        return
    threading.Thread(target=_daten_schleife, daemon=True).start()
    SetTimer(Z.hwnd, 1, 40, None)
    msg = wt.MSG()
    while GetMessageW(ctypes.byref(msg), None, 0, 0) > 0:
        TranslateMessage(ctypes.byref(msg))
        DispatchMessageW(ctypes.byref(msg))

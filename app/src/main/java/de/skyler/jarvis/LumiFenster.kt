package de.skyler.jarvis

import android.annotation.SuppressLint
import android.content.Context
import android.graphics.Color
import android.graphics.PixelFormat
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.webkit.WebViewClient
import org.json.JSONObject
import kotlin.math.abs

/**
 * Lumi über anderen Apps: klein, sitzt auf der Leiste unten. Nur solange ihr redet, danach verschwindet sie sofort.
 * Antippen = sie reagiert, ziehen = verschieben, zur Seite hinaus = für dieses Gespräch weg.
 * Ihre Beine hängen über der Leiste: Berührungen dort gehen an die Leiste weiter.
 */
class LumiFenster(private val ctx: Context, private val panel: Panel) {
    private val wm = ctx.getSystemService(Context.WINDOW_SERVICE) as WindowManager
    private val main = Handler(Looper.getMainLooper())
    private val dp = ctx.resources.displayMetrics.density
    private val prefs = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    private var web: WebView? = null
    private var lp: WindowManager.LayoutParams? = null
    private var bereit = false
    private var da = false
    private var weg = false          // zur Seite geschoben: bis zum Ende dieses Gesprächs
    private var kaputt = false
    private var zustand = "listening"
    private val beine = (dp * 58).toInt()
    private val aufraeumen = Runnable { zerstoeren() }
    private val verstecken = Runnable { if (!da) web?.visibility = View.GONE }

    fun an() = prefs.getBoolean("lumi_apps", false)

    private fun js(code: String) { if (bereit) web?.evaluateJavascript("window.JL && JL.$code", null) }

    @SuppressLint("SetJavaScriptEnabled", "ClickableViewAccessibility")
    private fun bauen() {
        if (web != null) return
        val w = WebView(ctx)
        w.setBackgroundColor(Color.TRANSPARENT)
        w.isVerticalScrollBarEnabled = false; w.isHorizontalScrollBarEnabled = false
        w.overScrollMode = View.OVER_SCROLL_NEVER
        w.settings.javaScriptEnabled = true
        w.settings.domStorageEnabled = true
        w.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: android.webkit.WebResourceRequest) = true   // nur die eigene Seite
            override fun onRenderProcessGone(view: WebView, detail: android.webkit.RenderProcessGoneDetail): Boolean { kaputt = true; zerstoeren(); return true }
        }
        w.addJavascriptInterface(Bruecke(), "Fenster")
        val p = WindowManager.LayoutParams((dp * 150).toInt(), (dp * 236).toInt(),
            if (Build.VERSION.SDK_INT >= 26) WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY else @Suppress("DEPRECATION") WindowManager.LayoutParams.TYPE_PHONE,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS or WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED,
            PixelFormat.TRANSLUCENT)
        p.gravity = Gravity.BOTTOM or Gravity.END
        p.x = (dp * 14).toInt(); p.y = sitz()
        w.setOnTouchListener(Finger())
        try { wm.addView(w, p); web = w; lp = p } catch (_: Exception) { return }
        w.loadUrl("file:///android_asset/panel/lumi.html")
    }

    /** Unterkante des Fensters: Leiste (24 dp über dem Rand) plus ihre Höhe, minus die Beine */
    private fun sitz() = ((dp * 24).toInt() + panel.hoehe() - beine).coerceAtLeast(0)

    /** Die Leiste ist gewachsen oder geschrumpft: mitgehen. */
    fun leiste() = main.post { val p = lp ?: return@post; if (!da || verschoben) return@post; val y = sitz(); if (abs(p.y - y) > 2) { p.y = y; stell() } }
    private fun stell() { val w = web ?: return; try { wm.updateViewLayout(w, lp) } catch (_: Exception) {} }

    fun zustand(st: String, darf: Boolean) = main.post {
        val redet = darf && st in listOf("listening", "thinking", "speaking", "connecting")
        zustand = st
        if (!redet) { weg = false; aus(); return@post }
        if (weg || kaputt || !an()) return@post
        main.removeCallbacks(aufraeumen); main.removeCallbacks(verstecken)
        bauen()
        if (!da) { da = true; verschoben = false; lp?.let { it.x = (dp * 14).toInt(); it.y = sitz(); stell() }; web?.visibility = View.VISIBLE; web?.onResume(); js("da(true)") }
        js("zustand(${JSONObject.quote(st)})")
    }

    fun pegel(v: Float) { if (da) main.post { js("pegel($v)") } }

    private fun aus() {
        if (web == null || !da) return
        da = false; js("da(false)")
        main.postDelayed(verstecken, 700)
        main.postDelayed(aufraeumen, 120_000L)   // redet ihr gleich weiter, ist sie sofort wieder da
    }

    fun zerstoeren() { main.post { main.removeCallbacks(aufraeumen); main.removeCallbacks(verstecken); web?.let { try { wm.removeView(it) } catch (_: Exception) {}; try { it.destroy() } catch (_: Exception) {} }; web = null; lp = null; bereit = false; da = false } }

    private var verschoben = false
    private inner class Finger : View.OnTouchListener {
        private var x0 = 0f; private var y0 = 0f; private var px = 0; private var py = 0; private var zieht = false; private var durch = false
        @SuppressLint("ClickableViewAccessibility")
        override fun onTouch(v: View, e: MotionEvent): Boolean {
            val p = lp ?: return true
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> {
                    durch = !verschoben && e.y > v.height - beine; if (durch) { panel.tippe(e); return true }
                    x0 = e.rawX; y0 = e.rawY; px = p.x; py = p.y; zieht = false
                }
                MotionEvent.ACTION_MOVE -> {
                    if (durch) { panel.tippe(e); return true }
                    val dx = e.rawX - x0; val dy = e.rawY - y0
                    if (!zieht && abs(dx) + abs(dy) > dp * 10) zieht = true
                    if (zieht) { verschoben = true; p.x = (px - dx).toInt(); p.y = (py - dy).toInt(); stell() }
                }
                MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
                    if (durch) { panel.tippe(e); return true }
                    if (!zieht) { if (e.actionMasked == MotionEvent.ACTION_UP) js("tipp()"); return true }
                    val breit = ctx.resources.displayMetrics.widthPixels; val mitte = breit - p.x - p.width / 2
                    if (mitte < p.width * 0.3f || mitte > breit - p.width * 0.3f) { weg = true; aus() }
                    else p.y = p.y.coerceIn(0, (ctx.resources.displayMetrics.heightPixels - p.height).coerceAtLeast(0)).also { p.y = it; stell() }
                }
            }
            return true
        }
    }

    inner class Bruecke {
        @JavascriptInterface fun fertig() { main.post { bereit = true; if (da) { js("da(true)"); js("zustand(${JSONObject.quote(zustand)})") } } }
        @JavascriptInterface fun weg() { main.post { kaputt = false; this@LumiFenster.weg = true; zerstoeren() } }
    }
}

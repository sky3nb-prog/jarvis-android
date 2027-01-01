package de.skyler.jarvis

import android.annotation.SuppressLint
import android.content.Context
import android.graphics.BlurMaskFilter
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.PixelFormat
import android.graphics.RectF
import android.graphics.SweepGradient
import android.os.Build
import android.provider.Settings
import android.view.Gravity
import android.view.MotionEvent
import android.view.RoundedCorner
import android.view.View
import android.view.WindowManager
import kotlin.math.sin

/**
 * Solange Jarvis zuhört oder spricht: ein schmaler Leuchtrand einmal ums ganze Handy (wie bei Siri/Gemini)
 * und unten ein gut sichtbares X zum Beenden. Der Rand lässt alle Berührungen durch, man kann normal weiterbedienen.
 */
class Overlay(private val ctx: Context, private val onClose: () -> Unit, onTalk: () -> Unit = {}) {
    private val wm = ctx.getSystemService(Context.WINDOW_SERVICE) as WindowManager
    private var edge: EdgeView? = null
    /** Das Jarvis-Fenster unten (Leiste + Karten), wie bei Gemini */
    val panel = Panel(ctx, onClose, onTalk)
    /** Lumi selbst, klein auf der Leiste, nur solange ihr redet */
    private val lumi = LumiFenster(ctx, panel).also { l -> panel.beiHoehe = { l.leiste() } }
    private val dp = ctx.resources.displayMetrics.density
    var level = 0f
    var state = "listening"

    fun canShow() = Settings.canDrawOverlays(ctx)

    // Lautstärke der Stimme (vom Mikrofon) lässt den Rand mitatmen
    private val busListener: (String, org.json.JSONObject) -> Unit = { type, data ->
        if (type == "level") { level = data.optDouble("value", 0.0).toFloat().coerceIn(0f, 1f); panel.level(level); lumi.pegel(level) }
    }

    private fun type() = if (Build.VERSION.SDK_INT >= 26) WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
    else @Suppress("DEPRECATION") WindowManager.LayoutParams.TYPE_PHONE

    /** Jarvis-App ist gerade vorne: dann kein Rand (die App zeigt ihre eigene Kugel). */
    @Volatile var appVisible = false
    private var visible = false

    /** Zustand (listening, thinking, speaking …) an Rand und Fenster weitergeben. */
    fun applyState(st: String) {
        state = st
        if (st == "ended" || st == "idle") { lumi.zustand(st, false); hide(); return }
        show()
        panel.state(st)
        lumi.zustand(st, canShow() && !appVisible)
    }

    /** Eine Karte mit Ergebnis zeigen (nur außerhalb der Jarvis-App). */
    fun card(data: org.json.JSONObject) {
        if (!canShow() || appVisible) return
        panel.card(data)
    }

    fun changeAppVisible(on: Boolean) {
        appVisible = on
        if (on) { hideEdge(); panel.hide(); lumi.zustand("ended", false) }
    }

    @SuppressLint("ClickableViewAccessibility")
    fun show() {
        if (!canShow() || appVisible) { hide(); return }
        panel.show()
        if (visible) return
        visible = true
        Bus.add(busListener)
        edge?.let { it.restart(); it.visibility = View.VISIBLE }
        if (edge == null) {
            val v = EdgeView(ctx)
            val lp = WindowManager.LayoutParams(
                WindowManager.LayoutParams.MATCH_PARENT, WindowManager.LayoutParams.MATCH_PARENT, type(),
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE or
                    WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
                PixelFormat.TRANSLUCENT)
            lp.flags = lp.flags or WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED  // flüssig über die Grafikkarte
            lp.gravity = Gravity.TOP or Gravity.START
            lp.alpha = 0.8f  // Android lässt Berührungen nur durch Fenster bis 80 % Deckkraft hindurch
            if (Build.VERSION.SDK_INT >= 28)
                lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
            try { wm.addView(v, lp); edge = v } catch (_: Exception) {}
        }
    }

    /** Ausblenden: die Fenster bleiben bestehen (nur unsichtbar), dadurch erscheint der Rand beim nächsten Mal sofort. */
    fun hide() {
        hideEdge()
        panel.state("ended")   // Leiste/Karte bleibt noch kurz stehen und blendet sich dann aus
    }

    private fun hideEdge() {
        if (!visible) return
        visible = false
        watching = false   // Farben nicht mehr abfragen, solange nichts zu sehen ist (spart Akku)
        Bus.remove(busListener)
        edge?.visibility = View.GONE
    }

    /** Ganz entfernen (Dienst wird beendet). */
    fun destroy() {
        hide()
        watching = false
        edge?.let { try { wm.removeView(it) } catch (_: Exception) {} }
        edge = null
        panel.destroy()
        lumi.zerstoeren()
    }

    // --- Farben passend zum Bildschirm (Hintergrundbild oder vordere App), weich überblendet ---------------
    private var target: IntArray = ScreenColors.DEFAULT
    private val cur = IntArray(4) { ScreenColors.DEFAULT[it % ScreenColors.DEFAULT.size] }
    @Volatile private var watching = false

    private fun startWatching() {
        if (watching) return
        watching = true
        Thread({
            while (watching) {
                try {
                    val t = ScreenColors.current(ctx)
                    if (!t.contentEquals(target)) { target = t; panel.colors(t) }
                } catch (_: Exception) {}
                try { Thread.sleep(1200) } catch (_: InterruptedException) { break }
            }
        }, "jarvis-farben").start()
    }

    /** Einmal pro Bild: aktuelle Farben ein Stück Richtung Ziel schieben (sanfter Wechsel beim App-Wechsel). */
    private fun blend(): IntArray {
        val tg = target
        for (i in cur.indices) {
            val a = cur[i]; val b = tg[i % tg.size]
            fun mix(x: Int, y: Int) = (x + (y - x) * 0.06f).toInt()
            cur[i] = Color.rgb(mix(Color.red(a), Color.red(b)), mix(Color.green(a), Color.green(b)), mix(Color.blue(a), Color.blue(b)))
        }
        return cur
    }

    private val LAGEN = 14

    /** Leuchtrand: Farben vom Bildschirm, ein heller Lichtpunkt läuft ständig im Kreis, atmet mit der Stimme. */
    inner class EdgeView(c: Context) : View(c) {
        private val glow = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE }
        private val line = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE }
        private val comet = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; strokeCap = Paint.Cap.ROUND }
        private val rot = Matrix()
        private val rot2 = Matrix()
        private var t = 0f
        private var shown = 0f
        private var lvl = 0f
        private var radius = -1f
        private var dimA = 0f
        private val dim = Paint()

        fun restart() { shown = 0f; startWatching(); postInvalidateOnAnimation() }

        override fun onAttachedToWindow() { super.onAttachedToWindow(); startWatching() }
        override fun onDetachedFromWindow() { watching = false; super.onDetachedFromWindow() }

        /** Rundung der Bildschirmecken vom Gerät selbst. Das Fenster bekommt sie nicht immer gemeldet, der Bildschirm schon. */
        private fun cornerRadius(): Float {
            if (radius >= 0) return radius
            var r = 0
            if (Build.VERSION.SDK_INT >= 31) {
                val ecken = intArrayOf(RoundedCorner.POSITION_TOP_LEFT, RoundedCorner.POSITION_BOTTOM_LEFT)
                try { rootWindowInsets?.let { i -> r = ecken.maxOf { i.getRoundedCorner(it)?.radius ?: 0 } } } catch (_: Exception) {}
                if (r == 0) try { display?.let { d -> r = ecken.maxOf { d.getRoundedCorner(it)?.radius ?: 0 } } } catch (_: Exception) {}
            }
            radius = if (r > 0) r.toFloat() else dp * 38
            return radius
        }

        override fun onDraw(canvas: Canvas) {
            if (visibility != VISIBLE) return
            t += 0.016f
            shown = minOf(1f, shown + 0.16f)  // schnell, aber weich einblenden (~0,1 s)
            lvl += (level - lvl) * 0.3f
            val pal = blend()
            dimA += ((if (panel.cardOpen) 1f else 0f) - dimA) * 0.12f
            if (dimA > 0.01f) {   // wie bei Gemini: oben leicht abdunkeln, solange eine Karte offen ist
                dim.shader = android.graphics.LinearGradient(0f, 0f, 0f, height * 0.75f,
                    Color.argb((150 * dimA).toInt(), 0, 0, 0), Color.TRANSPARENT, android.graphics.Shader.TileMode.CLAMP)
                canvas.drawRect(0f, 0f, width.toFloat(), height * 0.75f, dim)
            }
            val speed = when (state) { "thinking" -> 3.0f; "speaking" -> 1.3f; else -> 0.7f }
            val w = width.toFloat(); val h = height.toFloat()
            val breathe = 0.5f + 0.5f * sin(t * 2.4f)
            val base = dp * (if (state == "speaking") 3.8f else 3.2f)
            val thick = base + dp * 4f * lvl
            // Verlauf aus den Bildschirmfarben, zweimal rundherum, nahtlos
            val ring = intArrayOf(pal[0], pal[1], pal[2], pal[3], pal[0], pal[1], pal[2], pal[3], pal[0])
            val sg = SweepGradient(w / 2, h / 2, ring, null)
            rot.setRotate((t * 40f * speed) % 360f, w / 2, h / 2)
            sg.setLocalMatrix(rot)
            // Alle Bahnen liegen genau auf der Bildschirmkante: Die äußere Hälfte ist nicht zu sehen, die innere läuft überall gleich breit mit,
            // auch in den Ecken. Viele dünne Lagen übereinander ergeben einen weichen Schein ohne sichtbare Stufen.
            val r = cornerRadius()
            val rect = RectF(0f, 0f, w, h)
            val weit = dp * (15f + 3f * breathe + 9f * lvl)
            glow.shader = sg
            val ga = shown * (0.75f + 0.25f * breathe)
            for (k in 1..LAGEN) {
                val u = k / LAGEN.toFloat()
                glow.strokeWidth = 2f * (thick * 0.5f + weit * u * u)
                glow.alpha = (255 * 0.115f * ga * (1.15f - 0.6f * u)).toInt().coerceIn(1, 255)
                canvas.drawRoundRect(rect, r, r, glow)
            }
            line.shader = sg
            line.strokeWidth = thick * 1.3f
            line.alpha = (shown * 255).toInt()
            canvas.drawRoundRect(rect, r, r, line)
            // Lichtpunkt, der ums Handy läuft: kommt und geht weich
            val aus = Color.argb(0, 255, 255, 255)
            val cs = SweepGradient(w / 2, h / 2, intArrayOf(aus, aus, Color.argb(120, 255, 255, 255), Color.argb(210, 255, 255, 255), Color.argb(90, 255, 255, 255), aus),
                floatArrayOf(0f, 0.72f, 0.86f, 0.92f, 0.96f, 1f))
            rot2.setRotate((t * 110f * speed) % 360f, w / 2, h / 2)
            cs.setLocalMatrix(rot2)
            comet.shader = cs
            comet.strokeWidth = thick * 1.1f
            comet.alpha = (shown * 255).toInt()
            canvas.drawRoundRect(rect, r, r, comet)
            postInvalidateOnAnimation()
        }
    }
}

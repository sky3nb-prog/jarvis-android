package de.skyler.jarvis

import android.animation.ValueAnimator
import android.annotation.SuppressLint
import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RadialGradient
import android.graphics.Shader
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.graphics.drawable.RippleDrawable
import android.content.res.ColorStateList
import android.view.Gravity
import android.view.HapticFeedbackConstants
import android.view.MotionEvent
import android.view.VelocityTracker
import android.view.View
import android.view.ViewConfiguration
import android.view.animation.DecelerateInterpolator
import android.view.animation.OvershootInterpolator
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import kotlin.math.abs

/**
 * Die Karte beim Klingeln: klein, gleitet von oben herein wie eine Benachrichtigung. Zur Seite wischen = weg (es klingelt weiter),
 * hoch/runter ziehen = verschieben. Drei Knöpfe, jeder schickt sofort: eigene Nachricht, kann gerade nicht, Vector sagt ab.
 */
@SuppressLint("ViewConstructor", "ClickableViewAccessibility")
class AnrufKarte(ctx: Context, name: String, whatsapp: Boolean) : FrameLayout(ctx) {
    var beimWegwischen: () -> Unit = {}
    /** eigen, kurz, vector oder auflegen */
    var beimSenden: (art: String) -> Unit = {}
    var beimZiehen: (dy: Int, fertig: Boolean) -> Unit = { _, _ -> }

    private val d = resources.displayMetrics.density
    private fun dp(v: Number) = (v.toFloat() * d).toInt()
    private val karte = LinearLayout(ctx).apply { orientation = LinearLayout.VERTICAL; setPadding(dp(12), dp(10), dp(12), dp(12)); background = glas(24f); elevation = dp(10).toFloat() }

    init {
        setPadding(dp(10), dp(4), dp(10), dp(12)); clipToPadding = false; clipChildren = false
        addView(karte, LayoutParams(-1, -2))
        val kopf = LinearLayout(ctx).apply { gravity = Gravity.CENTER_VERTICAL }
        kopf.addView(Kern(ctx), LinearLayout.LayoutParams(dp(24), dp(24)))
        kopf.addView(text(name.ifBlank { "Unbekannte Nummer" }, 15f, HELL, true).apply { maxLines = 1; ellipsize = android.text.TextUtils.TruncateAt.END; setPadding(dp(8), 0, dp(6), 0) }, LinearLayout.LayoutParams(-2, -2))
        kopf.addView(text(if (whatsapp) "über WhatsApp" else "ruft an", 13f, DIM).apply { maxLines = 1 }, LinearLayout.LayoutParams(0, -2, 1f))
        if (name.isBlank()) kopf.addView(knopf("Auflegen", ROT) { beimSenden("auflegen") }, LinearLayout.LayoutParams(-2, dp(40)))
        karte.addView(kopf)
        if (name.isNotBlank()) {
            val reihe = LinearLayout(ctx).apply { isBaselineAligned = false }   // sonst rutscht der zweizeilige Knopf nach unten
            for ((i, k) in listOf(Triple("Eigene Nachricht", AKZENT, "eigen"), Triple("Kann gerade nicht", null, "kurz"), Triple("Vector sagt ab", null, "vector")).withIndex())
                reihe.addView(knopf(k.first, k.second) { beimSenden(k.third) }, LinearLayout.LayoutParams(0, dp(46), 1f).apply { if (i > 0) leftMargin = dp(7) })
            karte.addView(reihe, LinearLayout.LayoutParams(-1, -2).apply { topMargin = dp(9) })
        }
    }

    private fun text(t: String, gr: Float, f: Int, fett: Boolean = false) = TextView(context).apply { text = t; textSize = gr; setTextColor(f); if (fett) typeface = Typeface.create("sans-serif-medium", Typeface.NORMAL); includeFontPadding = false }

    /** Dunkles Glas: Farbverlauf und helle Lichtkante, wie die Karten in der App. */
    private fun glas(r: Float) = GradientDrawable(GradientDrawable.Orientation.TL_BR, intArrayOf(0xFA223F42.toInt(), 0xFA0C2024.toInt(), 0xFA122B31.toInt())).apply { cornerRadius = r * d; setStroke(dp(1), 0x40FFFFFF) }

    private fun knopf(t: String, farbe: Int?, f: () -> Unit) = text(t, 13f, if (farbe != null) 0xFF03211A.toInt() else HELL, true).apply {
        gravity = Gravity.CENTER; maxLines = 2; setPadding(dp(8), 0, dp(8), 0); setLineSpacing(0f, 1.05f)
        val g = GradientDrawable().apply { cornerRadius = 15 * d; if (farbe != null) setColor(farbe) else { setColor(0x1FFFFFFF); setStroke(dp(1), 0x2EFFFFFF) } }
        background = RippleDrawable(ColorStateList.valueOf(0x40FFFFFF), g, GradientDrawable().apply { cornerRadius = 15 * d; setColor(Color.WHITE) })
        setOnClickListener { it.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY); f() }
    }

    // ---------- Wischen und Verschieben ----------
    private val schwelle = ViewConfiguration.get(ctx).scaledTouchSlop
    private var x0 = 0f; private var y0 = 0f; private var letztY = 0f; private var achse = 0; private var tempo: VelocityTracker? = null
    private fun start(e: MotionEvent) { x0 = e.rawX; y0 = e.rawY; letztY = e.rawY; achse = 0; tempo?.recycle(); tempo = VelocityTracker.obtain(); miss(e) }
    /** Tempo in Bildschirm-Koordinaten: das Fenster wandert beim Verschieben mit. */
    private fun miss(e: MotionEvent) { val k = MotionEvent.obtain(e); k.setLocation(e.rawX, e.rawY); tempo?.addMovement(k); k.recycle() }

    override fun onInterceptTouchEvent(e: MotionEvent): Boolean {
        when (e.actionMasked) {
            MotionEvent.ACTION_DOWN -> start(e)
            MotionEvent.ACTION_MOVE -> { miss(e); val x = abs(e.rawX - x0); val y = abs(e.rawY - y0)
                if (x > schwelle || y > schwelle) { achse = if (x >= y) 1 else 2; letztY = e.rawY; return true } }
            // Sehr schneller Wisch: manchmal kommt gar keine Bewegung an, nur das Loslassen. Dann zählt der Weg, nie der Knopf darunter.
            MotionEvent.ACTION_UP -> if (abs(e.rawX - x0) > schwelle || abs(e.rawY - y0) > schwelle) { miss(e); loslassen(e); return true }
        }
        return false
    }

    override fun onTouchEvent(e: MotionEvent): Boolean {
        when (e.actionMasked) {
            MotionEvent.ACTION_DOWN -> start(e)
            MotionEvent.ACTION_MOVE -> { miss(e)
                if (achse == 0) { val x = abs(e.rawX - x0); val y = abs(e.rawY - y0); if (x > schwelle || y > schwelle) { achse = if (x >= y) 1 else 2; letztY = e.rawY } }
                if (achse == 1) { val dx = e.rawX - x0; karte.translationX = dx; karte.rotation = dx / width * 5f; karte.alpha = 1f - (abs(dx) / width).coerceAtMost(.75f) }
                if (achse == 2) { beimZiehen((e.rawY - letztY).toInt(), false); letztY = e.rawY } }
            MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> { miss(e); loslassen(e) }
        }
        return true
    }

    private fun loslassen(e: MotionEvent) {
        tempo?.computeCurrentVelocity(1000); val v = tempo?.xVelocity ?: 0f; tempo?.recycle(); tempo = null
        val dx = e.rawX - x0; val dy = e.rawY - y0
        if (achse == 0 && abs(dx) > schwelle && abs(dx) >= abs(dy)) achse = 1
        if (achse == 1) {
            val weg = e.actionMasked == MotionEvent.ACTION_UP && (abs(dx) > width * .32f || abs(v) > 900 * d && v * dx > 0)
            if (weg) karte.animate().translationX(if (dx > 0) width * 1.15f else -width * 1.15f).alpha(0f).setDuration(170).setInterpolator(DecelerateInterpolator()).withEndAction { beimWegwischen() }.start()
            else karte.animate().translationX(0f).rotation(0f).alpha(1f).setDuration(320).setInterpolator(OvershootInterpolator(1.1f)).start()
        }
        if (achse == 2) beimZiehen(0, true)
        achse = 0
    }

    /** Kleiner Vector-Kern, pulsiert ruhig, solange es klingelt. */
    private class Kern(ctx: Context) : View(ctx) {
        private val p = Paint(Paint.ANTI_ALIAS_FLAG); private var t = 0f; private var a: ValueAnimator? = null
        override fun onAttachedToWindow() { super.onAttachedToWindow(); if (!ValueAnimator.areAnimatorsEnabled()) return
            a = ValueAnimator.ofFloat(0f, 1f).apply { duration = 1800; repeatCount = ValueAnimator.INFINITE; interpolator = null; addUpdateListener { t = it.animatedValue as Float; invalidate() }; start() } }
        override fun onDetachedFromWindow() { a?.cancel(); super.onDetachedFromWindow() }
        override fun onDraw(c: Canvas) {
            val m = width / 2f; val r = m * .62f
            p.shader = null; p.style = Paint.Style.STROKE; p.strokeWidth = m * .06f; p.color = AKZENT; p.alpha = ((1f - t) * 170).toInt(); c.drawCircle(m, m, r + (m - r) * .92f * t, p)
            p.style = Paint.Style.FILL; p.alpha = 255; p.shader = RadialGradient(m * .8f, m * .72f, r * 1.5f, intArrayOf(0xFFD8FFF2.toInt(), AKZENT, 0xFF0B5A48.toInt()), floatArrayOf(0f, .45f, 1f), Shader.TileMode.CLAMP); c.drawCircle(m, m, r, p); p.shader = null
        }
    }
    private companion object { const val AKZENT = 0xFF45E0B0.toInt(); const val HELL = 0xFFF2F8F7.toInt(); const val DIM = 0xFFA9C2BE.toInt(); const val ROT = 0xFFFF8A73.toInt() }
}

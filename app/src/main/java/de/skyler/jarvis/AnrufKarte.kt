package de.skyler.jarvis

import android.animation.ValueAnimator
import android.annotation.SuppressLint
import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Path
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
import android.view.ViewGroup
import android.view.animation.DecelerateInterpolator
import android.view.animation.OvershootInterpolator
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import kotlin.math.abs

/**
 * Die Karte beim Klingeln. Zur Seite wischen = weg (es klingelt weiter), hoch/runter ziehen = verschieben.
 * Drei Knöpfe: eigene Nachricht (klappt die Textblöcke auf), kann gerade nicht, Vector sagt ab.
 */
@SuppressLint("ViewConstructor", "ClickableViewAccessibility")
class AnrufKarte(ctx: Context, private val name: String, private val whatsapp: Boolean, private val b: Map<String, List<String>>, private val ki: Boolean = false) : FrameLayout(ctx) {
    var beimWegwischen: () -> Unit = {}
    /** Text oder null = nur auflegen. Zweiter Wert: eigene Nachricht (darf umformuliert werden). */
    var beimSenden: (art: String, text: String?) -> Unit = { _, _ -> }
    var beimZiehen: (dy: Int, fertig: Boolean) -> Unit = { _, _ -> }
    var schreibt = false; private set

    private val d = resources.displayMetrics.density
    private fun dp(v: Number) = (v.toFloat() * d).toInt()
    private val wahl = linkedMapOf("anfang" to "", "grund" to "", "danach" to "")
    private var variante = (0..5).random()
    private val karte = LinearLayout(ctx).apply { orientation = LinearLayout.VERTICAL; setPadding(dp(14), dp(12), dp(14), dp(14)); background = glas(28f); elevation = dp(14).toFloat() }
    private val status = text("", 13f, DIM)
    private val vorschau = text("", 15f, HELL)
    private val haupt = LinearLayout(ctx).apply { orientation = LinearLayout.VERTICAL }
    private val block = LinearLayout(ctx).apply { orientation = LinearLayout.VERTICAL; visibility = View.GONE }

    init {
        setPadding(dp(12), dp(4), dp(12), dp(16)); clipToPadding = false; clipChildren = false
        addView(karte, LayoutParams(-1, -2))
        val kopf = LinearLayout(ctx).apply { gravity = Gravity.CENTER_VERTICAL }
        kopf.addView(Kern(ctx), LinearLayout.LayoutParams(dp(38), dp(38)))
        val wer = LinearLayout(ctx).apply { orientation = LinearLayout.VERTICAL }
        wer.addView(text(name.ifBlank { "Unbekannte Nummer" }, 17f, HELL, true).apply { maxLines = 1; ellipsize = android.text.TextUtils.TruncateAt.END })
        status.text = if (whatsapp) "ruft über WhatsApp an" else "ruft an"; wer.addView(status)
        kopf.addView(wer, LinearLayout.LayoutParams(0, -2, 1f).apply { leftMargin = dp(10) })
        kopf.addView(Griff(ctx), LinearLayout.LayoutParams(dp(34), dp(20)))
        karte.addView(kopf)
        if (name.isBlank()) haupt.addView(knopf("Auflegen", null, ROT) { beimSenden("auflegen", null) }, rand(12))
        else {
            haupt.addView(knopf("Eigene Nachricht", "Textblöcke antippen", AKZENT) { auf() }, rand(12))
            val zwei = LinearLayout(ctx)
            zwei.addView(knopf("Kann gerade nicht", "ohne Grund", null) { beimSenden("kurz", null) }, LinearLayout.LayoutParams(0, -1, 1f).apply { rightMargin = dp(4) })
            zwei.addView(knopf("Vector sagt ab", "als dein Assistent", null) { beimSenden("vector", null) }, LinearLayout.LayoutParams(0, -1, 1f).apply { leftMargin = dp(4) })
            haupt.addView(zwei, rand(8))
            baueBloecke()
        }
        karte.addView(haupt); karte.addView(block)
    }

    private fun rand(oben: Int) = LinearLayout.LayoutParams(-1, -2).apply { topMargin = dp(oben) }
    private fun text(t: String, gr: Float, f: Int, fett: Boolean = false) = TextView(context).apply { text = t; textSize = gr; setTextColor(f); if (fett) typeface = Typeface.create("sans-serif-medium", Typeface.NORMAL); includeFontPadding = false; setLineSpacing(0f, 1.12f) }

    /** Dunkles Glas: Farbverlauf und helle Lichtkante, wie die Karten in der App. */
    private fun glas(r: Float) = GradientDrawable(GradientDrawable.Orientation.TL_BR, intArrayOf(0xFA223F42.toInt(), 0xFA0C2024.toInt(), 0xFA122B31.toInt())).apply { cornerRadius = r * d; setStroke(dp(1), 0x40FFFFFF) }

    private fun knopf(t: String, klein: String?, farbe: Int?, f: () -> Unit) = LinearLayout(context).apply {
        orientation = LinearLayout.VERTICAL; gravity = Gravity.CENTER; minimumHeight = dp(52); setPadding(dp(10), dp(9), dp(10), dp(9))
        val dunkel = farbe != null
        val g = GradientDrawable().apply { cornerRadius = 19 * d; if (farbe != null) setColor(farbe) else { setColor(0x1FFFFFFF); setStroke(dp(1), 0x2EFFFFFF) } }
        background = RippleDrawable(ColorStateList.valueOf(0x40FFFFFF), g, GradientDrawable().apply { cornerRadius = 19 * d; setColor(Color.WHITE) })
        addView(text(t, 15f, if (dunkel) 0xFF03211A.toInt() else HELL, true).apply { gravity = Gravity.CENTER })
        if (klein != null) addView(text(klein, 12f, if (dunkel) 0xC003211A.toInt() else DIM).apply { gravity = Gravity.CENTER; setPadding(0, dp(3), 0, 0) })
        contentDescription = if (klein != null) "$t, $klein" else t
        setOnClickListener { it.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY); f() }
    }

    private fun baueBloecke() {
        val titel = mapOf("anfang" to "Anfang", "grund" to "Grund", "danach" to "Und dann")
        for (g in Anruf.GRUPPEN) {
            val l = (b[g] ?: emptyList()).take(6); if (l.isEmpty()) continue
            if (g == "anfang") wahl[g] = l.first()
            block.addView(text(titel.getValue(g), 12f, DIM), rand(12))
            val reihe = Umbruch(context, dp(6))
            for (t in l) reihe.addView(text(t.replace("{name}", Anruf.vorname(name)).trim(), 14f, HELL).apply {
                setPadding(dp(13), dp(10), dp(13), dp(10)); gravity = Gravity.CENTER
                male(this, wahl[g] == t)
                setOnClickListener {
                    wahl[g] = if (wahl[g] == t) "" else t
                    for (i in 0 until reihe.childCount) (reihe.getChildAt(i) as TextView).let { c -> male(c, c === this && wahl[g] == t) }
                    it.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY); zeige()
                }
            })
            block.addView(reihe, rand(6))
        }
        val feld = LinearLayout(context).apply { gravity = Gravity.CENTER_VERTICAL; setPadding(dp(13), dp(6), dp(4), dp(6)); background = GradientDrawable().apply { cornerRadius = 16 * d; setColor(0x33000000) } }
        feld.addView(vorschau, LinearLayout.LayoutParams(0, -2, 1f))
        feld.addView(text("↻", 21f, AKZENT).apply { gravity = Gravity.CENTER; contentDescription = "Andere Formulierung"; setOnClickListener { variante++; zeige() } }, LinearLayout.LayoutParams(dp(44), dp(44)))
        block.addView(feld, rand(14))
        if (ki) block.addView(text("Geht sinngemäß so raus, in deinem Stil", 12f, DIM).apply { setPadding(dp(13), 0, 0, 0) }, rand(6))
        val unten = LinearLayout(context)
        unten.addView(knopf("Zurück", null, null) { zu() }, LinearLayout.LayoutParams(0, -2, 1f).apply { rightMargin = dp(4) })
        unten.addView(knopf("Abschicken", null, AKZENT) { val t = fertig(); if (t.isNotBlank()) beimSenden("eigen", t) }, LinearLayout.LayoutParams(0, -2, 2f).apply { leftMargin = dp(4) })
        block.addView(unten, rand(8))
        zeige()
    }

    private fun male(v: TextView, an: Boolean) { v.isSelected = an; v.setTextColor(if (an) 0xFF03211A.toInt() else HELL)
        v.background = GradientDrawable().apply { cornerRadius = 20 * d; if (an) setColor(AKZENT) else { setColor(0x17FFFFFF); setStroke(dp(1), 0x2BFFFFFF) } } }
    private fun fertig() = Anruf.baue(wahl.getValue("anfang"), wahl.getValue("grund"), wahl.getValue("danach"), Anruf.vorname(name), variante)
    private fun zeige() { val t = if (wahl["grund"].isNullOrEmpty() && wahl["danach"].isNullOrEmpty()) "" else fertig(); vorschau.text = t.ifBlank { "Tipp an, was drinstehen soll" }; vorschau.setTextColor(if (t.isBlank()) DIM else HELL) }

    fun auf() { schreibt = true; haupt.visibility = View.GONE; block.visibility = View.VISIBLE; block.alpha = 0f; block.translationY = dp(14).toFloat(); block.animate().alpha(1f).translationY(0f).setDuration(220).start() }
    private fun zu() { schreibt = false; block.visibility = View.GONE; haupt.visibility = View.VISIBLE; if (vorbei) beimWegwischen() }
    var vorbei = false; private set
    /** Der Anrufer hat aufgelegt, während du noch Blöcke auswählst: Karte bleibt, du kannst trotzdem abschicken. */
    fun anrufVorbei() { vorbei = true; status.text = "hat aufgelegt, du kannst noch schreiben" }

    fun rein() { alpha = 0f; karte.scaleX = .94f; karte.scaleY = .94f; translationY = -dp(18).toFloat()
        animate().alpha(1f).translationY(0f).setDuration(240).start(); karte.animate().scaleX(1f).scaleY(1f).setDuration(380).setInterpolator(OvershootInterpolator(1.4f)).start() }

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
    /** ‹ › – zeigt, dass man die Karte zur Seite wischen kann. */
    private class Griff(ctx: Context) : View(ctx) {
        private val p = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; color = 0x80E2F0EE.toInt(); strokeCap = Paint.Cap.ROUND; strokeJoin = Paint.Join.ROUND }
        override fun onDraw(c: Canvas) { val h = height / 2f; val s = h * .42f; p.strokeWidth = h * .17f
            for (i in listOf(-1f, 1f)) c.drawPath(Path().apply { val x = width / 2f + i * h * .8f; moveTo(x, h - s); lineTo(x + i * s, h); lineTo(x, h + s) }, p) }
        init { contentDescription = "Zur Seite wischen schließt die Karte" }
    }
    /** Reihe, die umbricht. */
    private class Umbruch(ctx: Context, private val luecke: Int) : ViewGroup(ctx) {
        private fun leg(breite: Int, setzen: Boolean): Int { var x = 0; var y = 0; var zeile = 0
            for (i in 0 until childCount) { val k = getChildAt(i); if (x > 0 && x + k.measuredWidth > breite) { x = 0; y += zeile + luecke; zeile = 0 }
                if (setzen) k.layout(x, y, x + k.measuredWidth, y + k.measuredHeight); x += k.measuredWidth + luecke; zeile = maxOf(zeile, k.measuredHeight) }
            return y + zeile }
        override fun onMeasure(w: Int, h: Int) { val b = MeasureSpec.getSize(w)
            for (i in 0 until childCount) getChildAt(i).measure(MeasureSpec.makeMeasureSpec(b, MeasureSpec.AT_MOST), MeasureSpec.makeMeasureSpec(0, MeasureSpec.UNSPECIFIED))
            setMeasuredDimension(b, leg(b, false)) }
        override fun onLayout(c: Boolean, l: Int, t: Int, r: Int, u: Int) { leg(r - l, true) }
    }
    private companion object { const val AKZENT = 0xFF45E0B0.toInt(); const val HELL = 0xFFF2F8F7.toInt(); const val DIM = 0xFFA9C2BE.toInt(); const val ROT = 0xFFFF8A73.toInt() }
}

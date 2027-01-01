package de.skyler.jarvis

import android.annotation.SuppressLint
import android.content.Context
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import android.telephony.TelephonyManager
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.view.animation.OvershootInterpolator
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale
import kotlin.math.abs

/**
 * Lumis Zettel: „Erinner mich morgen früh an …“. Beim ersten Entsperren am Morgen klebt er über allem.
 * Erledigt = weg. Später oder wegwischen = hängt bei ihr in der App (zettel.js) und kommt am nächsten Morgen nochmal.
 */
object Zettel {
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    private val main = Handler(Looper.getMainLooper())
    private fun heute() = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())
    @Synchronized private fun lies(ctx: Context) = try { JSONArray(prefs(ctx).getString("zettel", "[]")) } catch (_: Exception) { JSONArray() }
    private fun schreib(ctx: Context, a: JSONArray) { prefs(ctx).edit().putString("zettel", a.toString()).apply(); try { Bus.emit("zettel", JSONObject()) } catch (_: Exception) {} }
    private fun liste(ctx: Context) = lies(ctx).let { a -> (0 until a.length()).mapNotNull { a.optJSONObject(it) } }

    /** Fällig = sein Morgen ist da */
    private fun faellig(ctx: Context) = liste(ctx).filter { it.optLong("ab") <= System.currentTimeMillis() }
    fun stand(ctx: Context): String = JSONArray().apply { faellig(ctx).forEach { put(JSONObject().put("id", it.optString("id")).put("text", it.optString("text")).put("ts", it.optLong("ts"))) } }.toString()

    private fun sauber(t0: String): String {
        var t = t0.trim().trim('.', '!', ',', '"', '„', '“').trim()
        t = t.replace(Regex("^(daran|dran|an|dass|wegen|für|mit|auf dem steht)[,:]?\\s+", RegexOption.IGNORE_CASE), "").replace(Regex("^(dass )?ich\\s+", RegexOption.IGNORE_CASE), "").replace(Regex("\\s+(muss|soll|will|möchte)$", RegexOption.IGNORE_CASE), "")
        t = t.replace(Regex("^(noch|morgen)\\s+", RegexOption.IGNORE_CASE), "").trim()
        return t.replaceFirstChar { it.uppercase() }.take(160)
    }
    /** datum "yyyy-MM-dd" oder leer = nächster Morgen (vor 4 Uhr ist das heute) */
    fun neu(ctx: Context, text: String, datum: String = ""): String {
        val t = sauber(text); if (t.length < 2) return "Was soll auf den Zettel?"
        val c = Calendar.getInstance(); if (c.get(Calendar.HOUR_OF_DAY) >= 4) c.add(Calendar.DAY_OF_YEAR, 1)
        if (Regex("\\d{4}-\\d{2}-\\d{2}").matches(datum)) try { val d = SimpleDateFormat("yyyy-MM-dd", Locale.US).parse(datum)!!; val e = Calendar.getInstance().apply { time = d }; if (e.after(c) || e.get(Calendar.DAY_OF_YEAR) == c.get(Calendar.DAY_OF_YEAR)) c.time = d } catch (_: Exception) {}
        c.set(Calendar.HOUR_OF_DAY, 4); c.set(Calendar.MINUTE, 0); c.set(Calendar.SECOND, 0)
        val a = lies(ctx); if (liste(ctx).none { it.optString("text").equals(t, true) && abs(it.optLong("ab") - c.timeInMillis) < 3_600_000L }) a.put(JSONObject().put("id", "z" + System.currentTimeMillis().toString(36) + (100..999).random()).put("text", t).put("ts", System.currentTimeMillis()).put("ab", c.timeInMillis)); while (a.length() > 30) a.remove(0); schreib(ctx, a)
        return listOf("Mach ich. Ich klebe dir einen Zettel hin.", "Ist notiert. Der Zettel klebt morgens auf deinem Handy.").random()
    }
    fun fertig(ctx: Context, id: String) { val a = JSONArray(); liste(ctx).filter { id.isNotEmpty() && it.optString("id") != id }.forEach { a.put(it) }; schreib(ctx, a) }
    private fun gezeigt(ctx: Context) { val a = JSONArray(); liste(ctx).forEach { if (it.optLong("ab") <= System.currentTimeMillis()) it.put("am", heute()); a.put(it) }; schreib(ctx, a) }

    private val FRUEH = Regex("(?i)^(?:lumi[, ]+)?(?:bitte |kannst du |könntest du )?erinner(?:e|st)? (?:mich|du mich)(?: bitte| mal| doch| nochmal)* (?:gleich )?(?:morgen (?:früh|in der früh)|morgen gleich in der früh)(?: gleich| bitte| mal)* (.+)$")
    private val KLEB = Regex("(?i)^(?:lumi[, ]+)?(?:bitte |kannst du |könntest du )?(?:kleb|schreib|mach|häng)(?:e|st)? (?:mir |du mir )?(?:bitte |mal )?(?:für morgen |morgen früh |morgen )?(?:einen|nen|'nen|ein|den) zettel(?: hin| dran| für morgen(?: früh)?)*[,:]? (.+)$")
    private val WEG = Regex("(?i)^(?:der |die |den |mein |alle )?zettel (?:ist |sind |kann |können )?(?:weg|erledigt|löschen|abreißen|abmachen)[.!]?$|^(?:mach|reiß|nimm) (?:den|die|alle) zettel (?:weg|ab)[.!]?$")
    /** Zum Ausprobieren: ein Beispielzettel, die echten bleiben unberührt */
    fun probe(ctx: Context): String {
        if (!Settings.canDrawOverlays(ctx)) return "Dafür muss ich über anderen Apps anzeigen dürfen. Ohne die Erlaubnis kommt der Zettel als Benachrichtigung."
        val g = Calendar.getInstance().apply { add(Calendar.DAY_OF_YEAR, -1); set(Calendar.HOUR_OF_DAY, 21); set(Calendar.MINUTE, 14) }.timeInMillis
        main.postDelayed({ try { zeigen(ctx.applicationContext, listOf(JSONObject().put("id", "probe").put("text", "Sportsachen einpacken").put("ts", g))) } catch (_: Exception) {} }, 1500)
        return "Gleich klebt er da."
    }
    private val PROBE = Regex("(?i)^(?:lumi[, ]+)?(?:kannst du |könntest du )?zeig(?:e|st|en)? (?:mir )?(?:bitte |mal )*(?:so |wie so )?(?:einen|nen|'nen|ein|den|deinen) (?:beispiel|test|probe)?-?zettel(?: zeigen| aussieht)?$")
    fun handle(ctx: Context, text: String): String? {
        val t = text.trim().trimEnd('.', '!', '?'); if (PROBE.matches(t)) return probe(ctx); if (WEG.matches(t)) { if (liste(ctx).isEmpty()) return "Da hängt gar keiner."; fertig(ctx, ""); main.post { zu() }; return "Ab damit. Alle Zettel sind weg." }
        val was = (FRUEH.find(t) ?: KLEB.find(t))?.groupValues?.get(1) ?: return null
        if (Regex("(?i)\\bum \\d{1,2}([:.]\\d{2})?\\b|\\d{1,2} uhr").containsMatchIn(t) || Regex("(?i)^(daran|dran|nochmal|bitte)$").matches(was.trim())) return null   // mit Uhrzeit oder ohne Inhalt: das macht die normale Erinnerung
        return neu(ctx, was)
    }

    // --- Fenster über allem ---
    @Volatile private var fenster: View? = null
    private fun zu() { val v = fenster ?: return; fenster = null; try { (v.context.getSystemService(Context.WINDOW_SERVICE) as WindowManager).removeView(v) } catch (_: Exception) {} }

    /** Nach dem Entsperren: zwischen 4 und 14 Uhr einmal am Tag */
    fun entsperrt(ctx: Context) {
        val offen = faellig(ctx).filter { it.optString("am") != heute() }; if (offen.isEmpty() || Calendar.getInstance().get(Calendar.HOUR_OF_DAY) !in 4..13) return
        try { if ((ctx.getSystemService(Context.TELEPHONY_SERVICE) as TelephonyManager).callState != TelephonyManager.CALL_STATE_IDLE) return } catch (_: Exception) {}
        gezeigt(ctx)
        if (!Settings.canDrawOverlays(ctx)) { Alltag.melden(ctx, 376, "Zettel von Lumi", offen.joinToString("\n") { it.optString("text") }); return }
        main.postDelayed({ try { zeigen(ctx.applicationContext, offen) } catch (_: Exception) {} }, 900)
    }

    @SuppressLint("ClickableViewAccessibility", "SetTextI18n")
    private fun zeigen(ctx: Context, l: List<JSONObject>) {
        zu(); val wm = ctx.getSystemService(Context.WINDOW_SERVICE) as WindowManager; val dp = ctx.resources.displayMetrics.density; fun d(v: Int) = (v * dp).toInt()
        val hand = try { Typeface.create("casual", Typeface.BOLD) } catch (_: Exception) { Typeface.DEFAULT_BOLD }; val braun = Color.rgb(58, 43, 18)
        val alles = FrameLayout(ctx)
        val bild = ImageView(ctx).apply { setImageResource(R.drawable.lumi_zettel); adjustViewBounds = true; contentDescription = "Lumi" }
        alles.addView(bild, FrameLayout.LayoutParams(d(132), d(250), Gravity.START or Gravity.TOP).apply { topMargin = d(4) })
        val blatt = LinearLayout(ctx).apply { orientation = LinearLayout.VERTICAL; setPadding(d(20), d(30), d(20), d(16)); rotation = -2.5f; elevation = 14 * dp
            background = GradientDrawable(GradientDrawable.Orientation.TL_BR, intArrayOf(Color.rgb(255, 243, 166), Color.rgb(255, 226, 110))).apply { cornerRadii = floatArrayOf(3 * dp, 3 * dp, 3 * dp, 3 * dp, 24 * dp, 24 * dp, 3 * dp, 3 * dp) } }
        fun zeile(t: String, gr: Float, f: Typeface?, a: Int = 255) = TextView(ctx).apply { text = t; textSize = gr; setTextColor(Color.argb(a, 58, 43, 18)); if (f != null) typeface = f }
        blatt.addView(zeile("Von Lumi, " + wann(l[0].optLong("ts")), 12.5f, null, 185))
        for (o in l.take(5)) blatt.addView(zeile(if (l.size > 1) "• " + o.optString("text") else o.optString("text"), if (l.size > 1 || o.optString("text").length > 45) 19f else 24f, hand).apply { setPadding(0, d(7), 0, 0) })
        val knoepfe = LinearLayout(ctx).apply { orientation = LinearLayout.HORIZONTAL; setPadding(0, d(16), 0, 0) }
        fun knopf(t: String, voll: Boolean, tu: () -> Unit) = TextView(ctx).apply { text = t; textSize = 15f; gravity = Gravity.CENTER; typeface = Typeface.DEFAULT_BOLD; minHeight = d(46); setTextColor(if (voll) Color.rgb(255, 243, 166) else braun); background = GradientDrawable().apply { cornerRadius = 23 * dp; setColor(if (voll) braun else Color.argb(30, 58, 43, 18)) }; setOnClickListener { tu() } }
        fun raus(x: Float, danach: () -> Unit) { alles.animate().translationX(x).alpha(0f).setDuration(220).withEndAction { zu(); danach() }.start() }
        knoepfe.addView(knopf("Später", false) { raus(0f) {} }, LinearLayout.LayoutParams(0, -2, 1f).apply { marginEnd = d(8) })
        knoepfe.addView(knopf("Erledigt", true) { raus(0f) { l.forEach { fertig(ctx, it.optString("id")) } } }, LinearLayout.LayoutParams(0, -2, 1f)); blatt.addView(knoepfe)
        alles.addView(blatt, FrameLayout.LayoutParams(-1, -2).apply { marginStart = d(104); marginEnd = d(20); topMargin = d(44); bottomMargin = d(34) })
        val klebe = View(ctx).apply { background = GradientDrawable().apply { setColor(Color.argb(150, 255, 255, 255)) }; rotation = -4f; elevation = 15 * dp }
        alles.addView(klebe, FrameLayout.LayoutParams(d(86), d(25), Gravity.TOP or Gravity.END).apply { topMargin = d(33); marginEnd = d(98) })
        var x0 = 0f; var y0 = 0f; var zieht = false
        val finger = View.OnTouchListener { _, e -> when (e.actionMasked) {
            MotionEvent.ACTION_DOWN -> { x0 = e.rawX; y0 = e.rawY; zieht = false }
            MotionEvent.ACTION_MOVE -> { if (abs(e.rawX - x0) > 10 * dp) zieht = true; if (zieht) { alles.translationX = e.rawX - x0; alles.alpha = 1f - minOf(.6f, abs(e.rawX - x0) / (400 * dp)) } }
            MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> if (zieht) { val dx = e.rawX - x0; if (abs(dx) > 90 * dp) raus(if (dx > 0) 900 * dp else -900 * dp) {} else alles.animate().translationX(0f).alpha(1f).setDuration(180).start() } }; true }
        blatt.setOnTouchListener(finger); bild.setOnTouchListener(finger)
        val p = WindowManager.LayoutParams(-1, -2, if (Build.VERSION.SDK_INT >= 26) WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY else @Suppress("DEPRECATION") WindowManager.LayoutParams.TYPE_PHONE,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL or WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED, PixelFormat.TRANSLUCENT).apply { gravity = Gravity.TOP; y = (ctx.resources.displayMetrics.heightPixels * .24f).toInt() }
        wm.addView(alles, p); fenster = alles
        bild.translationX = -140 * dp; bild.animate().translationX(0f).setStartDelay(120).setDuration(480).setInterpolator(OvershootInterpolator(1.1f)).start()
        blatt.scaleX = .4f; blatt.scaleY = .4f; blatt.alpha = 0f; klebe.alpha = 0f
        blatt.animate().scaleX(1f).scaleY(1f).alpha(1f).setDuration(380).setInterpolator(OvershootInterpolator(1.4f)).withEndAction { klebe.animate().alpha(1f).setDuration(120).start() }.start()
    }
    private fun wann(ts: Long): String { val f = SimpleDateFormat("yyyy-MM-dd", Locale.US); val c = Calendar.getInstance(); val h = f.format(c.time); c.add(Calendar.DAY_OF_YEAR, -1); val g = f.format(c.time); val t = f.format(Date(ts)); val uhr = SimpleDateFormat("H:mm", Locale.GERMANY).format(Date(ts))
        return when (t) { h -> "heute um $uhr"; g -> "gestern um $uhr"; else -> SimpleDateFormat("d. MMMM", Locale.GERMANY).format(Date(ts)) } }
}

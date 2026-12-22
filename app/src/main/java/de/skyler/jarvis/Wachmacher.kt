package de.skyler.jarvis

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.hardware.Sensor
import android.hardware.SensorManager
import android.media.AudioManager
import android.net.Uri
import android.os.Build
import android.os.SystemClock
import android.view.KeyEvent
import org.json.JSONObject
import java.util.Calendar

/**
 * Laut wecken (Wunsch 09.12.): Zur eingestellten Zeit (pro Wochentag) prüft er, ob du wirklich auf bist.
 *  - Nur an Tagen mit Wecker: kein Wecker (Wochenende, Ferien, Feiertag) = keine Musik.
 *  - Klingelt der Wecker heute später als sonst (z. B. erste zwei Stunden fallen aus), rückt die Musik um genauso viel nach hinten.
 *  - Auf heißt: echte Schritte in den 20 Min. davor – mindestens 8 mit dem Handy (Schrittzähler im Handy, sofort;
 *    Zimmer -> Bad sind ~6, hin und zurück reicht) oder 20 mit der Uhr (Samsung Health, kommt mit etwas Verzögerung). Herumwälzen, Hinsetzen, Scrollen, Entsperren
 *    sind keine Schritte – im Bett liegen und am Handy sein zählt also als „liegt noch“.
 * Sonst: Bildschirm aus (wie die Seitentaste), dann Lieblingsmusik auf voller Lautstärke, ohne Ansage.
 * Leiser drehen oder pausieren hilft nicht. Aus geht sie erst, wenn du läufst: 8 Schritte mit dem Handy oder 15 mit der Uhr
 * (höchstens 15 Minuten).
 */
object Wachmacher {
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    const val ARM = "de.skyler.jarvis.WACH_ARM"
    const val CHECK = "de.skyler.jarvis.WACH_CHECK"
    const val TEST = "de.skyler.jarvis.WACH_TEST"
    private const val VOR = 20 * 60_000L

    fun an(ctx: Context) = prefs(ctx).getBoolean("laut_an", false)
    fun zeiten(ctx: Context): JSONObject = try { JSONObject(prefs(ctx).getString("laut_zeiten", "{}") ?: "{}") } catch (_: Exception) { JSONObject() }
    fun link(ctx: Context) = prefs(ctx).getString("laut_link", "") ?: ""

    fun info(ctx: Context): JSONObject = JSONObject().put("an", an(ctx)).put("zeiten", zeiten(ctx)).put("link", link(ctx))
        .put("naechste", naechste(ctx)?.let { java.text.SimpleDateFormat("EEEE, H:mm", java.util.Locale.GERMANY).format(java.util.Date(it)) } ?: "")

    fun setzen(ctx: Context, o: JSONObject) {
        prefs(ctx).edit().putBoolean("laut_an", o.optBoolean("an")).putString("laut_zeiten", (o.optJSONObject("zeiten") ?: JSONObject()).toString())
            .putString("laut_link", o.optString("link").trim()).apply()
        planen(ctx)
    }

    /** Nächster Prüf-Zeitpunkt (Millisekunden) oder null. Hängt am echten Wecker des Tages. */
    fun naechste(ctx: Context): Long? {
        if (!an(ctx)) return null
        val z = zeiten(ctx); val now = System.currentTimeMillis()
        for (d in 0..7) {
            val c = Calendar.getInstance().apply { add(Calendar.DAY_OF_YEAR, d); set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0) }
            val dayStart = c.timeInMillis; val dow = c.get(Calendar.DAY_OF_WEEK)
            val t = z.optString(dow.toString()).trim()
            val m = Regex("^(\\d{1,2})[:.](\\d{2})$").find(t) ?: continue
            // Kein Wecker an dem Tag -> keine Musik. Wecker später als sonst -> Musik genauso viel später.
            val wirklich = try { Wecker.upFor(ctx, dayStart) } catch (_: Exception) { null } ?: continue
            val normal = try { Wecker.planFor(ctx, dow) } catch (_: Exception) { null }
            val verschiebung = normal?.let { wirklich - (dayStart + (it.first * 60L + it.second) * 60_000L) }?.coerceIn(0L, 6 * 3_600_000L) ?: 0L
            val at = dayStart + (m.groupValues[1].toInt() * 60L + m.groupValues[2].toInt()) * 60_000L + verschiebung
            if (at > now + 5_000L) return at
        }
        return null
    }

    private fun pi(ctx: Context, action: String, code: Int) = PendingIntent.getBroadcast(ctx, code,
        Intent(ctx, WachReceiver::class.java).setAction(action), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)

    private fun genau(ctx: Context, at: Long, p: PendingIntent) {
        val am = ctx.getSystemService(AlarmManager::class.java)
        try {
            if (Build.VERSION.SDK_INT >= 31 && !am.canScheduleExactAlarms()) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p)
            else am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p)
        } catch (_: Exception) { try { am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p) } catch (_: Exception) {} }
    }

    /** Die nächste Prüfung (und das Scharfmachen des Bewegungssensors davor) beim System anmelden. */
    fun planen(ctx: Context) {
        val am = ctx.getSystemService(AlarmManager::class.java)
        val check = pi(ctx, CHECK, 7301); val arm = pi(ctx, ARM, 7302)
        am.cancel(check); am.cancel(arm)
        val t = naechste(ctx) ?: return
        genau(ctx, t, check)
        if (t - VOR > System.currentTimeMillis()) genau(ctx, t - VOR, arm)
    }

    // --- Schritte -------------------------------------------------------------------------------------------
    /** Schrittzähler im Handy (zählt seit dem Einschalten hoch). null = gibt es nicht / keine Erlaubnis. Wartet kurz auf den Wert. */
    fun schritteHandy(ctx: Context): Long? {
        if (Build.VERSION.SDK_INT >= 29 && ctx.checkSelfPermission(android.Manifest.permission.ACTIVITY_RECOGNITION) != android.content.pm.PackageManager.PERMISSION_GRANTED) return null
        val sm = ctx.getSystemService(SensorManager::class.java) ?: return null
        val s = sm.getDefaultSensor(Sensor.TYPE_STEP_COUNTER) ?: return null
        val q = java.util.concurrent.LinkedBlockingQueue<Long>()
        val l = object : android.hardware.SensorEventListener {
            override fun onSensorChanged(e: android.hardware.SensorEvent) { q.offer(e.values[0].toLong()) }
            override fun onAccuracyChanged(x: Sensor?, a: Int) {}
        }
        val th = android.os.HandlerThread("schritte").apply { start() }
        return try {
            sm.registerListener(l, s, SensorManager.SENSOR_DELAY_NORMAL, android.os.Handler(th.looper))
            q.poll(3, java.util.concurrent.TimeUnit.SECONDS)
        } catch (_: Exception) { null } finally { try { sm.unregisterListener(l) } catch (_: Exception) {}; th.quitSafely() }
    }

    /** 20 Min. vorher: Stand des Handy-Schrittzählers merken. */
    fun scharf(ctx: Context) {
        schritteHandy(ctx)?.let { prefs(ctx).edit().putLong("laut_basis", it).putLong("laut_basis_t", System.currentTimeMillis()).apply() }
    }

    private fun handySeit(ctx: Context, basis: Long): Long? = schritteHandy(ctx)?.let { n -> if (n >= basis) n - basis else n }   // nach Neustart fängt er bei 0 an

    /** Auf? Gibt den Grund zurück (oder null = liegt wohl noch). Nur echte Schritte zählen – kein Entsperren, kein Herumwälzen. */
    fun wach(ctx: Context, seit: Long): String? {
        val p = prefs(ctx)
        if (p.getLong("laut_basis_t", 0) >= seit - 5 * 60_000L) handySeit(ctx, p.getLong("laut_basis", 0))?.let { if (it >= 8) return "$it Schritte mit dem Handy" }
        val steps = try { if (Health.connected(ctx)) Health.stepsSince(ctx, seit) else -1L } catch (_: Exception) { -1L }
        if (steps >= 20) return "$steps Schritte mit der Uhr"
        return null
    }

    fun pruefen(ctx: Context, test: Boolean = false) {
        val jetzt = System.currentTimeMillis()
        // Heute frei (Ferien/Feiertag) oder heute gar kein Wecker -> nichts
        if (!test && (try { Wecker.upFor(ctx, Ferien.tagStart(0)) == null } catch (_: Exception) { false })) { planen(ctx); return }
        val grund = if (test) null else wach(ctx, jetzt - VOR)
        if (grund != null) { try { Hoeren.notiz("wecken", "Laut wecken übersprungen: $grund") } catch (_: Exception) {} }
        else abspielen(ctx)
        planen(ctx)
    }

    // --- Musik ----------------------------------------------------------------------------------------------
    @Volatile var laeuft = false
    fun abspielen(ctx: Context) {
        if (laeuft) return
        laeuft = true
        Thread({
            try {
                val app = ctx.applicationContext
                // Nachtmodus macht alles stumm – der muss morgens sowieso weg
                try { if (Modes.current(app) == "nacht") Modes.set(app, "aus", auto = true) } catch (_: Exception) {}
                // Erst Bildschirm aus (wie die Seitentaste) – wer im Bett scrollt, wird rausgeworfen. Braucht die Bedienungshilfe „Schau mal hier“.
                try { if (Build.VERSION.SDK_INT >= 28) ScreenService.inst?.performGlobalAction(android.accessibilityservice.AccessibilityService.GLOBAL_ACTION_LOCK_SCREEN) } catch (_: Exception) {}
                Thread.sleep(700)
                val am = app.getSystemService(AudioManager::class.java)
                val laut = { try {
                    am.adjustStreamVolume(AudioManager.STREAM_MUSIC, AudioManager.ADJUST_UNMUTE, 0)
                    am.setStreamVolume(AudioManager.STREAM_MUSIC, am.getStreamMaxVolume(AudioManager.STREAM_MUSIC), 0)
                } catch (_: Exception) {} }
                laut()
                // Lieblingssongs: eigener Link (z. B. aus Deezer geteilt), sonst einfach die Musik-App öffnen und weiterspielen
                val l = link(app)
                try {
                    val i = if (l.isNotBlank()) Intent(Intent.ACTION_VIEW, Uri.parse(l))
                            else app.packageManager.getLaunchIntentForPackage("deezer.android.app") ?: Intent(Intent.ACTION_VIEW, Uri.parse("https://www.deezer.com"))
                    app.startActivity(i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
                } catch (_: Exception) {}
                val start = System.currentTimeMillis()
                Thread.sleep(4500)
                taste(am, KeyEvent.KEYCODE_MEDIA_PLAY); laut()
                // Bis du wirklich läufst: immer wieder voll aufdrehen und weiterspielen (höchstens 15 Min.).
                val basis = schritteHandy(app)
                var still = 0; var n = 0
                while (System.currentTimeMillis() - start < 15 * 60_000L) {
                    Thread.sleep(3000); n++
                    if (basis != null && n % 2 == 0) { val d = handySeit(app, basis); if (d != null && d >= 8) break }
                    if (n % 10 == 0) { val st = try { if (Health.connected(app)) Health.stepsSince(app, start) else -1L } catch (_: Exception) { -1L }; if (st >= 15) break }
                    laut()
                    still = if (am.isMusicActive) 0 else still + 1
                    if (still >= 3) { taste(am, KeyEvent.KEYCODE_MEDIA_PLAY); still = 0 }
                }
            } catch (_: Exception) {} finally { laeuft = false }
        }, "jarvis-wachmacher").start()
    }

    private fun taste(am: AudioManager, code: Int) {
        try {
            val t = SystemClock.uptimeMillis()
            am.dispatchMediaKeyEvent(KeyEvent(t, t, KeyEvent.ACTION_DOWN, code, 0))
            am.dispatchMediaKeyEvent(KeyEvent(t, t, KeyEvent.ACTION_UP, code, 0))
        } catch (_: Exception) {}
    }
}

class WachReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        val p = goAsync()
        Thread {
            try {
                when (intent.action) {
                    Wachmacher.ARM -> { Wachmacher.scharf(ctx.applicationContext); Wachmacher.planen(ctx) }
                    Wachmacher.CHECK -> Wachmacher.pruefen(ctx.applicationContext)
                    Wachmacher.TEST -> Wachmacher.pruefen(ctx.applicationContext, test = true)
                }
            } catch (_: Exception) {} finally { p.finish() }
        }.start()
    }
}

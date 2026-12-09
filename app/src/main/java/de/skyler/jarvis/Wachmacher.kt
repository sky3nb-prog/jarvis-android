package de.skyler.jarvis

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.hardware.Sensor
import android.hardware.SensorManager
import android.hardware.TriggerEvent
import android.hardware.TriggerEventListener
import android.media.AudioManager
import android.net.Uri
import android.os.Build
import android.os.SystemClock
import android.view.KeyEvent
import org.json.JSONObject
import java.util.Calendar

/**
 * Laut wecken (Wunsch 09.12.): Zur eingestellten Zeit (pro Wochentag) prüft er, ob du wach bist.
 * Wach heißt: in den letzten 20 Minuten Handy entsperrt, mehr als 60 Schritte (Uhr / Samsung Health)
 * oder das Handy wurde bewegt (Bewegungssensor, ab 20 Min. vorher scharf).
 * Nichts davon -> Lieblingsmusik auf voller Lautstärke, ohne Ansage. Leiser drehen hilft nicht:
 * er dreht wieder hoch, bis du das Handy entsperrst (höchstens 15 Minuten lang).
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

    /** Nächster Prüf-Zeitpunkt (Millisekunden) oder null. */
    fun naechste(ctx: Context): Long? {
        if (!an(ctx)) return null
        val z = zeiten(ctx); val now = System.currentTimeMillis()
        for (d in 0..7) {
            val c = Calendar.getInstance().apply { add(Calendar.DAY_OF_YEAR, d) }
            val t = z.optString(c.get(Calendar.DAY_OF_WEEK).toString()).trim()
            val m = Regex("^(\\d{1,2})[:.](\\d{2})$").find(t) ?: continue
            c.set(Calendar.HOUR_OF_DAY, m.groupValues[1].toInt()); c.set(Calendar.MINUTE, m.groupValues[2].toInt()); c.set(Calendar.SECOND, 0); c.set(Calendar.MILLISECOND, 0)
            if (c.timeInMillis > now + 5_000L) return c.timeInMillis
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

    // --- Bewegung -------------------------------------------------------------------------------------------
    @Volatile private var bewegt = 0L
    private var listener: TriggerEventListener? = null
    fun scharf(ctx: Context) {
        val sm = ctx.getSystemService(SensorManager::class.java) ?: return
        val s = sm.getDefaultSensor(Sensor.TYPE_SIGNIFICANT_MOTION) ?: return
        val l = object : TriggerEventListener() { override fun onTrigger(e: TriggerEvent?) { bewegt = System.currentTimeMillis(); prefs(ctx).edit().putLong("laut_bewegt", bewegt).apply() } }
        listener?.let { try { sm.cancelTriggerSensor(it, s) } catch (_: Exception) {} }
        listener = l
        try { sm.requestTriggerSensor(l, s) } catch (_: Exception) {}
    }

    /** Wach? Gibt den Grund zurück (oder null = schläft wohl noch). */
    fun wach(ctx: Context, seit: Long): String? {
        if (Melden.lastUnlock(ctx) > seit) return "entsperrt"
        if (maxOf(bewegt, prefs(ctx).getLong("laut_bewegt", 0)) > seit) return "Handy bewegt"
        val steps = try { if (Health.connected(ctx)) Health.stepsSince(ctx, seit) else -1L } catch (_: Exception) { -1L }
        if (steps > 60) return "$steps Schritte"
        return null
    }

    fun pruefen(ctx: Context, test: Boolean = false) {
        val jetzt = System.currentTimeMillis()
        val grund = if (test) null else wach(ctx, jetzt - VOR)
        if (grund != null) { try { Hoeren.notiz("wecken", "Laut wecken übersprungen: $grund") } catch (_: Exception) {} }
        else abspielen(ctx)
        planen(ctx)
    }

    // --- Musik ----------------------------------------------------------------------------------------------
    @Volatile private var laeuft = false
    fun abspielen(ctx: Context) {
        if (laeuft) return
        laeuft = true
        Thread({
            try {
                val app = ctx.applicationContext
                // Nachtmodus macht alles stumm – der muss morgens sowieso weg
                try { if (Modes.current(app) == "nacht") Modes.set(app, "aus", auto = true) } catch (_: Exception) {}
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
                // Bis du entsperrst: immer wieder voll aufdrehen, und weiterspielen, falls es stoppt (höchstens 15 Min.)
                var still = 0
                while (System.currentTimeMillis() - start < 15 * 60_000L) {
                    Thread.sleep(3000)
                    if (Melden.lastUnlock(app) > start + 3000) break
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

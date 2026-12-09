package de.skyler.jarvis

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Build
import org.json.JSONObject
import java.util.Calendar

/**
 * Schulmodus nach Uhrzeit (Wunsch 09.12.: „ortstechnisch fuckt mehr ab“).
 * Pro Wochentag Zeitfenster, z. B. „7:50-13:10, 14:05-15:40“. Zu Beginn eines Fensters: Schulmodus an,
 * am Ende: aus (nur wenn gerade der Schulmodus läuft – ein anderer Modus wird nicht angefasst).
 * Nur an Schultagen: Ferien und Feiertage im Kalender bleiben frei. Läuft über genaue Systemwecker, nicht über den Minutentakt.
 */
object SchulZeit {
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    const val AKTION = "de.skyler.jarvis.SCHULZEIT"
    private val STANDARD = JSONObject().put("2", "7:50-13:10, 14:05-15:40").put("3", "7:50-13:10, 14:05-15:40")
        .put("4", "7:50-13:10, 14:05-15:40").put("5", "7:50-13:10, 14:05-15:40").put("6", "7:50-12:25")

    fun an(ctx: Context) = prefs(ctx).getBoolean("schule_zeit_an", true)
    fun tage(ctx: Context): JSONObject = try { JSONObject(prefs(ctx).getString("schule_zeit_tage", null) ?: STANDARD.toString()) } catch (_: Exception) { STANDARD }

    fun info(ctx: Context): JSONObject = JSONObject().put("an", an(ctx)).put("tage", tage(ctx))
        .put("naechste", naechste(ctx)?.let { (t, ein) -> java.text.SimpleDateFormat("EEEE, H:mm", java.util.Locale.GERMANY).format(java.util.Date(t)) + if (ein) " an" else " aus" } ?: "")

    fun setzen(ctx: Context, o: JSONObject) {
        prefs(ctx).edit().putBoolean("schule_zeit_an", o.optBoolean("an", true))
            .putString("schule_zeit_tage", (o.optJSONObject("tage") ?: STANDARD).toString()).apply()
        planen(ctx)
    }

    /** Fenster eines Tages als Minuten (von, bis). */
    private fun fenster(text: String): List<Pair<Int, Int>> = Regex("(\\d{1,2})[:.](\\d{2})\\s*[-–]\\s*(\\d{1,2})[:.](\\d{2})").findAll(text).map {
        val g = it.groupValues; (g[1].toInt() * 60 + g[2].toInt()) to (g[3].toInt() * 60 + g[4].toInt())
    }.filter { it.first < it.second }.toList()

    /** Nächster Wechsel: (Zeitpunkt, true = an / false = aus). */
    fun naechste(ctx: Context): Pair<Long, Boolean>? {
        if (!an(ctx)) return null
        val t = tage(ctx); val jetzt = System.currentTimeMillis()
        for (d in 0..7) {
            val c = Calendar.getInstance().apply { add(Calendar.DAY_OF_YEAR, d); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0) }
            val wechsel = fenster(t.optString(c.get(Calendar.DAY_OF_WEEK).toString())).flatMap { listOf(it.first to true, it.second to false) }.sortedBy { it.first }
            for ((m, ein) in wechsel) {
                c.set(Calendar.HOUR_OF_DAY, m / 60); c.set(Calendar.MINUTE, m % 60)
                if (c.timeInMillis > jetzt + 2000) return c.timeInMillis to ein
            }
        }
        return null
    }

    /** Liegt jetzt gerade in einem Fenster? */
    fun jetztDrin(ctx: Context): Boolean {
        if (!an(ctx)) return false
        val c = Calendar.getInstance(); val m = c.get(Calendar.HOUR_OF_DAY) * 60 + c.get(Calendar.MINUTE)
        return fenster(tage(ctx).optString(c.get(Calendar.DAY_OF_WEEK).toString())).any { m >= it.first && m < it.second }
    }

    fun planen(ctx: Context) {
        val am = ctx.getSystemService(AlarmManager::class.java)
        val pi = PendingIntent.getBroadcast(ctx, 7401, Intent(ctx, SchulZeitReceiver::class.java).setAction(AKTION),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        am.cancel(pi)
        val (t, _) = naechste(ctx) ?: return
        try {
            if (Build.VERSION.SDK_INT >= 31 && !am.canScheduleExactAlarms()) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, pi)
            else am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, pi)
        } catch (_: Exception) { try { am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, pi) } catch (_: Exception) {} }
    }

    /** Wecker ist da: an oder aus schalten, je nachdem ob wir jetzt in einem Fenster sind. Dann den nächsten planen. */
    fun wechseln(ctx: Context) {
        try {
            val schultag = try { Melden.schoolDay(ctx) } catch (_: Exception) { true }
            val cur = Modes.current(ctx)
            if (jetztDrin(ctx)) {
                if (schultag && cur != "schule") Modes.set(ctx, "schule", auto = true)
            } else if (cur == "schule") Modes.set(ctx, "aus", auto = true)
        } catch (_: Exception) {}
        planen(ctx)
    }
}

class SchulZeitReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        val p = goAsync()
        Thread { try { SchulZeit.wechseln(ctx.applicationContext) } finally { p.finish() } }.start()
    }
}

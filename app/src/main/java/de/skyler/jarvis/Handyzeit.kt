package de.skyler.jarvis

import android.app.usage.UsageEvents
import android.app.usage.UsageStatsManager
import android.content.Context
import org.json.JSONObject
import java.io.File
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

/**
 * Handyzeit pro Tag und App, für die Monats- und Jahresrückblicke. Android merkt sich genaue Zeiten nur ein paar Tage,
 * darum wird jeder fertige Tag einmal ausgerechnet und in handyzeit.json aufgehoben (Sekunden je App). Bleibt auf dem Handy.
 */
object Handyzeit {
    class Summe(val von: Long, val apps: Map<String, Long>, val tage: JSONObject)
    private const val TAG = 86_400_000L
    private fun datei(ctx: Context) = File(ctx.filesDir, "handyzeit.json")
    private fun name(ts: Long) = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date(ts))
    private fun beginn(ts: Long, plus: Int = 0) = Calendar.getInstance().apply { timeInMillis = ts; set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0); add(Calendar.DAY_OF_YEAR, plus) }.timeInMillis
    @Synchronized private fun lies(ctx: Context) = try { JSONObject(datei(ctx).readText()) } catch (_: Exception) { JSONObject() }

    /** Tag -> App -> Millisekunden im Vordergrund. Nur Tage, für die Android noch alle Ereignisse hat. */
    private fun rechne(ctx: Context, ab: Long, bis: Long): Map<String, Map<String, Long>> {
        val ev = (ctx.getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager).queryEvents(ab, bis); val e = UsageEvents.Event(); val aus = HashMap<String, HashMap<String, Long>>()
        var app = ""; var kl = ""; var seit = 0L; var erstes = 0L
        fun zu(t: Long) { var a = seit; if (app.isNotEmpty()) while (a < t) { val m = minOf(t, beginn(a, 1)); val d = aus.getOrPut(name(a)) { HashMap() }; d[app] = (d[app] ?: 0L) + (m - a); a = m }; app = ""; kl = "" }
        while (ev.hasNextEvent()) { ev.getNextEvent(e); if (erstes == 0L) erstes = e.timeStamp
            when (e.eventType) {
                1 -> { zu(e.timeStamp); app = e.packageName ?: ""; kl = e.className ?: ""; seit = e.timeStamp }           // im Vordergrund
                2, 23 -> if (app == e.packageName && kl == (e.className ?: "")) zu(e.timeStamp)                            // pausiert, beendet
                16, 26 -> zu(e.timeStamp)                                                                               // Bildschirm aus, Handy aus
            } }
        zu(minOf(bis, System.currentTimeMillis())); if (erstes == 0L) return emptyMap()
        return aus.filterKeys { k -> k > name(erstes) || beginn(erstes) >= erstes - 3_600_000L }                      // der erste Tag ist meistens angeschnitten
    }

    @Synchronized fun sichern(ctx: Context) {
        if (!ScreenColors.hasUsageAccess(ctx)) return
        val a = lies(ctx); val heute = beginn(System.currentTimeMillis()); if (a.has(name(heute - TAG / 2))) return
        val neu = rechne(ctx, beginn(heute, -9), heute); var anders = false
        for ((k, m) in neu) if (!a.has(k)) { a.put(k, JSONObject().apply { for ((p, ms) in m) if (ms >= 5_000L) put(p, ms / 1000) }); anders = true }
        if (anders) { val t = File(ctx.filesDir, "handyzeit.tmp"); t.writeText(a.toString()); t.renameTo(datei(ctx)) }
    }

    /** Summe aller aufgehobenen Tage in [ab, bis), heute live dazu. null = noch nichts da. */
    fun zeitraum(ctx: Context, ab: Long, bis: Long): Summe? {
        if (!ScreenColors.hasUsageAccess(ctx)) return null; try { sichern(ctx) } catch (_: Exception) {}
        val a = lies(ctx); val von = name(ab); val ende = name(bis); val apps = HashMap<String, Long>(); val tage = JSONObject(); var erster = ""
        fun dazu(k: String, m: Map<String, Long>) { var s = 0L; for ((p, ms) in m) { apps[p] = (apps[p] ?: 0L) + ms; s += ms }; tage.put(k, s / 60_000L); if (erster.isEmpty() || k < erster) erster = k }
        for (k in a.keys()) if (k >= von && k < ende) { val o = a.optJSONObject(k) ?: continue; dazu(k, o.keys().asSequence().associateWith { o.optLong(it) * 1000 }) }
        val jetzt = System.currentTimeMillis(); if (jetzt in ab until bis) try { rechne(ctx, beginn(jetzt) - 6 * 3_600_000L, jetzt)[name(jetzt)]?.let { dazu(name(jetzt), it) } } catch (_: Exception) {}
        return if (erster.isEmpty()) null else Summe(SimpleDateFormat("yyyy-MM-dd", Locale.US).parse(erster)!!.time, apps, tage)
    }
}

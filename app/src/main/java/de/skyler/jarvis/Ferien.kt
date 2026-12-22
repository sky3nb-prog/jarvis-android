package de.skyler.jarvis

import android.content.Context
import android.content.Intent
import android.provider.AlarmClock
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

/**
 * Ferien & freie Tage (Wunsch 22.12.): An freien Tagen klingeln keine Wecker und es gibt kein lautes Wecken.
 * Frei ist ein Tag, wenn …
 *  - du es gesagt hast („es sind jetzt Ferien“, „mach die Wecker für morgen aus“),
 *  - er in den Schulferien von Baden-Württemberg liegt (eingebaute Liste, Kultusministerium/KMK),
 *  - oder im Kalender ein ganztägiger „Ferien/Feiertag/Urlaub/frei“-Eintrag steht.
 * „Ich muss um X aufstehen“ / „mit dem Hund raus“ gilt trotzdem – das hast du ja extra gesagt.
 */
object Ferien {
    private val de = Locale.GERMANY
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    private fun d(s: String): Long = SimpleDateFormat("yyyy-MM-dd", de).parse(s)!!.time
    fun datum(t: Long): String = SimpleDateFormat("yyyy-MM-dd", de).format(Date(t))
    private fun schoen(s: String) = try { SimpleDateFormat("EEEE, d.M.", de).format(Date(d(s))) } catch (_: Exception) { s }

    /** Schulferien Baden-Württemberg (erster bis letzter freier Tag, Wochenende danach mitgezählt). */
    private val BW = listOf(
        Triple("Weihnachtsferien", "2026-12-23", "2027-01-10"),
        Triple("Osterferien", "2027-03-29", "2027-04-05"),
        Triple("Pfingstferien", "2027-05-15", "2027-05-30"),
        Triple("Sommerferien", "2027-07-29", "2027-09-12"),
        Triple("Herbstferien", "2027-10-30", "2027-11-07"),
        Triple("Weihnachtsferien", "2027-12-23", "2028-01-09"),
    )
    private fun inBW(ctx: Context): Boolean {
        val land = try { Ueben.schule(ctx).optString("land") } catch (_: Exception) { "" }
        return land.isBlank() || land.contains("Baden", true)
    }

    private fun eigene(ctx: Context): JSONArray = try { JSONArray(prefs(ctx).getString("ferien_eigen", "[]")) } catch (_: Exception) { JSONArray() }
    private fun freiTage(ctx: Context): JSONArray = try { JSONArray(prefs(ctx).getString("frei_tage", "[]")) } catch (_: Exception) { JSONArray() }

    /** Welche Ferien laufen an diesem Tag (Name, von, bis) – oder null. */
    fun ferienAm(ctx: Context, tag: String): Triple<String, String, String>? {
        val e = eigene(ctx)
        for (i in 0 until e.length()) e.optJSONObject(i)?.let { o -> if (tag >= o.optString("von") && tag <= o.optString("bis")) return Triple(o.optString("name", "Ferien"), o.optString("von"), o.optString("bis")) }
        if (inBW(ctx)) BW.firstOrNull { tag >= it.second && tag <= it.third }?.let { return it }
        return null
    }

    /** Frei an dem Tag, der um [dayStart] beginnt? */
    fun frei(ctx: Context, dayStart: Long): Boolean {
        val tag = datum(dayStart)
        val f = freiTage(ctx); for (i in 0 until f.length()) if (f.optString(i) == tag) return true
        if (ferienAm(ctx, tag) != null) return true
        return try { Cal.events(ctx, dayStart, dayStart + 86_400_000L).any { it.allDay && Regex("(?i)ferien|feiertag|frei\\b|urlaub|brückentag").containsMatchIn(it.title) } } catch (_: Exception) { false }
    }
    fun heuteFrei(ctx: Context) = frei(ctx, tagStart(0))

    fun tagStart(plusTage: Int): Long = Calendar.getInstance().apply {
        add(Calendar.DAY_OF_YEAR, plusTage); set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
    }.timeInMillis
    /** Der „Morgen“, den man meint: nach Mitternacht bis 5 Uhr ist das noch heute. */
    private fun morgen(): Long = if (Calendar.getInstance().get(Calendar.HOUR_OF_DAY) < 5) tagStart(0) else tagStart(1)

    /** Schon gestellte Vector-Wecker sofort ausschalten (die Uhr-App sucht nach dem Namen „Vector“). */
    private fun weckerJetztAus(ctx: Context) {
        try {
            ctx.startActivity(Intent(AlarmClock.ACTION_DISMISS_ALARM).putExtra(AlarmClock.EXTRA_ALARM_SEARCH_MODE, AlarmClock.ALARM_SEARCH_MODE_LABEL)
                .putExtra(AlarmClock.EXTRA_MESSAGE, Wecker.LABEL).putExtra(AlarmClock.EXTRA_SKIP_UI, true).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
            Thread.sleep(900)
        } catch (_: Exception) {}
        prefs(ctx).edit().putString("wecker_liste", "[]").apply()
    }

    /** „Mach die Wecker für morgen aus“ – sofort, und er stellt sie für den Tag auch nicht wieder. */
    fun tagAus(ctx: Context, tag0: String = ""): String {
        val tag = tag0.ifBlank { datum(morgen()) }
        val f = freiTage(ctx); val neu = JSONArray()
        for (i in 0 until f.length()) f.optString(i).takeIf { it >= datum(tagStart(0)) && it != tag }?.let { neu.put(it) }
        neu.put(tag)
        val einmal = try { JSONObject(prefs(ctx).getString("wecker_einmal", "{}") ?: "{}") } catch (_: Exception) { JSONObject() }
        einmal.remove(tag)
        prefs(ctx).edit().putString("frei_tage", neu.toString()).putString("wecker_einmal", einmal.toString()).putString("wecker_tag", tag).apply()
        Wecker.fixWeg(ctx, tag)
        weckerJetztAus(ctx)
        try { Wachmacher.planen(ctx) } catch (_: Exception) {}
        return "Okay, ${wort(tag)} keine Wecker – ich hab sie gleich ausgeschaltet. Ausschlafen!"
    }

    /**
     * „Es sind jetzt Ferien“ (bis = "" → selbst nachschauen) oder „Ferien bis zum 10. Januar“.
     * Gibt zurück, was er eingetragen hat – mit dem ersten Schultag danach.
     */
    fun setzen(ctx: Context, von0: String, bis0: String, name: String = "Ferien"): String {
        val heute = datum(tagStart(0))
        val von = von0.ifBlank { datum(morgen()) }.let { if (it < heute) heute else it }
        val bekannt = ferienAm(ctx, von) ?: ferienAm(ctx, datum(d(von) + 86_400_000L))
        val kalender = if (bis0.isBlank() && bekannt == null) kalenderEnde(ctx, von) else null
        val bis = bis0.ifBlank { bekannt?.third ?: kalender ?: "" }
        if (bis.isBlank()) return "Bis wann hast du Ferien? Sag mir den letzten freien Tag, dann mach ich die Wecker so lange aus."
        if (bis < von) return "Das Ende liegt vor dem Anfang – bis wann genau?"
        val e = eigene(ctx); val keep = JSONArray()
        for (i in 0 until e.length()) e.optJSONObject(i)?.let { if (it.optString("bis") >= heute && !(it.optString("von") <= bis && it.optString("bis") >= von)) keep.put(it) }
        keep.put(JSONObject().put("von", von).put("bis", bis).put("name", bekannt?.first ?: name))
        prefs(ctx).edit().putString("ferien_eigen", keep.toString()).apply()
        if (von <= datum(morgen())) weckerJetztAus(ctx)
        try { Wachmacher.planen(ctx) } catch (_: Exception) {}
        val ersterSchultag = Calendar.getInstance().apply { timeInMillis = d(bis); add(Calendar.DAY_OF_YEAR, 1)
            while (get(Calendar.DAY_OF_WEEK) == Calendar.SATURDAY || get(Calendar.DAY_OF_WEEK) == Calendar.SUNDAY) add(Calendar.DAY_OF_YEAR, 1) }.timeInMillis
        val quelle = when { bis0.isNotBlank() -> ""; bekannt != null -> " (laut Ferienkalender Baden-Württemberg)"; else -> " (laut deinem Kalender)" }
        return "Okay, ${bekannt?.first ?: "Ferien"} von ${schoen(von)} bis ${schoen(bis)}$quelle. So lange keine Wecker und kein lautes Wecken. " +
            "Erster Schultag ist ${schoen(datum(ersterSchultag))} – ab dem Abend davor stelle ich sie wieder."
    }

    /** Ferien vorbei/abbrechen: „ich hab doch wieder Schule“. */
    fun beenden(ctx: Context): String {
        prefs(ctx).edit().putString("ferien_eigen", "[]").putString("frei_tage", "[]").remove("wecker_tag").apply()
        try { Wachmacher.planen(ctx) } catch (_: Exception) {}
        return "Okay, keine Ferien mehr eingetragen – die Wecker laufen wieder nach Plan."
    }

    /** Endet ein ganztägiger Ferien-Eintrag im Kalender, der um [von] läuft? */
    private fun kalenderEnde(ctx: Context, von: String): String? = try {
        Cal.events(ctx, d(von), d(von) + 86_400_000L).filter { it.allDay && Regex("(?i)ferien|urlaub").containsMatchIn(it.title) }
            .maxByOrNull { it.end }?.let { datum(it.end - 1) }
    } catch (_: Exception) { null }

    private fun wort(tag: String): String = when (tag) { datum(tagStart(0)) -> "heute"; datum(tagStart(1)) -> "morgen"; else -> schoen(tag) }

    /** Für die Gesprächs-KI: kurzer Stand. */
    fun stand(ctx: Context): String {
        val h = datum(tagStart(0)); val f = ferienAm(ctx, h) ?: ferienAm(ctx, datum(tagStart(1)))
        return if (f != null) "${f.first} bis ${schoen(f.third)}" else ""
    }
}

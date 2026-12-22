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
 * Wecker über die Uhr-App des Handys (Samsung Uhr): "Wecker um 6", "ich will um 7:30 aufstehen, Wecker um 6:45, 6:50, 7 und 7:05".
 * Jarvis merkt sich, welche Wecker er gestellt hat (gleicher Name "Jarvis"), stellt einen schon vorhandenen nicht doppelt,
 * sondern schaltet ihn wieder ein, und gibt das Morgen-Briefing passend zur Aufsteh-Zeit.
 */
object Wecker {
    private val de = Locale.GERMANY
    const val LABEL = "Vector"
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)

    private fun hm(s: String): Pair<Int, Int>? = Regex("(\\d{1,2})(?:[:.](\\d{2}))?").find(s.trim())?.groupValues?.let {
        val h = it[1].toInt(); val m = it[2].toIntOrNull() ?: 0
        if (h in 0..23 && m in 0..59) h to m else null
    }

    /** Welche Wecker Jarvis gestellt hat: [{h, m, tage:[…]}] */
    fun liste(ctx: Context): JSONArray = try { JSONArray(prefs(ctx).getString("wecker_liste", "[]")) } catch (_: Exception) { JSONArray() }

    private fun days(tage: String): ArrayList<Int>? = when (tage.lowercase().trim()) {
        "werktags", "wochentags", "mo-fr", "schultage" -> arrayListOf(Calendar.MONDAY, Calendar.TUESDAY, Calendar.WEDNESDAY, Calendar.THURSDAY, Calendar.FRIDAY)
        "täglich", "jeden tag", "immer" -> arrayListOf(Calendar.SUNDAY, Calendar.MONDAY, Calendar.TUESDAY, Calendar.WEDNESDAY, Calendar.THURSDAY, Calendar.FRIDAY, Calendar.SATURDAY)
        "wochenende" -> arrayListOf(Calendar.SATURDAY, Calendar.SUNDAY)
        else -> null
    }

    /** Nächster Zeitpunkt für h:m (heute, wenn noch nicht vorbei, sonst morgen). */
    private fun nextAt(h: Int, m: Int): Long {
        val c = Calendar.getInstance().apply { set(Calendar.HOUR_OF_DAY, h); set(Calendar.MINUTE, m); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0) }
        if (c.timeInMillis <= System.currentTimeMillis()) c.add(Calendar.DAY_OF_YEAR, 1)
        return c.timeInMillis
    }

    /**
     * Wecker stellen. zeiten = ["6:45","6:50",…], aufstehen = "7:30" (optional), tage = "" | "werktags" | "täglich" | "wochenende".
     * Läuft die Uhr-App kurz im Hintergrund an (ohne Fenster).
     */
    fun set(ctx: Context, zeiten: List<String>, aufstehen: String = "", tage: String = ""): String {
        val times = zeiten.mapNotNull { hm(it) }.distinct().sortedBy { it.first * 60 + it.second }
        val up = hm(aufstehen)
        if (times.isEmpty() && up == null) return "Für wann soll der Wecker sein?"
        val d = days(tage)
        val list = liste(ctx)
        var neu = 0; var wieder = 0
        for ((h, m) in times) {
            val known = (0 until list.length()).any { list.optJSONObject(it)?.let { o -> o.optInt("h") == h && o.optInt("m") == m } == true }
            val i = Intent(AlarmClock.ACTION_SET_ALARM).putExtra(AlarmClock.EXTRA_HOUR, h).putExtra(AlarmClock.EXTRA_MINUTES, m)
                .putExtra(AlarmClock.EXTRA_MESSAGE, LABEL).putExtra(AlarmClock.EXTRA_SKIP_UI, true).putExtra(AlarmClock.EXTRA_VIBRATE, true)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_NO_ANIMATION)
            if (d != null) i.putExtra(AlarmClock.EXTRA_DAYS, d)
            try { ctx.startActivity(i) } catch (_: Exception) { return "Ich finde keine Wecker-App." }
            if (known) wieder++ else { neu++; list.put(JSONObject().put("h", h).put("m", m).put("tage", tage)) }
            Thread.sleep(900)   // der Uhr-App Zeit lassen, sonst gehen Wecker verloren
        }
        prefs(ctx).edit().putString("wecker_liste", list.toString()).apply()
        // Prüfen, ob die Samsung Uhr den (frühesten) Wecker wirklich übernommen hat
        var hinweis = ""
        if (times.isNotEmpty()) try {
            Thread.sleep(1500)
            val am = ctx.getSystemService(Context.ALARM_SERVICE) as android.app.AlarmManager
            val expected = times.minOf { nextAt(it.first, it.second) }
            val next = am.nextAlarmClock?.triggerTime
            if (next == null || next > expected + 90_000L) {
                val (h, m) = times.first()
                ctx.startActivity(Intent(AlarmClock.ACTION_SET_ALARM).putExtra(AlarmClock.EXTRA_HOUR, h).putExtra(AlarmClock.EXTRA_MINUTES, m)
                    .putExtra(AlarmClock.EXTRA_MESSAGE, LABEL).putExtra(AlarmClock.EXTRA_SKIP_UI, false).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
                hinweis = " Achtung: Die Samsung Uhr hat den Wecker nicht von selbst übernommen – ich hab sie dir geöffnet, tipp dort auf Speichern."
                android.util.Log.w("JarvisWecker", "Wecker nicht übernommen: erwartet $expected, nächster $next")
            }
        } catch (_: Exception) {}
        // Aufsteh-Zeit: dann kommt das Morgen-Briefing (beim nächsten Mal; bei "werktags"/"täglich" jedes Mal)
        val upT = up ?: times.lastOrNull()
        if (upT != null) prefs(ctx).edit().putString("aufstehen", JSONObject().put("h", upT.first).put("m", upT.second).put("tage", tage)
            .put("datum", SimpleDateFormat("yyyy-MM-dd", de).format(Date(nextAt(upT.first, upT.second)))).put("erster", times.firstOrNull()?.let { "%d:%02d".format(it.first, it.second) } ?: "")
            .toString()).apply()
        val zt = times.joinToString(", ") { "%d:%02d".format(it.first, it.second) }
        val day = if (d != null) " ($tage)" else if (times.isNotEmpty() && nextAt(times[0].first, times[0].second) - System.currentTimeMillis() > 12 * 3_600_000L) " für morgen" else ""
        return (if (times.size == 1) "Wecker auf $zt gestellt$day." else "Wecker auf $zt gestellt$day.") +
            (if (wieder > 0 && neu == 0) " Die gab es schon, ich hab sie wieder eingeschaltet." else if (wieder > 0) " $wieder davon gab es schon, die hab ich wieder eingeschaltet." else "") +
            (if (up != null) " Aufstehen um ${"%d:%02d".format(up.first, up.second)} – dann bekommst du dein Tages-Update." else "") + hinweis
    }

    /** Wecker ausschalten: bestimmte Zeiten oder alle von Jarvis. */
    fun off(ctx: Context, zeiten: List<String>): String {
        val times = zeiten.mapNotNull { hm(it) }
        val list = liste(ctx)
        val targets = if (times.isEmpty()) (0 until list.length()).mapNotNull { list.optJSONObject(it)?.let { o -> o.optInt("h") to o.optInt("m") } } else times
        if (targets.isEmpty() && times.isEmpty()) {
            val had = prefs(ctx).contains("wecker_einmal") || prefs(ctx).contains("wecker_offen")
            prefs(ctx).edit().remove("wecker_einmal").remove("wecker_offen").apply()
            return if (had) "Vorgemerkte Wecker gelöscht." else "Ich habe keine Wecker gestellt, die ich ausschalten könnte."
        }
        if (targets.isEmpty()) return "Ich habe keine Wecker gestellt, die ich ausschalten könnte."
        for ((h, m) in targets) {
            val i = Intent(AlarmClock.ACTION_DISMISS_ALARM).putExtra(AlarmClock.EXTRA_ALARM_SEARCH_MODE, AlarmClock.ALARM_SEARCH_MODE_TIME)
                .putExtra(AlarmClock.EXTRA_HOUR, h).putExtra(AlarmClock.EXTRA_MINUTES, m).putExtra(AlarmClock.EXTRA_SKIP_UI, true)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            try { ctx.startActivity(i) } catch (_: Exception) {}
            Thread.sleep(900)
        }
        if (times.isEmpty()) {   // "alle aus": auch Vorgemerktes (morgen einmalig, Erinnerungen) vergessen und nach Name "Jarvis" ausschalten
            try {
                ctx.startActivity(Intent(AlarmClock.ACTION_DISMISS_ALARM).putExtra(AlarmClock.EXTRA_ALARM_SEARCH_MODE, AlarmClock.ALARM_SEARCH_MODE_LABEL)
                    .putExtra(AlarmClock.EXTRA_MESSAGE, "Vector").putExtra(AlarmClock.EXTRA_SKIP_UI, true).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
            } catch (_: Exception) {}
            prefs(ctx).edit().remove("aufstehen").remove("wecker_einmal").remove("wecker_offen").putString("wecker_liste", "[]").apply()
        } else {
            val keep = JSONArray()
            for (k in 0 until list.length()) list.optJSONObject(k)?.let { o -> if ((o.optInt("h") to o.optInt("m")) !in times) keep.put(o) }
            prefs(ctx).edit().putString("wecker_liste", keep.toString()).apply()
        }
        return "Wecker ${targets.joinToString(", ") { "%d:%02d".format(it.first, it.second) }} ausgeschaltet."
    }

    /** Aufsteh-Zeit für heute (Millisekunden) oder null. */
    fun upToday(ctx: Context): Long? {
        val o = try { JSONObject(prefs(ctx).getString("aufstehen", "{}") ?: "{}") } catch (_: Exception) { return null }
        if (!o.has("h")) return null
        val today = SimpleDateFormat("yyyy-MM-dd", de).format(Date())
        val d = days(o.optString("tage"))
        val dow = Calendar.getInstance().get(Calendar.DAY_OF_WEEK)
        if (o.optString("datum") != today && (d == null || dow !in d)) return null
        return Calendar.getInstance().apply { set(Calendar.HOUR_OF_DAY, o.optInt("h")); set(Calendar.MINUTE, o.optInt("m")); set(Calendar.SECOND, 0) }.timeInMillis
    }

    /** Aufsteh-Zeit für den Tag, der um [dayStart] beginnt (einmalig > fester Plan), oder null. */
    fun upFor(ctx: Context, dayStart: Long): Long? {
        val key = dateOf(dayStart)
        val c = Calendar.getInstance().apply { timeInMillis = dayStart }
        val einmal = try { JSONObject(prefs(ctx).getString("wecker_einmal", "{}") ?: "{}").optString(key) } catch (_: Exception) { "" }
        // An freien Tagen (Ferien, „morgen aus“) nur, wenn du für den Tag extra eine Zeit gesagt hast
        if (hm(einmal) == null && (try { Ferien.frei(ctx, c.timeInMillis) } catch (_: Exception) { false })) return null
        val up = hm(einmal) ?: planFor(ctx, c.get(Calendar.DAY_OF_WEEK)) ?: return null
        return c.apply { set(Calendar.HOUR_OF_DAY, up.first); set(Calendar.MINUTE, up.second); set(Calendar.SECOND, 0) }.timeInMillis
    }

    // --- Automatisch: "An Schultagen will ich um 7:10 aufstehen" -> jeden Abend die Wecker für morgen ---------
    const val VORHER_DEFAULT = "25, 20, 15, 5"
    const val NACHHER_DEFAULT = "5, 15, 25"

    /** Minuten vor dem Aufstehen: "25, 20, 5" -> bei 7:10 Wecker um 6:45, 6:50 und 7:05. */
    fun offsets(ctx: Context): List<Int> = (prefs(ctx).getString("wecker_vorher", VORHER_DEFAULT)
        ?.let { if (it.trim() == "25, 20, 10, 5" || it.trim() == "25, 20, 5") VORHER_DEFAULT else it } ?: "")
        .split(',', ';', ' ').mapNotNull { it.trim().removePrefix("-").toIntOrNull() }.filter { it in 1..180 }.distinct().sortedDescending().ifEmpty { listOf(25, 20, 15, 5) }

    /** Minuten NACH dem ersten Klingeln: "5, 15, 25" -> bei "weck mich um 9:15" klingelt es 9:15, 9:20, 9:30 und 9:40. */
    fun nachher(ctx: Context): List<Int> = (prefs(ctx).getString("wecker_nachher", NACHHER_DEFAULT) ?: "")
        .split(',', ';', ' ').mapNotNull { it.trim().removePrefix("+").toIntOrNull() }.filter { it in 1..180 }.distinct().sorted().ifEmpty { listOf(5, 15, 25) }

    /**
     * "Weck mich um 9:15": das ERSTE Klingeln ist um 9:15, danach kommen die Nachzügler.
     * Gegenstück zu wakeOnce ("ich muss um 9:15 aufstehen"), wo alle Wecker davor liegen.
     */
    fun weck(ctx: Context, zeit: String, tage: String = ""): String {
        val t = hm(zeit) ?: return "Für wann soll der Wecker sein?"
        val erst = t.first * 60 + t.second
        val zeiten = (listOf(0) + nachher(ctx)).map { o ->
            val x = (erst + o) % 1440; "%d:%02d".format(x / 60, x % 60)
        }
        return set(ctx, zeiten, "", tage)
    }

    /** Aufsteh-Zeit für einen Tag (Schultag Mo–Fr oder Wochenende) laut Einstellung, sonst null. */
    /** Aufsteh-Zeit je Wochentag (Calendar.SUNDAY=1 … SATURDAY=7), "" = kein Wecker. */
    fun tage(ctx: Context): JSONObject {
        val p = prefs(ctx)
        p.getString("wecker_tage", null)?.let { try { return JSONObject(it) } catch (_: Exception) {} }
        val o = JSONObject(); val sch = p.getString("wecker_schule", "7:10") ?: ""; val we = p.getString("wecker_we", "") ?: ""
        for (d in 1..7) o.put(d.toString(), if (d == Calendar.SATURDAY || d == Calendar.SUNDAY) we else sch)
        return o
    }

    fun planFor(ctx: Context, dow: Int): Pair<Int, Int>? {
        val p = prefs(ctx)
        if (!p.getBoolean("wecker_an", true)) return null
        if (p.contains("wecker_tage")) return hm(tage(ctx).optString(dow.toString()))
        val v = if (dow == Calendar.SATURDAY || dow == Calendar.SUNDAY) p.getString("wecker_we", "") else p.getString("wecker_schule", "7:10")
        return hm(v ?: "")
    }

    fun timesFor(ctx: Context, up: Pair<Int, Int>): List<String> = offsets(ctx).map { o ->
        val t = up.first * 60 + up.second - o; "%d:%02d".format(((t + 1440) % 1440) / 60, ((t + 1440) % 1440) % 60)
    }

    /** Per Sprache: Aufsteh-Zeit für Schultage oder Wochenende festlegen (und, wenn es schon Abend ist, gleich für morgen stellen). */
    fun setPlan(ctx: Context, aufstehen: String, tage: String, vorher: String = ""): String {
        val up = hm(aufstehen) ?: return "Um wie viel Uhr willst du aufstehen?"
        val low = tage.lowercase()
        val we = low.contains("wochenende")
        val names = mapOf("mo" to 2, "di" to 3, "mi" to 4, "do" to 5, "fr" to 6, "sa" to 7, "so" to 1)
        val days = Regex("\\b(mo|di|mi|do|fr|sa|so)\\w*").findAll(low).mapNotNull { names[it.groupValues[1]] }.toSet()
            .ifEmpty { if (we) setOf(7, 1) else setOf(2, 3, 4, 5, 6) }
        val o = tage(ctx); for (d in days) o.put(d.toString(), "%d:%02d".format(up.first, up.second))
        prefs(ctx).edit().putString("wecker_tage", o.toString()).putBoolean("wecker_an", true)
            .apply { if (vorher.isNotBlank()) putString("wecker_vorher", vorher) }.apply()
        prefs(ctx).edit().remove("wecker_tag").apply()   // heute Abend neu stellen
        val ts = timesFor(ctx, up)
        val dn = listOf("", "So", "Mo", "Di", "Mi", "Do", "Fr", "Sa")
        return "Okay: ${days.sortedBy { (it + 5) % 7 }.joinToString(", ") { dn[it] }} aufstehen um ${"%d:%02d".format(up.first, up.second)}. " +
            "Ich stelle dir jeden Abend die Wecker für den nächsten Tag: ${ts.joinToString(", ")}. Dein Tages-Update kommt um ${"%d:%02d".format(up.first, up.second)}."
    }

    private fun dateOf(t: Long) = SimpleDateFormat("yyyy-MM-dd", de).format(Date(t))
    private fun fmt(h: Int, m: Int) = "%d:%02d".format(h, m)
    private fun minus(h: Int, m: Int, d: Int): Pair<Int, Int> { val t = (h * 60 + m - d + 1440) % 1440; return t / 60 to t % 60 }
    private fun dayWord(datum: String): String {
        val t = Calendar.getInstance()
        val today = dateOf(t.timeInMillis); t.add(Calendar.DAY_OF_YEAR, 1); val tom = dateOf(t.timeInMillis)
        return when (datum) { today -> "heute"; tom -> "morgen"; else -> try { SimpleDateFormat("EEEE", de).format(SimpleDateFormat("yyyy-MM-dd", de).parse(datum)!!) } catch (_: Exception) { datum } }
    }

    /** "Ich will morgen um 7:10 aufstehen": nur für diesen Tag (der feste Plan bleibt). Wecker nach "Minuten vorher". */
    fun wakeOnce(ctx: Context, datum: String, zeit: String): String {
        val up = hm(zeit) ?: return "Um wie viel Uhr willst du aufstehen?"
        val times = timesFor(ctx, up)
        val first = hm(times.first())!!
        var d = datum.ifBlank { dateOf(nextAt(first.first, first.second)) }
        // Nach Mitternacht (bis 5 Uhr) meint "morgen" den Morgen nach dem Schlafen, also heute
        val now = Calendar.getInstance()
        val tom = Calendar.getInstance().apply { add(Calendar.DAY_OF_YEAR, 1) }
        if (now.get(Calendar.HOUR_OF_DAY) < 5 && d == dateOf(tom.timeInMillis) && nextAt(first.first, first.second) < tom.timeInMillis - 5 * 3_600_000L) d = dateOf(now.timeInMillis)
        val o = try { JSONObject(prefs(ctx).getString("wecker_einmal", "{}") ?: "{}") } catch (_: Exception) { JSONObject() }
        o.put(d, fmt(up.first, up.second))
        prefs(ctx).edit().putString("wecker_einmal", o.toString()).apply()
        // liegt der Tag schon in den nächsten 24 Stunden: gleich stellen
        val r = if (dateOf(nextAt(first.first, first.second)) == d) {
            prefs(ctx).edit().putString("wecker_tag", d).apply()
            set(ctx, times, fmt(up.first, up.second), "")
        } else "Ich stelle sie am Abend vorher."
        return "Okay, ${dayWord(d)} aufstehen um ${fmt(up.first, up.second)}: Wecker um ${times.joinToString(", ")}. " + if (r.startsWith("Ich stelle")) r else "Gestellt."
    }

    /** "Erinnere mich morgen um 10, dass ich los muss" -> ein Wecker mit dem Text, vorlauf Minuten früher. */
    fun reminder(ctx: Context, datum: String, zeit: String, text: String, vorlauf: Int): String {
        val at = hm(zeit) ?: return "Um wie viel Uhr?"
        val (h, m) = minus(at.first, at.second, vorlauf.coerceIn(0, 120))
        var d = datum.ifBlank { dateOf(nextAt(h, m)) }
        val nowC = Calendar.getInstance(); val tomC = Calendar.getInstance().apply { add(Calendar.DAY_OF_YEAR, 1) }
        if (nowC.get(Calendar.HOUR_OF_DAY) < 5 && d == dateOf(tomC.timeInMillis) && dateOf(nextAt(h, m)) == dateOf(nowC.timeInMillis)) d = dateOf(nowC.timeInMillis)
        val label = text.trim().ifBlank { "Erinnerung" }.take(40)
        val vor = if (vorlauf > 0) " – $vorlauf Minuten vorher, damit du um ${fmt(at.first, at.second)} bereit bist" else ""
        if (dateOf(nextAt(h, m)) == d) {
            setOne(ctx, h, m, label)
            return "Okay, ${dayWord(d)} um ${fmt(h, m)} klingelt ein Wecker: „$label“$vor."
        }
        val a = try { JSONArray(prefs(ctx).getString("wecker_offen", "[]")) } catch (_: Exception) { JSONArray() }
        a.put(JSONObject().put("datum", d).put("h", h).put("m", m).put("text", label))
        prefs(ctx).edit().putString("wecker_offen", a.toString()).apply()
        return "Okay, ${dayWord(d)} um ${fmt(h, m)} kommt ein Wecker: „$label“$vor. Ich stelle ihn am Abend vorher."
    }

    /** Einzelner Wecker mit eigenem Text (Erinnerung), wird nicht in die Aufsteh-Liste übernommen. */
    private fun setOne(ctx: Context, h: Int, m: Int, label: String) {
        try {
            ctx.startActivity(Intent(AlarmClock.ACTION_SET_ALARM).putExtra(AlarmClock.EXTRA_HOUR, h).putExtra(AlarmClock.EXTRA_MINUTES, m)
                .putExtra(AlarmClock.EXTRA_MESSAGE, label).putExtra(AlarmClock.EXTRA_SKIP_UI, true).putExtra(AlarmClock.EXTRA_VIBRATE, true)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_NO_ANIMATION))
            Thread.sleep(900)
        } catch (_: Exception) {}
    }

    /** Aus dem Hintergrund (jede Minute): ab 19 Uhr die Wecker für morgen stellen, wenn morgen ein Tag mit Aufsteh-Zeit ist. */
    fun tick(ctx: Context, frei: (Long) -> Boolean): String? {
        val c = Calendar.getInstance()
        // offene Erinnerungs-Wecker, die jetzt in die nächsten 24 Stunden fallen
        try {
            val a = JSONArray(prefs(ctx).getString("wecker_offen", "[]")); val keep = JSONArray()
            for (i in 0 until a.length()) {
                val o = a.getJSONObject(i)
                if (dateOf(nextAt(o.optInt("h"), o.optInt("m"))) == o.optString("datum")) setOne(ctx, o.optInt("h"), o.optInt("m"), o.optString("text"))
                else if (o.optString("datum") > dateOf(System.currentTimeMillis())) keep.put(o)
            }
            if (keep.length() != a.length()) prefs(ctx).edit().putString("wecker_offen", keep.toString()).apply()
        } catch (_: Exception) {}
        if (c.get(Calendar.HOUR_OF_DAY) < 19) return null
        val tomorrow = Calendar.getInstance().apply { add(Calendar.DAY_OF_YEAR, 1); set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0) }
        val key = SimpleDateFormat("yyyy-MM-dd", de).format(tomorrow.time)
        if (prefs(ctx).getString("wecker_tag", "") == key) return null
        prefs(ctx).edit().putString("wecker_tag", key).apply()
        // Feste Zeiten für den Tag (z. B. Hund 6:45 und 7:00) gelten immer – auch in den Ferien
        val fix = fixFuer(ctx, key)
        if (fix.isNotEmpty()) return set(ctx, fix, "", "")
        val einmal = try { JSONObject(prefs(ctx).getString("wecker_einmal", "{}") ?: "{}").optString(key) } catch (_: Exception) { "" }
        if (hm(einmal) != null) return set(ctx, timesFor(ctx, hm(einmal)!!), einmal, "")   // extra gesagt: auch an freien Tagen
        val up = planFor(ctx, tomorrow.get(Calendar.DAY_OF_WEEK)) ?: return null
        if (frei(tomorrow.timeInMillis)) return Ferien.ferienAm(ctx, key)?.let { "${it.first} – morgen klingelt nichts." } ?: "Morgen ist frei – ich stelle keinen Wecker."
        return set(ctx, timesFor(ctx, up), "%d:%02d".format(up.first, up.second), "")
    }

    // --- Feste Wecker für einen Tag (Hund, früher Termin): genau diese Zeiten -----------------------------------------
    private fun fix(ctx: Context): JSONObject = try { JSONObject(prefs(ctx).getString("wecker_fix", "{}") ?: "{}") } catch (_: Exception) { JSONObject() }
    fun fixFuer(ctx: Context, tag: String): List<String> = fix(ctx).optJSONArray(tag)?.let { a -> (0 until a.length()).map { a.optString(it) } } ?: emptyList()
    fun fixWeg(ctx: Context, tag: String) { val o = fix(ctx); o.remove(tag); prefs(ctx).edit().putString("wecker_fix", o.toString()).apply() }

    /**
     * „Ich muss morgen mit dem Hund raus“: Hund-Zeit (Standard 7:00) und eine Viertelstunde vorher → 6:45 und 7:00.
     * Gilt auch in den Ferien. Liegt der Tag in den nächsten 24 h, sind die Wecker sofort gestellt.
     */
    fun hund(ctx: Context, datum: String, zeit: String): String {
        val p = prefs(ctx)
        val z = hm(zeit) ?: hm(p.getString("hund_zeit", "7:00") ?: "7:00") ?: (7 to 0)
        if (zeit.isNotBlank() && hm(zeit) != null) p.edit().putString("hund_zeit", fmt(z.first, z.second)).apply()
        val vor = p.getInt("hund_vorher", 15)
        val (vh, vm) = minus(z.first, z.second, vor)
        val zeiten = listOf(fmt(vh, vm), fmt(z.first, z.second))
        var d = datum.ifBlank { dateOf(nextAt(vh, vm)) }
        val now = Calendar.getInstance(); val tom = Calendar.getInstance().apply { add(Calendar.DAY_OF_YEAR, 1) }
        if (now.get(Calendar.HOUR_OF_DAY) < 5 && d == dateOf(tom.timeInMillis)) d = dateOf(now.timeInMillis)
        val o = fix(ctx); o.put(d, JSONArray(zeiten))
        // „morgen aus“ für den Tag gilt dann nicht mehr
        val f = try { JSONArray(p.getString("frei_tage", "[]")) } catch (_: Exception) { JSONArray() }
        val fn = JSONArray(); for (i in 0 until f.length()) f.optString(i).takeIf { it != d }?.let { fn.put(it) }
        p.edit().putString("wecker_fix", o.toString()).putString("frei_tage", fn.toString()).apply()
        val sofort = dateOf(nextAt(vh, vm)) == d
        if (sofort) { p.edit().putString("wecker_tag", d).apply(); set(ctx, zeiten, "", "") }
        return "Okay, ${dayWord(d)} mit dem Hund um ${fmt(z.first, z.second)}: Wecker um ${zeiten.joinToString(" und ")}." +
            if (sofort) " Sind gestellt." else " Ich stelle sie am Abend vorher."
    }

    fun openApp(ctx: Context): String = try {
        ctx.startActivity(Intent(AlarmClock.ACTION_SHOW_ALARMS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); "Hier sind deine Wecker."
    } catch (_: Exception) { "Die Uhr-App geht gerade nicht auf." }
}

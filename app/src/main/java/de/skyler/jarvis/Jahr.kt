package de.skyler.jarvis

import android.app.AlarmManager
import android.app.PendingIntent
import android.app.usage.UsageStatsManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Canvas
import android.os.Build
import android.util.Base64
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.File
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

/**
 * Jahresrückblick (jahr.js). Zeigt nur, was wirklich da ist, und sagt dazu, ab wann gezählt wurde.
 * Bildschirmzeit und Apps kommen aus Androids eigener Statistik, der Rest aus Lumis Speicher. Alles bleibt auf dem Handy.
 * Seit 31.12.2026 zählt sie Anfragen und Songs fürs ganze Jahr mit (jahr.json).
 */
object Jahr {
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    private fun datei(ctx: Context) = File(ctx.filesDir, "jahr.json")
    private fun jahr() = Calendar.getInstance().get(Calendar.YEAR)
    fun monat(ts: Long = System.currentTimeMillis()): String = SimpleDateFormat("yyyy-MM", Locale.US).format(Date(ts))
    @Volatile var app: Context? = null

    /** was: groq | nvidia | befehl */
    fun zaehl(was: String) { val c = app ?: return; try { val k = "jahr_${jahr()}_$was"; val mo = "monat_${monat()}"; synchronized(this) { val p = prefs(c); p.edit().putInt(k, p.getInt(k, 0) + 1).putInt("${mo}_$was", p.getInt("${mo}_$was", 0) + 1).putLong("${mo}_seit", p.getLong("${mo}_seit", System.currentTimeMillis())).putLong("jahr_seit", p.getLong("jahr_seit", System.currentTimeMillis())).apply() } } catch (_: Exception) {} }

    @Synchronized private fun lies(ctx: Context): JSONObject = try { JSONObject(datei(ctx).readText()) } catch (_: Exception) { JSONObject() }
    @Synchronized fun song(ctx: Context, titel: String, kuenstler: String, sek: Long) = try {
        val a = lies(ctx); for (j in listOf(jahr().toString(), monat())) merke(a.optJSONObject(j) ?: JSONObject().put("seit", System.currentTimeMillis()).also { a.put(j, it) }, titel, kuenstler, sek)
        datei(ctx).writeText(a.toString())
    } catch (_: Exception) {}
    private fun merke(o: JSONObject, titel: String, kuenstler: String, sek: Long) {
        val s = o.optJSONObject("songs") ?: JSONObject().also { o.put("songs", it) }; val k = titel.take(90) + "\t" + kuenstler.take(60)
        if (s.has(k) || s.length() < 6000) s.put(k, s.optInt(k) + 1); o.put("sek", o.optLong("sek") + (if (sek in 30..900) sek else 180L))
    }
    /** Einmal: die drei Wochen, die sie schon kennt, ins Jahr übernehmen, bevor sie wegfallen. */
    @Synchronized fun anfang(ctx: Context) { app = ctx.applicationContext
        try { if (datei(ctx).exists()) return; val alt = Interests.alles(ctx); val a = JSONObject()
            for (i in 0 until alt.length()) { val e = alt.optJSONObject(i) ?: continue; if (e.optString("k") != "music") continue
                val j = Calendar.getInstance().apply { timeInMillis = e.optLong("ts") }.get(Calendar.YEAR).toString(); val o = a.optJSONObject(j) ?: JSONObject().put("seit", e.optLong("ts")).also { a.put(j, it) }; merke(o, e.optString("t"), e.optString("a"), e.optLong("d")) }
            datei(ctx).writeText(a.toString()) } catch (_: Exception) {} }
    /** Einmal: Songs, die noch mit Datum da sind, auch den Monaten zuordnen (Monatsrückblicke gibt es seit Januar 2027). */
    @Synchronized fun monateAnfang(ctx: Context) { try { val a = lies(ctx); if (a.optBoolean("monate")) return; val alt = Interests.alles(ctx)
        for (i in 0 until alt.length()) { val e = alt.optJSONObject(i) ?: continue; if (e.optString("k") != "music") continue; val ts = e.optLong("ts"); val o = a.optJSONObject(monat(ts)) ?: JSONObject().put("seit", ts).also { a.put(monat(ts), it) }; if (ts < o.optLong("seit")) o.put("seit", ts); merke(o, e.optString("t"), e.optString("a"), e.optLong("d")) }
        datei(ctx).writeText(a.put("monate", true).toString()) } catch (_: Exception) {} }

    /** Alle Lieder, die sie je mitgezählt hat (Jahre, nicht Monate) */
    fun songsGesamt(ctx: Context): Int { val a = lies(ctx); var n = 0; for (k in a.keys()) if (k.length == 4) a.optJSONObject(k)?.optJSONObject("songs")?.let { s -> for (t in s.keys()) n += s.optInt(t) }; return n }

    private fun icon(ctx: Context, pkg: String): String = try {
        val d = ctx.packageManager.getApplicationIcon(pkg); val b = Bitmap.createBitmap(96, 96, Bitmap.Config.ARGB_8888); d.setBounds(0, 0, 96, 96); d.draw(Canvas(b))
        val o = ByteArrayOutputStream(); b.compress(Bitmap.CompressFormat.PNG, 90, o); "data:image/png;base64," + Base64.encodeToString(o.toByteArray(), Base64.NO_WRAP)
    } catch (_: Exception) { "" }

    /** Bildschirmzeit je App in [ab, bis). Vorrang hat Lumis eigene Zählung pro Tag; was davor liegt, kommt aus Androids grober Statistik. Dabei steht, ab wann gezählt wurde. */
    private fun zeiten(ctx: Context, ab: Long, bis: Long, bilder: Boolean): JSONObject? {
        if (!ScreenColors.hasUsageAccess(ctx)) return null
        val m = ctx.getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager; val ende = minOf(bis, System.currentTimeMillis()); val eigen = Handyzeit.zeitraum(ctx, ab, bis)
        var beste: Pair<Long, Map<String, Long>>? = eigen?.let { it.von to it.apps }; var tage: JSONObject? = eigen?.tage
        for (art in listOf(UsageStatsManager.INTERVAL_YEARLY, UsageStatsManager.INTERVAL_MONTHLY, UsageStatsManager.INTERVAL_WEEKLY)) {
            val l = try { m.queryUsageStats(art, ab, ende) } catch (_: Exception) { null } ?: continue
            val gut = l.filter { it.firstTimeStamp >= ab - 2 * 86_400_000L && it.lastTimeStamp <= bis + 86_400_000L && it.totalTimeInForeground > 0 }; if (gut.isEmpty()) continue   // Abschnitte, die davor begannen oder danach weitergehen, zählen nicht
            val von = gut.minOf { it.firstTimeStamp }; val s = HashMap<String, Long>(); for (u in gut) s[u.packageName] = (s[u.packageName] ?: 0L) + u.totalTimeInForeground
            if (beste == null || von < beste.first - 3 * 86_400_000L) { beste = von to s; tage = null }
        }
        val (von, s) = beste ?: return null; val pm = ctx.packageManager
        val weg = pm.queryIntentActivities(android.content.Intent(android.content.Intent.ACTION_MAIN).addCategory(android.content.Intent.CATEGORY_HOME), 0).map { it.activityInfo.packageName }.toSet() + setOf("com.android.systemui")
        val l = s.filter { it.key !in weg && pm.getLaunchIntentForPackage(it.key) != null }.entries.sortedByDescending { it.value }; if (l.isEmpty()) return null
        val apps = JSONArray(); for (e in l.take(6)) apps.put(JSONObject().put("name", try { pm.getApplicationLabel(pm.getApplicationInfo(e.key, 0)).toString() } catch (_: Exception) { e.key }).put("min", e.value / 60_000L).also { if (bilder) it.put("icon", icon(ctx, e.key)) })
        return JSONObject().put("von", von).put("min", l.sumOf { it.value } / 60_000L).put("apps", apps).put("anzahl", l.count { it.value > 60_000L }).also { o -> tage?.let { o.put("tage", it) } }
    }

    private fun tag(y: Int, mo: Int, d: Int = 1) = Calendar.getInstance().apply { clear(); set(y, mo - 1, d, 0, 0, 0) }.timeInMillis
    /** Schlüssel "2026" oder "2026-12" -> [Anfang, Ende) */
    fun spanne(k: String): Pair<Long, Long> { val y = k.take(4).toInt(); return if (k.length > 4) k.substring(5).toInt().let { tag(y, it) to tag(if (it == 12) y + 1 else y, if (it == 12) 1 else it + 1) } else tag(y, 1) to tag(y + 1, 1) }
    /** In den ersten Januartagen ist mit „mein Jahr“ das alte Jahr gemeint. */
    fun jetzigesJahr(): String { val c = Calendar.getInstance(); return (if (c.get(Calendar.DAY_OF_YEAR) <= 20) c.get(Calendar.YEAR) - 1 else c.get(Calendar.YEAR)).toString() }

    fun daten(ctx: Context, k: String, bilder: Boolean = true): JSONObject {
        val y = k.take(4).toInt(); val mon = if (k.length > 4) k.substring(5).toInt() else 0; val (ab, bis) = spanne(k)
        val o = JSONObject().put("jahr", y).put("k", k).put("laeuft", System.currentTimeMillis() < bis).also { if (mon > 0) it.put("monat", mon) }; fun tu(f: () -> Unit) { try { f() } catch (_: Exception) {} }
        tu { val p = ctx.packageManager.getPackageInfo(ctx.packageName, 0); o.put("kennen", p.firstInstallTime).put("build", if (Build.VERSION.SDK_INT >= 28) p.longVersionCode else 0L).put("fakten", Memory.facts(ctx).size) }
        tu { o.put("nutzung", if (ScreenColors.hasUsageAccess(ctx)) zeiten(ctx, ab, bis, bilder) else JSONObject().put("fehlt", true)) }
        tu { anfang(ctx); monateAnfang(ctx); lies(ctx).optJSONObject(k)?.let { m -> val s = m.optJSONObject("songs") ?: JSONObject(); val songs = ArrayList<Pair<String, Int>>(); val ku = HashMap<String, Int>()
            for (n in s.keys()) { val z = s.optInt(n); songs.add(n to z); val a = n.substringAfter("\t").split(",")[0].trim(); if (a.isNotBlank()) ku[a] = (ku[a] ?: 0) + z }
            if (songs.isNotEmpty()) o.put("musik", JSONObject().put("seit", m.optLong("seit")).put("min", m.optLong("sek") / 60).put("verschieden", songs.size)
                .put("songs", JSONArray().apply { songs.sortedByDescending { it.second }.take(5).forEach { put(JSONObject().put("t", it.first.substringBefore("\t")).put("a", it.first.substringAfter("\t")).put("n", it.second)) } })
                .put("kuenstler", JSONArray().apply { ku.entries.sortedByDescending { it.value }.take(5).forEach { put(JSONObject().put("a", it.key).put("n", it.value)) } })) } }
        tu { val f = Alltag.fahrten(ctx).filter { it.optLong("end") in ab until bis }; if (f.isNotEmpty()) { fun km(m: String) = Math.round(f.filter { it.optString("mode") == m }.sumOf { it.optDouble("km") } * 10) / 10.0
            o.put("wege", JSONObject().put("seit", f.minOf { it.optLong("end") }).put("n", f.size).put("km", Math.round(f.sumOf { it.optDouble("km") } * 10) / 10.0).put("rad", km("rad")).put("fuss", km("walk")).put("bahn", km("bahn")).put("auto", km("auto"))
                .put("orte", JSONArray().apply { f.groupingBy { it.optString("to") }.eachCount().filterKeys { it != "zuhause" && it.isNotBlank() }.entries.sortedByDescending { it.value }.take(4).forEach { put(JSONObject().put("ort", it.key).put("n", it.value)) } })) } }
        tu { if (Health.connected(ctx)) { val s = Health.stepsSince(ctx, ab) - (if (bis < System.currentTimeMillis()) Health.stepsSince(ctx, bis).coerceAtLeast(0) else 0L); if (s > 0) o.put("schritte", s) } }
        // Gezählt wird erst seit dem 31.12.2026: Was für 2026 dasteht, war alles im Dezember
        tu { val p = prefs(ctx); val pre = if (mon == 0 || k == "2026-12") "jahr_$y" else "monat_$k"; o.put("anfragen", JSONObject().put("seit", if (pre.startsWith("jahr")) p.getLong("jahr_seit", 0L) else p.getLong("${pre}_seit", 0L)).put("groq", p.getInt("${pre}_groq", 0)).put("nvidia", p.getInt("${pre}_nvidia", 0)).put("befehl", p.getInt("${pre}_befehl", 0))) }
        return o
    }

    // --- Aufheben: Ist ein Monat oder Jahr vorbei, wird sein Rückblick einmal gespeichert und ändert sich nicht mehr ---
    private fun ordner(ctx: Context) = File(ctx.filesDir, "rueckblick").apply { mkdirs() }
    private val SCHLUESSEL = Regex("\\d{4}(-(0[1-9]|1[0-2]))?")
    private fun drin(o: JSONObject) = (o.optJSONObject("nutzung")?.optLong("min") ?: 0L) > 0 || o.has("musik") || o.has("wege") || o.has("schritte")
    /** Fertiger Rückblick aus dem Speicher, sonst frisch gezählt */
    @Synchronized fun holen(ctx: Context, k0: String): JSONObject {
        val k = if (SCHLUESSEL.matches(k0)) k0 else jetzigesJahr(); val f = File(ordner(ctx), "$k.json")
        if (f.exists()) try { return JSONObject(f.readText()) } catch (_: Exception) {}
        val o = daten(ctx, k); val bis = spanne(k).second
        if (System.currentTimeMillis() >= bis && drin(o)) { val fehlt = o.optJSONObject("nutzung")?.let { it.optBoolean("fehlt") } ?: true   // Zugriff fehlt noch: ein paar Tage warten, vielleicht erlaubt er ihn noch
            if (!fehlt || System.currentTimeMillis() > bis + 5 * 86_400_000L) try { val t = File(ordner(ctx), "$k.tmp"); t.writeText(o.toString()); t.renameTo(f) } catch (_: Exception) {} }
        return o
    }
    private fun kurz(o: JSONObject) = JSONObject().put("k", o.optString("k")).put("laeuft", o.optBoolean("laeuft")).put("min", o.optJSONObject("nutzung")?.optLong("min") ?: 0L).put("musik", o.optJSONObject("musik")?.optLong("min") ?: 0L)
        .put("km", o.optJSONObject("wege")?.optDouble("km") ?: 0.0).put("schritte", o.optLong("schritte")).put("anfragen", o.optJSONObject("anfragen")?.let { it.optInt("groq") + it.optInt("nvidia") } ?: 0)
    /** Für Einstellungen → Rückblicke: alles Aufgehobene, dazu der laufende Monat und das laufende Jahr */
    fun liste(ctx: Context): JSONArray { pflege(ctx, false); val a = JSONArray(); val da = ordner(ctx).listFiles()?.map { it.name.removeSuffix(".json") }?.filter { SCHLUESSEL.matches(it) } ?: emptyList()
        for (k in (da + monat() + monat().take(4)).distinct().sortedDescending()) try { a.put(kurz(if (k in da) holen(ctx, k) else daten(ctx, k, false))) } catch (_: Exception) {}
        return a }

    /** Täglich: Handyzeit der letzten Tage sichern, abgelaufene Monate und Jahre aufheben, am Monatsanfang Bescheid geben. */
    fun pflege(ctx: Context, sagen: Boolean) {
        if (BuildConfig.FLAVOR == "lernen") return
        try { Handyzeit.sichern(ctx) } catch (_: Exception) {}
        val c = Calendar.getInstance(); val tag = c.get(Calendar.DAY_OF_MONTH); val stunde = c.get(Calendar.HOUR_OF_DAY); c.set(Calendar.DAY_OF_MONTH, 1); c.add(Calendar.MONTH, -1); val m = monat(c.timeInMillis); val y = m.take(4)
        val mo = try { holen(ctx, m) } catch (_: Exception) { null }; val neuesJahr = m.endsWith("-12"); if (neuesJahr || tag <= 5) try { holen(ctx, (jahr() - 1).toString()) } catch (_: Exception) {}
        if (sagen && tag <= 5 && stunde in 14..21 && mo != null && drin(mo) && prefs(ctx).getString("rueck_gemeldet", "") != m) { prefs(ctx).edit().putString("rueck_gemeldet", m).apply(); val n = NAMEN[m.substring(5).toInt() - 1]
            Alltag.melden(ctx, 374, if (neuesJahr) "Dein $n und dein Jahr $y" else "Dein $n in Zahlen", (if (neuesJahr) "Beide Rückblicke sind fertig." else "Dein Monatsrückblick ist fertig.") + " Du findest ihn in den Einstellungen ganz unten unter Rückblicke.") }
    }
    val NAMEN = listOf("Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember")

    /** Jeden Tag kurz nach 17 Uhr einmal nachsehen */
    fun planen(ctx: Context) { if (BuildConfig.FLAVOR == "lernen") return
        val c = Calendar.getInstance().apply { set(Calendar.HOUR_OF_DAY, 17); set(Calendar.MINUTE, 7); set(Calendar.SECOND, 0); if (timeInMillis <= System.currentTimeMillis() + 60_000L) add(Calendar.DAY_OF_YEAR, 1) }
        try { ctx.getSystemService(AlarmManager::class.java).setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, c.timeInMillis, PendingIntent.getBroadcast(ctx, 7410, Intent(ctx, RueckblickReceiver::class.java), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)) } catch (_: Exception) {} }
}

class RueckblickReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, i: Intent) { val a = ctx.applicationContext; val p = goAsync(); Thread { try { Jahr.pflege(a, true) } catch (_: Exception) {} finally { Jahr.planen(a); p.finish() } }.start() }
}

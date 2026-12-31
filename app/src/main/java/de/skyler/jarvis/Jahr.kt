package de.skyler.jarvis

import android.app.usage.UsageStatsManager
import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.os.Build
import android.util.Base64
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.File
import java.util.Calendar

/**
 * Jahresrückblick (jahr.js). Zeigt nur, was wirklich da ist, und sagt dazu, ab wann gezählt wurde.
 * Bildschirmzeit und Apps kommen aus Androids eigener Statistik, der Rest aus Lumis Speicher. Alles bleibt auf dem Handy.
 * Seit 31.12.2026 zählt sie Anfragen und Songs fürs ganze Jahr mit (jahr.json).
 */
object Jahr {
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    private fun datei(ctx: Context) = File(ctx.filesDir, "jahr.json")
    private fun jahr() = Calendar.getInstance().get(Calendar.YEAR)
    @Volatile var app: Context? = null

    /** was: groq | nvidia | befehl */
    fun zaehl(was: String) { val c = app ?: return; try { val k = "jahr_${jahr()}_$was"; synchronized(this) { val p = prefs(c); p.edit().putInt(k, p.getInt(k, 0) + 1).putLong("jahr_seit", p.getLong("jahr_seit", System.currentTimeMillis())).apply() } } catch (_: Exception) {} }

    @Synchronized private fun lies(ctx: Context): JSONObject = try { JSONObject(datei(ctx).readText()) } catch (_: Exception) { JSONObject() }
    @Synchronized fun song(ctx: Context, titel: String, kuenstler: String, sek: Long) = try {
        val a = lies(ctx); val j = jahr().toString(); val o = a.optJSONObject(j) ?: JSONObject().put("seit", System.currentTimeMillis()).also { a.put(j, it) }
        merke(o, titel, kuenstler, sek); datei(ctx).writeText(a.toString())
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

    private fun icon(ctx: Context, pkg: String): String = try {
        val d = ctx.packageManager.getApplicationIcon(pkg); val b = Bitmap.createBitmap(96, 96, Bitmap.Config.ARGB_8888); d.setBounds(0, 0, 96, 96); d.draw(Canvas(b))
        val o = ByteArrayOutputStream(); b.compress(Bitmap.CompressFormat.PNG, 90, o); "data:image/png;base64," + Base64.encodeToString(o.toByteArray(), Base64.NO_WRAP)
    } catch (_: Exception) { "" }

    /** Bildschirmzeit je App. Android fasst grob zusammen, darum steht dabei, ab wann seine Zählung läuft. */
    private fun zeiten(ctx: Context, ab: Long): JSONObject? {
        if (!ScreenColors.hasUsageAccess(ctx)) return null
        val m = ctx.getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager; val jetzt = System.currentTimeMillis()
        var beste: Pair<Long, Map<String, Long>>? = null
        for (art in listOf(UsageStatsManager.INTERVAL_YEARLY, UsageStatsManager.INTERVAL_MONTHLY)) {
            val l = try { m.queryUsageStats(art, ab, jetzt) } catch (_: Exception) { null } ?: continue
            val gut = l.filter { it.firstTimeStamp >= ab - 2 * 86_400_000L && it.totalTimeInForeground > 0 }; if (gut.isEmpty()) continue   // Abschnitte, die schon letztes Jahr begannen, zählen nicht
            val von = gut.minOf { it.firstTimeStamp }; val s = HashMap<String, Long>(); for (u in gut) s[u.packageName] = (s[u.packageName] ?: 0L) + u.totalTimeInForeground
            if (beste == null || von < beste.first - 3 * 86_400_000L) beste = von to s
        }
        val (von, s) = beste ?: return null; val pm = ctx.packageManager
        val weg = pm.queryIntentActivities(android.content.Intent(android.content.Intent.ACTION_MAIN).addCategory(android.content.Intent.CATEGORY_HOME), 0).map { it.activityInfo.packageName }.toSet() + setOf("com.android.systemui")
        val l = s.filter { it.key !in weg && pm.getLaunchIntentForPackage(it.key) != null }.entries.sortedByDescending { it.value }
        val apps = JSONArray(); for (e in l.take(6)) apps.put(JSONObject().put("name", try { pm.getApplicationLabel(pm.getApplicationInfo(e.key, 0)).toString() } catch (_: Exception) { e.key }).put("min", e.value / 60_000L).put("icon", icon(ctx, e.key)))
        return JSONObject().put("von", von).put("min", l.sumOf { it.value } / 60_000L).put("apps", apps).put("anzahl", l.count { it.value > 60_000L })
    }

    fun daten(ctx: Context): JSONObject {
        // In den ersten Januartagen ist das alte Jahr gemeint
        val c = Calendar.getInstance(); val y = if (c.get(Calendar.DAY_OF_YEAR) <= 20) c.get(Calendar.YEAR) - 1 else c.get(Calendar.YEAR)
        val ab = Calendar.getInstance().apply { set(y, Calendar.JANUARY, 1, 0, 0, 0); set(Calendar.MILLISECOND, 0) }.timeInMillis; val bis = Calendar.getInstance().apply { set(y + 1, Calendar.JANUARY, 1, 0, 0, 0); set(Calendar.MILLISECOND, 0) }.timeInMillis
        val o = JSONObject().put("jahr", y); fun tu(f: () -> Unit) { try { f() } catch (_: Exception) {} }
        tu { val p = ctx.packageManager.getPackageInfo(ctx.packageName, 0); o.put("kennen", p.firstInstallTime).put("build", if (Build.VERSION.SDK_INT >= 28) p.longVersionCode else 0L).put("fakten", Memory.facts(ctx).size) }
        tu { o.put("nutzung", if (ScreenColors.hasUsageAccess(ctx)) zeiten(ctx, ab) else JSONObject().put("fehlt", true)) }
        tu { anfang(ctx); lies(ctx).optJSONObject(y.toString())?.let { m -> val s = m.optJSONObject("songs") ?: JSONObject(); val songs = ArrayList<Pair<String, Int>>(); val k = HashMap<String, Int>()
            for (n in s.keys()) { val z = s.optInt(n); songs.add(n to z); val a = n.substringAfter("\t").split(",")[0].trim(); if (a.isNotBlank()) k[a] = (k[a] ?: 0) + z }
            if (songs.isNotEmpty()) o.put("musik", JSONObject().put("seit", m.optLong("seit")).put("min", m.optLong("sek") / 60).put("verschieden", songs.size)
                .put("songs", JSONArray().apply { songs.sortedByDescending { it.second }.take(5).forEach { put(JSONObject().put("t", it.first.substringBefore("\t")).put("a", it.first.substringAfter("\t")).put("n", it.second)) } })
                .put("kuenstler", JSONArray().apply { k.entries.sortedByDescending { it.value }.take(5).forEach { put(JSONObject().put("a", it.key).put("n", it.value)) } })) } }
        tu { val f = Alltag.fahrten(ctx).filter { it.optLong("end") in ab until bis }; if (f.isNotEmpty()) { fun km(m: String) = Math.round(f.filter { it.optString("mode") == m }.sumOf { it.optDouble("km") } * 10) / 10.0
            o.put("wege", JSONObject().put("seit", f.minOf { it.optLong("end") }).put("n", f.size).put("km", Math.round(f.sumOf { it.optDouble("km") } * 10) / 10.0).put("rad", km("rad")).put("fuss", km("walk")).put("bahn", km("bahn")).put("auto", km("auto"))
                .put("orte", JSONArray().apply { f.groupingBy { it.optString("to") }.eachCount().filterKeys { it != "zuhause" && it.isNotBlank() }.entries.sortedByDescending { it.value }.take(4).forEach { put(JSONObject().put("ort", it.key).put("n", it.value)) } })) } }
        tu { if (Health.connected(ctx)) { val s = Health.stepsSince(ctx, ab); if (s > 0) o.put("schritte", s) } }
        tu { val p = prefs(ctx); o.put("anfragen", JSONObject().put("seit", p.getLong("jahr_seit", 0L)).put("groq", p.getInt("jahr_${y}_groq", 0)).put("nvidia", p.getInt("jahr_${y}_nvidia", 0)).put("befehl", p.getInt("jahr_${y}_befehl", 0))) }
        return o
    }
}

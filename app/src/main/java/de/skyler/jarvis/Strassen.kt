package de.skyler.jarvis

import android.content.Context
import android.util.Log
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.util.concurrent.Executors
import java.util.concurrent.TimeUnit

/**
 * Gelernte Fahrten auf echte Straßen und Radwege legen. GPS-Punkte liegen oft 100 bis 300 m auseinander; gerade verbunden
 * ginge die Linie durch Felder und Häuser. Der Straßendienst von OpenStreetMap (Valhalla, FOSSGIS) findet den wirklich gefahrenen Weg.
 * Jede Fahrt wird nur einmal gefragt, das Ergebnis bleibt auf dem Handy (strassen.dat, nicht in der Konto-Sicherung).
 */
object Strassen {
    private const val TAG = "JarvisStrassen"
    private const val URL = "https://valhalla1.openstreetmap.de/"
    private val http = OkHttpClient.Builder().connectTimeout(10, TimeUnit.SECONDS).readTimeout(30, TimeUnit.SECONDS).build()
    private val werk = Executors.newSingleThreadExecutor { Thread(it, "jarvis-strassen") }
    private var speicher: JSONObject? = null
    private val dran = HashSet<String>()
    private val fehlschlag = HashMap<String, Long>()

    private fun datei(ctx: Context) = File(ctx.filesDir, "strassen.dat")
    @Synchronized private fun alle(ctx: Context): JSONObject = speicher ?: (try { JSONObject(datei(ctx).readText()) } catch (_: Exception) { JSONObject() }).also { speicher = it }

    /** Straßenverlauf zu dieser Fahrt. null = noch nicht bekannt (wird im Hintergrund geholt, danach [fertig]); leer = nicht zuzuordnen. */
    fun zu(ctx: Context, kenn: String, roh: List<DoubleArray>, fertig: () -> Unit): List<DoubleArray>? {
        synchronized(this) {
            alle(ctx).optJSONArray(kenn)?.let { a -> return (0 until a.length() step 2).map { doubleArrayOf(a.getDouble(it), a.getDouble(it + 1)) } }
            if (System.currentTimeMillis() - (fehlschlag[kenn] ?: 0) < 30 * 60_000L || !dran.add(kenn)) return null
        }
        val app = ctx.applicationContext
        werk.execute {
            try {
                val l = suchen(roh)
                synchronized(this) {
                    val s = alle(app); s.put(kenn, JSONArray().apply { l.forEach { put(Math.round(it[0] * 1e5) / 1e5); put(Math.round(it[1] * 1e5) / 1e5) } })
                    while (s.length() > 80) s.remove(s.keys().asSequence().minByOrNull { it.substringBefore('|').toLongOrNull() ?: 0L } ?: break)
                    datei(app).writeText(s.toString())
                }
                fertig()
            } catch (e: Exception) { Log.w(TAG, "$e"); synchronized(this) { fehlschlag[kenn] = System.currentTimeMillis() } }
            synchronized(this) { dran.remove(kenn) }
            Thread.sleep(1500)   // freundlich zum freien Dienst: höchstens eine Anfrage alle anderthalb Sekunden
        }
        return null
    }

    private fun frag(was: String, d: JSONObject): JSONObject = http.newCall(Request.Builder().url(URL + was).header("User-Agent", "Jarvis-Handy/1.0 (privat)")
        .post(d.toString().toRequestBody("application/json".toMediaType())).build()).execute().use { r ->
            val o = JSONObject(r.body?.string() ?: "{}")
            if (r.code == 429 || r.code >= 500) throw RuntimeException("HTTP ${r.code}")   // später nochmal
            o
        }
    private val RAD get() = JSONObject().put("bicycle", JSONObject().put("bicycle_type", "Mountain"))   // Feldwege zählen mit
    private fun form(t: JSONObject): List<DoubleArray> { val l = t.optJSONArray("legs") ?: return emptyList(); return (0 until l.length()).flatMap { Fahrtweg.entpacken(l.getJSONObject(it).optString("shape")) } }

    /** Leere Liste = keine Straßen gefunden, die dazu passen. */
    private fun suchen(roh: List<DoubleArray>): List<DoubleArray> {
        for ((umkreis, genau) in listOf(60 to 25, 100 to 50)) {
            val shape = JSONArray().apply { roh.forEach { put(JSONObject().put("lat", it[0]).put("lon", it[1])) } }
            val o = frag("trace_route", JSONObject().put("shape", shape).put("costing", "bicycle").put("costing_options", RAD).put("shape_match", "map_snap")
                .put("trace_options", JSONObject().put("search_radius", umkreis).put("gps_accuracy", genau).put("breakage_distance", 3000)))
            val teile = ArrayList<List<DoubleArray>>(); o.optJSONObject("trip")?.let { teile.add(form(it)) }
            o.optJSONArray("alternates")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).optJSONObject("trip")?.let { teile.add(form(it)) } }
            var l: List<DoubleArray> = emptyList()
            for (t in teile.filter { it.size > 1 }) {
                if (l.isNotEmpty() && Fahrtweg.meter(l.last()[0], l.last()[1], t[0][0], t[0][1]) > 30) l = l + luecke(l.last(), t[0])
                l = l + t
            }
            l = Fahrtweg.ohneStiche(l)
            if (Fahrtweg.glaubhaft(roh, l)) return l
        }
        return emptyList()
    }

    /** Der Dienst liefert lange Fahrten in Stücken: das fehlende Stück dazwischen als kurze Radroute holen. */
    private fun luecke(a: DoubleArray, b: DoubleArray): List<DoubleArray> {
        Thread.sleep(1200)
        fun p(x: DoubleArray) = JSONObject().put("lat", x[0]).put("lon", x[1])
        val o = frag("route", JSONObject().put("locations", JSONArray().put(p(a)).put(p(b))).put("costing", "bicycle").put("costing_options", RAD))
        val l = o.optJSONObject("trip")?.let { form(it) } ?: return emptyList()
        return if (Fahrtweg.laenge(l) < Fahrtweg.meter(a[0], a[1], b[0], b[1]) * 2.5 + 200) l else emptyList()
    }
}

package de.skyler.jarvis

import android.content.ContentProvider
import android.content.ContentValues
import android.content.Context
import android.content.pm.PackageManager
import android.database.Cursor
import android.net.Uri
import android.os.Bundle
import org.json.JSONArray
import org.json.JSONObject

/**
 * Vector und Vector Lernen auf demselben Handy teilen sich das Lernen (Wunsch 09.12.):
 * Stapel, Trainings, alte Arbeiten, Fächer, Arbeiten aus dem Schul-Kalender, Klasse und Spielstand (XP, Streak).
 *
 * Der große Vector ist der Speicher. Die Lern-App holt sich beim Öffnen seinen Stand und gibt ihren beim Verlassen zurück.
 * Beim allerersten Verbinden wird zusammengeführt statt überschrieben, damit nichts verloren geht.
 * Abgesichert über eine Signatur-Berechtigung: nur Apps mit demselben Schlüssel dürfen dran.
 */
object LernTausch {
    const val PAKET = "de.skyler.jarvis"
    private val URI = Uri.parse("content://$PAKET.lerntausch")
    val KEYS = listOf("lern_stapel", "lern_trainings", "lern_vorlagen", "lern_spiel", "lern_faecher", "schule_eintraege", "schul_klasse", "schul_info", "lern_proben", "stundenplan")
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)

    fun paket(ctx: Context): JSONObject {
        val p = prefs(ctx); val o = JSONObject()
        for (k in KEYS) p.getString(k, null)?.let { o.put(k, it) }
        return o
    }

    fun schreiben(ctx: Context, o: JSONObject) {
        val e = prefs(ctx).edit()
        for (k in KEYS) if (o.has(k)) e.putString(k, o.optString(k))
        e.apply()
    }

    /** Läuft der große Vector (gleicher Schlüssel) auf diesem Handy? */
    fun partner(ctx: Context): Boolean {
        if (ctx.packageName == PAKET) return false
        return try {
            ctx.packageManager.getPackageInfo(PAKET, 0)
            ctx.packageManager.checkSignatures(PAKET, ctx.packageName) == PackageManager.SIGNATURE_MATCH
        } catch (_: Exception) { false }
    }

    private fun aufruf(ctx: Context, methode: String, arg: String? = null): Bundle? = try {
        ctx.contentResolver.call(URI, methode, arg, null)
    } catch (_: Exception) { null }

    /** Lern-App: Stand vom großen Vector holen. Beim ersten Mal zusammenführen. true = verbunden. */
    fun holen(ctx: Context): Boolean {
        if (!partner(ctx)) return false
        val txt = aufruf(ctx, "holen")?.getString("paket") ?: return false
        val fern = try { JSONObject(txt) } catch (_: Exception) { return false }
        val p = prefs(ctx)
        if (!p.getBoolean("lern_tausch_init", false)) {
            val eigen = paket(ctx)
            val zusammen = zusammenfuehren(eigen, fern)
            schreiben(ctx, zusammen)
            p.edit().putBoolean("lern_tausch_init", true).apply()
            aufruf(ctx, "schreiben", zusammen.toString())
        } else schreiben(ctx, fern)
        return true
    }

    /** Lern-App: eigenen Stand zurückgeben. */
    fun geben(ctx: Context): Boolean {
        if (!partner(ctx) || !prefs(ctx).getBoolean("lern_tausch_init", false)) return false
        return aufruf(ctx, "schreiben", paket(ctx).toString())?.getBoolean("ok") == true
    }

    /** Erstes Verbinden: Listen nach id vereinigen (der größere Eintrag gewinnt – er hat mehr Fortschritt), Spielstand: der weitere. */
    private fun zusammenfuehren(a: JSONObject, b: JSONObject): JSONObject {
        val out = JSONObject()
        for (k in KEYS) {
            val x = a.optString(k, ""); val y = b.optString(k, "")
            when {
                x.isBlank() -> if (y.isNotBlank()) out.put(k, y)
                y.isBlank() -> out.put(k, x)
                k == "lern_spiel" -> {
                    val sx = try { JSONObject(x) } catch (_: Exception) { JSONObject() }; val sy = try { JSONObject(y) } catch (_: Exception) { JSONObject() }
                    out.put(k, (if (sx.optInt("xp") >= sy.optInt("xp")) sx else sy).toString())
                }
                k == "lern_faecher" -> out.put(k, (x.split("|") + y.split("|")).map { it.trim() }.filter { it.isNotBlank() }
                    .distinctBy { it.lowercase() }.joinToString("|"))
                k == "schul_klasse" -> out.put(k, y.ifBlank { x })
                else -> {
                    val ax = try { JSONArray(x) } catch (_: Exception) { JSONArray() }; val ay = try { JSONArray(y) } catch (_: Exception) { JSONArray() }
                    val m = LinkedHashMap<String, JSONObject>()
                    for (arr in listOf(ay, ax)) for (i in 0 until arr.length()) arr.optJSONObject(i)?.let { o ->
                        val id = o.optString("id").ifBlank { o.toString().hashCode().toString() }
                        val alt = m[id]; if (alt == null || o.toString().length > alt.toString().length) m[id] = o }
                    out.put(k, JSONArray(m.values.toList()).toString())
                }
            }
        }
        return out
    }
}

/** Im großen Vector: gibt das Lern-Paket heraus und nimmt es entgegen. Nur für Apps mit demselben Schlüssel (Manifest). */
class LernTauschProvider : ContentProvider() {
    override fun onCreate() = true
    override fun call(method: String, arg: String?, extras: Bundle?): Bundle {
        val ctx = context ?: return Bundle()
        return Bundle().apply {
            when (method) {
                "holen" -> putString("paket", LernTausch.paket(ctx).toString())
                "schreiben" -> {
                    val ok = try { LernTausch.schreiben(ctx, JSONObject(arg ?: "{}")); true } catch (_: Exception) { false }
                    putBoolean("ok", ok)
                    try { LernWidget.refresh(ctx) } catch (_: Exception) {}
                }
            }
        }
    }
    override fun query(uri: Uri, p: Array<out String>?, s: String?, a: Array<out String>?, o: String?): Cursor? = null
    override fun getType(uri: Uri): String? = null
    override fun insert(uri: Uri, values: ContentValues?): Uri? = null
    override fun delete(uri: Uri, s: String?, a: Array<out String>?) = 0
    override fun update(uri: Uri, values: ContentValues?, s: String?, a: Array<out String>?) = 0
}

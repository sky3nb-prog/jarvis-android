package de.skyler.jarvis

import android.content.Context
import android.graphics.Color
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.TimeZone

/**
 * Die Farben aus TimeTree haben eine Bedeutung („Grün = Mama“). Welche es gibt und welcher Termin welche hat, schickt der PC
 * mit seinem Stand (pc_timetree.farben); wofür sie stehen, trägt man in den Einstellungen ein (ttfarben.js) oder sagt es ihr.
 * Die Bedeutungen wandern als gemeinsame Einstellung „tt_bedeutung“ auch zum PC.
 */
object TimeTree {
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    private var ts = -1L; private var stand = JSONObject()
    @Synchronized private fun vomPc(ctx: Context): JSONObject {
        val p = prefs(ctx); val t = p.getLong("snap_ts", 0L); if (t == ts) return stand
        ts = t; stand = try { JSONObject(p.getString("brain_snap", "{}") ?: "{}").optJSONObject("tt") ?: JSONObject() } catch (_: Exception) { JSONObject() }; return stand
    }
    private fun bedeutung(ctx: Context) = try { JSONObject(prefs(ctx).getString("tt_bedeutung", "{}") ?: "{}") } catch (_: Exception) { JSONObject() }

    /** Deutscher Name zum Farbwert, so wie man ihn sagen würde */
    fun farbname(hex: String): String {
        val c = try { Color.parseColor(hex.take(7)) } catch (_: Exception) { return "" }
        val h = FloatArray(3); Color.colorToHSV(c, h)
        return when {
            h[2] < 0.22f -> "Schwarz"; h[1] < 0.14f -> if (h[2] > 0.92f) "Weiß" else "Grau"
            h[0] in 14f..44f && h[2] < 0.66f -> "Braun"
            h[0] < 14f || h[0] >= 346f -> if (h[1] < 0.5f && h[2] > 0.85f) "Rosa" else "Rot"
            h[0] < 41f -> "Orange"; h[0] < 68f -> "Gelb"; h[0] < 160f -> if (h[0] < 95f) "Hellgrün" else "Grün"
            h[0] < 196f -> "Türkis"; h[0] < 215f -> "Hellblau"; h[0] < 255f -> "Blau"; h[0] < 292f -> "Lila"; else -> "Rosa"
        }
    }
    /** Eigene Namen aus TimeTree bleiben, die vorgegebenen englischen werden zur deutschen Farbe. */
    private val STANDARD = Regex("(?i)(?:(?:emerald|modern|deep|sky|pastel|midnight|apple|french|coral|bright|soft|light|dark|navy|royal|olive|forest|lime|mint|hot)\\s+)*(?:green|cyan|blue|brown|black|red|rose|pink|orange|violet|purple|yellow|gr[ae]y|white|teal|turquoise|lavender)")
    private fun anzeige(f: JSONObject): String { val n = f.optString("n").trim(); val d = farbname(f.optString("c")); return if (n.isEmpty() || STANDARD.matches(n)) d.ifEmpty { n.ifEmpty { "Farbe" } } else if (d.isEmpty() || n.contains(d, true)) n else "$n ($d)" }
    private fun liste(ctx: Context): List<JSONObject> { val a = vomPc(ctx).optJSONArray("farben") ?: return emptyList(); return (0 until a.length()).mapNotNull { a.optJSONObject(it) } }

    /** Für die Einstellungen: [{k, n, c, b, bsp}] */
    fun farben(ctx: Context): String {
        val b = bedeutung(ctx); val l = liste(ctx); val doppelt = l.groupingBy { anzeige(it) }.eachCount()
        val zahl = HashMap<String, Int>(); val out = JSONArray()
        for (f in l) { var n = anzeige(f); if ((doppelt[n] ?: 0) > 1) { val i = (zahl[n] ?: 0) + 1; zahl[n] = i; n = "$n $i" }
            out.put(JSONObject().put("k", f.optString("k")).put("n", n).put("c", f.optString("c").take(7)).put("b", b.optString(f.optString("k"))).put("bsp", f.optJSONArray("bsp") ?: JSONArray())) }
        return JSONObject().put("farben", out).toString()
    }
    fun setze(ctx: Context, k: String, wert: String) {
        if (k.isBlank()) return
        val b = bedeutung(ctx); val w = wert.trim().take(40); if (w.isEmpty()) b.remove(k) else b.put(k, w)
        prefs(ctx).edit().putString("tt_bedeutung", b.toString()).apply()
        Thread { try { Link.pushSettings(ctx) } catch (_: Exception) {} }.start()
    }

    /** Wofür die Farbe dieses Termins steht („Mama“), sonst leer */
    fun wer(ctx: Context, titel: String, beginn: Long, ganztags: Boolean): String {
        val ev = vomPc(ctx).optJSONObject("ev") ?: return ""
        val f = SimpleDateFormat("yyyyMMddHHmm", Locale.US).apply { if (ganztags) timeZone = TimeZone.getTimeZone("UTC") }
        val k = ev.optString(f.format(Date(beginn)) + "|" + titel.trim().lowercase().replace(Regex("\\s+"), " ")).ifEmpty { return "" }
        return bedeutung(ctx).optString(k)
    }

    private val SAGT = Regex("(?i)^(?:lumi[, ]+)?(?:die farbe |merk dir[,:]? )?(hellgrün|hellblau|grün|blau|rot|gelb|orange|lila|violett|rosa|pink|türkis|braun|schwarz|grau|weiß)(?:e termine)? (?:heißt|heißen|bedeutet|bedeuten|steht für|stehen für|ist|sind|gehört|gehören) (.+)$")
    private val ORT = Regex("(?i)\\s*\\b(?:im|in meinem|in unserem|in|bei|auf) (?:kalender|time ?tree)\\b\\s*")
    fun handle(ctx: Context, text: String): String? {
        if (!Regex("(?i)kalender|time ?tree|die farbe|termine").containsMatchIn(text)) return null
        val t = text.trim().trimEnd('.', '!', '?').replace(ORT, " ").trim()
        val m = SAGT.find(t) ?: return null
        val farbe = m.groupValues[1].lowercase().replace("violett", "lila").replace("pink", "rosa"); val was = m.groupValues[2].trim().removePrefix("immer ").trim().take(40).ifEmpty { return null }
        val l = liste(ctx); if (l.isEmpty()) return "Ich kenne deine TimeTree-Farben noch nicht. Dafür muss ich einmal am PC laufen und TimeTree abgleichen."
        val passt = l.filter { farbname(it.optString("c")).lowercase() == farbe }.ifEmpty { l.filter { farbname(it.optString("c")).lowercase().endsWith(farbe) } }
        if (passt.isEmpty()) return "${m.groupValues[1].replaceFirstChar { it.uppercase() }} finde ich in TimeTree nicht."
        if (passt.size > 1) return "Davon gibt es mehrere. Stell es bitte in den Einstellungen unter Allgemein bei den TimeTree-Farben ein."
        setze(ctx, passt[0].optString("k"), was.replaceFirstChar { it.uppercase() })
        return "Gemerkt. ${m.groupValues[1].replaceFirstChar { it.uppercase() }} steht im Kalender für ${was.replaceFirstChar { it.uppercase() }}."
    }
}

package de.skyler.jarvis

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject

/**
 * Kleiderschrank: deine Sachen als Karten mit Temperaturbereich (gefühlte Temperatur in °C).
 * Jarvis wählt danach – nach der KÄLTESTEN Temperatur der ganzen Strecke (auch Rückweg), Fahrtwind eingerechnet.
 * Drinnen-Ziel (z. B. Oma und Opa): drunter nur, was drinnen passt; die warme Jacke kommt drüber und wird dort ausgezogen.
 * Lernt aus "zu kalt / passt / zu warm" nach Ausflügen (verschiebt die Grenzen langsam).
 *
 * Schichten: drunter (T-Shirt …), mitte (Pulli, Hoodie …), jacke, hose, extra (Mütze, Handschuhe, Schal, Regenhose).
 */
object Wardrobe {
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)

    private fun it(id: String, name: String, icon: String, layer: String, min: Int, max: Int, rain: Boolean = false) =
        JSONObject().put("id", id).put("name", name).put("icon", icon).put("layer", layer).put("min", min).put("max", max).put("rain", rain).put("on", true)

    private fun defaults() = JSONArray()
        .put(it("tshirt", "T-Shirt", "👕", "drunter", -30, 40))
        .put(it("langarm", "Langarmshirt", "👕", "drunter", -30, 12).put("on", false))
        .put(it("pulli", "Pulli", "🧶", "mitte", -30, 14))
        .put(it("hoodie", "Hoodie", "🧥", "mitte", 8, 16).put("on", false))
        .put(it("winterjacke", "Winterjacke", "🧥", "jacke", -30, 7))
        .put(it("softshell", "Softshelljacke", "🧥", "jacke", 6, 13))
        .put(it("duenn", "Dünne Jacke", "🧥", "jacke", 12, 18))
        .put(it("regenjacke", "Regenjacke", "☔", "jacke", 10, 30, rain = true))
        .put(it("lang", "Lange Hose", "👖", "hose", -30, 20))
        .put(it("kurz", "Kurze Hose", "🩳", "hose", 20, 40))
        .put(it("muetze", "Mütze", "🧢", "extra", -30, 4))
        .put(it("handschuhe", "Handschuhe", "🧤", "extra", -30, 5))
        .put(it("schal", "Schal", "🧣", "extra", -30, 1))
        .put(it("regenhose", "Regenhose", "👖", "extra", -30, 30, rain = true).put("on", false))

    /** Ganzer Schrank (mit Standards gefüllt). */
    fun get(ctx: Context): JSONObject {
        val o = try { JSONObject(prefs(ctx).getString("schrank", "{}") ?: "{}") } catch (_: Exception) { JSONObject() }
        if (!o.has("items")) o.put("items", defaults())
        if (!o.has("dickeJacke")) o.put("dickeJacke", true)        // lieber T-Shirt + dicke Jacke als Pulli drunter
        if (!o.has("wind")) o.put("wind", true)                     // Fahrtwind beim Rad/E-Bike
        if (!o.has("drinnen")) o.put("drinnen", 21)                 // so warm ist es drinnen
        if (!o.has("tag_drinnen")) o.put("tag_drinnen", true)       // tagsüber meist drinnen (Schule)
        if (!o.has("orte")) o.put("orte", JSONObject().put("oma und opa", "drinnen").put("opa", "drinnen"))
        if (!o.has("adj")) o.put("adj", 0.0)                        // gelernt: + = dir ist schnell warm, - = dir ist schnell kalt
        if (!o.has("fragen")) o.put("fragen", true)
        return o
    }

    fun save(ctx: Context, o: JSONObject) { prefs(ctx).edit().putString("schrank", o.toString()).apply() }

    fun isIndoor(ctx: Context, place: String?): Boolean {
        if (place.isNullOrBlank()) return false
        val o = get(ctx).optJSONObject("orte") ?: return false
        val k = place.lowercase().trim()
        return o.keys().asSequence().any { (k.contains(it) || it.contains(k)) && o.optString(it) == "drinnen" }
    }

    private fun items(o: JSONObject) = (0 until o.getJSONArray("items").length()).map { o.getJSONArray("items").getJSONObject(it) }.filter { it.optBoolean("on", true) }

    /**
     * Auswahl. coldest = kälteste gefühlte Temperatur unterwegs, warm = wärmste (für kurze Hose), rain = Regen unterwegs,
     * bike = Rad/E-Bike (Fahrtwind), indoor = längere Zeit drinnen am Ziel.
     * Ergebnis: {jacke, oben, hose, extras[], anziehen[], warum, t}
     */
    fun pick(ctx: Context, coldest: Double, warm: Double = coldest, rain: Boolean = false, bike: Boolean = true, indoor: Boolean = false): JSONObject {
        val o = get(ctx)
        val adj = o.optDouble("adj", 0.0)
        val wind = if (bike && o.optBoolean("wind", true)) 3.0 else 0.0
        val t = coldest - wind + adj                  // so fühlt es sich unterwegs an (gelernt verschoben)
        val tw = warm - wind / 2 + adj
        val all = items(o)
        fun fits(i: JSONObject, x: Double) = x >= i.optInt("min") && x <= i.optInt("max")
        fun layer(l: String) = all.filter { it.optString("layer") == l }
        // Jacke: warmste nötige für die kälteste Temperatur; bei Regen eine regenfeste, sofern es nicht zu kalt dafür ist
        val jackets = layer("jacke").filter { !it.optBoolean("rain") }.sortedBy { it.optInt("min") }
        val rainJ = layer("jacke").firstOrNull { it.optBoolean("rain") }
        var jacke: JSONObject? = jackets.firstOrNull { fits(it, t) }
        val drunter = layer("drunter").filter { fits(it, if (indoor) o.optDouble("drinnen", 21.0) else t) }.maxByOrNull { -it.optInt("max") }
            ?: layer("drunter").firstOrNull()
        var mitte: JSONObject? = null
        val mid = layer("mitte").filter { fits(it, t) }.minByOrNull { it.optInt("max") }
        if (indoor) {
            // drinnen soll man nicht schwitzen: drunter nur T-Shirt (bzw. was für drinnen passt), dafür die Jacke eine Stufe wärmer
            if (mid != null && jacke != null) jacke = jackets.firstOrNull { it.optInt("min") <= t - 4 && fits(it, t) } ?: jackets.firstOrNull { it.optInt("max") >= t && it.optInt("min") <= t - 4 } ?: jacke
            if (t < 0 && mid != null && o.optDouble("drinnen", 21.0) < 20) mitte = mid
        } else if (mid != null) {
            // Lieber dicke Jacke als Pulli drunter? Dann eine Stufe wärmere Jacke statt Pulli, solange es eine gibt
            val warmer = jackets.firstOrNull { it.optInt("min") <= t - 4 && it.optInt("max") >= t }
            if (o.optBoolean("dickeJacke", true) && warmer != null && warmer.optString("id") != jacke?.optString("id") && t > 0) jacke = warmer
            else mitte = mid
        }
        if (rain && rainJ != null && (jacke == null || t >= rainJ.optInt("min"))) jacke = rainJ
        val hose = layer("hose").firstOrNull { fits(it, tw) && fits(it, t + 4) } ?: layer("hose").minByOrNull { it.optInt("min") }
        val extras = layer("extra").filter { (it.optBoolean("rain") && rain && bike) || (!it.optBoolean("rain") && fits(it, t)) }
        val oben = listOfNotNull(drunter?.optString("name"), mitte?.optString("name")).joinToString(" und ")
        val anz = JSONArray().apply { listOfNotNull(jacke, drunter, mitte, hose).forEach { put(it.optString("name")) }; extras.forEach { put(it.optString("name")) } }
        val warum = buildString {
            append("Am kältesten ${"%.0f".format(coldest)} °C")
            if (wind > 0) append(", mit Fahrtwind gefühlt ${"%.0f".format(coldest - wind)} °C")
            if (adj != 0.0) append(" (angepasst ${if (adj > 0) "+" else ""}${"%.1f".format(adj)}°)")
            append(" – ")
            append(jacke?.optString("name") ?: "keine Jacke")
            if (indoor) append(", drunter ${oben.ifBlank { "T-Shirt" }}, weil du drinnen sitzt")
            else if (oben.isNotBlank()) append(", drunter $oben")
            if (rain) append(", Regen unterwegs")
            append(".")
        }
        return JSONObject().put("jacke", jacke?.optString("name") ?: "keine").put("oben", oben.ifBlank { "T-Shirt" })
            .put("hose", hose?.optString("name") ?: "lange Hose").put("extras", JSONArray(extras.map { it.optString("name") }))
            .put("anziehen", anz).put("warum", warum).put("t", t).put("ids", JSONArray(listOfNotNull(jacke, drunter, mitte, hose).map { it.optString("id") } + extras.map { it.optString("id") }))
    }

    /** Für die KI: fester Satz, was er anzieht (die KI formuliert nur). */
    fun line(p: JSONObject): String = "ANZIEHEN (fest, nicht ändern): Jacke: ${p.optString("jacke")}; oben: ${p.optString("oben")}; Hose: ${p.optString("hose")}" +
        (if ((p.optJSONArray("extras")?.length() ?: 0) > 0) "; dazu: ${(0 until p.getJSONArray("extras").length()).joinToString(", ") { p.getJSONArray("extras").getString(it) }}" else "") +
        ". Grund: ${p.optString("warum")}"

    /** Ausflug merken (für die Frage "zu kalt / passt / zu warm" danach). */
    fun rememberTrip(ctx: Context, p: JSONObject, where: String) {
        prefs(ctx).edit().putString("schrank_letzt", JSONObject().put("pick", p).put("wo", where).put("ts", System.currentTimeMillis()).toString()).apply()
    }

    fun lastTrip(ctx: Context): JSONObject? = try { JSONObject(prefs(ctx).getString("schrank_letzt", "") ?: "") } catch (_: Exception) { null }

    /**
     * Abends: was hattest du drinnen an, was draußen, und warst du überhaupt draußen?
     *  drinnen / draussen = getragene Teile, v = -1 zu kalt / 0 passt / +1 zu warm,
     *  t = kälteste gefühlte Temperatur draußen heute, raus = "nie" | "kurz" | "viel".
     *
     * Die Temperaturgrenzen eines Teils beschreiben das Wetter DRAUSSEN. An einem Tag, an dem er gar nicht
     * raus war, sagt das Außenwetter nichts über seine Sachen – dann wird nichts verschoben (vorher hat ein
     * reiner Drinnen-Tag die Grenzen still verbogen). War er nur kurz draußen, zählt die Rückmeldung halb.
     */
    fun dayFeedback(ctx: Context, drinnen: List<String>, draussen: List<String>, v: Int, t: Double?, raus: String): String {
        val o = get(ctx)
        val arr = o.getJSONArray("items")
        val tt = t?.let { Math.round(it).toInt() }
        val halb = raus == "kurz"
        var n = 0
        if (raus != "nie") {
            for (i in 0 until arr.length()) {
                val it = arr.getJSONObject(i)
                if (it.optString("id") !in draussen || it.optBoolean("rain")) continue
                n++
                if (tt == null) continue
                val mn = it.optInt("min"); val mx = it.optInt("max")
                val schritt = if (halb) 0 else 1      // nur kurz draußen: Grenze bis an die Temperatur, nicht darüber hinaus
                when {
                    v < 0 && tt >= mn - 1 -> it.put("min", minOf(mx - 1, maxOf(mn, tt) + schritt))
                    v > 0 && tt <= mx + 1 -> it.put("max", maxOf(mn + 1, minOf(mx, tt) - schritt))
                    v == 0 -> { if (tt < mn) it.put("min", tt); if (tt > mx) it.put("max", tt) }
                }
            }
            val gewicht = if (halb) 0.5 else 1.0
            o.put("adj", (o.optDouble("adj", 0.0) + gewicht * when { v < 0 -> -0.25; v > 0 -> 0.25; else -> 0.0 }).coerceIn(-5.0, 5.0))
        }
        val log = o.optJSONArray("log") ?: JSONArray()
        log.put(JSONObject().put("ts", System.currentTimeMillis()).put("v", v).put("t", t ?: 0.0)
            .put("ids", JSONArray(if (raus == "nie") drinnen else draussen))
            .put("drinnen", JSONArray(drinnen)).put("draussen", JSONArray(draussen))
            .put("raus", raus).put("abend", true))
        while (log.length() > 60) log.remove(0)
        o.put("log", log).put("abend_tag", java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.GERMANY).format(java.util.Date(System.currentTimeMillis() - Alltag.lateShift() * 86_400_000L)))
        if (raus == "nie") o.put("drinnen_tage", o.optInt("drinnen_tage") + 1)
        save(ctx, o)
        val temp = if (tt != null) " bei $tt °" else ""
        if (raus == "nie") return when {
            v < 0 -> "Notiert: dir war drinnen zu kalt. Fürs Wetter draußen lerne ich daraus nichts – da warst du ja nicht."
            v > 0 -> "Notiert: drinnen zu warm. Am Schrank ändere ich nichts, draußen warst du heute nicht."
            else -> "Alles klar, reiner Drinnen-Tag. Notiert – am Schrank schraube ich nichts, dafür bräuchte ich dich draußen."
        }
        val kurz = if (halb) " Weil du nur kurz draußen warst, zähle ich das nur halb." else ""
        return when {
            v < 0 -> "Notiert: $n Teile waren$temp zu kalt – ich ziehe dich da künftig wärmer an.$kurz"
            v > 0 -> "Notiert: $n Teile waren$temp zu warm – künftig etwas luftiger.$kurz"
            else -> "Super, gemerkt: das passt$temp."
        }
    }

    /** Was du heute (bis 5 Uhr: gestern) angegeben hast – für den Tagesrückblick. */
    fun today(ctx: Context): JSONObject {
        val o = get(ctx)
        val day = java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.GERMANY).format(java.util.Date(System.currentTimeMillis() - Alltag.lateShift() * 86_400_000L))
        if (o.optString("abend_tag") != day) return JSONObject().put("done", false)
        val log = o.optJSONArray("log") ?: return JSONObject().put("done", false)
        val e = (0 until log.length()).mapNotNull { log.optJSONObject(it) }.lastOrNull { it.optBoolean("abend") } ?: return JSONObject().put("done", false)
        val arr = o.getJSONArray("items")
        fun liste(key: String): List<String> = e.optJSONArray(key)?.let { a -> (0 until a.length()).map { x -> a.optString(x) } } ?: emptyList()
        fun namen(ids: List<String>) = (0 until arr.length()).mapNotNull { arr.optJSONObject(it) }
            .filter { it.optString("id") in ids }.map { it.optString("icon") + " " + it.optString("name") }
        val ids = liste("ids")
        return JSONObject().put("done", true).put("names", JSONArray(namen(ids)))
            .put("drinnen", JSONArray(namen(liste("drinnen")))).put("draussen", JSONArray(namen(liste("draussen"))))
            .put("raus", e.optString("raus", "viel"))
            .put("v", e.optInt("v")).put("t", e.optDouble("t"))
    }

    /** Rückmeldung: -1 zu kalt, 0 passt, +1 zu warm. Verschiebt langsam (0,5° pro Antwort, höchstens ±5°). */
    fun feedback(ctx: Context, v: Int): String {
        val o = get(ctx)
        val adj = (o.optDouble("adj", 0.0) + when { v < 0 -> -0.5; v > 0 -> 0.5; else -> 0.0 }).coerceIn(-5.0, 5.0)
        o.put("adj", adj)
        val log = o.optJSONArray("log") ?: JSONArray()
        log.put(JSONObject().put("ts", System.currentTimeMillis()).put("v", v).put("t", lastTrip(ctx)?.optJSONObject("pick")?.optDouble("t") ?: 0.0))
        while (log.length() > 40) log.remove(0)
        o.put("log", log)
        save(ctx, o)
        prefs(ctx).edit().remove("schrank_letzt").apply()
        return when { v < 0 -> "Notiert – beim nächsten Mal ziehe ich dich wärmer an."; v > 0 -> "Notiert – nächstes Mal etwas luftiger."; else -> "Super, dann passt es so." }
    }
}

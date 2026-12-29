package de.skyler.jarvis

import android.app.KeyguardManager
import android.content.Context
import android.provider.ContactsContract
import org.json.JSONArray
import org.json.JSONObject

/**
 * Was Vector schreibt, wenn du einen Anruf wegdrückst. Drei Arten, jede bei jedem Mal anders formuliert:
 *  - "eigen": aus deinen Textblöcken (Anfang, Grund, Danach), die du beim Klingeln antippst
 *  - "kurz":  kann gerade nicht, ohne Grund
 *  - "vector": Vector stellt sich als dein Assistent vor und sagt ab
 * Die Blöcke stehen in den Einstellungen unter Leute & Anrufe → Anruf-Butler. {name} = Vorname des Anrufers.
 */
object Anruf {
    val GRUPPEN = listOf("anfang", "grund", "danach")
    private val STANDARD = mapOf(
        "anfang" to listOf("Sorry {name}", "Hey {name}", "Hi {name}"),
        "grund" to listOf("bin gerade beim Essen", "bin unterwegs", "bin in der Schule", "bin gerade mitten in was drin"),
        "danach" to listOf("ich ruf dich später zurück", "schreib mir einfach kurz", "ich melde mich in 10 Minuten"),
        "kurz" to listOf("Kann gerade nicht, ich melde mich später.", "Geht gerade leider nicht, ich ruf dich später zurück.", "Passt gerade nicht, ich meld mich nachher bei dir.", "Kann gerade nicht rangehen, meld mich später."),
        "vector" to listOf("ist gerade beschäftigt", "kann gerade nicht ans Handy", "hat gerade die Hände voll"))

    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    private fun liste(a: JSONArray?) = if (a == null) null else (0 until a.length()).map { a.optString(it).trim() }.filter { it.isNotEmpty() }

    /** Alle Blöcke. Eine Gruppe, die du nie geändert hast, kommt aus dem Standard; leer geräumt bleibt leer. */
    fun bloecke(ctx: Context): Map<String, List<String>> {
        val o = try { JSONObject(prefs(ctx).getString("anruf_bloecke", "{}") ?: "{}") } catch (_: Exception) { JSONObject() }
        return STANDARD.mapValues { (k, v) -> liste(o.optJSONArray(k)) ?: v }
    }

    /** Dein Name für „…s persönlicher Assistent“: selbst eingetragen, sonst der Vorname aus deinem eigenen Kontakt-Profil. */
    fun ich(ctx: Context): String {
        prefs(ctx).getString("anruf_ich", null)?.let { return it.trim() }
        return try {
            ctx.contentResolver.query(ContactsContract.Profile.CONTENT_URI, arrayOf(ContactsContract.Profile.DISPLAY_NAME), null, null, null)
                ?.use { if (it.moveToFirst()) vorname(it.getString(0) ?: "") else "" } ?: ""
        } catch (_: Exception) { "" }
    }
    fun umformulieren(ctx: Context) = prefs(ctx).getBoolean("anruf_ki", true)

    fun stand(ctx: Context): String = JSONObject().put("ich", ich(ctx)).put("ki", umformulieren(ctx))
        .put("bloecke", JSONObject().apply { bloecke(ctx).forEach { (k, v) -> put(k, JSONArray(v)) } }).toString()

    fun setze(ctx: Context, json: String) {
        val o = JSONObject(json); val e = prefs(ctx).edit()
        if (o.has("ich")) e.putString("anruf_ich", o.optString("ich").trim().take(40))
        if (o.has("ki")) e.putBoolean("anruf_ki", o.optBoolean("ki"))
        o.optJSONObject("bloecke")?.let { b ->
            val sauber = JSONObject()
            for (k in STANDARD.keys) if (b.has(k)) sauber.put(k, JSONArray((liste(b.optJSONArray(k)) ?: emptyList()).map { it.take(160) }.distinct().take(12)))
            e.putString("anruf_bloecke", sauber.toString())
        }
        e.apply()
    }

    /** „Max Mustermann 🎮“ → „Max“, aber „Tante Inge“ und „Dr. Klein“ bleiben zusammen. */
    fun vorname(voll: String): String {
        val t = voll.replace(Regex("[^\\p{L}\\p{N} .'’-]"), " ").trim().split(Regex("\\s+")).filter { it.isNotEmpty() && it.any(Char::isLetterOrDigit) }
        if (t.isEmpty()) return ""
        val titel = setOf("tante", "onkel", "oma", "opa", "herr", "frau", "dr.", "dr", "prof.", "prof", "familie")
        return if (t[0].lowercase() in titel && t.size > 1) t[0] + " " + t.last() else t[0]
    }
    private fun genitiv(n: String) = if (n.last().lowercaseChar() in "sßxz") "$n’" else n + "s"
    private fun gross(s: String) = s.replaceFirstChar { it.uppercase() }
    /** Name einsetzen; ohne Namen verschwindet die Lücke samt Leerzeichen. */
    private fun fuell(t: String, name: String) = t.replace("{name}", name).replace(Regex("\\s+"), " ").replace(Regex("\\s+([,.!?])"), "$1").trim()
    private fun ende(t: String) = if (t.isEmpty() || t.last() in ".!?…" || !t.last().isLetterOrDigit()) t else "$t."
    private fun ohneEnde(t: String) = t.trimEnd('.', ',', ' ')

    /** Aus den angetippten Blöcken einen Text bauen. [n] bestimmt die Variante. */
    fun baue(anfang: String, grund: String, danach: String, name: String, n: Int): String {
        val a = ohneEnde(fuell(anfang, name)); val g = ohneEnde(fuell(grund, name)); val d = ohneEnde(fuell(danach, name))
        val rest = when {
            g.isEmpty() || d.isEmpty() -> ende(g + d)
            else -> if (Math.floorMod(n / 2, 2) == 0) "$g. " + ende(gross(d)) else ende("$g, $d")
        }
        return when {
            a.isEmpty() -> gross(rest)
            rest.isEmpty() -> ende(a)
            a.last() in "!?" -> "$a " + gross(rest)
            else -> if (Math.floorMod(n, 2) == 0) "$a, $rest" else "$a! " + gross(rest)
        }
    }

    /** Nächste Variante, nie zweimal hintereinander dieselbe. */
    private fun naechste(ctx: Context, art: String, von: Int): Int {
        if (von <= 1) return 0
        val alt = prefs(ctx).getInt("anruf_dreh_$art", -1)
        val neu = (0 until von).filter { it != alt }.random()
        prefs(ctx).edit().putInt("anruf_dreh_$art", neu).apply()
        return neu
    }

    fun kurz(ctx: Context, name: String): String {
        val l = bloecke(ctx).getValue("kurz").ifEmpty { STANDARD.getValue("kurz") }
        return gross(ende(fuell(l[naechste(ctx, "kurz", l.size)], vorname(name))))
    }

    /** Läuft gerade ein Modus, nimmt Vector den echten Grund, sonst einen aus deiner Liste. */
    private fun echterGrund(ctx: Context) = when (Modes.current(ctx)) {
        "schule" -> "ist gerade in der Schule"; "fokus" -> "lernt gerade"; "gaming" -> "ist gerade mitten in einem Spiel"
        "kino" -> "schaut gerade einen Film"; "nacht" -> "schläft schon"; else -> ""
    }

    fun vector(ctx: Context, name: String): String {
        val l = bloecke(ctx).getValue("vector").ifEmpty { STANDARD.getValue("vector") }
        val grund = echterGrund(ctx).ifEmpty { l[naechste(ctx, "grund", l.size)] }
        return vectorText(ich(ctx), vorname(name), ohneEnde(grund), naechste(ctx, "vector", 4))
    }

    fun vectorText(ich: String, wer: String, grund: String, n: Int): String {
        val hallo = if (wer.isEmpty()) "Hallo" else "Hallo $wer"
        val rolle = if (ich.isEmpty()) "der persönliche Assistent" else genitiv(ich) + " persönlicher Assistent"
        // Ohne eingetragenen Namen gibt es kein Subjekt für den Grund, dann bleibt er allgemein
        val warum = if (ich.isEmpty()) "Der Anruf passt gerade leider nicht" else "$ich " + fuell(grund, wer)
        val schluss = if (ich.isEmpty()) listOf("Ich richte aus, dass du angerufen hast.", "Ich gebe den Anruf weiter.")
            else listOf("Ich sage Bescheid, dass du angerufen hast.", "$ich meldet sich später bei dir.")
        return when (Math.floorMod(n, 4)) {
            0 -> "$hallo, hier ist Vector, $rolle. $warum. ${schluss[0]}"
            1 -> "$hallo, hier ist Vector, $rolle. $warum. ${schluss[1]}"
            2 -> "$hallo, Vector hier, $rolle. $warum. ${schluss[1]}"
            else -> "$hallo, hier schreibt Vector, $rolle. $warum. ${schluss[0]}"
        }
    }

    /**
     * „Eigene Nachricht“ in deinem Stil umformulieren (dauert 1–2 Sekunden). Inhalt bleibt genau der aus den Blöcken:
     * kommt etwas Unpassendes oder Neues dazu, geht der gebaute Text raus.
     */
    fun persoenlich(ctx: Context, fertig: String, name: String): String {
        if (!umformulieren(ctx)) return fertig
        val neu = try {
            Stil.write(ctx, "Formuliere genau diese Nachricht neu, in deinen Worten, bei jedem Mal etwas anders. Sag NICHTS, was nicht drinsteht, " +
                "lass nichts weg und behalte Zeiten und Zahlen. Er kann gerade nicht ans Telefon gehen. Nachricht: „$fertig“", chat = Chats.norm(name))
        } catch (_: Exception) { "" }.trim().trim('"', '„', '“')
        return if (passt(fertig, neu)) neu else fertig
    }

    fun passt(alt: String, neu: String): Boolean {
        val zahlen = { t: String -> Regex("\\d+").findAll(t).map { it.value }.toList().sorted() }
        return neu.length in 6..(alt.length * 2 + 30) && !neu.contains('\n') && !neu.contains("{") && zahlen(alt) == zahlen(neu)
    }

    /** Vorschau für die Einstellungen. */
    fun probe(ctx: Context, art: String, json: String): String = try {
        val o = JSONObject(json); val name = o.optString("name").ifBlank { "Max" }
        when (art) {
            "kurz" -> kurz(ctx, name); "vector" -> vector(ctx, name)
            else -> baue(o.optString("anfang"), o.optString("grund"), o.optString("danach"), vorname(name), o.optInt("n"))
        }
    } catch (_: Exception) { "" }

    fun gesperrt(ctx: Context) = try { ctx.getSystemService(KeyguardManager::class.java).isKeyguardLocked } catch (_: Exception) { false }
}

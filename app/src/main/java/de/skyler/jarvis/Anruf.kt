package de.skyler.jarvis

import android.app.KeyguardManager
import android.content.Context
import android.provider.ContactsContract
import org.json.JSONArray
import org.json.JSONObject

/**
 * Was Vector schreibt, wenn ein Anruf weggedrückt wird. Drei Arten, jede bei jedem Mal anders formuliert:
 *  - "eigen":  nach deinen Vorgaben – pro Person, pro Situation (Modus wie Schule oder Gaming) oder für alle. Du gibst nur
 *              Begrüßung und Stichworte vor, die Nachricht formuliert er selbst in deinem Stil. Gilt auch, wenn er von selbst wegdrückt.
 *  - "kurz":   kann gerade nicht, ohne Grund
 *  - "vector": Vector stellt sich als dein Assistent vor und sagt ab
 * Eingestellt wird das unter Leute & Anrufe → „Was er bei Anrufen schreibt“ (anruf.js). {name} = Vorname des Anrufers.
 */
object Anruf {
    private val STANDARD = mapOf(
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

    private fun regeln(ctx: Context) = try { JSONObject(prefs(ctx).getString("anruf_regeln", "{}") ?: "{}") } catch (_: Exception) { JSONObject() }
    private fun leute(ctx: Context): List<JSONObject> = regeln(ctx).optJSONArray("leute").let { a -> if (a == null) emptyList() else (0 until a.length()).mapNotNull { a.optJSONObject(it) } }

    fun stand(ctx: Context): String {
        val m = Modes.cfg(ctx)
        val lagen = (0 until m.length()).mapNotNull { m.optJSONObject(it) }.filter { it.optString("id").let { i -> i.isNotBlank() && i != "aus" } }
            .sortedBy { if (it.optString("id") == "schule") 0 else 1 }
            .map { JSONObject().put("id", it.optString("id")).put("n", it.optString("n")).put("text", it.optString("absage")).put("still", it.optString("anrufe") == "still") }
        val namen = (try { Leute.list(ctx).let { a -> (0 until a.length()).map { a.optJSONObject(it)?.optString("name") ?: "" } } } catch (_: Exception) { emptyList() }).filter { it.isNotBlank() }.distinct().take(60)
        return JSONObject().put("ich", ich(ctx)).put("gruss", regeln(ctx).optString("gruss")).put("text", prefs(ctx).getString("absage", "") ?: "")
            .put("leute", JSONArray(leute(ctx))).put("lagen", JSONArray(lagen)).put("namen", JSONArray(namen))
            .put("bloecke", JSONObject().apply { bloecke(ctx).forEach { (k, v) -> put(k, JSONArray(v)) } }).toString()
    }

    fun setze(ctx: Context, json: String) {
        val o = JSONObject(json); val e = prefs(ctx).edit()
        if (o.has("ich")) e.putString("anruf_ich", o.optString("ich").trim().take(40))
        if (o.has("text")) e.putString("absage", o.optString("text").trim().take(400))
        if (o.has("gruss") || o.has("leute")) {
            val r = regeln(ctx); if (o.has("gruss")) r.put("gruss", o.optString("gruss").trim().take(80))
            o.optJSONArray("leute")?.let { a -> r.put("leute", JSONArray((0 until a.length()).mapNotNull { a.optJSONObject(it) }.filter { it.optString("name").isNotBlank() }.take(60)
                .map { p -> JSONObject().apply { for (k in listOf("name", "gruss", "text", "schule")) put(k, p.optString(k).trim().take(if (k == "name" || k == "gruss") 80 else 400)) } })) }
            e.putString("anruf_regeln", r.toString())
        }
        o.optJSONObject("bloecke")?.let { b ->
            val sauber = JSONObject()
            for (k in STANDARD.keys) if (b.has(k)) sauber.put(k, JSONArray((liste(b.optJSONArray(k)) ?: emptyList()).map { it.take(160) }.distinct().take(12)))
            e.putString("anruf_bloecke", sauber.toString())
        }
        e.apply()
        // Situationen sind die Modi: derselbe Text wie im Modi-Fenster, nur hier an einem Ort
        o.optJSONObject("lage")?.let { l -> val m = Modes.cfg(ctx); val id = l.optString("id")
            for (i in 0 until m.length()) m.optJSONObject(i)?.takeIf { it.optString("id") == id }?.put("absage", l.optString("text").trim().take(200)); Modes.setCfg(ctx, m, true) }
    }

    // ---------- Eigene Nachricht: welche Vorgabe gilt? ----------
    class Vorgabe(val gruss: String, val stichworte: String)

    /** „Mama“ passt auf „Mama ❤️“, „Max“ auf „Max Müller“; steht beides da, gewinnt der genauere Eintrag. */
    private fun person(ctx: Context, name: String): JSONObject? {
        val w = Chats.norm(name).split(" ").toSet()
        return leute(ctx).filter { p -> Chats.norm(p.optString("name")).split(" ").filter { it.isNotEmpty() }.let { it.isNotEmpty() && w.containsAll(it) } }
            .maxByOrNull { Chats.norm(it.optString("name")).length }
    }

    /** Reihenfolge: Person in der Schule → Situation → Person → für alle. Die Begrüßung kommt immer von der Person, wenn sie eine hat. */
    fun vorgabe(ctx: Context, name: String, lage: String = Modes.current(ctx)): Vorgabe {
        val p = person(ctx, name); val m = Modes.cfg(ctx)
        val situation = (0 until m.length()).mapNotNull { m.optJSONObject(it) }.firstOrNull { lage.isNotBlank() && lage != "aus" && it.optString("id") == lage }?.optString("absage")?.trim() ?: ""
        val text = listOf(if (lage == "schule") p?.optString("schule") else "", situation, p?.optString("text"), prefs(ctx).getString("absage", "")).firstOrNull { !it.isNullOrBlank() } ?: ""
        val v = vorname(name)
        val gruss = listOf(p?.optString("gruss"), regeln(ctx).optString("gruss")).firstOrNull { !it.isNullOrBlank() }
            ?: if (v.isEmpty()) "" else listOf("Hey {name}", "Hi {name}", "Sorry {name}")[naechste(ctx, "gruss", 3)]
        return Vorgabe(ohneEnde(fuell(gruss, v)), fuell(text.replace("\n", ", "), v))
    }

    /** Die eigene Nachricht: Begrüßung fest, der Rest jedes Mal neu aus den Stichworten formuliert (dauert 1–2 Sekunden). */
    fun eigen(ctx: Context, name: String, lage: String = Modes.current(ctx)): String {
        val v = vorgabe(ctx, name, lage)
        if (v.stichworte.isBlank()) return verbinde(v.gruss, kurz(ctx, ""))
        val zuletzt = liste(try { JSONArray(prefs(ctx).getString("anruf_zuletzt", "[]")) } catch (_: Exception) { null }) ?: emptyList()
        val aufgabe = java.util.concurrent.FutureTask {
            Stil.write(ctx, "Jemand ruft dich an und du kannst nicht rangehen. Schreib ${vorname(name).ifEmpty { "der Person" }} dazu EINE kurze Nachricht, 1 bis 2 Sätze, in Ich-Form.\n" +
                "Das soll drinstehen (alles, und nichts dazuerfinden, Uhrzeiten und Zahlen genau so): ${v.stichworte}\n" +
                "Schreib OHNE Begrüßung, die steht schon davor." +
                (if (zuletzt.isEmpty()) "" else "\nFormuliere es deutlich anders als deine letzten: " + zuletzt.joinToString(" | ")), chat = Chats.norm(name))
        }
        Thread(aufgabe, "jarvis-anruf-text").start()
        val ki = try { aufgabe.get(15, java.util.concurrent.TimeUnit.SECONDS) } catch (_: Exception) { "" }.trim().trim('"', '„', '“').trim()
        val rest = ohneGruss(ki, vorname(name))
        if (!passt(v.stichworte, rest)) return verbinde(v.gruss, notfalls(ctx, v.stichworte))
        prefs(ctx).edit().putString("anruf_zuletzt", JSONArray((zuletzt + rest).takeLast(6)).toString()).apply()
        return verbinde(v.gruss, rest)
    }

    /** Ohne Internet oder KI: die Stichworte so, wie sie dastehen. Klingen sie nach einer Anweisung („sag ihr …“), lieber der neutrale Satz. */
    private fun notfalls(ctx: Context, st: String) =
        if (Regex("\\b(sag|sage|frag|frage|schreib|er|ihr|ihm|ihn)\\b", RegexOption.IGNORE_CASE).containsMatchIn(st)) kurz(ctx, "") else ende(ohneEnde(st))

    fun verbinde(gruss: String, rest: String): String = when {
        gruss.isEmpty() -> gross(rest); rest.isEmpty() -> ende(gruss)
        gruss.last().isLetterOrDigit() -> "$gruss, " + if (Regex("^(Ich|Bin|Kann|Hab|Ruf|Melde|Meld|Sitz|Geht|Passt|Muss|War|Lerne|Schläft)\\b").containsMatchIn(rest)) rest.replaceFirstChar { it.lowercase() } else rest
        else -> "$gruss " + gross(rest)
    }

    /** Hat die KI trotzdem gegrüßt, kommt das weg – sonst stünde „Hey Mama, hey Mama“ da. */
    fun ohneGruss(t: String, name: String): String {
        val n = if (name.isEmpty()) "" else "(\\s+" + Regex.escape(name) + ")?"
        return t.replace(Regex("^(hey+|hi|hallo|moin|servus|na|yo)\\b$n\\s*[,!.]*\\s*", RegexOption.IGNORE_CASE), "")
    }

    fun passt(stichworte: String, neu: String): Boolean {
        val zahlen = { t: String -> Regex("\\d+").findAll(t).map { it.value }.toSet() }
        return neu.length in 6..maxOf(170, stichworte.length * 2 + 80) && !neu.contains('\n') && !neu.contains("{") && zahlen(stichworte) == zahlen(neu)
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

    /** Beispiel für die Einstellungen (nicht auf dem Haupt-Thread aufrufen). */
    fun probe(ctx: Context, art: String, name: String, lage: String): String = try {
        when (art) { "kurz" -> kurz(ctx, name); "vector" -> vector(ctx, name); else -> eigen(ctx, name, lage) }
    } catch (_: Exception) { "" }

    fun gesperrt(ctx: Context) = try { ctx.getSystemService(KeyguardManager::class.java).isKeyguardLocked } catch (_: Exception) { false }
}

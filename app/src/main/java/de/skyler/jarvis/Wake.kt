package de.skyler.jarvis

import android.content.Context

/**
 * Aktivierungswort(e) mit Toleranz: "Lumi", "Lumie", "Lummi" … zählen auch.
 * Mehrere Wörter möglich (Einstellungen: mit Komma trennen).
 */
object Wake {
    fun words(ctx: Context): List<String> {
        val raw = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE).getString("wake_words", "lumi") ?: "lumi"
        return raw.split(",", ";").map { it.trim().lowercase() }.filter { it.length >= 2 }.ifEmpty { listOf("lumi") }
    }

    /** 0 = streng, 1 = normal, 2 = locker */
    fun level(ctx: Context): Int = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE).getInt("wake_level", 1)

    /** Lautschrift-ähnlich vereinfachen, damit ähnlich klingende Schreibweisen gleich werden. */
    fun norm(s: String): String = s.lowercase()
        .replace("ä", "e").replace("ö", "o").replace("ü", "u").replace("ß", "s")
        .replace("dsch", "j").replace("tsch", "j").replace("sch", "j").replace("ch", "j")
        .replace("v", "w").replace("ph", "f")
        .replace("c", "k").replace("q", "k")
        .replace("y", "i").replace("ie", "i")
        .replace(Regex("(.)\\1+"), "$1")      // doppelte Buchstaben
        .replace(Regex("\\b(?:hei|he|hai)(?=lumi)"), "")   // „Heilumi“ = „Hey Lumi“ zusammengezogen
        .replace(Regex("[^a-z0-9 ]"), " ")
        .replace(Regex("\\s+"), " ").trim()

    fun dist(a: String, b: String): Int {
        val d = IntArray(b.length + 1) { it }
        for (i in 1..a.length) {
            var prev = d[0]; d[0] = i
            for (j in 1..b.length) {
                val tmp = d[j]
                d[j] = minOf(d[j] + 1, d[j - 1] + 1, prev + if (a[i - 1] == b[j - 1]) 0 else 1)
                prev = tmp
            }
        }
        return d[b.length]
    }

    /**
     * Wo im Text steckt das Aktivierungswort? Gibt den Rest danach zurück (der Befehl) oder null.
     * Prüft einzelne Wörter und je zwei hintereinander ("jar wis").
     */
    fun find(text: String, words: List<String>, level: Int): String? {
        val gehoert = norm(text).split(" ").filter { it.isNotEmpty() }
        if (gehoert.isEmpty()) return null
        for (w in words) {
            val target = norm(w).replace(" ", "")
            val kurz = target.length <= 5
            val toks = if (target == "lumi") gehoert.map { if (it == "lomi" || it == "lume") "lumi" else it } else gehoert
            // Mit c -> k sitzt die richtige Schreibweise auf Abstand 0, darum reicht hier viel weniger
            // Toleranz als vorher - und weniger Toleranz heißt weniger Fehlalarme ("Sektor", "Doktor").
            // Kurze Namen wie Lumi fast ohne Toleranz, sonst springt sie auf „Lumpi“, „Umi“ oder „Limo“ an.
            val tol = if (kurz) (if (level == 2) 1 else 0) else when (level) { 0 -> 0; 2 -> 2; else -> 1 }
            for (i in toks.indices) {
                for (span in 1..2) {
                    if (i + span > toks.size) continue
                    val cand = toks.subList(i, i + span).joinToString("")
                    if (kotlin.math.abs(cand.length - target.length) > tol + 1) continue
                    if (dist(cand, target) <= tol) {
                        return toks.drop(i + span).joinToString(" ")
                    }
                }
            }
        }
        return null
    }

    // Das kleine Modell im Handy kennt „Lumi“ nicht und schreibt stattdessen das hier (gemessen am 30.12.2026).
    private val KLINGT = Regex("\\b(?:lom[eé]|louis|lumi\\w*|luna|loni|romy|rumi|lohmi|numi)\\b|^(?:du mir|hallo mir|hallo me|heilung nie|lu mir|zu mir)\\b")
    /** Erste, großzügige Stufe: Könnte der Name gefallen sein? Danach hört das große Modell genau hin. */
    fun vielleicht(text: String, words: List<String>): Boolean =
        words.any { norm(it) == "lumi" } && KLINGT.containsMatchIn(text.lowercase().trim()) || words.filter { norm(it).length > 5 }.let { it.isNotEmpty() && find(text, it, 2) != null }
            || words.filter { norm(it).length <= 5 && norm(it) != "lumi" }.let { it.isNotEmpty() && find(text, it, 1) != null }

    /** Ganz sicher gefallen (nur lange Namen wie „Vector“ schreibt das kleine Modell zuverlässig)? */
    fun sicher(text: String, words: List<String>): Boolean = words.filter { norm(it).length > 5 }.let { it.isNotEmpty() && find(text, it, 1) != null }

    /** Notlösung ohne Groq: Der Satz des kleinen Modells muss mit etwas anfangen, das nach „Lumi“ klingt. Rest = Befehl. */
    fun ohneGroq(text: String, words: List<String>): String? {
        val t = text.lowercase().trim().replace(Regex("^(?:hey|hallo|hi|okay) (?!mir|me)"), "")
        if (words.any { norm(it) == "lumi" }) Regex("^(?:lom[eé]|louis|lumi\\w*|lohmi|numi|du mir|hallo mir|hallo me|heilung nie|lu mir)\\b").find(t)?.let { return t.substring(it.value.length).trim() }
        return words.filter { norm(it).length > 5 }.let { if (it.isEmpty()) null else find(t, it, 1) }
    }

    /** Befehl aus dem Originaltext (mit Großbuchstaben/Umlauten) nach dem Aktivierungswort. */
    fun commandAfter(original: String, words: List<String>, level: Int): String? {
        val rest = find(original, words, level) ?: return null
        if (rest.isEmpty()) return ""
        val origToks = original.split(Regex("\\s+")).filter { it.isNotBlank() }
        val n = rest.split(" ").size
        return origToks.takeLast(n).joinToString(" ").trim(' ', ',', '.', '!', '?')
    }
}

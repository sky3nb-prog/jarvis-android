package de.skyler.jarvis

import org.json.JSONObject

/** „Dreh dich mal“, „wink mal“, „tanz“ … – Lumi macht es sofort, ohne die KI zu fragen. Dieselben Sätze wie in pc_geste.py. */
object Geste {
    private val FUELL = "mal bitte nochmal noch einmal jetzt doch kurz kannst könntest würdest magst willst du lumi vector hey und los schnell für mich mir uns auch gerne dann zeig zeige".split(" ").toSet()
    private val MUSTER = listOf(
        "dreh" to "dreh(?:e|st|en)? dich(?: um| im kreis| rum| herum| eine runde| ne runde| um dich selbst)?|dich(?: im kreis| um)? drehen|(?:mach )?eine? (?:drehung|pirouette)|pirouette",
        "wink" to "wink(?:e|en|st)?|sag hallo|winke winke",
        "tanz" to "tanz(?:e|en|t)?(?: was| etwas| eine runde)?|(?:mach )?einen tanz",
        "verbeug" to "verbeug(?:e|st)? dich|dich verbeugen|(?:mach )?eine verbeugung",
        "freu" to "freu(?:e)? dich|dich freuen",
        "spring" to "(?:spring|hüpf)(?:e|en|st)?(?: hoch| in die luft| rum)?|(?:mach )?einen (?:luft)?sprung",
        "nick" to "nick(?:e|en|st)?(?: mit dem kopf)?",
        "schuettel" to "schüttel(?:e|n|st)? (?:den|deinen) kopf|(?:den|deinen) kopf schütteln",
        "trick" to "(?:mach )?(?:einen |ein )?(?:trick|kunststück)",
        "ganz" to "dich ganz|dich(?: komplett| von oben bis unten)|ganz zeigen|dich ganz zeigen",
        "da" to "dich|komm (?:her|raus|zu|zurück|vor)|lass dich (?:sehen|blicken)|wo bist|dich zeigen",
        "weg" to "geh (?:weg|rein)|versteck(?:e)? dich|dich verstecken|geh in die kugel",
        "bleib" to "bleib(?: hier| da| immer da| stehen| bei)|nur (?:du|lumi)",
        "kugel" to "nur (?:die|deine) kugel|nur (?:der|den) globus"
    ).map { it.first to Regex(it.second) }
    private val ANTWORT = mapOf(
        "dreh" to listOf("Bitte sehr.", "Einmal rundherum.", "Na, wie sehe ich aus?"),
        "wink" to listOf("Hallo!", "Huhu!"),
        "tanz" to listOf("Na gut, aber nur kurz.", "Musik wäre noch besser."),
        "verbeug" to listOf("Stets zu Diensten."),
        "freu" to listOf("Juhu!"),
        "spring" to listOf("Hopp!"),
        "nick" to listOf("Jawohl."),
        "schuettel" to listOf("Nein, nein, nein."),
        "trick" to listOf("Pass auf."),
        "ganz" to listOf("Hier bin ich."),
        "da" to listOf("Hier bin ich."),
        "weg" to listOf("Bin dann mal weg. Ruf mich einfach."),
        "bleib" to listOf("Dann bleibe ich hier."),
        "kugel" to listOf("Gut, dann siehst du nur noch meine Kugel.")
    )

    /** Name der Geste oder null. Nur, wenn der ganze Satz darauf passt – „dreh die Musik auf“ ist keine. */
    fun erkenne(text: String): String? {
        val w = text.lowercase().replace(Regex("[^\\p{L} ]"), " ").split(" ").filter { it.isNotBlank() }
        if (w.isEmpty() || w.size > 9) return null
        val roh = w.joinToString(" ")
        val kern = w.filter { it !in FUELL }.joinToString(" ")
        if (Regex("wo bist du|nur du|lass dich (mal )?(sehen|blicken)").matches(roh)) return if (roh == "nur du") "bleib" else "da"
        if (kern == "dich" && !Regex("\\bzeige?\\b").containsMatchIn(roh)) return null
        return MUSTER.firstOrNull { it.second.matches(kern) }?.first
    }

    fun handle(text: String): String? {
        val g = erkenne(text) ?: return null
        Bus.emit("geste", JSONObject().put("name", g))
        return ANTWORT[g]!!.random()
    }
}

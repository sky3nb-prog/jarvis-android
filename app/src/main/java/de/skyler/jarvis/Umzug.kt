package de.skyler.jarvis

import android.content.Context

/** Seit 30.12.2026 heißt sie Lumi. Gespeicherte Einstellungen mit dem alten Namen ziehen einmal um. */
object Umzug {
    fun name(n: String): String = if (n.replace(".", "").trim().lowercase() in setOf("", "vector", "vektor")) "Lumi" else n

    fun los(ctx: Context) {
        val p = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
        if (p.getBoolean("umzug_lumi", false)) return
        val e = p.edit().putBoolean("umzug_lumi", true)
        p.getString("assistant_name", null)?.takeIf { it.isNotBlank() }?.let { e.putString("assistant_name", name(it)) }
        val w = (p.getString("wake_words", "") ?: "").split(",", ";").map { it.trim().lowercase() }.filter { it.isNotEmpty() }
        // Das alte Wort bleibt als zweites stehen, bis du es selbst löschst: „Lumi“ ist kurz und muss sich erst bewähren
        if ("lumi" !in w) e.putString("wake_words", (listOf("lumi") + w.ifEmpty { listOf("vector") }).joinToString(", "))
        e.apply()
    }
}

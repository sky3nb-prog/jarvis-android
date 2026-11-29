package de.skyler.jarvis

import org.json.JSONArray
import org.json.JSONObject

/**
 * Was passiert beim Zuhören wirklich?
 *
 * Grund für diese Datei: "Er aktiviert sich nicht" kann an fünf verschiedenen Stellen liegen, und von
 * außen sehen alle fünf gleich aus. Mikrofon zu? Zu leise? Hat das kleine Modell nichts gemeldet?
 * Hat Groq nichts verstanden? Oder passte das Wort nicht zum Weckwort? Ohne diese Anzeige rate ich,
 * und Raten hat heute drei Versuche gekostet.
 *
 * Sie schreibt nur mit, sie greift nirgends ein. Nichts davon verlässt das Handy.
 */
object Hoeren {

    private const val MAX = 40
    private val zeilen = ArrayDeque<JSONObject>()
    @Volatile var pegel = 0.0            // letzter gemessener Pegel
    @Volatile var grund = 0.0            // Grundrauschen, wie der Dienst es gerade schätzt
    @Volatile var schwelle = 0.0         // ab hier zählt es als Sprache
    @Volatile var mikro = "unbekannt"    // läuft die Aufnahme?
    @Volatile var an = false             // Mitschrift eingeschaltet (nur dann wird notiert)

    fun notiz(art: String, text: String) {
        if (!an) return
        synchronized(zeilen) {
            zeilen.addLast(JSONObject().put("t", System.currentTimeMillis()).put("art", art).put("text", text))
            while (zeilen.size > MAX) zeilen.removeFirst()
        }
    }

    fun werte(p: Double, g: Double, s: Double) { pegel = p; grund = g; schwelle = s }

    fun leeren() { synchronized(zeilen) { zeilen.clear() } }

    fun stand(): JSONObject {
        val arr = JSONArray()
        synchronized(zeilen) { zeilen.reversed().forEach { arr.put(it) } }
        return JSONObject()
            .put("an", an)
            .put("mikro", mikro)
            .put("pegel", Math.round(pegel))
            .put("grund", Math.round(grund))
            .put("schwelle", Math.round(schwelle))
            .put("laeuft", JarvisService.running)
            .put("zeilen", arr)
    }
}

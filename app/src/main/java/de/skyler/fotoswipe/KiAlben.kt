package de.skyler.fotoswipe

import android.content.Context
import android.graphics.Bitmap
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.label.ImageLabeling
import com.google.mlkit.vision.label.defaults.ImageLabelerOptions
import org.json.JSONObject
import java.util.concurrent.ConcurrentHashMap

/**
 * KI-Vorschläge für Alben – komplett auf dem Handy (Google ML Kit, kein Internet, nichts wird hochgeladen).
 * 1. Das Bild bekommt Stichwörter (englisch, z. B. "Bicycle", "Plant").
 * 2. Die werden mit deinen Alben verglichen: über ein kleines Wörterbuch (Bicycle -> Fahrrad, Bike …)
 *    und über das, was du selbst schon einsortiert hast (die App lernt mit).
 * 3. Passt kein vorhandenes Album, schlägt sie ein neues vor (z. B. "Fahrrad").
 */
class KiAlben(private val ctx: Context) {

    data class Label(val text: String, val sicher: Float)
    data class Vorschlag(val name: String, val relPfad: String?, val punkte: Double, val grund: String, val neu: Boolean)

    private val labeler by lazy {
        ImageLabeling.getClient(ImageLabelerOptions.Builder().setConfidenceThreshold(0.5f).build())
    }
    private val cache = ConcurrentHashMap<String, List<Label>>()
    private val prefs by lazy { ctx.getSharedPreferences("foto_swipe_ki", Context.MODE_PRIVATE) }

    fun labelsBekannt(key: String): List<Label>? = cache[key]

    fun erkennen(key: String, bild: Bitmap, fertig: (List<Label>) -> Unit) {
        cache[key]?.let { fertig(it); return }
        try {
            labeler.process(InputImage.fromBitmap(bild, 0))
                .addOnSuccessListener { l ->
                    val liste = l.map { Label(it.text, it.confidence) }.sortedByDescending { it.sicher }.take(8)
                    cache[key] = liste
                    fertig(liste)
                }
                .addOnFailureListener { fertig(emptyList()) }
        } catch (e: Exception) {
            fertig(emptyList())
        }
    }

    // ---------------------------------------------------------------- Lernen
    private fun gelernt(): JSONObject = try { JSONObject(prefs.getString("gelernt", "{}") ?: "{}") } catch (e: Exception) { JSONObject() }

    /** Du hast ein Bild in [album] gelegt -> seine Stichwörter zählen ab jetzt für dieses Album. */
    fun lernen(album: String, labels: List<Label>) {
        if (labels.isEmpty()) return
        val g = gelernt()
        val a = g.optJSONObject(album) ?: JSONObject()
        labels.take(5).forEach { a.put(it.text, a.optInt(it.text, 0) + 1) }
        g.put(album, a)
        prefs.edit().putString("gelernt", g.toString()).apply()
    }

    // ---------------------------------------------------------------- Vorschläge
    fun vorschlaege(labels: List<Label>, alben: List<Pair<String, String>>): List<Vorschlag> {
        if (labels.isEmpty()) return emptyList()
        val g = gelernt()
        val raus = ArrayList<Vorschlag>()
        for ((name, pfad) in alben) {
            val n = name.lowercase()
            var p = 0.0
            var grund = ""
            var bester = 0.0
            val gl = g.optJSONObject(name)
            var summe = 0
            gl?.keys()?.forEach { summe += gl.optInt(it) }
            for (l in labels) {
                var beitrag = 0.0
                if (gl != null && summe > 0) {
                    val anteil = gl.optInt(l.text, 0).toDouble() / summe
                    beitrag += l.sicher * anteil * 3.0
                }
                val woerter = DE[l.text] ?: emptyList()
                if (woerter.any { w -> n.contains(w.lowercase()) || (n.length >= 3 && w.lowercase().contains(n)) }) beitrag += l.sicher * 1.6
                if (n.contains(l.text.lowercase())) beitrag += l.sicher * 1.0
                if (beitrag > bester) { bester = beitrag; grund = woerter.firstOrNull() ?: l.text }
                p += beitrag
            }
            if (p >= 0.45) raus.add(Vorschlag(name, pfad, p, grund, false))
        }
        raus.sortByDescending { it.punkte }
        val oben = raus.take(3).toMutableList()
        // Neue Alben vorschlagen, wenn ein Stichwort klar ist und es dafür noch kein Album gibt
        val vorhanden = alben.map { it.first.lowercase() }.toSet() + oben.map { it.name.lowercase() }
        for (l in labels) {
            if (oben.size >= 4) break
            if (l.sicher < 0.7) continue
            val w = DE[l.text]?.firstOrNull() ?: continue
            if (w.lowercase() in vorhanden) continue
            if (oben.any { it.name.equals(w, true) }) continue
            oben.add(Vorschlag(w, null, l.sicher.toDouble(), l.text, true))
        }
        return oben
    }

    companion object {
        /** ML-Kit-Stichwort -> passende deutsche Albumnamen (das erste Wort ist der Vorschlag für ein neues Album). */
        val DE: Map<String, List<String>> = mapOf(
            "Bicycle" to listOf("Fahrrad", "Bike", "Rad", "MTB", "Mountainbike", "Radfahren"),
            "Motorcycle" to listOf("Motorrad"),
            "Car" to listOf("Autos", "Auto"),
            "Vehicle" to listOf("Fahrzeuge", "Auto"),
            "Bus" to listOf("Bus"),
            "Train" to listOf("Zug", "Bahn"),
            "Airplane" to listOf("Flugzeug", "Urlaub", "Reise"),
            "Boat" to listOf("Boot", "Urlaub"),
            "Dog" to listOf("Hund", "Hunde", "Tiere"),
            "Cat" to listOf("Katze", "Katzen", "Tiere"),
            "Bird" to listOf("Vögel", "Vogel", "Tiere"),
            "Horse" to listOf("Pferd", "Pferde", "Tiere"),
            "Pet" to listOf("Tiere", "Hund", "Katze"),
            "Plant" to listOf("Natur", "Pflanzen"),
            "Flower" to listOf("Blumen", "Natur"),
            "Tree" to listOf("Natur", "Wald", "Bäume"),
            "Forest" to listOf("Wald", "Natur"),
            "Grass" to listOf("Natur"),
            "Sky" to listOf("Himmel", "Natur"),
            "Cloud" to listOf("Himmel", "Wolken"),
            "Mountain" to listOf("Berge", "Natur", "Wandern"),
            "Lake" to listOf("See", "Natur"),
            "River" to listOf("Fluss", "Natur"),
            "Waterfall" to listOf("Natur"),
            "Beach" to listOf("Strand", "Urlaub", "Meer"),
            "Sea" to listOf("Meer", "Urlaub", "Strand"),
            "Snow" to listOf("Schnee", "Winter"),
            "Sunset" to listOf("Sonnenuntergang", "Himmel"),
            "Food" to listOf("Essen", "Food"),
            "Pizza" to listOf("Essen"),
            "Cake" to listOf("Essen", "Kuchen"),
            "Selfie" to listOf("Selfies", "Selfie", "Ich"),
            "Smile" to listOf("Freunde", "Leute", "Familie"),
            "Team" to listOf("Freunde", "Verein", "Team"),
            "Christmas" to listOf("Weihnachten"),
            "Monitor" to listOf("PC", "Gaming", "Technik", "Setup"),
            "Computer" to listOf("PC", "Technik", "Setup"),
            "Musical instrument" to listOf("Musik"),
            "Building" to listOf("Stadt", "Gebäude"),
            "Skyscraper" to listOf("Stadt"),
            "Bridge" to listOf("Stadt"),
            "Toy" to listOf("Spielzeug"),
            "Sports" to listOf("Sport"),
            "Football" to listOf("Fußball", "Sport"),
            "Paper" to listOf("Dokumente", "Schule"),
            "Handwriting" to listOf("Schule", "Notizen"),
            "Poster" to listOf("Poster"),
            "Fireworks" to listOf("Silvester", "Feuerwerk"),
            "Party" to listOf("Party", "Freunde"),
        )
    }
}

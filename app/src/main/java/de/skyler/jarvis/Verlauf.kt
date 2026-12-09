package de.skyler.jarvis

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject

/**
 * Eure gemeinsame Geschichte – der Teil, der aus einem Assistenten einen Freund macht.
 *
 * Warum das nötig war: Im Gedächtnis standen bisher nur Fakten ("mag Döner", "Schwester heißt Lisa").
 * Fakten machen keinen Freund. Ein Freund weiß, was PASSIERT ist, fragt hinterher nach, wie es
 * ausgegangen ist, und hat eine eigene Meinung, die morgen noch dieselbe ist. Genau diese drei Dinge
 * liegen hier:
 *
 *   ERLEBT    – datierte Momente ("Bio-Arbeit verhauen", "Scania gekauft"), nicht Eigenschaften.
 *   OFFEN     – Momente mit einem Ausgang, der noch fehlt. Er fragt von selbst nach. Einmal.
 *   HALTUNG   – was ER selbst von etwas hält. Einmal gebildet, bleibt es. Sonst hat er jeden Tag
 *               eine neue Meinung, und das merkt man sofort.
 *
 * Und ein zweiter Punkt, der genauso wichtig ist: Nicht alles kommt in jede Anfrage. 300 Erinnerungen
 * gleichzeitig heißt, dass keine davon auffällt. Hier wird ausgewählt, was zum GERADE Gesagten passt.
 *
 * Gegenstück am PC: pc_verlauf.py – gleiche Felder, gleiche Regeln.
 */
object Verlauf {
    private const val MAX = 400

    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)

    private fun alle(ctx: Context): JSONArray =
        try { JSONArray(prefs(ctx).getString("verlauf", "[]")) } catch (_: Exception) { JSONArray() }

    private fun speichern(ctx: Context, arr: JSONArray) {
        val liste = (0 until arr.length()).mapNotNull { arr.optJSONObject(it) }
            .sortedBy { it.optLong("t") }.takeLast(MAX)
        prefs(ctx).edit().putString("verlauf", JSONArray(liste).toString()).apply()
    }

    private fun jetzt() = System.currentTimeMillis() / 1000

    /**
     * Kurze Kennung, die er aussprechen und zurückgeben kann. WICHTIG: aus der Sekunde allein darf sie
     * nicht kommen – wer drei Momente in derselben Sekunde merkt, bekommt sonst dreimal dieselbe Kennung,
     * und dann schließt er hinterher den falschen Faden.
     */
    private fun neueId(arr: JSONArray, p: String): String {
        val da = (0 until arr.length()).mapNotNull { arr.optJSONObject(it)?.optString("id") }.toSet()
        val grund = p + (jetzt() % 100000).toString(36)
        for (i in 0 until 400) {
            val k = if (i == 0) grund else grund + i.toString(36)
            if (k !in da) return k
        }
        return grund + (System.currentTimeMillis() % 1296).toString(36)
    }

    // --- Schreiben ----------------------------------------------------------------------------

    /**
     * Einen Moment merken. [inTagen] > 0 heißt: der Ausgang fehlt noch, in so vielen Tagen darf er
     * danach fragen. Gibt die kurze Kennung zurück, mit der er den Faden später schließt.
     */
    fun merken(ctx: Context, text: String, art: String = "", inTagen: Int = 0): String {
        val t = text.trim().trim('.', '!', ' ')
        if (t.length < 3) return ""
        val arr = alle(ctx)
        // Schon da? Dann nicht doppelt – aber die Zeit auffrischen.
        for (i in 0 until arr.length()) {
            val o = arr.optJSONObject(i) ?: continue
            if (o.optString("text").equals(t, true)) { o.put("t", jetzt()); speichern(ctx, arr); return o.optString("id") }
        }
        val id = neueId(arr, "m")
        val o = JSONObject().put("id", id).put("t", jetzt()).put("text", t).put("art", art.trim())
        if (inTagen > 0) o.put("offen", true).put("faellig", jetzt() + inTagen.coerceAtMost(60) * 86400L)
        arr.put(o)
        speichern(ctx, arr)
        return id
    }

    /** Eine eigene Haltung festlegen. Die bleibt – darum wird sie überschrieben, nicht angehäuft. */
    fun haltung(ctx: Context, thema: String, meinung: String) {
        val th = thema.trim().trim('.', '!', ' ')
        val me = meinung.trim().trim('.', '!', ' ')
        if (th.length < 2 || me.length < 2) return
        val arr = alle(ctx)
        for (i in 0 until arr.length()) {
            val o = arr.optJSONObject(i) ?: continue
            if (o.optString("art") == "haltung" && o.optString("thema").equals(th, true)) {
                o.put("text", me).put("t", jetzt()); speichern(ctx, arr); return
            }
        }
        arr.put(JSONObject().put("id", neueId(arr, "h")).put("t", jetzt())
            .put("art", "haltung").put("thema", th).put("text", me))
        speichern(ctx, arr)
    }

    /** Nachgefragt und Antwort bekommen: Faden zu, der Ausgang wird Teil der Geschichte. */
    fun schliessen(ctx: Context, id: String, wie: String): Boolean {
        val arr = alle(ctx)
        for (i in 0 until arr.length()) {
            val o = arr.optJSONObject(i) ?: continue
            if (o.optString("id") == id.trim()) {
                o.remove("offen"); o.remove("faellig")
                val w = wie.trim().trim('.', '!', ' ')
                if (w.length > 2) o.put("text", o.optString("text") + " – " + w)
                speichern(ctx, arr)
                return true
            }
        }
        return false
    }

    /** Er hat gefragt, aber keine Antwort bekommen: nicht ewig weiterfragen, in drei Tagen nochmal. */
    fun verschieben(ctx: Context, id: String, tage: Int = 3) {
        val arr = alle(ctx)
        for (i in 0 until arr.length()) {
            val o = arr.optJSONObject(i) ?: continue
            if (o.optString("id") == id.trim() && o.optBoolean("offen")) {
                o.put("faellig", jetzt() + tage * 86400L)
                o.put("gefragt", o.optInt("gefragt") + 1)
                if (o.optInt("gefragt") >= 3) { o.remove("offen"); o.remove("faellig") }   // dreimal reicht
                speichern(ctx, arr)
                return
            }
        }
    }

    /** Gedächtnisseite: genau einen Eintrag löschen. */
    fun weg(ctx: Context, id: String): Boolean {
        val arr = alle(ctx); val bleibt = JSONArray(); var weg = false
        for (i in 0 until arr.length()) { val o = arr.optJSONObject(i) ?: continue; if (o.optString("id") == id) weg = true else bleibt.put(o) }
        if (weg) speichern(ctx, bleibt)
        return weg
    }

    /** Gedächtnisseite: Text eines Eintrags ändern (Haltung: die Meinung). */
    fun aendern(ctx: Context, id: String, text: String): Boolean {
        val t = text.trim(); if (t.length < 2) return false
        val arr = alle(ctx)
        for (i in 0 until arr.length()) { val o = arr.optJSONObject(i) ?: continue; if (o.optString("id") == id) { o.put("text", t); speichern(ctx, arr); return true } }
        return false
    }

    fun vergessen(ctx: Context, suche: String): Int {
        val s = suche.trim().lowercase()
        if (s.length < 3) return 0
        val arr = alle(ctx)
        val bleibt = JSONArray()
        var weg = 0
        for (i in 0 until arr.length()) {
            val o = arr.optJSONObject(i) ?: continue
            if (o.optString("text").lowercase().contains(s) || o.optString("thema").lowercase().contains(s)) weg++ else bleibt.put(o)
        }
        if (weg > 0) speichern(ctx, bleibt)
        return weg
    }

    // --- Lesen --------------------------------------------------------------------------------

    private fun worte(s: String): Set<String> =
        s.lowercase().replace("ä", "a").replace("ö", "o").replace("ü", "u").replace("ß", "ss")
            .split(Regex("[^a-z0-9]+")).filter { it.length >= 4 }.toSet()

    /** Wie lange her, in Worten – "vor 3 Tagen" sagt mehr als ein Datum. */
    fun wann(ts: Long): String {
        val d = ((jetzt() - ts) / 86400L).toInt()
        return when {
            d <= 0 -> "heute"
            d == 1 -> "gestern"
            d < 7 -> "vor $d Tagen"
            d < 14 -> "letzte Woche"
            d < 60 -> "vor ${d / 7} Wochen"
            else -> "vor ${d / 30} Monaten"
        }
    }

    /**
     * Die Momente, die zum gerade Gesagten passen. Punkte für gemeinsame Wörter, Punkte für
     * "ist noch nicht lange her" – die zwei neuesten sind immer dabei, damit er den Anschluss hat.
     */
    fun passend(ctx: Context, frage: String, n: Int = 6): List<JSONObject> {
        val arr = alle(ctx)
        val momente = (0 until arr.length()).mapNotNull { arr.optJSONObject(it) }.filter { it.optString("art") != "haltung" }
        if (momente.isEmpty()) return emptyList()
        val f = worte(frage)
        val neueste = momente.sortedBy { it.optLong("t") }.takeLast(2)
        val punkte = momente.associateWith { o ->
            val gemeinsam = worte(o.optString("text") + " " + o.optString("art")).count { it in f }
            val tage = ((jetzt() - o.optLong("t")) / 86400L).toInt()
            gemeinsam * 4.0 + (14 - tage).coerceIn(0, 14) / 3.0 + (if (o.optBoolean("offen")) 2.0 else 0.0)
        }
        return (neueste + momente.sortedByDescending { punkte[it] ?: 0.0 })
            .distinctBy { it.optString("id") }
            .filter { (punkte[it] ?: 0.0) > 0.0 || it in neueste }
            .take(n)
            .sortedBy { it.optLong("t") }
    }

    /** Fäden, bei denen der Ausgang fehlt und die Wartezeit um ist. Nach einem Monat ist es erledigt. */
    fun offene(ctx: Context): List<JSONObject> {
        val arr = alle(ctx)
        return (0 until arr.length()).mapNotNull { arr.optJSONObject(it) }
            .filter { it.optBoolean("offen") && it.optLong("faellig") <= jetzt() && jetzt() - it.optLong("t") < 30 * 86400L }
            .sortedBy { it.optLong("faellig") }
    }

    /**
     * Ein Faden wurde ihm vorgelegt. Ob er wirklich gefragt hat, entscheidet er selbst im Moment –
     * darum wird hier nur mitgezählt. Nach achtmal Vorlegen ohne Antwort ist der Faden erledigt:
     * irgendwann ist es nicht mehr Interesse, sondern Nachbohren.
     */
    private fun angeboten(ctx: Context, ids: List<String>) {
        if (ids.isEmpty()) return
        val arr = alle(ctx)
        var dran = false
        for (i in 0 until arr.length()) {
            val o = arr.optJSONObject(i) ?: continue
            if (o.optString("id") !in ids) continue
            val n = o.optInt("gefragt") + 1
            o.put("gefragt", n)
            if (n >= 8) { o.remove("offen"); o.remove("faellig") }
            dran = true
        }
        if (dran) speichern(ctx, arr)
    }

    fun haltungen(ctx: Context, frage: String, n: Int = 4): List<JSONObject> {
        val arr = alle(ctx)
        val h = (0 until arr.length()).mapNotNull { arr.optJSONObject(it) }.filter { it.optString("art") == "haltung" }
        if (h.isEmpty()) return emptyList()
        val f = worte(frage)
        return h.filter { worte(it.optString("thema") + " " + it.optString("text")).any { w -> w in f } }.take(n)
    }

    /** Was davon in den Systemtext gehört – ausgewählt, nicht alles. */
    fun block(ctx: Context, frage: String): String {
        val sb = StringBuilder()
        val m = passend(ctx, frage)
        if (m.isNotEmpty()) {
            sb.append("\nEURE GESCHICHTE\n")
            sb.append("Das habt ihr zusammen erlebt. Du redest darüber wie einer, der dabei war: beiläufig, ohne ")
            sb.append("Aufzählen, ohne vorzuführen, dass du es weißt. Nur wenn es gerade passt.\n")
            m.forEach { sb.append("- ").append(wann(it.optLong("t"))).append(": ").append(it.optString("text")).append('\n') }
        }
        val o = offene(ctx)
        if (o.isNotEmpty()) {
            sb.append("\nOFFENE FÄDEN\n")
            sb.append("Da fehlt dir noch, wie es ausgegangen ist. Passt der Moment, frag GENAU EINEN davon kurz nach – ")
            sb.append("nicht mehr als einen, und nicht, wenn er gerade erkennbar etwas anderes will oder es ihm schlecht geht.\n")
            val zeigen = o.take(3)
            zeigen.forEach { sb.append("- [").append(it.optString("id")).append("] ").append(it.optString("text"))
                .append(" (seit ").append(wann(it.optLong("t"))).append(")\n") }
            sb.append("Antwortet er darauf, schließ den Faden mit der Aktion faden_zu. Weicht er aus, lass es und frag nicht nochmal.\n")
            angeboten(ctx, zeigen.map { it.optString("id") })
        }
        val h = haltungen(ctx, frage)
        if (h.isNotEmpty()) {
            sb.append("\nDAS HÄLTST DU DAVON\n")
            sb.append("Deine eigene Meinung, von früher. Du bleibst dabei – es sei denn, er überzeugt dich mit einem Argument.\n")
            h.forEach { sb.append("- ").append(it.optString("thema")).append(": ").append(it.optString("text")).append('\n') }
        }
        return sb.toString()
    }

    /** Für die Einstellungen: alles, was gespeichert ist, zum Ansehen und Löschen. */
    fun liste(ctx: Context): JSONArray {
        val arr = alle(ctx)
        val out = JSONArray()
        for (i in arr.length() - 1 downTo 0) {
            val o = arr.optJSONObject(i) ?: continue
            out.put(JSONObject().put("id", o.optString("id")).put("wann", wann(o.optLong("t")))
                .put("art", o.optString("art")).put("thema", o.optString("thema"))
                .put("text", o.optString("text")).put("offen", o.optBoolean("offen")))
        }
        return out
    }
}

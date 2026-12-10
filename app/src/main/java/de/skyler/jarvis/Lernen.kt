package de.skyler.jarvis

import android.annotation.SuppressLint
import android.content.Context
import android.media.AudioFormat
import android.media.AudioRecord
import android.media.MediaRecorder
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.util.Locale
import java.util.concurrent.TimeUnit
import kotlin.math.max
import kotlin.math.min

/**
 * Lernen: Hausaufgaben oder Unterrichtsblätter abfotografieren, daraus macht Vector Lernkarten.
 * Jeder Stapel hängt an einem Fach und wahlweise an einer Arbeit/einem Test aus [Schule]; ohne Arbeit
 * landet er einfach im Fach-Topf und kann trotzdem jederzeit abgefragt werden.
 *
 * Abgefragt wird in drei Spielarten – sagen, schreiben, Quiz. Richtig beantwortete Karten rutschen
 * eine Leitner-Box hoch und kommen länger nicht dran, falsche fallen zurück auf Anfang.
 */
object Lernen {
    private val http = OkHttpClient.Builder().connectTimeout(15, TimeUnit.SECONDS).readTimeout(90, TimeUnit.SECONDS).build()
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    private const val TAG = "lern_stapel"

    /** Wie lange eine Karte Pause hat, je Box (Tage). */
    private val PAUSE = longArrayOf(0, 1, 2, 4, 8, 16)

    // --- Speicher ---------------------------------------------------------------------------------------------
    fun all(ctx: Context): JSONArray = try { JSONArray(prefs(ctx).getString(TAG, "[]")) } catch (_: Exception) { JSONArray() }

    fun setAll(ctx: Context, a: JSONArray) = prefs(ctx).edit().putString(TAG, a.toString()).apply()

    private fun stapel(ctx: Context, id: String): JSONObject? {
        val a = all(ctx)
        for (i in 0 until a.length()) a.optJSONObject(i)?.let { if (it.optString("id") == id) return it }
        return null
    }

    /**
     * Alle Stapel, die zu einer Abfrage passen: nach Fach, nach Arbeit, oder alles.
     * Sind beide gesetzt, heißt das "für die Arbeit lernen": dann zählt alles, was entweder direkt an der
     * Arbeit hängt ODER aus demselben Fach ist – sonst würde ein Blatt fehlen, das man nur dem Fach
     * zugeordnet hat, obwohl es zum Stoff der Arbeit gehört.
     */
    private fun passend(ctx: Context, fach: String, ziel: String): List<JSONObject> {
        val a = all(ctx)
        val liste = (0 until a.length()).mapNotNull { a.optJSONObject(it) }
        return when {
            ziel.isNotBlank() && fach.isNotBlank() ->
                liste.filter { it.optString("ziel") == ziel || it.optString("fach").equals(fach, true) }
            ziel.isNotBlank() -> liste.filter { it.optString("ziel") == ziel }
            fach.isNotBlank() -> liste.filter { it.optString("fach").equals(fach, true) }
            else -> liste
        }
    }

    /** Übersicht fürs Handy: Stapel mit Fach, Arbeit, Kartenzahl und wie viele gerade dran wären. */
    fun uebersicht(ctx: Context): JSONObject {
        val now = System.currentTimeMillis()
        val sch = Schule.all(ctx)
        fun arbeit(id: String): JSONObject? {
            if (id.isBlank()) return null
            for (i in 0 until sch.length()) {
                val e = sch.optJSONObject(i) ?: continue
                if (e.optString("id") == id) return e
            }
            return null
        }
        val a = all(ctx); val out = JSONArray()
        for (i in 0 until a.length()) {
            val s = a.optJSONObject(i) ?: continue
            val k = s.optJSONArray("karten") ?: JSONArray()
            var faellig = 0; var sitzt = 0
            for (j in 0 until k.length()) k.optJSONObject(j)?.let {
                if (it.optLong("faellig") <= now) faellig++
                if (it.optInt("box") >= 3) sitzt++
            }
            val ar = arbeit(s.optString("ziel"))
            out.put(JSONObject().put("id", s.optString("id")).put("fach", s.optString("fach")).put("titel", s.optString("titel"))
                .put("ziel", s.optString("ziel")).put("ts", s.optLong("ts"))
                .put("art", s.optString("art", "stoff")).put("aufgaben", s.optJSONArray("aufgaben")?.length() ?: 0)
                .put("arbeit", ar?.let { JSONObject().put("art", it.optString("art")).put("datum", it.optString("datum")).put("text", it.optString("text")) })
                .put("karten", k.length()).put("faellig", faellig).put("sitzt", sitzt))
        }
        return JSONObject().put("stapel", out).put("faecher", JSONArray(faecher(ctx))).put("arbeiten", offeneArbeiten(ctx))
    }

    /** Fächer aus Stundenplan, Schuleinträgen und vorhandenen Stapeln. */
    fun faecher(ctx: Context): List<String> {
        val s = linkedSetOf<String>()
        // selbst angelegte Fächer zuerst (Lern-App hat keinen Stundenplan)
        (prefs(ctx).getString("lern_faecher", "") ?: "").split("|").map { it.trim() }.filter { it.isNotBlank() }.forEach { s.add(it) }
        try {
            val p = Melden.plan(ctx)
            for (k in listOf("mo", "di", "mi", "do", "fr")) p.optJSONArray(k)?.let { arr ->
                for (i in 0 until arr.length()) arr.optJSONObject(i)?.optString("fach")?.takeIf { it.isNotBlank() }?.let { s.add(it) }
            }
        } catch (_: Exception) {}
        val sch = Schule.all(ctx)
        for (i in 0 until sch.length()) sch.optJSONObject(i)?.optString("fach")?.takeIf { it.isNotBlank() }?.let { s.add(it) }
        val a = all(ctx)
        for (i in 0 until a.length()) a.optJSONObject(i)?.optString("fach")?.takeIf { it.isNotBlank() }?.let { s.add(it) }
        if (s.isEmpty()) s.addAll(listOf("Mathe", "Deutsch", "Englisch", "Bio", "Physik", "Geschichte"))
        return s.toList()
    }

    /** Eigenes Fach anlegen (bleibt dauerhaft in der Auswahl). */
    /** Selbst angelegtes Fach wieder weg (Fächer aus dem Stundenplan bleiben, solange sie dort stehen). */
    fun fachWeg(ctx: Context, name: String): List<String> {
        val alt = (prefs(ctx).getString("lern_faecher", "") ?: "").split("|").filter { it.isNotBlank() }
        prefs(ctx).edit().putString("lern_faecher", alt.filterNot { it.equals(name.trim(), true) }.joinToString("|")).apply()
        return faecher(ctx)
    }
    fun eigeneFaecher(ctx: Context): List<String> = (prefs(ctx).getString("lern_faecher", "") ?: "").split("|").map { it.trim() }.filter { it.isNotBlank() }

    fun fachDazu(ctx: Context, name: String): List<String> {
        val n = name.trim().replace("|", "").take(30)
        if (n.isNotBlank()) {
            val alt = (prefs(ctx).getString("lern_faecher", "") ?: "").split("|").filter { it.isNotBlank() }
            if (alt.none { it.equals(n, true) }) prefs(ctx).edit().putString("lern_faecher", (alt + n).joinToString("|")).apply()
        }
        return faecher(ctx)
    }

    /** Arbeiten und Tests, die noch kommen – zum Zuordnen beim Einscannen. */
    fun offeneArbeiten(ctx: Context): JSONArray {
        val heute = java.text.SimpleDateFormat("yyyy-MM-dd", Locale.GERMANY).format(java.util.Date())
        val sch = Schule.all(ctx); val out = JSONArray()
        (0 until sch.length()).mapNotNull { sch.optJSONObject(it) }
            .filter { it.optString("art") in setOf("arbeit", "test") && it.optString("datum") >= heute }
            .sortedBy { it.optString("datum") }
            .forEach { out.put(JSONObject().put("id", it.optString("id")).put("art", it.optString("art"))
                .put("fach", it.optString("fach")).put("text", it.optString("text")).put("datum", it.optString("datum"))) }
        return out
    }

    // --- Foto -> Lernkarten -----------------------------------------------------------------------------------
    // Jede Seite kommt einzeln über die JS-Brücke; mehrere große Bilder in einem String sind dort heikel.
    private val seiten = mutableListOf<String>()

    fun seiteDazu(b64: String): Int {
        synchronized(seiten) {
            if (seiten.size < 8) seiten.add(b64.substringAfter("base64,"))
            return seiten.size
        }
    }

    fun seitenWeg() = synchronized(seiten) { seiten.clear() }

    // --- Fotos am Stapel (Wunsch 09.12.: im Stapel unten sehen, was das für Blätter waren) -----------------------
    private fun fotoDir(ctx: Context) = java.io.File(ctx.filesDir, "lern_fotos").apply { mkdirs() }

    /** Verkleinerte Kopien (max. 1100 px) zum Stapel ablegen. */
    fun fotosSpeichern(ctx: Context, id: String, bilderB64: List<String>) {
        bilderB64.forEachIndexed { i, b ->
            val bytes = android.util.Base64.decode(b.substringAfter("base64,"), android.util.Base64.DEFAULT)
            val bmp = android.graphics.BitmapFactory.decodeByteArray(bytes, 0, bytes.size) ?: return@forEachIndexed
            val k = minOf(1.0, 1100.0 / maxOf(bmp.width, bmp.height))
            val klein = if (k < 1.0) android.graphics.Bitmap.createScaledBitmap(bmp, (bmp.width * k).toInt(), (bmp.height * k).toInt(), true) else bmp
            java.io.File(fotoDir(ctx), "${id}_$i.jpg").outputStream().use { klein.compress(android.graphics.Bitmap.CompressFormat.JPEG, 78, it) }
        }
    }

    fun fotos(ctx: Context, id: String): JSONArray {
        val out = JSONArray()
        fotoDir(ctx).listFiles()?.filter { it.name.startsWith(id + "_") }?.sortedBy { it.name }?.forEach {
            out.put("data:image/jpeg;base64," + android.util.Base64.encodeToString(it.readBytes(), android.util.Base64.NO_WRAP))
        }
        return out
    }

    private fun fotosWeg(ctx: Context, id: String) { fotoDir(ctx).listFiles()?.filter { it.name.startsWith(id + "_") }?.forEach { it.delete() } }

    fun seitenHolen(): List<String> = synchronized(seiten) { seiten.toList() }

    /**
     * Ein Auftrag für das Bildmodell: Es soll selbst erkennen, was auf dem Blatt los ist.
     *  - Aufgaben noch offen  -> rechnen/beantworten, mit dem Weg dahin, nicht nur das Ergebnis
     *  - Aufgaben schon gelöst -> Nummer für Nummer korrigieren
     *  - Nur Stoff (Hefteintrag, Vokabeln) -> einfach Lernkarten
     * In jedem Fall kommen Lernkarten mit, damit man für dasselbe Blatt nicht zweimal fotografieren muss.
     */
    private fun sys(ctx: Context, modus: String): String {
        val auftrag = when (modus) {
            "loesen" -> "Der Nutzer will die Aufgaben GELÖST haben. art ist \"loesen\"."
            "korrektur" -> "Der Nutzer hat die Aufgaben schon bearbeitet und will sie KORRIGIERT haben. art ist \"korrektur\"."
            "karten" -> "Der Nutzer will Lernkarten. Du LÖST hier nichts, auch wenn Aufgaben unbearbeitet " +
                "sind. Steht aber schon etwas von ihm auf dem Blatt, dann korrigierst du das trotzdem – Fehler " +
                "übergeht man nicht, nur weil er Karten wollte. Dann art \"korrektur\" mit den bearbeiteten " +
                "Nummern in \"aufgaben\". Ist nichts von ihm drauf, art \"stoff\" und aufgaben bleibt leer."
            else -> "Entscheide selbst, was gebraucht wird: Stehen schon eigene Antworten, Rechnungen oder Ankreuzungen auf dem Blatt, " +
                "dann korrigierst du (art \"korrektur\"). Sind die Aufgaben unbearbeitet, löst du sie (art \"loesen\"). " +
                "Ist es gar kein Aufgabenblatt, sondern Unterrichtsstoff (Hefteintrag, Merksätze, Vokabelliste), dann art \"stoff\" und aufgaben bleibt leer."
        }
        return "Du hilfst einem Schüler bei seinen Hausaufgaben. ${Ueben.schulText(ctx)}Du siehst Fotos oder Text von einem Aufgabenblatt, " +
            "Heft oder Arbeitsblatt. $auftrag\n\n" +
            "Das gilt für ALLE Fächer – Mathe, Physik und Chemie genauso wie Deutsch, Sprachen, Bio oder Geschichte.\n\n" +
            "BUCHSEITE: Ist das eine Seite aus einem Schulbuch, ein Hefteintrag, eine Zusammenfassung oder sonst " +
            "Lesestoff ohne Aufgaben an ihn, dann ist das IMMER art \"stoff\" – nur Lernkarten, nichts lösen, " +
            "nichts korrigieren. Auch wenn im Text Beispielaufgaben vorkommen: die sind Teil des Stoffs und nicht " +
            "seine Hausaufgabe.\n\n" +
            "LÖSEN: Schreib pro Aufgabe das Ergebnis in \"loesung\" und in \"weg\" den Weg dorthin – bei Mathe die " +
            "Rechenschritte nacheinander, bei Textaufgaben die Überlegung, bei Sprachen die Regel dahinter. Der Weg ist " +
            "wichtiger als das Ergebnis: er muss die Aufgabe danach selbst nochmal rechnen können. Kurz und klar, keine Romane.\n" +
            "Formuliere \"loesung\" so, wie er sie selbst ins Heft schreiben würde: einfache Wörter, kurze Sätze, keine " +
            "Lehrbuch-Sprache, bei Sprachen auf dem Niveau seiner Klasse – richtig, aber nicht übertrieben elegant.\n\n" +
            "KORRIGIEREN: Geh Nummer für Nummer durch. \"deine\" ist das, was er hingeschrieben hat (wörtlich, so gut du es lesen " +
            "kannst). \"ok\" ist true, wenn es stimmt, sonst false. Bei falsch gehört in \"loesung\" das Richtige und in \"weg\" " +
            "woran es lag – also wirklich \"du hast X gerechnet, richtig ist Y, weil …\", nicht bloß \"falsch\". Ist etwas nur " +
            "teilweise richtig oder Ansichtssache, sag das in \"weg\" und setz \"ok\" auf true. Kannst du seine Handschrift an " +
            "einer Stelle nicht lesen, schreib das in \"deine\" statt zu raten.\n\n" +
            "LERNKARTEN: immer mitliefern, zu ALLEM, was auf dem Blatt steht. Jede Frage muss für sich verständlich sein, ohne " +
            "das Blatt daneben – keine Fragen wie \"Was steht in Aufgabe 3?\". Antworten kurz (ein Wort bis zwei Sätze), damit man " +
            "sie auch aussprechen kann.\n" +
            "WIE VIELE: Steht auf dem Blatt eine Liste – Vokabeln, Formeln, Jahreszahlen, Begriffe, Regeln –, dann gehört zu JEDEM " +
            "Eintrag eine eigene Karte. 18 Vokabeln heißt 18 Karten, 40 heißt 40. Nichts weglassen, nichts zusammenfassen. " +
            "Dasselbe bei Aufgaben: zu jeder Aufgabe mindestens eine Karte, und zu denen, die er falsch hatte, unbedingt. " +
            "Nur bei Fließtext ohne Liste reichen 5 bis 20 Karten zu den wichtigsten Punkten. Lieber eine Karte zu viel als eine " +
            "zu wenig – was er schon kann, sortiert er selbst aus.\n" +
            "Wechsle die Form ab, passend zum Stoff – nicht zwanzigmal dieselbe Art. Setz \"typ\" entsprechend:\n" +
            "- \"frage\": normale Frage (\"Wie lautet die erste binomische Formel?\")\n" +
            "- \"luecke\": ein Satz mit ___ an der Stelle, die er ergänzen soll\n" +
            "- \"wahr\": eine Behauptung, die stimmt oder nicht. Dann ist \"a\" entweder \"Stimmt\" oder \"Stimmt nicht\", " +
            "und \"w\" enthält nur die jeweils andere Möglichkeit\n" +
            "- \"rechnen\": eine kleine Aufgabe zum Ausrechnen\n" +
            "- \"begriff\": ein Fachbegriff, zu dem er die Erklärung nennen soll – oder umgekehrt eine Erklärung, zu der er " +
            "den Begriff nennt\n" +
            "Nimm die Form, die zum Stoff passt: Formeln und Vokabeln eher als Frage oder Lücke, Definitionen als Begriff, " +
            "Aussagen zum Verwechseln als wahr/falsch, Rechenregeln als Rechenaufgabe.\n" +
            "VOKABELN UND ÜBERSETZUNGEN: Setz \"dreh\" auf true. Dann fragt er die Karte mal so und mal andersherum " +
            "ab – deutsch gesucht und fremdsprachlich gesucht –, ohne dass du zwei Karten anlegen musst. In \"f\" " +
            "gehört das Wort der Fremdsprache, in \"a\" das deutsche. \"dreh\" gilt NUR für echte Paare, bei denen " +
            "beide Richtungen eine sinnvolle Frage ergeben: Vokabeln, Übersetzungen, Begriff und Definition. Bei " +
            "allem anderen bleibt \"dreh\" false – \"Wann war der Zweite Weltkrieg?\" lässt sich nicht umdrehen.\n" +
            "Dazu falsche, aber plausible Antworten fürs Quiz: gleich lang und gleich gebaut wie die richtige, nicht " +
            "offensichtlich albern. Bei \"wahr\" genau eine, sonst drei.\n" +
            "Setz \"wahl\" auf true, wenn man die Antwort ohne Auswahlmöglichkeiten gar nicht wissen KANN: konkrete " +
            "Zahlen, Jahreszahlen, Prozentwerte, Größenordnungen, Reihenfolgen. „Wie entwickelte sich die Bevölkerung " +
            "Deutschlands von 2017 bis 2026?“ ist so ein Fall – „sie ist gestiegen“ wäre zu vage, er braucht die " +
            "Zahlen zur Auswahl. Dann müssen die falschen Antworten genauso konkret sein wie die richtige. " +
            "Bei allem, was man in eigenen Worten erklären kann, bleibt \"wahl\" false.\n\n" +
            "Antworte NUR mit JSON, ohne Text drumherum:\n" +
            "{\"art\":\"loesen\"|\"korrektur\"|\"stoff\",\"fach\":\"Fach falls erkennbar, sonst leer\",\"titel\":\"kurzes Thema\"," +
            "\"aufgaben\":[{\"nr\":\"1a\",\"frage\":\"die Aufgabe in Kurzform\",\"deine\":\"\",\"ok\":null," +
            "\"loesung\":\"Ergebnis bzw. richtige Antwort\",\"weg\":\"Rechenweg oder Begruendung\"}]," +
            "\"karten\":[{\"typ\":\"frage\",\"wahl\":false,\"dreh\":false,\"f\":\"Frage\",\"a\":\"richtige Antwort\"," +
            "\"w\":[\"falsch\",\"falsch\",\"falsch\"],\"figur\":null}]}\n" +
            "Alles auf Deutsch, außer Fremdsprachen-Vokabeln.\n" + Ueben.MATHE + " (\"figur\" gehört in die jeweilige Aufgabe – auch bei Lösungen und Korrekturen, wenn eine Zeichnung den Weg klarer macht.)"
    }

    private fun nurJson(t: String): String {
        val s = t.indexOf('{'); val e = t.lastIndexOf('}')
        return if (s >= 0 && e > s) t.substring(s, e + 1) else t
    }

    private fun gemini(ctx: Context, bilder: List<String>, extra: String, modus: String): String? {
        val key = (prefs(ctx).getString("gemini_key", "") ?: "").trim()
        if (key.isBlank()) return null
        for (model in listOf("gemini-flash-latest", "gemini-2.5-flash", "gemini-flash-lite-latest")) {
            try {
                val parts = JSONArray()
                for (b in bilder) parts.put(JSONObject().put("inline_data", JSONObject().put("mime_type", "image/jpeg").put("data", b)))
                parts.put(JSONObject().put("text", extra.ifBlank { "Mach Lernkarten daraus." }))
                val body = JSONObject()
                    .put("systemInstruction", JSONObject().put("parts", JSONArray().put(JSONObject().put("text", sys(ctx, modus)))))
                    .put("contents", JSONArray().put(JSONObject().put("role", "user").put("parts", parts)))
                    .put("generationConfig", JSONObject().put("maxOutputTokens", 16000).put("temperature", 0.3)
                        .put("responseMimeType", "application/json"))
                val txt = http.newCall(Request.Builder()
                    .url("https://generativelanguage.googleapis.com/v1beta/models/$model:generateContent")
                    .header("x-goog-api-key", key)
                    .post(body.toString().toRequestBody("application/json".toMediaType())).build())
                    .execute().use { if (it.isSuccessful) it.body?.string() else null } ?: continue
                val p = JSONObject(txt).optJSONArray("candidates")?.optJSONObject(0)?.optJSONObject("content")?.optJSONArray("parts") ?: continue
                val ans = (0 until p.length()).joinToString("") { p.optJSONObject(it)?.optString("text") ?: "" }.trim()
                if (ans.isNotBlank()) return ans
            } catch (_: Exception) {}
        }
        return null
    }

    private fun groqBild(ctx: Context, bilder: List<String>, extra: String, modus: String): String? {
        val key = (prefs(ctx).getString("groq_key", "") ?: "").trim()
        if (key.isBlank()) return null
        val vm = Groq.visionModel(key) ?: return null
        return try {
            val content = JSONArray().put(JSONObject().put("type", "text").put("text", sys(ctx, modus) + "\n\n" + extra))
            for (b in bilder) content.put(JSONObject().put("type", "image_url").put("image_url", JSONObject().put("url", "data:image/jpeg;base64,$b")))
            val body = JSONObject().put("model", vm).put("max_tokens", 8000)
                .put("response_format", JSONObject().put("type", "json_object"))
                .put("messages", JSONArray().put(JSONObject().put("role", "user").put("content", content)))
            http.newCall(Request.Builder().url("https://api.groq.com/openai/v1/chat/completions")
                .header("Authorization", "Bearer $key")
                .post(body.toString().toRequestBody("application/json".toMediaType())).build())
                .execute().use { if (it.isSuccessful) it.body?.string() else null }
                ?.let { JSONObject(it).optJSONArray("choices")?.optJSONObject(0)?.optJSONObject("message")?.optString("content") }
        } catch (_: Exception) { null }
    }

    /** Nur Text, kein Bild: dann reicht ein normales Sprachmodell. */
    private fun groqText(ctx: Context, text: String, modus: String): String? {
        val key = (prefs(ctx).getString("groq_key", "") ?: "").trim()
        if (key.isBlank()) return null
        return try {
            val msg = JSONArray()
                .put(JSONObject().put("role", "system").put("content", sys(ctx, modus)))
                .put(JSONObject().put("role", "user").put("content", text))
            Groq.chat(key, msg, maxTokens = 4000, json = true)
        } catch (_: Exception) { null }
    }

    /**
     * Ein Blatt auswerten: Fotos (Base64-JPEG) und/oder abgetippter Text.
     * [modus] = "auto" (er entscheidet selbst), "loesen", "korrektur" oder "karten".
     * [fach] und [ziel] dürfen leer sein; ziel = "" heißt "noch keine Arbeit".
     */
    fun scan(ctx: Context, bilderB64: List<String>, fach: String, ziel: String, hinweis: String = "",
             modus: String = "auto", text: String = ""): JSONObject {
        if (bilderB64.isEmpty() && text.isBlank())
            return JSONObject().put("ok", false).put("text", "Da war weder ein Bild noch ein Text dabei.")
        val wunsch = buildString {
            if (fach.isNotBlank()) append("Das Fach ist $fach. ")
            if (hinweis.isNotBlank()) append(hinweis).append(" ")
            if (text.isNotBlank()) append("\n\nHier der Text:\n").append(text.take(14000))
            else append("Schau dir das Blatt an.")
        }
        val roh = gemini(ctx, bilderB64, wunsch, modus)
            ?: (if (bilderB64.isEmpty()) groqText(ctx, wunsch, modus) else groqBild(ctx, bilderB64, wunsch, modus))
            ?: return JSONObject().put("ok", false).put("text",
                if ((prefs(ctx).getString("gemini_key", "") ?: "").isBlank() && bilderB64.isNotEmpty())
                    "Zum Lesen von Blättern brauche ich einen Gemini-Schlüssel – Einstellungen, Allgemein. Der ist auf aistudio.google.com kostenlos."
                else "Ich konnte das gerade nicht auswerten. Nochmal versuchen?")
        val o = try { JSONObject(nurJson(roh)) } catch (_: Exception) {
            return JSONObject().put("ok", false).put("text", "Das war wohl zu unleserlich – versuch's nochmal näher dran und mit mehr Licht.")
        }

        // Aufgaben (gelöst oder korrigiert)
        val art = o.optString("art").ifBlank { if (modus == "auto") "stoff" else modus }
        val aufgaben = JSONArray()
        o.optJSONArray("aufgaben")?.let { arr ->
            for (i in 0 until arr.length()) {
                val a = arr.optJSONObject(i) ?: continue
                val loesung = a.optString("loesung").trim()
                if (loesung.isBlank() && a.optString("weg").isBlank()) continue
                aufgaben.put(JSONObject()
                    .put("nr", a.optString("nr").trim().ifBlank { (aufgaben.length() + 1).toString() })
                    .put("frage", a.optString("frage").trim())
                    .put("deine", a.optString("deine").trim())
                    .put("ok", if (a.isNull("ok")) JSONObject.NULL else a.optBoolean("ok"))
                    .put("loesung", loesung).put("weg", a.optString("weg").trim())
                    .apply { a.optJSONObject("figur")?.let { put("figur", it) } })
            }
        }

        // Lernkarten
        val karten = JSONArray()
        o.optJSONArray("karten")?.let { k ->
            for (i in 0 until k.length()) {
                val c = k.optJSONObject(i) ?: continue
                val f = c.optString("f").trim(); val a = c.optString("a").trim()
                if (f.isBlank() || a.isBlank()) continue
                val w = JSONArray()
                c.optJSONArray("w")?.let { arr -> for (j in 0 until arr.length()) arr.optString(j).trim()
                    .takeIf { it.isNotBlank() && !it.equals(a, true) }?.let { w.put(it) } }
                karten.put(JSONObject().put("typ", c.optString("typ").trim().ifBlank { "frage" })
                    .put("wahl", c.optBoolean("wahl"))
                    .put("dreh", c.optBoolean("dreh"))        // Vokabelpaar: darf auch andersherum gefragt werden
                    .put("f", f).put("a", a).put("w", w)
                    .apply { c.optJSONObject("figur")?.let { put("figur", it) } }   // Karte mit Zeichnung
                    .put("box", 0).put("faellig", 0L).put("rich", 0).put("falsch", 0))
            }
        }
        if (karten.length() == 0 && aufgaben.length() == 0)
            return JSONObject().put("ok", false).put("text", "Darauf konnte ich weder Aufgaben noch Lernstoff finden.")

        val s = JSONObject().put("id", "l" + System.currentTimeMillis().toString(36))
            .put("fach", fach.ifBlank { o.optString("fach").trim() })
            .put("titel", o.optString("titel").trim().ifBlank { "Ohne Titel" })
            .put("art", art).put("ziel", ziel).put("quelle", if (text.isNotBlank()) "text" else "foto")
            .put("ts", System.currentTimeMillis()).put("karten", karten).put("aufgaben", aufgaben)
        val alle = all(ctx); alle.put(s); setAll(ctx, alle)
        try { fotosSpeichern(ctx, s.optString("id"), bilderB64) } catch (_: Exception) {}

        val falsch = (0 until aufgaben.length()).count { aufgaben.optJSONObject(it)?.opt("ok") == false }
        val satz = when {
            art == "korrektur" && aufgaben.length() > 0 ->
                if (falsch == 0) "Alle ${aufgaben.length()} Aufgaben richtig. Sauber."
                else "${aufgaben.length()} Aufgaben durchgegangen, $falsch davon stimmen noch nicht – ich zeig dir bei jeder, woran es liegt."
            art == "loesen" && aufgaben.length() > 0 -> "${aufgaben.length()} Aufgaben gelöst, jeweils mit dem Weg dahin."
            else -> "${karten.length()} Lernkarten zu „${s.optString("titel")}“."
        }
        return JSONObject().put("ok", true).put("stapel", s.optString("id")).put("fach", s.optString("fach"))
            .put("titel", s.optString("titel")).put("art", art)
            .put("karten", karten.length()).put("aufgaben", aufgaben.length()).put("falsch", falsch)
            .put("text", satz)
    }

    /**
     * Karten nachliefern: aus den gespeicherten Aufgaben eines Blattes, ohne nochmal zu fotografieren.
     * Gedacht für Blätter, bei denen zu wenige Karten herauskamen – 18 Vokabeln sollen 18 Karten ergeben.
     */
    fun kartenNach(ctx: Context, stapelId: String): JSONObject {
        val st = stapel(ctx, stapelId) ?: return JSONObject().put("ok", false).put("text", "Den Stapel finde ich nicht.")
        val auf = st.optJSONArray("aufgaben") ?: JSONArray()
        if (auf.length() == 0) return JSONObject().put("ok", false)
            .put("text", "Zu diesem Blatt habe ich keine Aufgaben gespeichert – fotografier es nochmal ab, dann mache ich Karten zu allem.")
        val alt = st.optJSONArray("karten") ?: JSONArray()
        val da = (0 until alt.length()).mapNotNull { alt.optJSONObject(it)?.optString("f")?.lowercase() }.toMutableSet()

        val text = buildString {
            append("Fach: ").append(st.optString("fach")).append(", Thema: ").append(st.optString("titel")).append("\n\n")
            for (i in 0 until auf.length()) {
                val a = auf.optJSONObject(i) ?: continue
                append(a.optString("nr")).append(") ").append(a.optString("frage"))
                if (a.optString("loesung").isNotBlank()) append("  ->  ").append(a.optString("loesung"))
                if (a.opt("ok") == false) append("   [hatte er falsch]")
                append("\n")
            }
        }
        val roh = gemini(ctx, emptyList(), text + "\n\nMach daraus Lernkarten – zu JEDER Zeile eine.", "karten")
            ?: groqText(ctx, text + "\n\nMach daraus Lernkarten – zu JEDER Zeile eine.", "karten")
            ?: return JSONObject().put("ok", false).put("text", "Ich komme gerade nicht ans Modell.")
        val o = try { JSONObject(nurJson(roh)) } catch (_: Exception) {
            return JSONObject().put("ok", false).put("text", "Das hat nicht geklappt.")
        }
        var neu = 0
        o.optJSONArray("karten")?.let { k ->
            for (i in 0 until k.length()) {
                val c = k.optJSONObject(i) ?: continue
                val f = c.optString("f").trim(); val a = c.optString("a").trim()
                if (f.isBlank() || a.isBlank() || !da.add(f.lowercase())) continue
                val w = JSONArray()
                c.optJSONArray("w")?.let { arr -> for (j in 0 until arr.length()) arr.optString(j).trim()
                    .takeIf { it.isNotBlank() && !it.equals(a, true) }?.let { w.put(it) } }
                alt.put(JSONObject().put("typ", c.optString("typ").trim().ifBlank { "frage" })
                    .put("wahl", c.optBoolean("wahl")).put("f", f).put("a", a).put("w", w)
                    .put("box", 0).put("faellig", 0L).put("rich", 0).put("falsch", 0))
                neu++
            }
        }
        if (neu == 0) return JSONObject().put("ok", false).put("text", "Mehr als die vorhandenen Karten kam nicht dabei heraus.")
        st.put("karten", alt)
        // Den Stapel an seiner Stelle zurückschreiben
        val liste = all(ctx)
        for (i in 0 until liste.length()) if (liste.optJSONObject(i)?.optString("id") == stapelId) liste.put(i, st)
        setAll(ctx, liste)
        return JSONObject().put("ok", true).put("neu", neu).put("gesamt", alt.length())
            .put("text", "$neu Karten dazu – macht ${alt.length()} insgesamt.")
    }

    /** Ein Blatt mit allem, was draufsteht – fürs Overlay. */
    fun blatt(ctx: Context, id: String): JSONObject = stapel(ctx, id) ?: JSONObject()

    // --- Abfragen ---------------------------------------------------------------------------------------------
    /** Nächste Karten für eine Runde: fällige zuerst, schwache vor starken. */
    fun runde(ctx: Context, fach: String, ziel: String, stapelId: String, anzahl: Int = 10): JSONObject {
        val now = System.currentTimeMillis()
        val liste = if (stapelId.isNotBlank()) listOfNotNull(stapel(ctx, stapelId)) else passend(ctx, fach, ziel)
        data class K(val s: String, val i: Int, val o: JSONObject)
        val alle = mutableListOf<K>()
        for (s in liste) {
            val k = s.optJSONArray("karten") ?: continue
            for (i in 0 until k.length()) k.optJSONObject(i)?.let { alle.add(K(s.optString("id"), i, it)) }
        }
        if (alle.isEmpty()) return JSONObject().put("ok", false)
            .put("text", "Dafür habe ich noch keine Karten. Fotografier mir das Blatt ab, dann frag ich dich ab.")
        val faellig = alle.filter { it.o.optLong("faellig") <= now }
        // Erst mischen, dann stabil sortieren – ein Zufallswert IM Vergleich bringt Javas Sortierung zum Absturz.
        val nimm = (if (faellig.isNotEmpty()) faellig else alle)
            .shuffled()
            .sortedWith(compareBy<K> { it.o.optInt("box") }.thenByDescending { it.o.optInt("falsch") })
            .take(max(1, min(anzahl, 80)))
            .shuffled()
        val out = JSONArray()
        for (x in nimm) {
            val w = x.o.optJSONArray("w") ?: JSONArray()
            val opts = mutableListOf(x.o.optString("a"))
            for (i in 0 until w.length()) opts.add(w.optString(i))
            // Vokabelpaare mal so, mal andersherum. Gewürfelt wird hier, nicht beim Anlegen – sonst
            // kommt dieselbe Karte immer in derselben Richtung, und die lernt man dann einseitig.
            var frage = x.o.optString("f")
            var antwort = x.o.optString("a")
            if (x.o.optBoolean("dreh") && Math.random() < 0.5) {
                val h = frage; frage = antwort; antwort = h
                opts[0] = antwort
                // Die falschen Antworten passen jetzt nicht mehr (sie waren für die andere Sprache),
                // darum lieber ohne Auswahl fragen als mit Unsinn zur Auswahl.
                while (opts.size > 1) opts.removeAt(opts.size - 1)
            }
            val gedreht = frage != x.o.optString("f")
            out.put(JSONObject().put("stapel", x.s).put("i", x.i).put("f", frage).put("a", antwort)
                .put("gedreht", gedreht)
                .put("typ", x.o.optString("typ", "frage"))
                .put("wahl", x.o.optBoolean("wahl") && !gedreht)   // gedreht gibt es keine passende Auswahl
                .put("box", x.o.optInt("box")).put("quiz", JSONArray(opts.distinct().shuffled())))
        }
        val titel = liste.firstOrNull()?.optString("titel") ?: ""
        return JSONObject().put("ok", true).put("karten", out)
            .put("titel", if (liste.size == 1) titel else "")
            .put("fach", liste.firstOrNull()?.optString("fach") ?: fach)
    }

    private fun norm(s: String) = s.lowercase(Locale.GERMANY)
        .replace("ß", "ss").replace("ä", "ae").replace("ö", "oe").replace("ü", "ue")
        .replace(Regex("\\b(der|die|das|ein|eine|einen|einem|einer|dem|den|ist|sind|man|es|zu|von|the|a|an)\\b"), " ")
        .replace(Regex("[^a-z0-9 ]"), " ").replace(Regex("\\s+"), " ").trim()

    private fun abstand(a: String, b: String): Int {
        val m = IntArray(b.length + 1) { it }
        for (i in 1..a.length) {
            var vorher = m[0]; m[0] = i
            for (j in 1..b.length) {
                val tmp = m[j]
                m[j] = min(min(m[j] + 1, m[j - 1] + 1), vorher + if (a[i - 1] == b[j - 1]) 0 else 1)
                vorher = tmp
            }
        }
        return m[b.length]
    }

    /** Der Auftrag ans Modell – darauf kommt es beim Abfragen an. */
    private const val KORR = "Du korrigierst, was ein Schüler beim Abfragen geantwortet hat.\n\n" +
        "Entscheidend ist der INHALT, nicht der Wortlaut. Er antwortet frei, oft umgangssprachlich und in ganzen Sätzen. " +
        "Die vorgegebene „richtige Antwort“ ist nur die Formulierung von seinem Blatt – nicht die einzig mögliche.\n\n" +
        "Richtig (ok = true) ist eine Antwort, die denselben Sachverhalt trifft, auch wenn:\n" +
        "- sie völlig andere Worte benutzt. Beispiel: Frage „Was beschreibt das Bevölkerungswachstum?“, vorgegeben " +
        "„Die Geburtenrate ist höher als die Sterberate“, er sagt „es sterben wenig Menschen, aber es werden mehr geboren“ – " +
        "das ist RICHTIG.\n" +
        "- sie umständlich, umgangssprachlich oder mit einem Beispiel erklärt ist\n" +
        "- der Fachbegriff fehlt, die Sache aber richtig beschrieben wird\n" +
        "- nur ein Teil genannt wird, der aber den Kern trifft\n" +
        "- Rechtschreibung, Grammatik oder Groß- und Kleinschreibung nicht stimmen (auch Diktiertes mit Hörfehlern)\n\n" +
        "Falsch (ok = false) ist sie nur, wenn er die Sache verfehlt, verwechselt oder umdreht – oder so vage bleibt, " +
        "dass man nicht erkennen kann, ob er es weiß („irgendwas mit Menschen“).\n\n" +
        "SELBSTKORREKTUR: Er spricht frei und merkt mitten im Satz, dass er sich vertan hat – „das ist A … " +
        "ah nein, Moment, das war doch B“. Dann zählt NUR die letzte Fassung. Alles, was er vor einem „nein“, " +
        "„ah quatsch“, „Moment“, „halt“, „doch nicht“, „ich meine“, „also“ oder „besser gesagt“ gesagt hat, ist " +
        "zurückgenommen und darf nicht gegen ihn gewertet werden. Dass er sich selbst korrigiert, ist ein " +
        "Zeichen, dass er es weiß – kein Fehler.\n\n" +
        "Im Zweifel: eher richtig. Er soll Lust behalten, nicht an Formulierungen scheitern.\n\n" +
        "Antworte NUR mit JSON:\n" +
        "{\"ok\":true/false,\"text\":\"ein bis zwei Sätze, direkt an ihn und per du\"}\n" +
        "In \"text\" gehört echter Inhalt, nicht bloß „richtig“ oder „falsch“:\n" +
        "- bei richtig: bestätigen und ergänzen, was noch dazugehört, oder den Fachbegriff nachliefern, wenn er ihn " +
        "nicht benutzt hat („Genau. Der Fachbegriff dafür ist Geburtenüberschuss.“)\n" +
        "- bei falsch: woran es lag und was stattdessen stimmt, konkret („Du hast Sterberate und Geburtenrate vertauscht – …“)"

    /**
     * Stimmt die Antwort? Ohne Netz wird nur entschieden, was eindeutig richtig ist (gleich, Tippfehler,
     * alle wichtigen Wörter drin). Alles andere beurteilt das Modell, denn er antwortet in eigenen Worten.
     * Lässt sich das gerade nicht klären, kommt "unsicher" zurück – dann entscheidet er selbst,
     * statt dass ich ihm eine richtige Antwort als falsch anrechne.
     */
    fun pruefen(ctx: Context, frage: String, richtig: String, gesagt: String): JSONObject {
        val g = norm(gesagt); val r = norm(richtig)
        if (g.isBlank()) return JSONObject().put("ok", false).put("text", "Da kam nichts an.")
        if (g == r) return JSONObject().put("ok", true).put("text", "")
        // "Ja" auf eine Stimmt-das-Frage ist dasselbe wie "Stimmt" – daran soll er nicht scheitern
        jaNein(g)?.let { seins -> jaNein(r)?.let { soll ->
            return JSONObject().put("ok", seins == soll).put("text", if (seins == soll) "" else "Es ist umgekehrt.")
        } }
        if (r.length > 4 && abstand(g, r) <= max(2, r.length / 6)) return JSONObject().put("ok", true).put("text", "Fast buchstabengenau – zählt.")
        val worte = r.split(" ").filter { it.length > 3 }
        if (worte.isNotEmpty() && worte.all { g.contains(it) }) return JSONObject().put("ok", true).put("text", "")

        val key = (prefs(ctx).getString("groq_key", "") ?: "").trim()
        if (key.isBlank()) return unsicher()
        return try {
            val msg = JSONArray()
                .put(JSONObject().put("role", "system").put("content", KORR))
                .put(JSONObject().put("role", "user").put("content",
                    "Frage: $frage\nVorgegebene richtige Antwort: $richtig\nSeine Antwort: $gesagt"))
            val a = Groq.chat(key, msg, maxTokens = 260, json = true)
            val o = JSONObject(nurJson(a))
            if (!o.has("ok")) unsicher()
            else JSONObject().put("ok", o.optBoolean("ok")).put("text", o.optString("text").trim())
        } catch (_: Exception) { unsicher() }
    }

    private val JA = setOf("ja", "stimmt", "richtig", "korrekt", "genau", "wahr", "jep", "jap", "yes", "passt",
        "trifft zu", "stimmt genau", "ja stimmt", "ja genau", "ist richtig", "das stimmt")
    private val NEIN = setOf("nein", "stimmt nicht", "falsch", "nicht richtig", "unwahr", "no", "ne", "nee",
        "trifft nicht zu", "ist falsch", "das stimmt nicht", "nein stimmt nicht", "eher nicht")

    /** true = Zustimmung, false = Ablehnung, null = ist gar keine Ja/Nein-Antwort. */
    private fun jaNein(t: String): Boolean? = when {
        t in JA -> true
        t in NEIN -> false
        else -> null
    }

    private fun unsicher() = JSONObject().put("ok", false).put("unsicher", true)
        .put("text", "Das kann ich gerade nicht sicher beurteilen – schau selbst, ob es das trifft.")

    /** Ergebnis einer Karte merken (Leitner). */
    fun merken(ctx: Context, stapelId: String, i: Int, richtig: Boolean) {
        val a = all(ctx)
        for (x in 0 until a.length()) {
            val s = a.optJSONObject(x) ?: continue
            if (s.optString("id") != stapelId) continue
            val k = s.optJSONArray("karten")?.optJSONObject(i) ?: return
            val box = if (richtig) min(PAUSE.size - 1, k.optInt("box") + 1) else 0
            k.put("box", box)
            k.put(if (richtig) "rich" else "falsch", k.optInt(if (richtig) "rich" else "falsch") + 1)
            k.put("faellig", System.currentTimeMillis() + PAUSE[box] * 86_400_000L)
            setAll(ctx, a); return
        }
    }

    fun loeschen(ctx: Context, stapelId: String) {
        val a = all(ctx); val neu = JSONArray()
        for (i in 0 until a.length()) a.optJSONObject(i)?.let { if (it.optString("id") != stapelId) neu.put(it) }
        setAll(ctx, neu)
        try { fotosWeg(ctx, stapelId) } catch (_: Exception) {}
    }

    /** Fotos von Stapeln, die es nicht mehr gibt (z. B. nach dem Aufräumen einer Arbeit), wegräumen. */
    fun fotosAufraeumen(ctx: Context) {
        val a = all(ctx); val ids = (0 until a.length()).mapNotNull { a.optJSONObject(it)?.optString("id") }.toSet()
        fotoDir(ctx).listFiles()?.filter { f -> ids.none { f.name.startsWith(it + "_") } }?.forEach { it.delete() }
    }

    // --- Antwort sprechen -------------------------------------------------------------------------------------
    // Aufnehmen und Freigeben macht derselbe Faden: stop()/release() von außen, während der andere Faden
    // noch in read() hängt, kann die App nativ abschießen.
    @Volatile private var laeuft = false
    @Volatile private var puffer: ByteArrayOutputStream? = null
    @Volatile private var fertig: java.util.concurrent.CountDownLatch? = null

    /** Kommt zurück, wenn das Mikrofon offensichtlich blockiert war – dann weiß die Oberfläche Bescheid. */
    const val STUMM = "\u0000stumm"

    /** Wie laut war die Aufnahme? (quadratisches Mittel über die 16-Bit-Werte) */
    private fun pegel(pcm: ByteArray): Int {
        if (pcm.size < 4) return 0
        var summe = 0.0
        var n = 0
        var i = 0
        while (i + 1 < pcm.size) {
            val v = ((pcm[i + 1].toInt() shl 8) or (pcm[i].toInt() and 0xFF)).toShort().toInt()
            summe += v.toDouble() * v
            n++
            i += 2
        }
        return if (n == 0) 0 else Math.sqrt(summe / n).toInt()
    }

    /** Worum geht es gerade? Hilft Whisper, Fachwörter aus dem Stoff zu erkennen statt "WhatsApp". */
    @Volatile private var thema = ""

    fun themaSetzen(t: String) { thema = t.trim() }

    /** Mikrofon an – der Schüler sagt seine Antwort. */
    @SuppressLint("MissingPermission")
    fun hoerenStart(): Boolean {
        if (laeuft) return true
        val rate = 16000
        val rec = try {
            val minBuf = AudioRecord.getMinBufferSize(rate, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT)
            val r = AudioRecord(MediaRecorder.AudioSource.VOICE_RECOGNITION, rate, AudioFormat.CHANNEL_IN_MONO,
                AudioFormat.ENCODING_PCM_16BIT, max(minBuf, 6400))
            if (r.state != AudioRecord.STATE_INITIALIZED) { r.release(); return false }
            r
        } catch (_: Exception) { return false }
        val out = ByteArrayOutputStream()
        val latch = java.util.concurrent.CountDownLatch(1)
        puffer = out; fertig = latch; laeuft = true
        Thread({
            try {
                rec.startRecording()
                val buf = ByteArray(3200)
                while (laeuft) {
                    val n = try { rec.read(buf, 0, buf.size) } catch (_: Exception) { -1 }
                    if (n <= 0) break
                    synchronized(out) { out.write(buf, 0, n) }
                    if (out.size() > rate * 2 * 40) break        // Sicherheitsnetz: 40 Sekunden
                }
            } catch (_: Exception) {
            } finally {
                laeuft = false
                try { rec.stop() } catch (_: Exception) {}
                try { rec.release() } catch (_: Exception) {}
                latch.countDown()
            }
        }, "lern-mic").start()
        return true
    }

    /** Mikrofon aus und das Gesagte als Text zurück. */
    fun hoerenStop(ctx: Context): String {
        val out = puffer ?: return ""
        val latch = fertig
        laeuft = false
        try { latch?.await(2, TimeUnit.SECONDS) } catch (_: Exception) {}
        puffer = null; fertig = null
        val pcm = synchronized(out) { out.toByteArray() }
        if (pcm.size < 16000) return ""                         // unter einer halben Sekunde: nichts gesagt
        // WICHTIG: Whisper ERFINDET Text, wenn die Aufnahme still ist – da kommen dann Sätze heraus, die
        // nie jemand gesagt hat ("Unterteilung des ZDF 2020"). Darum erst nachmessen, ob überhaupt etwas
        // drauf ist. Still heißt hier meistens: das Weckwort hielt das Mikrofon noch.
        val laut = pegel(pcm)
        if (laut < 160) return if (laut < 12) STUMM else ""
        val key = (prefs(ctx).getString("groq_key", "") ?: "").trim()
        if (key.isBlank()) return ""
        // Der Hinweis zieht die Erkennung in Richtung des Stoffes. Leer lassen wäre besser als der Befehls-Hinweis,
        // denn den gibt Whisper bei undeutlichen Aufnahmen einfach als Ergebnis zurück.
        return try { Groq.transcribe(key, pcm, thema) } catch (_: Exception) { "" }
    }

    /** Für die KI: woran gerade gelernt wird (damit „frag mich ab“ im Gespräch sinnvoll antwortet). */
    fun prompt(ctx: Context): String {
        val a = all(ctx)
        if (a.length() == 0) return ""
        val now = System.currentTimeMillis()
        val zeilen = (0 until a.length()).mapNotNull { a.optJSONObject(it) }.sortedByDescending { it.optLong("ts") }.take(6).map { s ->
            val k = s.optJSONArray("karten") ?: JSONArray()
            val f = (0 until k.length()).count { i -> (k.optJSONObject(i)?.optLong("faellig") ?: 0L) <= now }
            "${s.optString("fach")}: ${s.optString("titel")} (${k.length()} Karten, $f dran)"
        }
        return "Lernstoff vom Abfotografieren: " + zeilen.joinToString("; ") +
            ". Wenn er abgefragt werden will, sag ihm, dass er die Abfrage unter Schule starten kann – oder frag ihn direkt im Gespräch ab."
    }
}

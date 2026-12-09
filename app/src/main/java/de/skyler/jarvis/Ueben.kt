package de.skyler.jarvis

import android.content.Context
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject
import java.util.concurrent.TimeUnit

/**
 * Strategisch lernen (Wunsch 09.12.):
 *  - Training: Er nennt Fach und Themen ("Simple Past, Past Perfect") oder was er für die Arbeit können muss.
 *    Vector erfindet selbst Übungsaufgaben – Lücken, Umformen, Rechnen, Fehler finden, freie Aufgaben – gemischt
 *    mit Quiz, dazu ein kurzer Spickzettel pro Thema. Am Ende: welche Themen sitzen, welche nicht, und gezielt nachlegen.
 *  - Alte Arbeiten: abfotografieren -> Vector merkt sich, wie Arbeiten in dem Fach gebaut sind (Aufgabenarten,
 *    Formulierungen, Schwierigkeit) und baut Trainings danach. Die Fotos selbst werden nicht gespeichert.
 *  - Schnell lösen: Foto im Unterricht -> nur Lösungen, so formuliert, wie er sie selbst hinschreiben würde.
 *  - Neue Arbeit im Schul-Kalender -> einmal anbieten, ein Training dafür zu bauen.
 */
object Ueben {
    private val http = OkHttpClient.Builder().connectTimeout(15, TimeUnit.SECONDS).readTimeout(120, TimeUnit.SECONDS).build()
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    private const val TR = "lern_trainings"
    private const val VL = "lern_vorlagen"

    fun trainings(ctx: Context): JSONArray = try { JSONArray(prefs(ctx).getString(TR, "[]")) } catch (_: Exception) { JSONArray() }
    private fun setTrainings(ctx: Context, a: JSONArray) = prefs(ctx).edit().putString(TR, a.toString()).apply()
    fun vorlagen(ctx: Context): JSONArray = try { JSONArray(prefs(ctx).getString(VL, "[]")) } catch (_: Exception) { JSONArray() }
    private fun setVorlagen(ctx: Context, a: JSONArray) = prefs(ctx).edit().putString(VL, a.toString()).apply()

    fun klasse(ctx: Context): String = prefs(ctx).getString("schul_klasse", "") ?: ""
    fun setKlasse(ctx: Context, k: String) = prefs(ctx).edit().putString("schul_klasse", k.trim().take(12)).apply()
    private fun klasseText(ctx: Context) = schulText(ctx).ifBlank { klasse(ctx).let { if (it.isBlank()) "" else "Er ist in Klasse $it. " } }

    // --- Modelle ---------------------------------------------------------------------------------------------
    private fun nurJson(t: String): String {
        val s = t.indexOf('{'); val e = t.lastIndexOf('}')
        return if (s >= 0 && e > s) t.substring(s, e + 1) else t
    }

    /** Gemini (mit Bildern, wenn welche da sind), sonst Groq. Gibt den rohen Text zurück. */
    private fun frage(ctx: Context, system: String, text: String, bilder: List<String> = emptyList(),
                      maxTokens: Int = 16000, temp: Double = 0.5): String? {
        val gkey = (prefs(ctx).getString("gemini_key", "") ?: "").trim()
        if (gkey.isNotBlank()) for (model in listOf("gemini-flash-latest", "gemini-2.5-flash", "gemini-flash-lite-latest")) {
            try {
                val parts = JSONArray()
                for (b in bilder) parts.put(JSONObject().put("inline_data", JSONObject().put("mime_type", "image/jpeg").put("data", b)))
                parts.put(JSONObject().put("text", text))
                val body = JSONObject()
                    .put("systemInstruction", JSONObject().put("parts", JSONArray().put(JSONObject().put("text", system))))
                    .put("contents", JSONArray().put(JSONObject().put("role", "user").put("parts", parts)))
                    .put("generationConfig", JSONObject().put("maxOutputTokens", maxTokens).put("temperature", temp)
                        .put("responseMimeType", "application/json"))
                val txt = http.newCall(Request.Builder()
                    .url("https://generativelanguage.googleapis.com/v1beta/models/$model:generateContent")
                    .header("x-goog-api-key", gkey)
                    .post(body.toString().toRequestBody("application/json".toMediaType())).build())
                    .execute().use { if (it.isSuccessful) it.body?.string() else null } ?: continue
                val p = JSONObject(txt).optJSONArray("candidates")?.optJSONObject(0)?.optJSONObject("content")?.optJSONArray("parts") ?: continue
                val ans = (0 until p.length()).joinToString("") { p.optJSONObject(it)?.optString("text") ?: "" }.trim()
                if (ans.isNotBlank()) return ans
            } catch (_: Exception) {}
        }
        val key = (prefs(ctx).getString("groq_key", "") ?: "").trim()
        if (key.isBlank()) return null
        return try {
            if (bilder.isEmpty()) {
                Groq.chat(key, JSONArray()
                    .put(JSONObject().put("role", "system").put("content", system))
                    .put(JSONObject().put("role", "user").put("content", text)), maxTokens = minOf(maxTokens, 8000), json = true)
            } else {
                val vm = Groq.visionModel(key) ?: return null
                val content = JSONArray().put(JSONObject().put("type", "text").put("text", system + "\n\n" + text))
                for (b in bilder) content.put(JSONObject().put("type", "image_url").put("image_url", JSONObject().put("url", "data:image/jpeg;base64,$b")))
                val body = JSONObject().put("model", vm).put("max_tokens", minOf(maxTokens, 8000))
                    .put("response_format", JSONObject().put("type", "json_object"))
                    .put("messages", JSONArray().put(JSONObject().put("role", "user").put("content", content)))
                http.newCall(Request.Builder().url("https://api.groq.com/openai/v1/chat/completions")
                    .header("Authorization", "Bearer $key")
                    .post(body.toString().toRequestBody("application/json".toMediaType())).build())
                    .execute().use { if (it.isSuccessful) it.body?.string() else null }
                    ?.let { JSONObject(it).optJSONArray("choices")?.optJSONObject(0)?.optJSONObject("message")?.optString("content") }
            }
        } catch (_: Exception) { null }
    }

    /** Für alles mit Mathe: Schreibweise, die die Seite schön setzt, und Figuren als Daten statt Bild (Wunsch 09.12.). */
    const val MATHE = "MATHE-SCHREIBWEISE: Brüche als a/b (auch (x+1)/(x-1)), Hochzahlen als x^2, Wurzeln als Wurzel(2), mal als *. " +
        "Strecken als SA, SA', A'B'. Kein LaTeX, keine Dollarzeichen.\n" +
        "GRAFIKEN – SEHR WICHTIG: Er versteht Dinge über Bilder viel schneller. Zeichne ALLES, was sich irgendwie zeichnen lässt, " +
        "in Aufgaben, Erklärungen (\"erklaerung\") und Lösungen – lieber eine Grafik zu viel als zu wenig. Dafür \"figur\" ins selbe Objekt, eine dieser Arten:\n" +
        "1) Geometrie (Dreiecke, Vierecke, Kreise, Winkel, Strahlensätze, Pythagoras, Körper-Netze, Symmetrie): " +
        "{\"punkte\":{\"S\":[0,0],\"A\":[3,1.2]},\"strecken\":[[\"S\",\"A\"]],\"strahlen\":[[\"S\",\"B\"]]," +
        "\"beschriftung\":[{\"von\":\"S\",\"bis\":\"A\",\"text\":\"3 cm\"}],\"parallel\":[[\"A\",\"B\"],[\"A'\",\"B'\"]]," +
        "\"flaechen\":[[\"A\",\"B\",\"C\"]],\"kreise\":[{\"mitte\":\"M\",\"r\":2}],\"winkel\":[{\"punkt\":\"B\",\"von\":\"A\",\"bis\":\"C\",\"text\":\"40°\",\"recht\":false}],\"titel\":\"\"}. " +
        "Koordinaten maßstabsgerecht (y nach oben).\n" +
        "2) Funktionen, Geraden, Parabeln, Steigung, Nullstellen, Schnittpunkte, Wertetabellen als Bild: " +
        "{\"art\":\"graph\",\"x\":[-4,4],\"funktionen\":[{\"term\":\"0.5*x^2-1\",\"name\":\"f\"}],\"punkte\":{\"S\":[0,-1]}} (term nur mit x, + - * / ^, Klammern, Wurzel(), sin() in Grad).\n" +
        "3) Zahlen, Ungleichungen, negative Zahlen, Brüche vergleichen, Runden: {\"art\":\"zahlenstrahl\",\"von\":-3,\"bis\":3,\"schritt\":1,\"marken\":[{\"wert\":0.5,\"text\":\"1/2\"}],\"bereiche\":[{\"von\":-1,\"bis\":2,\"text\":\"\"}]}.\n" +
        "4) Geschichte, Zeitformen in Sprachen, Lebensläufe, Entwicklungen: {\"art\":\"zeitstrahl\",\"ereignisse\":[{\"wann\":\"1789\",\"text\":\"kurz\"}]}.\n" +
        "5) Mengen und Vergleiche, Statistik, Prozent, Anteile, Brüche: {\"art\":\"balken\",\"werte\":[{\"text\":\"\",\"wert\":12}],\"einheit\":\"%\"} oder {\"art\":\"kreis\",\"werte\":[{\"text\":\"\",\"wert\":3}]}.\n" +
        "6) Abläufe, Kreisläufe, Rechenwege, Ursache → Folge, Satzbau: {\"art\":\"ablauf\",\"schritte\":[\"\",\"\"],\"kreis\":false}.\n" +
        "STRAHLENSÄTZE (so wie in seiner Schule): Scheitel/Zentrum heißt S. Auf dem einen Strahl liegen A und A', auf dem anderen B und B'; " +
        "AB ist parallel zu A'B'. 1. Strahlensatz: SA/SA' = SB/SB' (auch SA/AA' = SB/BB'). 2. Strahlensatz: AB/A'B' = SA/SA' = SB/SB'. " +
        "Strahlensatz-Aufgaben haben IMMER eine figur (Strahlen von S, beide Parallelen als Strecken und in \"parallel\", gegebene Längen beschriftet, " +
        "gesuchte Länge mit \"x\"). Frag konkret nach Strecken: \"Berechne SA'\", \"Wie lang ist A'B'?\" – und schreib in der Lösung erst den passenden Satz " +
        "mit den Streckennamen hin, dann die Zahlen einsetzen, dann ausrechnen. Auch V-Figur (S zwischen den Parallelen) üben, wenn er nicht nur das Einfache will."

    // --- Seine Schule: Bundesland, Schulart, Klasse, Bücher (Wunsch 09.12.) ---
    fun schule(ctx: Context): JSONObject = try { JSONObject(prefs(ctx).getString("schul_info", "{}") ?: "{}") } catch (_: Exception) { JSONObject() }
        .also { if (it.optString("klasse").isBlank() && klasse(ctx).isNotBlank()) it.put("klasse", klasse(ctx)) }
    fun setSchule(ctx: Context, json: String) {
        val j = try { JSONObject(json) } catch (_: Exception) { return }
        val o = JSONObject()
        for (k in listOf("land", "schulart", "klasse", "buecher", "extra")) o.put(k, j.optString(k).trim().take(if (k == "buecher" || k == "extra") 600 else 60))
        prefs(ctx).edit().putString("schul_info", o.toString()).apply()
        setKlasse(ctx, o.optString("klasse"))
    }
    /** Ein Satz für jeden Lern-Prompt. */
    fun schulText(ctx: Context): String {
        val s = schule(ctx); val t = StringBuilder()
        val kl = s.optString("klasse"); val art = s.optString("schulart"); val land = s.optString("land")
        if (kl.isNotBlank() || art.isNotBlank() || land.isNotBlank()) {
            t.append("Er geht")
            if (kl.isNotBlank()) t.append(" in Klasse ").append(kl)
            if (art.isNotBlank()) t.append(" auf ").append(art)
            if (land.isNotBlank()) t.append(" in ").append(land).append(" – richte Stoff, Niveau, Begriffe und Aufgabenstil am Bildungsplan von ").append(land).append(" aus")
            t.append(". ")
        }
        s.optString("buecher").takeIf { it.isNotBlank() }?.let { t.append("Seine Schulbücher: ").append(it).append(". Nimm die Bezeichnungen, Merksätze und Aufgabenart aus diesen Büchern. ") }
        s.optString("extra").takeIf { it.isNotBlank() }?.let { t.append("Außerdem: ").append(it).append(" ") }
        return t.toString()
    }

    private fun keinModell(ctx: Context, mitBild: Boolean) = JSONObject().put("ok", false).put("text",
        if ((prefs(ctx).getString("gemini_key", "") ?: "").isBlank() && mitBild)
            "Zum Lesen von Fotos brauche ich einen Gemini-Schlüssel – Einstellungen, Allgemein. Der ist auf aistudio.google.com kostenlos."
        else "Ich komme gerade nicht an mein Sprachmodell. Nochmal versuchen?")

    // --- Training --------------------------------------------------------------------------------------------
    private fun sysTraining(ctx: Context, fach: String, anzahl: Int, mix: String, vorlagenText: String, fokus: String): String {
        val mischung = when (mix) {
            "aufgaben" -> "Nur echte Aufgaben – KEINE \"auswahl\" und kein \"zuordnen\"."
            "quiz" -> "Nur \"auswahl\" und \"zuordnen\" (schnelles Quiz)."
            else -> "Gemischt: etwa ein Drittel \"auswahl\"/\"zuordnen\", der Rest echte Aufgaben (luecke, umformen, rechnen, fehler, frei). Abwechseln, nicht blockweise."
        }
        return "Du bist ein richtig guter Nachhilfelehrer. Ein Schüler bereitet sich auf eine Klassenarbeit vor. ${klasseText(ctx)}" +
            "Er sagt dir das Fach und die Themen (oder was er können muss). Du ERFINDEST selbst passende Übungsaufgaben – " +
            "so, wie sie in einer echten Arbeit drankommen. Er soll danach in der Arbeit sicher sein.\n\n" +
            "1) \"erklaerung\": pro Thema ein kurzer Spickzettel: \"thema\" (kurzer Name), \"regel\" (1–3 einfache Sätze, wie ein " +
            "Mitschüler es erklären würde), optional \"tabelle\" (Liste von Zeilen, erste Zeile = Überschriften, höchstens 3 Spalten " +
            "und 6 Zeilen – z. B. Bildung einer Zeitform, Formeln, Signalwörter), \"beispiele\" (2–3 kurze Beispiele), " +
            "\"achtung\" (der typische Fehler, ein Satz).\n" +
            "2) \"aufgaben\": GENAU $anzahl Aufgaben. Themen gleichmäßig verteilt. Schwierigkeit steigt: \"stufe\" 1 = leicht, " +
            "2 = mittel, 3 = so schwer wie in der Arbeit. Jede Aufgabe hat \"thema\" (genau ein Name aus erklaerung), \"stufe\", " +
            "\"typ\", \"anweisung\" (kurz, wie in einer Arbeit formuliert), \"erklaerung\" (warum die Lösung stimmt, 1–2 einfache " +
            "Sätze) und optional \"tipp\" (Hinweis, der die Lösung NICHT verrät).\n\n" +
            "TYPEN:\n" +
            "- \"luecke\": \"text\" mit ___ für jede Lücke (1 bis 3 Lücken), \"loesung\" = Liste mit genau einer Lösung pro Lücke in " +
            "Reihenfolge, optional \"alternativen\" = Liste (pro Lücke eine Liste weiterer richtiger Lösungen, z. B. Kurzformen). " +
            "Bei Grammatik in Klammern die Grundform dazuschreiben: \"Yesterday she ___ (go) home.\"\n" +
            "- \"umformen\": \"text\" ist ein Satz oder Term, die anweisung sagt, was zu tun ist (\"Setze ins Past Perfect\", " +
            "\"Vereinfache\"), \"loesung\" = ein String, optional \"alternativen\" = weitere richtige Fassungen.\n" +
            "- \"rechnen\": \"text\" ist die Aufgabe, \"loesung\" das Ergebnis (Zahl ggf. mit Einheit), \"weg\" der kurze Rechenweg.\n" +
            "- \"auswahl\": \"text\" ist die Frage, \"optionen\" 4 Antworten (gleich lang und gleich gebaut, nicht albern), \"loesung\" = exakt der Text der richtigen Option.\n" +
            "- \"zuordnen\": \"paare\" = Liste von [links, rechts], 4–6 Paare (z. B. Grundform – Past Participle, Begriff – Erklärung).\n" +
            "- \"fehler\": \"text\" enthält Fehler (wie viele, steht in der anweisung), \"loesung\" = der komplett korrigierte Text.\n" +
            "- \"frei\": offene Aufgabe (kurzer Text, Begründung, Sätze bilden), \"loesung\" = Musterlösung in Schüler-Sprache, " +
            "\"kriterien\" = worauf es ankommt (ein Satz).\n\n" +
            "MISCHUNG: $mischung\n" +
            "PASSEND ZUM FACH: Sprachen -> luecke, umformen, fehler, frei, zuordnen (Vokabeln/Formen). Mathe -> rechnen, luecke, " +
            "fehler (falscher Rechenweg), auswahl. Sachfächer -> auswahl, zuordnen, frei, luecke.\n" +
            "Lösungen müssen eindeutig prüfbar sein. Keine Aufgabe, die man nur mit einem Bild lösen kann.\n" +
            (if (vorlagenText.isNotBlank()) "\nSO SEHEN SEINE ECHTEN ARBEITEN IN ${fach.uppercase()} AUS – triff Aufgabenarten, Formulierungen und " +
                "Schwierigkeit so genau wie möglich (Anweisungen in derselben Sprache wie dort):\n$vorlagenText\n" else "") +
            (if (fokus.isNotBlank()) "\nBEIM LETZTEN MAL HATTE ER PROBLEME MIT: $fokus – davon deutlich mehr Aufgaben, und dort mit stufe 1 anfangen.\n" else "") +
            "\n" + MATHE + "\nAntworte NUR mit JSON:\n" +
            "{\"titel\":\"kurzer Titel\",\"erklaerung\":[{\"thema\":\"\",\"regel\":\"\",\"tabelle\":[[\"\",\"\"]],\"beispiele\":[\"\"],\"achtung\":\"\"}]," +
            "\"aufgaben\":[{\"typ\":\"luecke\",\"thema\":\"\",\"stufe\":1,\"anweisung\":\"\",\"text\":\"\",\"loesung\":[\"\"],\"erklaerung\":\"\",\"tipp\":\"\"}]}"
    }

    private fun vorlagenText(ctx: Context, fach: String): String {
        if (fach.isBlank()) return ""
        val v = vorlagen(ctx)
        return (0 until v.length()).mapNotNull { v.optJSONObject(it) }
            .filter { it.optString("fach").equals(fach, true) }
            .sortedByDescending { it.optLong("ts") }.take(3)
            .joinToString("\n---\n") { o ->
                buildString {
                    append("Arbeit „").append(o.optString("titel")).append("“")
                    o.optString("note").takeIf { it.isNotBlank() }?.let { append(" (Note ").append(it).append(")") }
                    append("\nThemen: ").append(o.optJSONArray("themen")?.let { a -> (0 until a.length()).joinToString(", ") { a.optString(it) } } ?: "")
                    append("\nAufgabenarten: ").append(o.optJSONArray("typen")?.let { a -> (0 until a.length()).joinToString("; ") { a.optString(it) } } ?: "")
                    append("\nNiveau: ").append(o.optString("niveau"))
                    append("\nStil: ").append(o.optString("stil"))
                    o.optJSONArray("beispiele")?.let { a -> if (a.length() > 0) append("\nBeispielaufgaben:\n").append((0 until a.length()).joinToString("\n") { "- " + a.optString(it) }) }
                }
            }
    }

    /** Ein Training bauen. [ziel] = ID der Arbeit (darf leer sein). [fokus] = Themen, die zuletzt nicht saßen. */
    fun bauen(ctx: Context, fach: String, themen: String, ziel: String, anzahl: Int, mix: String, fokus: String = ""): JSONObject {
        if (themen.isBlank() && fach.isBlank()) return JSONObject().put("ok", false).put("text", "Sag mir wenigstens das Fach oder ein Thema.")
        val n = anzahl.coerceIn(4, 25)
        val vt = vorlagenText(ctx, fach)
        val wunsch = "Fach: ${fach.ifBlank { "(erkenne es aus den Themen)" }}\nThemen / was ich können muss: ${themen.ifBlank { "der übliche Stoff in dem Fach" }}"
        val roh = frage(ctx, sysTraining(ctx, fach, n, mix, vt, fokus), wunsch, maxTokens = 16000, temp = 0.7)
            ?: return keinModell(ctx, false)
        val o = try { JSONObject(nurJson(roh)) } catch (_: Exception) {
            return JSONObject().put("ok", false).put("text", "Das Training ist mir verrutscht – nochmal versuchen?")
        }
        val auf = o.optJSONArray("aufgaben") ?: JSONArray()
        val gut = JSONArray()
        for (i in 0 until auf.length()) auf.optJSONObject(i)?.let { if (gueltig(it)) gut.put(it) }
        if (gut.length() == 0) return JSONObject().put("ok", false).put("text", "Da kamen keine brauchbaren Aufgaben raus – nochmal versuchen?")
        val t = JSONObject().put("id", "t" + System.currentTimeMillis().toString(36)).put("ts", System.currentTimeMillis())
            .put("fach", fach.ifBlank { o.optString("fach") }).put("themen", themen).put("ziel", ziel).put("mix", mix).put("anzahl", n)
            .put("titel", o.optString("titel").ifBlank { themen.take(40) })
            .put("erklaerung", o.optJSONArray("erklaerung") ?: JSONArray()).put("aufgaben", gut)
            .put("vorlage", vt.isNotBlank()).put("laeufe", JSONArray())
        val alle = trainings(ctx); val neu = JSONArray().put(t)
        for (i in 0 until minOf(alle.length(), 29)) neu.put(alle.optJSONObject(i))   // die letzten 30 behalten
        setTrainings(ctx, neu)
        return JSONObject().put("ok", true).put("training", t)
    }

    private fun gueltig(a: JSONObject): Boolean = when (a.optString("typ")) {
        "luecke" -> a.optString("text").contains("___") && (a.optJSONArray("loesung")?.length() ?: if (a.optString("loesung").isNotBlank()) 1 else 0) > 0
        "auswahl" -> (a.optJSONArray("optionen")?.length() ?: 0) >= 2 && a.optString("loesung").isNotBlank()
        "zuordnen" -> (a.optJSONArray("paare")?.length() ?: 0) >= 2
        "umformen", "rechnen", "fehler", "frei" -> a.optString("loesung").isNotBlank()
        else -> false
    }

    fun training(ctx: Context, id: String): JSONObject? {
        val a = trainings(ctx)
        for (i in 0 until a.length()) a.optJSONObject(i)?.let { if (it.optString("id") == id) return it }
        return null
    }

    /** Kurzliste für die Übersicht (ohne die Aufgaben selbst). */
    fun liste(ctx: Context): JSONArray {
        val a = trainings(ctx); val out = JSONArray()
        for (i in 0 until a.length()) a.optJSONObject(i)?.let { t ->
            val l = t.optJSONArray("laeufe") ?: JSONArray()
            val letzt = if (l.length() > 0) l.optJSONObject(l.length() - 1) else null
            out.put(JSONObject().put("id", t.optString("id")).put("titel", t.optString("titel")).put("fach", t.optString("fach"))
                .put("themen", t.optString("themen")).put("ziel", t.optString("ziel")).put("ts", t.optLong("ts"))
                .put("anzahl", t.optJSONArray("aufgaben")?.length() ?: 0).put("vorlage", t.optBoolean("vorlage"))
                .put("laeufe", l.length()).put("letzt", letzt).put("anpassung", t.optString("anpassung")))
        }
        return out
    }

    /** Ergebnis eines Durchgangs merken: {richtig, gesamt, themen:{thema:[richtig, gesamt]}} – und danach den Stapel anpassen. */
    fun ergebnis(ctx: Context, id: String, erg: JSONObject) {
        val a = trainings(ctx)
        for (i in 0 until a.length()) a.optJSONObject(i)?.let { t ->
            if (t.optString("id") == id) {
                val l = t.optJSONArray("laeufe") ?: JSONArray().also { t.put("laeufe", it) }
                l.put(erg.put("ts", System.currentTimeMillis()))
                setTrainings(ctx, a)
                Thread({ try { anpassen(ctx, id, erg) } catch (_: Exception) {} }, "jarvis-anpassen").start()
                return
            }
        }
    }

    /**
     * Wunsch 09.12.: Er merkt selbst, wo es hakt und wo nicht – und baut den Stapel um.
     *  - Thema unter 75 %: Regel nochmal anders und einfacher erklärt, dazu mehr leichte bis mittlere Aufgaben.
     *  - Thema ab 90 %: die leichten Aufgaben fliegen raus, dafür schwerere (Arbeits-Niveau und drüber).
     * Ergebnis steht in "anpassung" (Text für die Oberfläche) und kommt als Mitteilung.
     */
    fun anpassen(ctx: Context, id: String, erg: JSONObject) {
        val t = training(ctx, id) ?: return
        val th = erg.optJSONObject("themen") ?: return
        val schwach = mutableListOf<String>(); val stark = mutableListOf<String>()
        for (k in th.keys()) { val v = th.optJSONArray(k) ?: continue; val g = v.optDouble(1); if (g <= 0) continue
            val q = v.optDouble(0) / g; if (q < 0.75) schwach.add(k) else if (q >= 0.9) stark.add(k) }
        if (schwach.isEmpty() && stark.isEmpty()) return
        val n = (schwach.size * 4 + stark.size * 2).coerceIn(2, 14)
        val auftrag = buildString {
            append("Das ist ein Nachschub für ein laufendes Training. Bisherige Themen: ").append(t.optString("themen")).append(".\n")
            if (schwach.isNotEmpty()) append("PROBLEME bei: ").append(schwach.joinToString(", ")).append(". Dazu je 4 Aufgaben, stufe 1 und 2, " +
                "andere Beispiele als vorher. Und in \"erklaerung\" für genau diese Themen die Regel NOCHMAL, aber anders und einfacher erklärt – " +
                "mit einer Eselsbrücke oder einem Vergleich aus dem Alltag, Schritt für Schritt.\n")
            if (stark.isNotEmpty()) append("SITZT GUT: ").append(stark.joinToString(", ")).append(". Dazu je 2 Aufgaben, NUR stufe 3 – so schwer wie die " +
                "kniffligsten Aufgaben in einer Arbeit (Kombinationen, Sonderfälle, Ausnahmen). Für diese Themen keine erklaerung.\n")
            append("Insgesamt genau $n Aufgaben. \"thema\" exakt wie hier geschrieben.")
        }
        val roh = frage(ctx, sysTraining(ctx, t.optString("fach"), n, t.optString("mix", "gemischt"), vorlagenText(ctx, t.optString("fach")), ""),
            auftrag, maxTokens = 12000, temp = 0.7) ?: return
        val o = try { JSONObject(nurJson(roh)) } catch (_: Exception) { return }
        val neu = o.optJSONArray("aufgaben") ?: return
        val a = trainings(ctx)
        for (i in 0 until a.length()) a.optJSONObject(i)?.let { tr ->
            if (tr.optString("id") != id) return@let
            val alt = tr.optJSONArray("aufgaben") ?: JSONArray()
            val behalten = JSONArray(); var raus = 0
            for (j in 0 until alt.length()) alt.optJSONObject(j)?.let { x ->
                if (x.optString("thema") in stark && x.optInt("stufe", 2) <= 1) raus++ else behalten.put(x) }
            var dazu = 0
            for (j in 0 until neu.length()) neu.optJSONObject(j)?.let { x -> if (gueltig(x)) { x.put("neu", true); behalten.put(x); dazu++ } }
            while (behalten.length() > 32) behalten.remove(0)   // nicht endlos wachsen
            tr.put("aufgaben", behalten)
            // neue Erklärungen für die Problem-Themen ersetzen die alten
            val ek = tr.optJSONArray("erklaerung") ?: JSONArray(); val nek = o.optJSONArray("erklaerung") ?: JSONArray()
            val neuTh = (0 until nek.length()).mapNotNull { nek.optJSONObject(it) }.filter { it.optString("thema") in schwach }
            val ek2 = JSONArray()
            for (j in 0 until ek.length()) ek.optJSONObject(j)?.let { e -> if (neuTh.none { it.optString("thema") == e.optString("thema") }) ek2.put(e) }
            neuTh.forEach { ek2.put(it.put("neu", true)) }
            tr.put("erklaerung", ek2)
            val text = buildString {
                if (schwach.isNotEmpty()) append("Mehr Übung + neu erklärt: ").append(schwach.joinToString(", ")).append(". ")
                if (stark.isNotEmpty()) append("Schwerer gemacht: ").append(stark.joinToString(", ")).append(". ")
                append("$dazu neue Aufgaben").append(if (raus > 0) ", $raus zu leichte raus." else ".")
            }
            tr.put("anpassung", text).put("anpassung_ts", System.currentTimeMillis())
            setTrainings(ctx, a)
            try { Feed.log(ctx, "erinnerung", "Training angepasst: " + tr.optString("titel"), text) } catch (_: Exception) {}
        }
    }

    fun loeschen(ctx: Context, id: String) {
        val a = trainings(ctx); val neu = JSONArray()
        for (i in 0 until a.length()) a.optJSONObject(i)?.let { if (it.optString("id") != id) neu.put(it) }
        setTrainings(ctx, neu)
    }

    // --- Antwort prüfen (strenger als beim Abfragen: Grammatik und Rechnung müssen stimmen) ---------------------
    private const val PRUEF = "Du prüfst die Antwort eines Schülers auf eine Übungsaufgabe für eine Klassenarbeit.\n" +
        "- Grammatik-, Rechen- und Formaufgaben: Die Form muss stimmen (\"had went\" statt \"had gone\" ist falsch). " +
        "Groß-/Kleinschreibung, Satzzeichen und ein offensichtlicher Tippfehler in einem sonst richtigen Wort sind egal. " +
        "Andere richtige Lösungen als die vorgegebene zählen auch (Kurzformen, andere Wortstellung, gleichwertiger Term, gleicher Wert).\n" +
        "- Freie Aufgaben: Sind die Kriterien erfüllt? Inhalt vor Ausdruck, aber Fehler, die in einer Arbeit Punkte kosten würden, nennst du.\n" +
        "- \"teil\": true, wenn es halb richtig ist (z. B. eine von zwei Lücken, richtiger Ansatz aber Rechenfehler).\n" +
        "Antworte NUR mit JSON: {\"ok\":true/false,\"teil\":true/false,\"text\":\"1–2 kurze, einfache Sätze per du: was stimmt, was nicht und warum\"}"

    fun pruefen(ctx: Context, aufgabe: JSONObject, antwort: String): JSONObject {
        if (antwort.isBlank()) return JSONObject().put("ok", false).put("text", "Da steht noch nichts.")
        val loes = aufgabe.opt("loesung").let { if (it is JSONArray) (0 until it.length()).joinToString(" | ") { i -> it.optString(i) } else it?.toString() ?: "" }
        val user = "Aufgabe (${aufgabe.optString("typ")}): ${aufgabe.optString("anweisung")}\n${aufgabe.optString("text")}\n" +
            "Vorgegebene Lösung: $loes\n" +
            (aufgabe.optString("kriterien").takeIf { it.isNotBlank() }?.let { "Kriterien: $it\n" } ?: "") +
            "Antwort des Schülers: $antwort"
        val key = (prefs(ctx).getString("groq_key", "") ?: "").trim()
        val roh = try {
            if (key.isNotBlank()) Groq.chat(key, JSONArray()
                .put(JSONObject().put("role", "system").put("content", PRUEF))
                .put(JSONObject().put("role", "user").put("content", user)), maxTokens = 300, json = true)
            else frage(ctx, PRUEF, user, maxTokens = 400, temp = 0.1)
        } catch (_: Exception) { frage(ctx, PRUEF, user, maxTokens = 400, temp = 0.1) }
            ?: return JSONObject().put("ok", false).put("unsicher", true).put("text", "Konnte ich gerade nicht prüfen – vergleich selbst mit der Lösung.")
        return try {
            val o = JSONObject(nurJson(roh))
            JSONObject().put("ok", o.optBoolean("ok")).put("teil", o.optBoolean("teil")).put("text", o.optString("text").trim())
        } catch (_: Exception) { JSONObject().put("ok", false).put("unsicher", true).put("text", "Konnte ich gerade nicht prüfen – vergleich selbst mit der Lösung.") }
    }

    // --- Alte Arbeiten als Vorlage ----------------------------------------------------------------------------
    private const val VORL = "Du siehst Fotos einer korrigierten oder unkorrigierten Klassenarbeit (oder eines Tests). " +
        "Beschreibe, wie diese Arbeit gebaut ist, damit man später neue Übungsaufgaben im selben Stil bauen kann. " +
        "Du schreibst KEINE Lösungen. Antworte NUR mit JSON:\n" +
        "{\"fach\":\"\",\"titel\":\"kurzes Thema der Arbeit\",\"themen\":[\"…\"]," +
        "\"typen\":[\"Aufgabenart mit typischer Formulierung und Punktzahl, z. B. 'Lückentext Simple Past/Past Perfect, 10 Lücken, 10 P.'\"]," +
        "\"niveau\":\"ein Satz zur Schwierigkeit (Klassenstufe, wie knifflig, Zeitdruck)\"," +
        "\"stil\":\"2–4 Sätze: Sprache der Anweisungen, wie offen/geschlossen, worauf der Lehrer Wert legt (aus Korrekturen erkennbar)\"," +
        "\"fehler\":\"falls Korrekturen sichtbar: wo er Punkte verloren hat, ein Satz – sonst leer\"," +
        "\"beispiele\":[\"3 bis 6 Aufgaben möglichst wörtlich abgeschrieben, ohne Lösung\"]}"

    fun vorlageAus(ctx: Context, fach: String, note: String, bilder: List<String>): JSONObject {
        if (bilder.isEmpty()) return JSONObject().put("ok", false).put("text", "Da war kein Foto dabei.")
        val roh = frage(ctx, VORL, "Fach: ${fach.ifBlank { "(erkennen)" }}. Schau dir die Arbeit an.", bilder, maxTokens = 4000, temp = 0.2)
            ?: return keinModell(ctx, true)
        val o = try { JSONObject(nurJson(roh)) } catch (_: Exception) {
            return JSONObject().put("ok", false).put("text", "Die Arbeit konnte ich nicht lesen – näher ran und mehr Licht?")
        }
        val v = JSONObject().put("id", "v" + System.currentTimeMillis().toString(36)).put("ts", System.currentTimeMillis())
            .put("fach", fach.ifBlank { o.optString("fach") }).put("note", note.trim()).put("titel", o.optString("titel"))
            .put("themen", o.optJSONArray("themen") ?: JSONArray()).put("typen", o.optJSONArray("typen") ?: JSONArray())
            .put("niveau", o.optString("niveau")).put("stil", o.optString("stil")).put("fehler", o.optString("fehler"))
            .put("beispiele", o.optJSONArray("beispiele") ?: JSONArray())
        val a = vorlagen(ctx); a.put(v); setVorlagen(ctx, a)
        if (o.optString("fehler").isNotBlank()) v.put("hinweis", o.optString("fehler"))
        return JSONObject().put("ok", true).put("vorlage", v)
    }

    fun vorlageWeg(ctx: Context, id: String) {
        val a = vorlagen(ctx); val neu = JSONArray()
        for (i in 0 until a.length()) a.optJSONObject(i)?.let { if (it.optString("id") != id) neu.put(it) }
        setVorlagen(ctx, neu)
    }

    // --- Schnell lösen ----------------------------------------------------------------------------------------
    private fun sysSchnell(ctx: Context) = "Ein Schüler fotografiert im Unterricht oder bei den Hausaufgaben Aufgaben ab und braucht " +
        "schnell die Lösungen. ${klasseText(ctx)}Löse JEDE Aufgabe auf dem Foto.\n\n" +
        "WICHTIG – SO FORMULIEREN, WIE ER ES SELBST HINSCHREIBEN WÜRDE:\n" +
        "- einfache Wörter, kurze Sätze, nicht länger als nötig, keine Lehrbuch-Sprache, keine Fachbegriffe, die in seiner " +
        "Klasse noch nicht drankommen\n" +
        "- Mathe/Physik: die Rechnung so, wie man sie ins Heft schreibt (Zeile für Zeile), und am Ende ein kurzer Antwortsatz\n" +
        "- Sprachen: die Lösung in der Sprache der Aufgabe, auf dem Niveau seiner Klasse – keine Wörter, die ein Schüler in " +
        "dem Jahrgang nicht kennt. Nicht perfekt-elegant, sondern richtig und natürlich\n" +
        "- Textfragen: 1–3 Sätze in eigenen Worten, wie ein Schüler antwortet\n" +
        "In \"weg\" höchstens 1–2 Sätze, warum (damit er es versteht, falls er gefragt wird).\n" +
        "Antworte NUR mit JSON: {\"fach\":\"\",\"aufgaben\":[{\"nr\":\"1a\",\"frage\":\"Aufgabe in Kurzform\",\"loesung\":\"so hinschreiben\",\"weg\":\"kurz warum\",\"figur\":null}]}\n" + MATHE

    fun schnell(ctx: Context, bilder: List<String>, hinweis: String = ""): JSONObject {
        if (bilder.isEmpty()) return JSONObject().put("ok", false).put("text", "Da war kein Foto dabei.")
        val roh = frage(ctx, sysSchnell(ctx), hinweis.ifBlank { "Löse die Aufgaben." }, bilder, maxTokens = 6000, temp = 0.2)
            ?: return keinModell(ctx, true)
        val o = try { JSONObject(nurJson(roh)) } catch (_: Exception) {
            return JSONObject().put("ok", false).put("text", "Das konnte ich nicht lesen – näher ran und mehr Licht?")
        }
        val a = o.optJSONArray("aufgaben") ?: JSONArray()
        if (a.length() == 0) return JSONObject().put("ok", false).put("text", "Ich finde auf dem Foto keine Aufgabe.")
        return JSONObject().put("ok", true).put("fach", o.optString("fach")).put("aufgaben", a)
    }

    // --- Probearbeit (Wunsch 09.12.) --------------------------------------------------------------------------
    // Eine komplette Arbeit unter echten Bedingungen: im Stil der alten Arbeiten, mit Punkten, Zeit und Note.
    // In der App schreiben (Timer) oder ausdrucken – mit Lösungsblatt hinten dran.
    private const val PR = "lern_proben"
    fun proben(ctx: Context): JSONArray = try { JSONArray(prefs(ctx).getString(PR, "[]")) } catch (_: Exception) { JSONArray() }
    private fun setProben(ctx: Context, a: JSONArray) = prefs(ctx).edit().putString(PR, a.toString()).apply()
    fun probe(ctx: Context, id: String): JSONObject? { val a = proben(ctx); for (i in 0 until a.length()) a.optJSONObject(i)?.let { if (it.optString("id") == id) return it }; return null }

    private fun sysProbe(ctx: Context, fach: String, minuten: Int, vt: String): String =
        "Du bist Lehrer und schreibst eine Klassenarbeit (Probearbeit) für einen Schüler. ${klasseText(ctx)}" +
        "Bearbeitungszeit: $minuten Minuten – plane so viele Aufgaben, wie man in der Zeit wirklich schafft (grob 6 bis 10 bei 45 Minuten). " +
        "So wie eine echte Arbeit: Aufgaben mit Teilaufgaben (1a, 1b …), steigende Schwierigkeit, am Ende eine Transfer-/Knobelaufgabe. " +
        "Realistische Punkte pro Aufgabe (einfach 2–4, mittel 4–6, schwer 6–10).\n" +
        (if (vt.isNotBlank()) "SO SEHEN SEINE ECHTEN ARBEITEN IN ${fach.uppercase()} AUS – Aufbau, Aufgabenarten, Formulierungen und Niveau genau so:\n$vt\n" else "") +
        "Jede Aufgabe: \"nr\", \"punkte\", \"typ\" (\"frei\", \"rechnen\", \"luecke\", \"auswahl\"), \"anweisung\" (wie in einer Arbeit), " +
        "optional \"text\" (Material, Satz mit ___ bei luecke), optional \"optionen\" (bei auswahl, 4 Stück), " +
        "\"loesung\" (vollständige Musterlösung – bei rechnen mit Rechenweg), \"erwartung\" (wofür es wie viele Punkte gibt, kurz), \"thema\".\n" +
        MATHE + "\nAntworte NUR mit JSON: {\"titel\":\"\",\"fach\":\"\",\"aufgaben\":[{\"nr\":\"1a\",\"punkte\":3,\"typ\":\"rechnen\",\"anweisung\":\"\",\"text\":\"\",\"loesung\":\"\",\"erwartung\":\"\",\"thema\":\"\",\"figur\":null}]}"

    fun probeBauen(ctx: Context, fach: String, themen: String, ziel: String, minuten: Int): JSONObject {
        val m = minuten.coerceIn(15, 120)
        val roh = frage(ctx, sysProbe(ctx, fach, m, vorlagenText(ctx, fach)),
            "Fach: ${fach.ifBlank { "(aus den Themen)" }}\nThemen: ${themen.ifBlank { "der übliche Stoff" }}", maxTokens = 16000, temp = 0.6)
            ?: return keinModell(ctx, false)
        val o = try { JSONObject(nurJson(roh)) } catch (_: Exception) { return JSONObject().put("ok", false).put("text", "Die Arbeit ist mir verrutscht – nochmal?") }
        val a = o.optJSONArray("aufgaben") ?: JSONArray()
        if (a.length() == 0) return JSONObject().put("ok", false).put("text", "Da kam keine Arbeit raus – nochmal?")
        var summe = 0; for (i in 0 until a.length()) summe += a.optJSONObject(i)?.optInt("punkte", 0) ?: 0
        val p = JSONObject().put("id", "p" + System.currentTimeMillis().toString(36)).put("ts", System.currentTimeMillis())
            .put("fach", fach.ifBlank { o.optString("fach") }).put("themen", themen).put("ziel", ziel).put("minuten", m)
            .put("titel", o.optString("titel").ifBlank { "Probearbeit ${fach}" }).put("aufgaben", a).put("punkte", summe)
            .put("vorlage", vorlagenText(ctx, fach).isNotBlank())
        val alle = proben(ctx); val neu = JSONArray().put(p)
        for (i in 0 until minOf(alle.length(), 14)) neu.put(alle.optJSONObject(i))
        setProben(ctx, neu)
        return JSONObject().put("ok", true).put("probe", p)
    }

    private const val KORR_PROBE = "Du korrigierst eine Klassenarbeit wie ein fairer Lehrer. Für jede Aufgabe bekommst du Anweisung, Musterlösung, " +
        "Erwartungshorizont, Höchstpunkte und die Antwort des Schülers. Vergib Punkte (auch halbe), wie es in einer echten Arbeit wäre: " +
        "Folgefehler nur einmal abziehen, richtiger Ansatz gibt Teilpunkte, leere Antwort 0. Kommentar kurz, per du, konkret: was fehlt oder falsch ist.\n" +
        "Antworte NUR mit JSON: {\"aufgaben\":[{\"nr\":\"1a\",\"punkte\":2.5,\"kommentar\":\"\"}],\"gesamt\":\"ein bis zwei Sätze Rückmeldung\"}"

    fun probeKorrigieren(ctx: Context, id: String, antworten: JSONObject): JSONObject {
        val p = probe(ctx, id) ?: return JSONObject().put("ok", false).put("text", "Die Probearbeit finde ich nicht mehr.")
        val a = p.optJSONArray("aufgaben") ?: JSONArray()
        val user = buildString {
            for (i in 0 until a.length()) a.optJSONObject(i)?.let { x ->
                append("Aufgabe ").append(x.optString("nr")).append(" (").append(x.optInt("punkte")).append(" P.): ").append(x.optString("anweisung"))
                x.optString("text").takeIf { it.isNotBlank() }?.let { append("\nMaterial: ").append(it) }
                append("\nMusterlösung: ").append(x.opt("loesung")?.toString() ?: "")
                append("\nErwartung: ").append(x.optString("erwartung"))
                append("\nAntwort des Schülers: ").append(antworten.optString(x.optString("nr")).ifBlank { "(leer)" }).append("\n\n")
            }
        }
        val roh = frage(ctx, KORR_PROBE, user, maxTokens = 6000, temp = 0.1) ?: return keinModell(ctx, false)
        val o = try { JSONObject(nurJson(roh)) } catch (_: Exception) { return JSONObject().put("ok", false).put("text", "Die Korrektur ist mir verrutscht – nochmal?") }
        val bew = o.optJSONArray("aufgaben") ?: JSONArray()
        val max = p.optInt("punkte"); var erreicht = 0.0
        val proNr = JSONObject()
        for (i in 0 until bew.length()) bew.optJSONObject(i)?.let { b ->
            val hoechst = (0 until a.length()).mapNotNull { a.optJSONObject(it) }.firstOrNull { it.optString("nr") == b.optString("nr") }?.optInt("punkte") ?: 0
            val pkt = minOf(hoechst.toDouble(), maxOf(0.0, b.optDouble("punkte", 0.0)))
            erreicht += pkt; proNr.put(b.optString("nr"), JSONObject().put("punkte", pkt).put("kommentar", b.optString("kommentar")))
        }
        val prozent = if (max > 0) erreicht * 100.0 / max else 0.0
        val erg = JSONObject().put("erreicht", erreicht).put("max", max).put("prozent", prozent).put("note", note(prozent))
            .put("gesamt", o.optString("gesamt")).put("bewertung", proNr).put("antworten", antworten).put("ts", System.currentTimeMillis())
        val alle = proben(ctx)
        for (i in 0 until alle.length()) alle.optJSONObject(i)?.let { if (it.optString("id") == id) it.put("ergebnis", erg) }
        setProben(ctx, alle)
        return JSONObject().put("ok", true).put("ergebnis", erg)
    }

    /** Üblicher Notenschlüssel (Prozent -> Note mit Tendenz). */
    fun note(p: Double): String {
        val stufen = listOf(92.0 to 1, 81.0 to 2, 67.0 to 3, 50.0 to 4, 30.0 to 5, 0.0 to 6)
        val idx = stufen.indexOfFirst { p >= it.first }
        val (unten, n) = stufen[idx]; val oben = if (idx == 0) 100.0 else stufen[idx - 1].first
        val drittel = (oben - unten) / 3
        val tendenz = when {
            n == 6 -> ""
            n == 1 -> if (p < unten + drittel) "−" else ""
            p >= oben - drittel -> "+"
            p < unten + drittel -> "−"
            else -> ""
        }
        return "$n$tendenz"
    }

    fun probeWeg(ctx: Context, id: String) {
        val a = proben(ctx); val neu = JSONArray()
        for (i in 0 until a.length()) a.optJSONObject(i)?.let { if (it.optString("id") != id) neu.put(it) }
        setProben(ctx, neu)
    }

    // --- Nach der Arbeit aufräumen (Wunsch 09.12.) -------------------------------------------------------------
    /** Ist eine Arbeit vorbei (Tag danach) oder aus dem Kalender gelöscht, fliegt alles, was an ihr hing:
     *  Lernstapel und Trainings. Was keiner Arbeit zugeordnet ist, bleibt. Läuft im Minutentakt, wirkt einmal am Tag. */
    fun aufraeumen(ctx: Context) {
        val p = prefs(ctx); val heute = java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.GERMANY).format(java.util.Date())
        if (p.getString("lern_aufgeraeumt", "") == heute) return
        val sch = Schule.all(ctx)
        val datum = (0 until sch.length()).mapNotNull { sch.optJSONObject(it) }.associate { it.optString("id") to it.optString("datum") }
        fun vorbei(ziel: String) = ziel.isNotBlank() && (datum[ziel]?.let { it < heute } ?: true)
        var weg = 0
        val st = Lernen.all(ctx); val st2 = JSONArray()
        for (i in 0 until st.length()) st.optJSONObject(i)?.let { if (vorbei(it.optString("ziel"))) weg++ else st2.put(it) }
        if (st2.length() != st.length()) { Lernen.setAll(ctx, st2); try { Lernen.fotosAufraeumen(ctx) } catch (_: Exception) {} }
        val tr = trainings(ctx); val tr2 = JSONArray()
        for (i in 0 until tr.length()) tr.optJSONObject(i)?.let { if (vorbei(it.optString("ziel"))) weg++ else tr2.put(it) }
        if (tr2.length() != tr.length()) setTrainings(ctx, tr2)
        p.edit().putString("lern_aufgeraeumt", heute).apply()
        if (weg > 0) try { Feed.log(ctx, "bescheid", "Aufgeräumt", "$weg Lernsachen zu vergangenen Arbeiten gelöscht – die Arbeiten sind vorbei.") } catch (_: Exception) {}
    }

    // --- Neue Arbeit im Kalender -> Training anbieten ----------------------------------------------------------
    /** Läuft im Minutentakt (Schule.tick). Neue Arbeit/Test -> einmal Benachrichtigung mit Knopf ins Training. */
    fun neueArbeiten(ctx: Context, items: List<JSONObject>, tageBis: (String) -> Int) {
        val p = prefs(ctx)
        val gesehen = try { JSONArray(p.getString("lern_arbeit_gesehen", "[]")) } catch (_: Exception) { JSONArray() }
        val set = (0 until gesehen.length()).map { gesehen.optString(it) }.toMutableSet()
        val erstes = !p.getBoolean("lern_arbeit_init", false)
        var geaendert = false
        for (x in items.filter { it.optString("art") in setOf("arbeit", "test") }) {
            val id = x.optString("id"); if (id.isBlank() || id in set) continue
            set.add(id); geaendert = true
            val d = tageBis(x.optString("datum"))
            if (erstes || d < 1) continue
            val fach = x.optString("fach"); val art = if (x.optString("art") == "test") "Test" else "Arbeit"
            val text = "$art${if (fach.isNotBlank()) " in $fach" else ""} in $d ${if (d == 1) "Tag" else "Tagen"}" +
                (x.optString("text").takeIf { it.isNotBlank() }?.let { " – $it" } ?: "") +
                ". Sag mir die Themen, dann baue ich dir ein Training mit eigenen Aufgaben."
            melden(ctx, "Neue $art eingetragen", text, JSONObject().put("training", true).put("fach", fach).put("ziel", id).put("themen", x.optString("text")))
        }
        if (geaendert || erstes) p.edit().putString("lern_arbeit_gesehen", JSONArray(set.toList().takeLast(200)).toString())
            .putBoolean("lern_arbeit_init", true).apply()
    }

    fun melden(ctx: Context, titel: String, text: String, auftrag: JSONObject, knopf: String = if (auftrag.optBoolean("schnelltraining")) "Jetzt üben" else "Training bauen") {
        try { Feed.log(ctx, "erinnerung", titel, text) } catch (_: Exception) {}
        try {
            val nm = ctx.getSystemService(android.app.NotificationManager::class.java)
            if (android.os.Build.VERSION.SDK_INT >= 26)
                nm.createNotificationChannel(android.app.NotificationChannel("jarvis_lernen", "Lernen und Arbeiten", android.app.NotificationManager.IMPORTANCE_DEFAULT))
            val open = android.content.Intent(ctx, MainActivity::class.java).addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK)
                .putExtra("lern_auftrag", auftrag.toString())
            val pi = android.app.PendingIntent.getActivity(ctx, 4100 + (titel.hashCode() and 0xff), open,
                android.app.PendingIntent.FLAG_UPDATE_CURRENT or android.app.PendingIntent.FLAG_IMMUTABLE)
            val n = androidx.core.app.NotificationCompat.Builder(ctx, "jarvis_lernen").setSmallIcon(android.R.drawable.ic_dialog_info)
                .setContentTitle(titel).setContentText(text).setStyle(androidx.core.app.NotificationCompat.BigTextStyle().bigText(text))
                .setAutoCancel(true).setContentIntent(pi)
                .addAction(0, knopf, pi).build()
            nm.notify(4100 + (auftrag.optString("ziel").hashCode() and 0xfff), n)
        } catch (_: Exception) {}
    }
}

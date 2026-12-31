package de.skyler.jarvis

import okhttp3.MediaType.Companion.toMediaType
import okhttp3.MultipartBody
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.util.concurrent.TimeUnit

/** Groq (kostenlos): Whisper für Sprache -> Text (lautlos, sehr genau) und Chat für die Antworten. */
object Groq {
    private val http = OkHttpClient.Builder().callTimeout(30, TimeUnit.SECONDS).build()
    private val chatModels = listOf("llama-3.3-70b-versatile", "openai/gpt-oss-120b", "openai/gpt-oss-20b",
        "llama-3.1-8b-instant")

    class KeyError(msg: String) : Exception(msg)

    /**
     * Hinweis für den Befehlsmodus. ABSICHTLICH nur das Weckwort und kein Beispielsatz:
     * Whisper gibt den Hinweis bei undeutlichen Aufnahmen wortwörtlich als Ergebnis zurück –
     * daher kamen Sätze wie "WhatsApp. Vektor, wie wird das Wetter?" heraus, wenn gar nichts
     * davon gesagt wurde. Ein einzelnes Wort kann keinen Satz erfinden.
     */
    const val BEFEHLE = "Lumi"

    /** Groq lässt gerade nichts mehr durch (Minuten-, Stunden- oder Tageslimit). [bis] = ab wann es wieder geht. */
    class Limit(val bis: Long) : RuntimeException("Das Groq-Limit fürs Zuhören ist gerade voll.") {
        fun wann(): String { val m = ((bis - System.currentTimeMillis() + 59_000) / 60_000).coerceAtLeast(1)
            return if (m < 2) "in etwa einer Minute" else if (m < 60) "in etwa $m Minuten" else "um " + java.text.SimpleDateFormat("H:mm", java.util.Locale.GERMANY).format(java.util.Date(bis)) + " Uhr" }
    }
    /** Pro Hör-Modell: bis wann Groq es sperrt. Solange nicht fragen, sonst dauert die Sperre nur länger. */
    private val gesperrt = java.util.concurrent.ConcurrentHashMap<String, Long>()
    private const val TURBO = "whisper-large-v3-turbo"
    private val HOEREN = listOf("whisper-large-v3", TURBO)
    fun hoerLimit(): Limit? { val t = System.currentTimeMillis(); val b = HOEREN.map { gesperrt[it] ?: 0L }; return if (b.all { it > t }) Limit(b.min()) else null }
    /** Was Groq laut eigener Antwort heute noch durchlässt, pro Modell (Kopfzeile der letzten Antwort), und wann das war. */
    private val rest = java.util.concurrent.ConcurrentHashMap<String, Pair<Int, Long>>()
    fun hoerRest(): String = HOEREN.mapNotNull { m -> rest[m]?.let { (if (m.endsWith("turbo")) "Weckwort " else "Gespräch ") + it.first } }.joinToString(", ")
    /**
     * Darf das Weckwort nebenbei noch prüfen? Nur mit dem Turbo-Modell, und nie bis zum letzten Rest. Groq füllt nur langsam nach
     * (2.000 am Tag, also eine alle 43 Sekunden). Wer da ständig nachprüft, ist nach jeder Sperre sofort wieder am Limit.
     */
    fun nebenbei(): Boolean { val t = System.currentTimeMillis()
        if ((gesperrt[TURBO] ?: 0L) + 20 * 60_000L > t) return false
        return rest[TURBO]?.let { it.first > 250 || t - it.second > 3 * 3600_000L } ?: true }
    private fun sperrzeit(kopf: String?, txt: String): Long {
        val s = kopf?.toDoubleOrNull() ?: Regex("try again in (?:(\\d+)h)?(?:(\\d+)m)?(?:([\\d.]+)s)?").find(txt)?.groupValues?.let {
            (it[1].toDoubleOrNull() ?: 0.0) * 3600 + (it[2].toDoubleOrNull() ?: 0.0) * 60 + (it[3].toDoubleOrNull() ?: 0.0) }?.takeIf { it > 0 } ?: 60.0
        return System.currentTimeMillis() + (s.coerceIn(2.0, 86_400.0) * 1000).toLong()
    }

    /**
     * PCM 16 kHz mono 16 bit -> Text (Deutsch).
     *
     * [hinweis] ist Whispers "prompt": er zieht die Erkennung in Richtung dieser Wörter. Für Befehle hilft das,
     * ist aber gefährlich – bei kurzen oder undeutlichen Aufnahmen gibt Whisper den Hinweis einfach als Ergebnis
     * zurück. Darum bekommt jeder Einsatzzweck seinen eigenen: beim Abfragen zum Beispiel die Frage selbst,
     * damit Fachwörter aus dem Stoff erkannt werden statt "WhatsApp".
     */
    fun transcribe(key: String, pcm: ByteArray, hinweis: String = BEFEHLE, nebenbei: Boolean = false): String {
        Jahr.zaehl("groq")
        // Prüfungen fürs Weckwort laufen nur über Turbo: jedes Modell hat sein eigenes Kontingent, so bleibt das genaue fürs Gespräch frei.
        val modelle = if (nebenbei) listOf(TURBO) else HOEREN
        if (modelle.all { (gesperrt[it] ?: 0L) > System.currentTimeMillis() }) throw Limit(modelle.minOf { gesperrt[it] ?: 0L })
        val wav = wav(lauter(pcm), 16000)
        var letzter: Exception? = null
        // large-v3 zuerst: turbo ist schneller, versteht auf Deutsch aber schlechter.
        // WICHTIG dabei: JEDES Modell wird probiert, egal welcher Fehler kommt. Vorher brach die
        // Schleife bei allem außer 404 und 400 sofort ab – ein Rate-Limit auf large-v3 (dort ist das
        // Freikontingent klein) hat damit die ganze Spracherkennung getötet, und ohne Erkennung gibt
        // es kein Weckwort. Genau das war der Preis dafür, large-v3 nach vorne zu stellen.
        for (model in modelle) {
            if ((gesperrt[model] ?: 0L) > System.currentTimeMillis()) continue
            val body = MultipartBody.Builder().setType(MultipartBody.FORM)
                .addFormDataPart("model", model)
                .addFormDataPart("language", "de")
                .addFormDataPart("temperature", "0")
                .also { if (hinweis.isNotBlank()) it.addFormDataPart("prompt", hinweis.take(400)) }
                .addFormDataPart("response_format", "json")
                .addFormDataPart("file", "sprache.wav", wav.toRequestBody("audio/wav".toMediaType()))
                .build()
            val req = Request.Builder().url("https://api.groq.com/openai/v1/audio/transcriptions")
                .header("Authorization", "Bearer $key").post(body).build()
            try {
                http.newCall(req).execute().use { r ->
                    val txt = r.body?.string() ?: ""
                    r.header("x-ratelimit-remaining-requests")?.toIntOrNull()?.let { n -> rest[model] = n to System.currentTimeMillis() }
                    if (r.code == 401) throw KeyError("Mein Schlüssel für die Spracherkennung stimmt nicht.")
                    if (r.isSuccessful) {
                        val erkannt = JSONObject(txt).optString("text").trim()
                        Hoeren.notiz("whisper", "$model: " + (if (erkannt.isBlank()) "(leer)" else erkannt))
                        return if (echo(erkannt, hinweis)) "" else erkannt
                    }
                    Hoeren.notiz("whisper", "$model antwortet ${r.code}: " + (Regex("\\bon ([a-z ]+\\([A-Z]+\\)): Limit (\\d+), Used (\\d+)").find(txt)?.value ?: txt.take(120)))
                    if (r.code == 429) gesperrt[model] = sperrzeit(r.header("retry-after"), txt)
                    throw RuntimeException("Die Spracherkennung antwortet nicht (${r.code}).")
                }
            } catch (e: KeyError) {
                throw e
            } catch (e: Exception) {
                letzter = e     // nächstes Modell probieren, nicht abbrechen
            }
        }
        hoerLimit()?.let { throw it }
        letzter?.let { throw it }
        return ""
    }

    /**
     * Leise Aufnahmen hochziehen. Whisper erkennt dramatisch besser, wenn die Aufnahme ordentlich
     * ausgesteuert ist – wer zwei Meter vom Handy weg spricht, landet sonst bei 5 % Pegel, und dann
     * rät Whisper. Spitzenwert auf etwa -3 dB ziehen, höchstens 12-fach (sonst wird Rauschen laut).
     */
    private fun lauter(pcm: ByteArray): ByteArray {
        fun probe(b: ByteArray, i: Int) = ((b[i + 1].toInt() shl 8) or (b[i].toInt() and 0xff)).toShort().toInt()
        var spitze = 0
        var i = 0
        while (i + 1 < pcm.size) { val v = kotlin.math.abs(probe(pcm, i)); if (v > spitze) spitze = v; i += 2 }
        if (spitze < 400) return pcm                       // da ist nichts drauf außer Rauschen
        val f = 23000.0 / spitze
        if (f <= 1.3) return pcm                           // schon gut ausgesteuert
        val g = kotlin.math.min(f, 12.0)
        val out = pcm.copyOf()
        i = 0
        while (i + 1 < out.size) {
            val v = (probe(out, i) * g).toInt().coerceIn(-32768, 32767)
            out[i] = (v and 255).toByte(); out[i + 1] = (v shr 8 and 255).toByte()
            i += 2
        }
        return out
    }

    /** Hat Whisper nur den Hinweis zurückgegeben statt zu erkennen? Dann war da nichts Verständliches. */
    private fun echo(text: String, hinweis: String): Boolean {
        if (text.isBlank() || hinweis.isBlank()) return false
        fun k(s: String) = s.lowercase().replace(Regex("[^a-zäöüß0-9]"), "")
        val a = k(text); val b = k(hinweis)
        if (a.isEmpty() || b.isEmpty()) return false
        return a == b || (a.length >= 10 && b.contains(a)) || (b.length >= 10 && a.contains(b))
    }

    /** Sprachnachricht (WhatsApp .opus) -> Text. */
    fun transcribeFile(key: String, f: java.io.File, name: String = "sprachnachricht.ogg", typ: String = "audio/ogg"): String {
        for (model in listOf("whisper-large-v3", "whisper-large-v3-turbo")) {
            val body = MultipartBody.Builder().setType(MultipartBody.FORM)
                .addFormDataPart("model", model).addFormDataPart("language", "de").addFormDataPart("temperature", "0")
                .addFormDataPart("response_format", "json")
                .addFormDataPart("file", name, f.readBytes().toRequestBody(typ.toMediaType()))
                .build()
            val req = Request.Builder().url("https://api.groq.com/openai/v1/audio/transcriptions")
                .header("Authorization", "Bearer $key").post(body).build()
            http.newCall(req).execute().use { r ->
                val txt = r.body?.string() ?: ""
                if (r.isSuccessful) return JSONObject(txt).optString("text").trim()
                if (r.code != 404 && r.code != 400 && !(r.code == 429 && model != TURBO)) throw RuntimeException("Die Spracherkennung antwortet nicht (${r.code}).")
            }
        }
        return ""
    }

    // Groq tauscht Modelle immer wieder aus: Liste einmal am Tag frisch holen, bekannte gute zuerst
    @Volatile private var live: List<String> = emptyList()
    @Volatile private var liveAt = 0L
    private val prefer = listOf("openai/gpt-oss-120b", "llama-3.3-70b-versatile", "moonshotai/kimi-k2", "qwen/", "meta-llama/llama-4",
        "openai/gpt-oss-20b", "llama-3.1-8b-instant")

    private fun models(key: String): List<String> {
        if (live.isNotEmpty() && System.currentTimeMillis() - liveAt < 24 * 3600_000L) return live
        try {
            val r = http.newCall(Request.Builder().url("https://api.groq.com/openai/v1/models").header("Authorization", "Bearer $key").build()).execute()
            r.use {
                if (it.isSuccessful) {
                    val d = JSONObject(it.body?.string() ?: "{}").optJSONArray("data") ?: JSONArray()
                    val ids = (0 until d.length()).mapNotNull { k -> d.optJSONObject(k)?.optString("id") }
                        .filter { id -> !Regex("whisper|guard|tts|playai|orpheus|prompt|compound|allam", RegexOption.IGNORE_CASE).containsMatchIn(id) }
                    if (ids.isNotEmpty()) {
                        live = ids.sortedBy { id -> prefer.indexOfFirst { p -> id.startsWith(p) }.let { x -> if (x < 0) 99 else x } }
                        liveAt = System.currentTimeMillis()
                    }
                }
            }
        } catch (_: Exception) {}
        return live.ifEmpty { chatModels }
    }

    /** Ein Groq-Modell, das Bilder versteht (falls Groq gerade eins anbietet). */
    fun visionModel(key: String): String? = models(key).firstOrNull { Regex("llama-4|vision|scout|maverick", RegexOption.IGNORE_CASE).containsMatchIn(it) }

    /** Was beim letzten Bild-Versuch schiefging – für eine ehrliche Meldung statt „brauche Gemini“. */
    @Volatile var bildFehler: String = ""
    private val httpLang = OkHttpClient.Builder().connectTimeout(15, TimeUnit.SECONDS).readTimeout(90, TimeUnit.SECONDS).callTimeout(120, TimeUnit.SECONDS).build()

    /** Foto kleiner machen: Groq nimmt höchstens 5 Bilder und ~4 MB pro Anfrage. */
    private fun klein(b64: String, max: Int): String = try {
        val raw = android.util.Base64.decode(b64, android.util.Base64.DEFAULT)
        val bm = android.graphics.BitmapFactory.decodeByteArray(raw, 0, raw.size)
        if (bm == null) b64 else {
            val f = minOf(1f, max.toFloat() / maxOf(bm.width, bm.height))
            val s = if (f < 1f) android.graphics.Bitmap.createScaledBitmap(bm, (bm.width * f).toInt(), (bm.height * f).toInt(), true) else bm
            val out = ByteArrayOutputStream(); s.compress(android.graphics.Bitmap.CompressFormat.JPEG, 78, out)
            android.util.Base64.encodeToString(out.toByteArray(), android.util.Base64.NO_WRAP)
        }
    } catch (_: Exception) { b64 }

    /**
     * Bilder mit Groq auswerten (Wunsch 12.12.: Lern-App hat nur Groq). Höchstens 5 Bilder, verkleinert, bis alles unter ~3,3 MB liegt.
     * JSON-Modus zuerst; lehnt Groq ihn ab (400), noch einmal ohne.
     */
    fun bild(key: String, prompt: String, bilder: List<String>, maxTokens: Int = 8000, json: Boolean = true): String? {
        bildFehler = ""
        val nv = { b: List<String> -> if (Nvidia.da()) Nvidia.bild(prompt, b.take(4).map { klein(it, 1024) }, minOf(maxTokens, 4000), json).also { if (it == null && Nvidia.fehler.isNotBlank()) bildFehler = Nvidia.fehler } else null }
        if (Nvidia.da() && (Nvidia.zuerst || key.isBlank())) nv(bilder)?.let { return it }
        if (key.isBlank()) return null
        return groqBild(key, prompt, bilder, maxTokens, json) ?: (if (!Nvidia.zuerst) nv(bilder) else null)
    }

    /** Für den Anhang: NVIDIA war schon dran. Nur, wenn Groq gerade wirklich ein Bild-Modell hat. */
    fun nurGroqBild(key: String, prompt: String, bilder: List<String>): String? = if (visionModel(key) == null) null else groqBild(key, prompt, bilder, 900, false)

    private fun groqBild(key: String, prompt: String, bilder: List<String>, maxTokens: Int, json: Boolean): String? {
        val vm = visionModel(key) ?: "meta-llama/llama-4-scout-17b-16e-instruct"
        var bs = bilder.take(5)
        if (bilder.size > 5) bildFehler = "nur die ersten 5 Fotos"
        for (px in listOf(1280, 1024, 800, 640)) { bs = bs.map { klein(it, px) }; if (bs.sumOf { it.length } < 3_300_000) break }
        for (mitJson in if (json) listOf(true, false) else listOf(false)) {
            try {
                val content = JSONArray().put(JSONObject().put("type", "text").put("text", prompt))
                for (b in bs) content.put(JSONObject().put("type", "image_url").put("image_url", JSONObject().put("url", "data:image/jpeg;base64,$b")))
                val body = JSONObject().put("model", vm).put("max_tokens", minOf(maxTokens, 8192)).put("temperature", 0.4)
                    .put("messages", JSONArray().put(JSONObject().put("role", "user").put("content", content)))
                if (mitJson) body.put("response_format", JSONObject().put("type", "json_object"))
                httpLang.newCall(Request.Builder().url("https://api.groq.com/openai/v1/chat/completions").header("Authorization", "Bearer $key")
                    .post(body.toString().toRequestBody("application/json".toMediaType())).build()).execute().use { r ->
                    val txt = r.body?.string() ?: ""
                    if (r.isSuccessful) {
                        val c = JSONObject(txt).optJSONArray("choices")?.optJSONObject(0)?.optJSONObject("message")?.optString("content")
                        if (!c.isNullOrBlank()) return c
                        bildFehler = "leere Antwort"
                    } else {
                        bildFehler = when (r.code) {
                            401 -> "Groq-Schlüssel ungültig oder gelöscht"
                            413 -> "Fotos zu groß"
                            429 -> "Groq-Limit erreicht – kurz warten"
                            else -> "Groq-Fehler ${r.code}" + (try { ": " + JSONObject(txt).optJSONObject("error")?.optString("message")?.take(80) } catch (_: Exception) { "" })
                        }
                        if (r.code == 401 || r.code == 429) return null
                    }
                }
            } catch (e: Exception) { bildFehler = "keine Verbindung zu Groq" }
        }
        return null
    }

    private fun thinks(model: String) = model.contains("gpt-oss") || model.contains("qwen") || model.contains("deepseek")

    /**
     * Anfrage kleiner machen, wenn Groq sie mit 413 ("zu groß") ablehnt. Der Gesprächsverlauf ist winzig, der Systemtext riesig:
     * also zuerst am Systemtext sparen (hinten weg, der Anfang trägt Wesen und Ehrlichkeit). Sonst weiß er mitten im Gespräch
     * nicht mehr, worum es geht. Seine alten Antworten gehen nur als gesprochener Text mit, ohne die Aktionen.
     */
    internal fun kleiner(messages: JSONArray, stufe: Int): JSONArray {
        val alle = (0 until messages.length()).mapNotNull { messages.optJSONObject(it) }
        val rest = alle.filter { it.optString("role") != "system" }.takeLast(if (stufe >= 3) 4 else 6)
        val out = JSONArray()
        alle.firstOrNull { it.optString("role") == "system" }?.optString("content")?.let { t ->
            val platz = when (stufe) { 1 -> 24_000; 2 -> 15_000; else -> 9_000 }
            val format = if (t.length > platz && t.contains("\"actions\"")) "\nAntworte NUR mit einem JSON-Objekt: {\"actions\":[ ... ], \"say\":\"<was du sagst>\"}. Nichts über ihn erfinden." else ""
            out.put(JSONObject().put("role", "system").put("content", t.take(platz) + format))
        }
        rest.forEachIndexed { i, m ->
            val c = m.optString("content")
            val kurz = if (m.optString("role") == "assistant") (try { JSONObject(c).optString("say") } catch (_: Exception) { "" }).ifBlank { c }.take(400) else if (i < rest.size - 1) c.take(600) else c
            out.put(JSONObject().put("role", m.optString("role")).put("content", if (m.optString("role") == "assistant" && c.trim().startsWith("{")) JSONObject().put("actions", JSONArray()).put("say", kurz).toString() else kurz))
        }
        return out
    }

    /** Groq, und NVIDIA als zweiter Anbieter: zuerst (wenn so eingestellt), ohne Groq-Schlüssel, oder wenn Groq ausfällt. */
    fun chat(key: String, messages: JSONArray, maxTokens: Int = 400, json: Boolean = false): String {
        if (Nvidia.da() && (Nvidia.zuerst || key.isBlank())) Nvidia.chat(messages, maxTokens, json)?.let { return it }
        if (key.isBlank()) throw RuntimeException(if (Nvidia.da()) "NVIDIA antwortet gerade nicht (${Nvidia.fehler})." else "Mir fehlt ein KI-Schlüssel.")
        return try { groqChat(key, messages, maxTokens, json) } catch (e: Exception) {
            if (Nvidia.da() && !Nvidia.zuerst) Nvidia.chat(messages, maxTokens, json)?.let { return it }
            throw e
        }
    }

    private fun groqChat(key: String, messages: JSONArray, maxTokens: Int, json: Boolean): String {
        Jahr.zaehl("groq")
        var last: Exception? = null
        // Stufe 0 = alles mitschicken. Lehnt Groq die Anfrage als zu groß ab (413), wird sie eine
        // Stufe kleiner und die ganze Modellliste nochmal probiert. Iterativ und nicht rekursiv:
        // sonst kann sich das bei einer Anfrage, die auch verkleinert zu groß bleibt, aufhängen.
        for (stufe in 0..3) {
            val sende = if (stufe == 0) messages else kleiner(messages, stufe)
            var zuGross = false
            for (model in models(key).take(5)) {
                for (withFormat in if (json) listOf(true, false) else listOf(false)) {
                    // Modelle, die erst nachdenken, brauchen Platz dafür, sonst bleibt die Antwort leer
                    val body = JSONObject().put("model", model).put("messages", sende)
                        .put("max_tokens", if (thinks(model)) maxTokens + 2000 else maxTokens).put("temperature", 0.6)
                    if (model.contains("gpt-oss")) body.put("reasoning_effort", "low")
                    if (model.contains("qwen")) body.put("reasoning_effort", "none")
                    if (withFormat) body.put("response_format", JSONObject().put("type", "json_object"))
                    val req = Request.Builder().url("https://api.groq.com/openai/v1/chat/completions")
                        .header("Authorization", "Bearer $key")
                        .post(body.toString().toRequestBody("application/json".toMediaType())).build()
                    try {
                        http.newCall(req).execute().use { r ->
                            val txt = r.body?.string() ?: ""
                            if (r.code == 401) throw KeyError("Mein Schlüssel für die Spracherkennung stimmt nicht.")
                            if (r.code == 413 || ((r.code == 400 || r.code == 422) && txt.contains("too large", true))) {
                                zuGross = true
                                throw RuntimeException("Die Anfrage war zu groß.")
                            }
                            if (r.code == 400 && withFormat) throw IllegalStateException("format")   // gleich ohne JSON-Vorgabe nochmal
                            if (!r.isSuccessful) throw RuntimeException("Ich komme gerade nicht an mein Sprachmodell (${r.code}).")
                            val content = JSONObject(txt).getJSONArray("choices").getJSONObject(0)
                                .getJSONObject("message").optString("content")
                            val clean = content.replace(Regex("<think>.*?</think>", RegexOption.DOT_MATCHES_ALL), "").trim()
                            if (clean.isNotEmpty()) return clean
                            throw RuntimeException("Darauf kam keine Antwort.")
                        }
                    } catch (e: KeyError) {
                        throw e
                    } catch (e: IllegalStateException) {
                        continue
                    } catch (e: Exception) {
                        last = e
                        break   // nächstes Modell
                    }
                }
                if (zuGross) break   // kleiner machen hilft bei jedem Modell, Weiterschalten nicht
            }
            if (!zuGross) break      // andere Ursache: Verkleinern bringt nichts
        }
        if (live.isNotEmpty()) liveAt = 0L   // beim nächsten Mal die Liste neu holen
        throw last ?: RuntimeException("Ich komme gerade nicht an mein Sprachmodell.")
    }

    private fun wav(pcm: ByteArray, rate: Int): ByteArray {
        val out = ByteArrayOutputStream(pcm.size + 44)
        fun i32(v: Int) { out.write(v and 255); out.write(v shr 8 and 255); out.write(v shr 16 and 255); out.write(v shr 24 and 255) }
        fun i16(v: Int) { out.write(v and 255); out.write(v shr 8 and 255) }
        out.write("RIFF".toByteArray()); i32(36 + pcm.size); out.write("WAVE".toByteArray())
        out.write("fmt ".toByteArray()); i32(16); i16(1); i16(1); i32(rate); i32(rate * 2); i16(2); i16(16)
        out.write("data".toByteArray()); i32(pcm.size); out.write(pcm)
        return out.toByteArray()
    }
}

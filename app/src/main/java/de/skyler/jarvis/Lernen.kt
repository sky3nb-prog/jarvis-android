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

    /** Alle Stapel, die zu einer Abfrage passen: nach Fach, nach Arbeit, oder alles. */
    private fun passend(ctx: Context, fach: String, ziel: String): List<JSONObject> {
        val a = all(ctx)
        return (0 until a.length()).mapNotNull { a.optJSONObject(it) }.filter {
            (ziel.isBlank() || it.optString("ziel") == ziel) && (fach.isBlank() || it.optString("fach").equals(fach, true))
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
                .put("arbeit", ar?.let { JSONObject().put("art", it.optString("art")).put("datum", it.optString("datum")).put("text", it.optString("text")) })
                .put("karten", k.length()).put("faellig", faellig).put("sitzt", sitzt))
        }
        return JSONObject().put("stapel", out).put("faecher", JSONArray(faecher(ctx))).put("arbeiten", offeneArbeiten(ctx))
    }

    /** Fächer aus Stundenplan, Schuleinträgen und vorhandenen Stapeln. */
    fun faecher(ctx: Context): List<String> {
        val s = linkedSetOf<String>()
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

    fun seitenHolen(): List<String> = synchronized(seiten) { seiten.toList() }

    private const val SYS = "Du machst aus einem Foto von Schulunterlagen Lernkarten für einen Schüler. " +
        "Lies alles, was auf dem Blatt steht: Merksätze, Definitionen, Vokabeln, Formeln, Regeln, Aufgaben. " +
        "Mach daraus Karten, mit denen man sich wirklich abfragen kann – jede Frage muss für sich allein verständlich sein, " +
        "ohne dass man das Blatt daneben liegen hat. Keine Frage wie \"Was steht in Aufgabe 3?\". " +
        "Sind es Rechenaufgaben, frag nach dem Rechenweg oder dem Ergebnis. Sind es Vokabeln, mach pro Vokabel eine Karte. " +
        "Antworten kurz halten (ein Wort bis zwei Sätze), damit man sie auch aussprechen kann. " +
        "Zu jeder Karte drei falsche, aber plausible Antworten für ein Quiz – gleich lang und gleich gebaut wie die richtige, " +
        "nicht offensichtlich albern. Antworte NUR mit JSON, ohne Text drumherum:\n" +
        "{\"titel\":\"kurzes Thema\",\"fach\":\"Fach falls erkennbar, sonst leer\"," +
        "\"karten\":[{\"f\":\"Frage\",\"a\":\"richtige Antwort\",\"w\":[\"falsch\",\"falsch\",\"falsch\"]}]}\n" +
        "Zwischen 5 und 20 Karten, je nachdem wie viel auf dem Blatt steht. Alles auf Deutsch, außer Fremdsprachen-Vokabeln."

    /** Rohes JSON aus dem Modell herausschälen (manche Modelle packen ```json drumherum). */
    private fun nurJson(t: String): String {
        val s = t.indexOf('{'); val e = t.lastIndexOf('}')
        return if (s >= 0 && e > s) t.substring(s, e + 1) else t
    }

    private fun gemini(ctx: Context, bilder: List<String>, extra: String): String? {
        val key = (prefs(ctx).getString("gemini_key", "") ?: "").trim()
        if (key.isBlank()) return null
        for (model in listOf("gemini-flash-latest", "gemini-2.5-flash", "gemini-flash-lite-latest")) {
            try {
                val parts = JSONArray()
                for (b in bilder) parts.put(JSONObject().put("inline_data", JSONObject().put("mime_type", "image/jpeg").put("data", b)))
                parts.put(JSONObject().put("text", extra.ifBlank { "Mach Lernkarten daraus." }))
                val body = JSONObject()
                    .put("systemInstruction", JSONObject().put("parts", JSONArray().put(JSONObject().put("text", SYS))))
                    .put("contents", JSONArray().put(JSONObject().put("role", "user").put("parts", parts)))
                    .put("generationConfig", JSONObject().put("maxOutputTokens", 6000).put("temperature", 0.3)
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

    private fun groqBild(ctx: Context, bilder: List<String>, extra: String): String? {
        val key = (prefs(ctx).getString("groq_key", "") ?: "").trim()
        if (key.isBlank()) return null
        val vm = Groq.visionModel(key) ?: return null
        return try {
            val content = JSONArray().put(JSONObject().put("type", "text").put("text", SYS + "\n\n" + extra))
            for (b in bilder) content.put(JSONObject().put("type", "image_url").put("image_url", JSONObject().put("url", "data:image/jpeg;base64,$b")))
            val body = JSONObject().put("model", vm).put("max_tokens", 4000)
                .put("response_format", JSONObject().put("type", "json_object"))
                .put("messages", JSONArray().put(JSONObject().put("role", "user").put("content", content)))
            http.newCall(Request.Builder().url("https://api.groq.com/openai/v1/chat/completions")
                .header("Authorization", "Bearer $key")
                .post(body.toString().toRequestBody("application/json".toMediaType())).build())
                .execute().use { if (it.isSuccessful) it.body?.string() else null }
                ?.let { JSONObject(it).optJSONArray("choices")?.optJSONObject(0)?.optJSONObject("message")?.optString("content") }
        } catch (_: Exception) { null }
    }

    /**
     * Ein oder mehrere Fotos (Base64-JPEG) zu einem Stapel machen.
     * [fach] und [ziel] dürfen leer sein – das Fach rät dann das Modell, ziel = "" heißt "noch keine Arbeit".
     */
    fun scan(ctx: Context, bilderB64: List<String>, fach: String, ziel: String, hinweis: String = ""): JSONObject {
        if (bilderB64.isEmpty()) return JSONObject().put("ok", false).put("text", "Da war kein Bild dabei.")
        val wunsch = buildString {
            if (fach.isNotBlank()) append("Das Fach ist $fach. ")
            if (hinweis.isNotBlank()) append(hinweis).append(" ")
            append("Mach Lernkarten daraus.")
        }
        val roh = gemini(ctx, bilderB64, wunsch) ?: groqBild(ctx, bilderB64, wunsch)
        ?: return JSONObject().put("ok", false).put("text",
            if ((prefs(ctx).getString("gemini_key", "") ?: "").isBlank())
                "Zum Lesen brauche ich einen Gemini-Schlüssel – Einstellungen, Allgemein. Der ist auf aistudio.google.com kostenlos."
            else "Ich konnte das Blatt gerade nicht lesen. Nochmal mit mehr Licht versuchen?")
        val o = try { JSONObject(nurJson(roh)) } catch (_: Exception) {
            return JSONObject().put("ok", false).put("text", "Das Blatt war wohl zu unleserlich – versuch's nochmal näher dran.")
        }
        val karten = JSONArray()
        val k = o.optJSONArray("karten") ?: JSONArray()
        for (i in 0 until k.length()) {
            val c = k.optJSONObject(i) ?: continue
            val f = c.optString("f").trim(); val a = c.optString("a").trim()
            if (f.isBlank() || a.isBlank()) continue
            val w = JSONArray()
            c.optJSONArray("w")?.let { arr -> for (j in 0 until arr.length()) arr.optString(j).trim().takeIf { it.isNotBlank() && !it.equals(a, true) }?.let { w.put(it) } }
            karten.put(JSONObject().put("f", f).put("a", a).put("w", w).put("box", 0).put("faellig", 0L).put("rich", 0).put("falsch", 0))
        }
        if (karten.length() == 0) return JSONObject().put("ok", false).put("text", "Auf dem Foto konnte ich nichts zum Abfragen finden.")
        val s = JSONObject().put("id", "l" + System.currentTimeMillis().toString(36))
            .put("fach", fach.ifBlank { o.optString("fach").trim() })
            .put("titel", o.optString("titel").trim().ifBlank { "Ohne Titel" })
            .put("ziel", ziel).put("quelle", "foto").put("ts", System.currentTimeMillis()).put("karten", karten)
        val a = all(ctx); a.put(s); setAll(ctx, a)
        return JSONObject().put("ok", true).put("stapel", s.optString("id")).put("fach", s.optString("fach"))
            .put("titel", s.optString("titel")).put("karten", karten.length())
            .put("text", "${karten.length()} Karten zu „${s.optString("titel")}“" +
                (if (s.optString("fach").isNotBlank()) " in ${s.optString("fach")}" else "") + ". Sag „frag mich ab“, wenn du loslegen willst.")
    }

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
            .take(max(1, min(anzahl, 25)))
            .shuffled()
        val out = JSONArray()
        for (x in nimm) {
            val w = x.o.optJSONArray("w") ?: JSONArray()
            val opts = mutableListOf(x.o.optString("a"))
            for (i in 0 until w.length()) opts.add(w.optString(i))
            out.put(JSONObject().put("stapel", x.s).put("i", x.i).put("f", x.o.optString("f")).put("a", x.o.optString("a"))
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

    /**
     * Stimmt die Antwort? Erst ohne Netz prüfen (identisch, Tippfehler, alle wichtigen Wörter drin),
     * bei "fast" oder frei formulierten Sätzen fragt ein kleines Modell nach.
     */
    fun pruefen(ctx: Context, frage: String, richtig: String, gesagt: String): JSONObject {
        val g = norm(gesagt); val r = norm(richtig)
        if (g.isBlank()) return JSONObject().put("ok", false).put("text", "Da kam nichts an.")
        if (g == r) return JSONObject().put("ok", true).put("text", "")
        if (r.length > 4 && abstand(g, r) <= max(1, r.length / 8)) return JSONObject().put("ok", true).put("text", "Fast buchstabengenau – zählt.")
        val worte = r.split(" ").filter { it.length > 3 }
        if (worte.isNotEmpty() && worte.all { g.contains(it) }) return JSONObject().put("ok", true).put("text", "")
        // Kurze Antworten ohne Treffer: eindeutig daneben, dafür brauchen wir kein Modell
        if (r.split(" ").size <= 2 && worte.none { g.contains(it) } && g.split(" ").size <= 3)
            return JSONObject().put("ok", false).put("text", "")
        val key = (prefs(ctx).getString("groq_key", "") ?: "").trim()
        if (key.isBlank()) return JSONObject().put("ok", false).put("text", "")
        return try {
            val msg = JSONArray()
                .put(JSONObject().put("role", "system").put("content",
                    "Du korrigierst die Antwort eines Schülers. Sinngemäß richtig reicht – andere Worte, Tippfehler und " +
                        "fehlende Nebensachen sind in Ordnung, der Kern muss stimmen. Antworte nur mit JSON: " +
                        "{\"ok\":true/false,\"text\":\"ein kurzer Satz: bei richtig ggf. eine Ergänzung, bei falsch woran es lag\"}"))
                .put(JSONObject().put("role", "user").put("content",
                    "Frage: $frage\nRichtige Antwort: $richtig\nAntwort des Schülers: $gesagt"))
            val a = Groq.chat(key, msg, maxTokens = 220, json = true)
            val o = JSONObject(nurJson(a))
            JSONObject().put("ok", o.optBoolean("ok")).put("text", o.optString("text").trim())
        } catch (_: Exception) { JSONObject().put("ok", false).put("text", "") }
    }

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
    }

    // --- Antwort sprechen -------------------------------------------------------------------------------------
    // Aufnehmen und Freigeben macht derselbe Faden: stop()/release() von außen, während der andere Faden
    // noch in read() hängt, kann die App nativ abschießen.
    @Volatile private var laeuft = false
    @Volatile private var puffer: ByteArrayOutputStream? = null
    @Volatile private var fertig: java.util.concurrent.CountDownLatch? = null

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
        val key = (prefs(ctx).getString("groq_key", "") ?: "").trim()
        if (key.isBlank()) return ""
        return try { Groq.transcribe(key, pcm) } catch (_: Exception) { "" }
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

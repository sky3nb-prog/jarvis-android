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
 * NVIDIA (build.nvidia.com, Schlüssel fängt mit nvapi- an) – Wunsch 15.12.
 * OpenAI-kompatibel. Springt ein, wenn Groq hakt oder sein Limit erreicht ist – oder zuerst, wenn „NVIDIA zuerst“ an ist.
 * Welche Modelle frei sind, ändert NVIDIA öfter: deshalb die Liste live holen und nach Vorlieben sortieren.
 */
object Nvidia {
    internal var URL = "https://integrate.api.nvidia.com/v1"
    private val http = OkHttpClient.Builder().connectTimeout(15, TimeUnit.SECONDS).readTimeout(120, TimeUnit.SECONDS).build()
    @Volatile var key: String = ""
    @Volatile var zuerst: Boolean = false
    @Volatile var fehler: String = ""

    fun init(ctx: Context) {
        val p = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
        key = (p.getString("nvidia_key", "") ?: "").trim(); zuerst = p.getBoolean("nvidia_zuerst", false)
    }
    fun setzen(ctx: Context, k: String, vorne: Boolean? = null) {
        val e = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE).edit().putString("nvidia_key", k.trim())
        vorne?.let { e.putBoolean("nvidia_zuerst", it) }
        e.apply(); init(ctx); liveAt = 0L
    }
    fun da() = key.isNotBlank()

    /** Vorlieben (Anfang des Namens reicht). NVIDIA tauscht die Modelle alle paar Monate aus, deshalb geht es auch ganz ohne Treffer weiter (Stand 30.12.2026). */
    private val TEXT = listOf("qwen/qwen4", "nvidia/nemotron-3.5-lightning", "z-ai/glm-5.3-flash", "minimaxai/minimax-m3", "nvidia/nemotron-3.5-super", "google/gemma-3-12b")
    private val SEHEN = listOf("qwen/qwen4", "nvidia/nemotron-3.5-super-vl", "nvidia/nemotron-3-nano-omni", "google/gemma-3-12b")
    private val LANG = listOf("qwen/qwen4", "minimaxai/minimax-m3", "moonshotai/kimi-k3")   // lesen bis zu einer Million Wortteile
    private val BILD = Regex("vision|-vl|vl-|omni|qwen4|gemma-3-(12|27)b|multimodal", RegexOption.IGNORE_CASE)
    /** Hing ein Modell gerade, kommt es 10 Minuten nicht mehr dran; was zuletzt geantwortet hat, kommt zuerst. */
    private val pause = java.util.concurrent.ConcurrentHashMap<String, Long>()
    @Volatile var letztes = ""; private set
    @Volatile private var live: List<String> = emptyList()
    @Volatile private var liveAt = 0L

    private fun models(): List<String> {
        if (live.isNotEmpty() && System.currentTimeMillis() - liveAt < 12 * 3600_000L) return live
        try {
            http.newCall(Request.Builder().url("$URL/models").header("Authorization", "Bearer $key").build()).apply { timeout().timeout(12, TimeUnit.SECONDS) }.execute().use { r ->
                if (r.isSuccessful) {
                    val d = JSONObject(r.body?.string() ?: "{}").optJSONArray("data") ?: JSONArray()
                    val ids = (0 until d.length()).mapNotNull { d.optJSONObject(it)?.optString("id") }
                        .filter { !Regex("embed|rerank|guard|safety|reward|parse|retriev|clip|whisper|tts|asr|translate|detector|decision|decider|pii|starcoder|calibration|cosmos|preview", RegexOption.IGNORE_CASE).containsMatchIn(it) }
                    if (ids.isNotEmpty()) { live = ids; liveAt = System.currentTimeMillis() }
                }
            }
        } catch (_: Exception) {}
        return live
    }
    private fun reihe(vorlieben: List<String>, m: List<String>, merken: Boolean = true): List<String> {
        val jetzt = System.currentTimeMillis()
        val alle = (vorlieben.mapNotNull { p -> m.firstOrNull { it.startsWith(p) } } + m).distinct()
        val frei = alle.filter { (pause[it] ?: 0L) < jetzt }.ifEmpty { alle }
        return (frei.filter { merken && it == letztes } + frei).distinct().take(3)
    }
    private fun textModelle(): List<String> = reihe(TEXT, models()).ifEmpty { listOf("qwen/qwen4-35b-a3b", "nvidia/nemotron-3.5-lightning-30b-a3b") }
    private fun bildModelle(): List<String> = reihe(SEHEN, models().filter { BILD.containsMatchIn(it) }).ifEmpty { listOf("qwen/qwen4-35b-a3b") }

    /** [denken] = Modell darf vorher nachdenken: nur, wenn es das Abschalten nicht kennt. */
    private fun senden(model: String, messages: JSONArray, maxTokens: Int, json: Boolean, sekunden: Long, denken: Boolean = false): String? {
        val body = JSONObject().put("model", model).put("messages", messages).put("max_tokens", if (denken) maxTokens + 2000 else maxTokens).put("temperature", 0.6)
        if (json) body.put("response_format", JSONObject().put("type", "json_object"))
        if (!denken) body.put("chat_template_kwargs", JSONObject().put("enable_thinking", false))   // sonst dauert ein kurzer Satz ewig
        val call = http.newCall(Request.Builder().url("$URL/chat/completions").header("Authorization", "Bearer $key").header("Accept", "application/json")
            .post(body.toString().toRequestBody("application/json".toMediaType())).build())
        call.timeout().timeout(sekunden, TimeUnit.SECONDS)
        val txt = call.execute().use { r ->
            val t = r.body?.string() ?: ""
            if (!r.isSuccessful) {
                if ((r.code == 400 || r.code == 422) && json) return@use null
                if ((r.code == 400 || r.code == 422) && !denken) return@use null
                fehler = when (r.code) { 401 -> "NVIDIA-Schlüssel ungültig"; 403 -> "NVIDIA lässt dieses Modell nicht zu"; 404, 410 -> "Modell bei NVIDIA nicht da"; 429 -> "NVIDIA-Limit erreicht"; else -> "NVIDIA-Fehler ${r.code}" }
                if (r.code == 401) throw RuntimeException(fehler)
                if (r.code != 429) pause[model] = System.currentTimeMillis() + 600_000L
                return null
            }
            t
        } ?: return if (json) senden(model, messages, maxTokens, false, sekunden, denken) else senden(model, messages, maxTokens, false, sekunden, true)
        val c = JSONObject(txt).optJSONArray("choices")?.optJSONObject(0)?.optJSONObject("message")?.let { if (it.isNull("content")) "" else it.optString("content") } ?: return null
        return c.replace(Regex("^.*?</think>", RegexOption.DOT_MATCHES_ALL), "").trim().ifBlank { null }?.also { pause.remove(model) }
    }

    /** Der Reihe nach versuchen. Hängt eins, kommt nach kurzer Zeit das nächste dran. */
    private fun versuche(modelle: List<String>, messages: JSONArray, maxTokens: Int, json: Boolean, sekunden: Long, merken: Boolean = false): String? {
        if (!da()) return null
        fehler = ""
        Jahr.zaehl("nvidia")
        for (m in modelle) {
            try { senden(m, messages, maxTokens, json, sekunden)?.let { if (merken) letztes = m; return it } }   // nur fürs Gespräch: ein großes Modell für Fotos oder lange Texte darf dort nicht hängen bleiben
            catch (e: Exception) {
                if (fehler.contains("ungültig")) return null
                if (e is java.io.InterruptedIOException) { pause[m] = System.currentTimeMillis() + 600_000L; fehler = "NVIDIA ist gerade überlastet" }
                else fehler = if (e is java.net.UnknownHostException) "kein Internet" else e.message ?: "NVIDIA-Fehler"
            }
        }
        return null
    }

    /** Text-Antwort oder null. */
    fun chat(messages: JSONArray, maxTokens: Int = 400, json: Boolean = false): String? = versuche(if (da()) textModelle() else emptyList(), messages, maxTokens, json, 20L + maxTokens / 40, merken = true)

    /** Fotos auswerten (höchstens 4 Bilder, schon verkleinert übergeben). */
    fun bild(prompt: String, bilder: List<String>, maxTokens: Int = 4000, json: Boolean = true, sekunden: Long = 60L + maxTokens / 40): String? {
        if (!da()) return null
        val content = JSONArray().put(JSONObject().put("type", "text").put("text", prompt))
        for (b in bilder.take(4)) content.put(JSONObject().put("type", "image_url").put("image_url", JSONObject().put("url", "data:image/jpeg;base64,$b")))
        val msgs = JSONArray().put(JSONObject().put("role", "user").put("content", content))
        return versuche(bildModelle(), msgs, maxTokens, json, sekunden)
    }

    /** Sehr lange Texte in einem Stück: nur Modelle, die so viel auf einmal lesen können. */
    fun lang(messages: JSONArray, maxTokens: Int = 1400): String? = versuche(if (da()) reihe(LANG, models().filter { m -> LANG.any { m.startsWith(it) } }, merken = false).ifEmpty { listOf("qwen/qwen4-35b-a3b") } else emptyList(), messages, maxTokens, false, 75)

    /** Für „Schlüssel testen“ in den Einstellungen. */
    fun test(): String = try {
        chat(JSONArray().put(JSONObject().put("role", "user").put("content", "Antworte nur mit: ok")), 20)?.let { "✓ NVIDIA antwortet ($letztes)" } ?: ("✕ " + fehler.ifBlank { "keine Antwort" })
    } catch (e: Exception) { "✕ " + (e.message ?: "Fehler") }
}

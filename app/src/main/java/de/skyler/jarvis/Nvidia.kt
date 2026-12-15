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
    private const val URL = "https://integrate.api.nvidia.com/v1"
    private val http = OkHttpClient.Builder().connectTimeout(15, TimeUnit.SECONDS).readTimeout(90, TimeUnit.SECONDS).callTimeout(120, TimeUnit.SECONDS).build()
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

    private val TEXT = listOf("meta/llama-3.3-70b-instruct", "deepseek-ai/deepseek-v3", "qwen/qwen3", "mistralai/mistral-large", "meta/llama-3.1-405b-instruct", "nvidia/llama-3.3-nemotron", "meta/llama-3.1-70b-instruct")
    private val BILD = Regex("vision|-vl|vl-|scout|maverick|llama-4|nemotron-nano-vl|phi-4-multimodal", RegexOption.IGNORE_CASE)
    @Volatile private var live: List<String> = emptyList()
    @Volatile private var liveAt = 0L

    private fun models(): List<String> {
        if (live.isNotEmpty() && System.currentTimeMillis() - liveAt < 12 * 3600_000L) return live
        try {
            http.newCall(Request.Builder().url("$URL/models").header("Authorization", "Bearer $key").build()).execute().use { r ->
                if (r.isSuccessful) {
                    val d = JSONObject(r.body?.string() ?: "{}").optJSONArray("data") ?: JSONArray()
                    val ids = (0 until d.length()).mapNotNull { d.optJSONObject(it)?.optString("id") }
                        .filter { !Regex("embed|rerank|guard|safety|reward|parse|retriever|clip|whisper|tts|asr", RegexOption.IGNORE_CASE).containsMatchIn(it) }
                    if (ids.isNotEmpty()) { live = ids; liveAt = System.currentTimeMillis() }
                }
            }
        } catch (_: Exception) {}
        return live
    }
    private fun textModelle(): List<String> {
        val m = models()
        val sortiert = TEXT.mapNotNull { p -> m.firstOrNull { it.startsWith(p) } }
        return (sortiert + m.filter { it.contains("instruct", true) && !BILD.containsMatchIn(it) }).distinct().take(4).ifEmpty { TEXT.take(2) }
    }
    private fun bildModelle(): List<String> =
        models().filter { BILD.containsMatchIn(it) }.sortedByDescending { if (it.contains("llama-4")) 3 else if (it.contains("90b")) 2 else 1 }.take(3)
            .ifEmpty { listOf("meta/llama-4-maverick-17b-128e-instruct", "meta/llama-3.2-90b-vision-instruct") }

    private fun senden(model: String, messages: JSONArray, maxTokens: Int, json: Boolean): String? {
        val body = JSONObject().put("model", model).put("messages", messages).put("max_tokens", maxTokens).put("temperature", 0.6)
        if (json) body.put("response_format", JSONObject().put("type", "json_object"))
        http.newCall(Request.Builder().url("$URL/chat/completions").header("Authorization", "Bearer $key").header("Accept", "application/json")
            .post(body.toString().toRequestBody("application/json".toMediaType())).build()).execute().use { r ->
            val txt = r.body?.string() ?: ""
            if (r.code == 400 && json) return senden(model, messages, maxTokens, false)
            if (!r.isSuccessful) {
                fehler = when (r.code) { 401 -> "NVIDIA-Schlüssel ungültig"; 403 -> "NVIDIA lässt dieses Modell nicht zu"; 404 -> "Modell bei NVIDIA nicht da"; 429 -> "NVIDIA-Limit erreicht"; else -> "NVIDIA-Fehler ${r.code}" }
                if (r.code == 401) throw RuntimeException(fehler)
                return null
            }
            val c = JSONObject(txt).optJSONArray("choices")?.optJSONObject(0)?.optJSONObject("message")?.optString("content") ?: return null
            return c.replace(Regex("<think>.*?</think>", RegexOption.DOT_MATCHES_ALL), "").trim().ifBlank { null }
        }
    }

    /** Text-Antwort oder null. */
    fun chat(messages: JSONArray, maxTokens: Int = 400, json: Boolean = false): String? {
        if (!da()) return null
        fehler = ""
        for (m in textModelle()) {
            try { senden(m, messages, maxTokens, json)?.let { return it } } catch (e: Exception) { fehler = e.message ?: "NVIDIA-Fehler"; if (fehler.contains("ungültig")) return null }
        }
        return null
    }

    /** Fotos auswerten (höchstens 4 Bilder, schon verkleinert übergeben). */
    fun bild(prompt: String, bilder: List<String>, maxTokens: Int = 4000, json: Boolean = true): String? {
        if (!da()) return null
        fehler = ""
        val content = JSONArray().put(JSONObject().put("type", "text").put("text", prompt))
        for (b in bilder.take(4)) content.put(JSONObject().put("type", "image_url").put("image_url", JSONObject().put("url", "data:image/jpeg;base64,$b")))
        val msgs = JSONArray().put(JSONObject().put("role", "user").put("content", content))
        for (m in bildModelle()) {
            try { senden(m, msgs, maxTokens, json)?.let { return it } } catch (e: Exception) { fehler = e.message ?: "NVIDIA-Fehler"; if (fehler.contains("ungültig")) return null }
        }
        return null
    }

    /** Für „Schlüssel testen“ in den Einstellungen. */
    fun test(): String = try {
        chat(JSONArray().put(JSONObject().put("role", "user").put("content", "Antworte nur mit: ok")), 10)?.let { "✓ NVIDIA antwortet (${textModelle().firstOrNull() ?: "?"})" } ?: ("✕ " + fehler.ifBlank { "keine Antwort" })
    } catch (e: Exception) { "✕ " + (e.message ?: "Fehler") }
}

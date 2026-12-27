package de.skyler.jarvis

import android.content.Context
import android.media.AudioDeviceInfo
import android.media.AudioManager
import okhttp3.OkHttpClient
import okhttp3.Request
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.net.URLEncoder
import java.util.Calendar
import java.util.concurrent.TimeUnit

/**
 * Der Intro-Song (Wunsch 27.12.): ein Song, der zu Vector gehört. Gespielt wird er in der Oberfläche (intro.js), im Takt
 * der Start-Animation. Hier: Auswahl merken, bei Deezer suchen, die 30-Sekunden-Vorschau holen (nur im Speicher, wird nicht
 * abgelegt), Vector selbst aussuchen lassen – und sagen, wann es still bleiben muss.
 */
object Intro {
    private val http = OkHttpClient.Builder().connectTimeout(5, TimeUnit.SECONDS).callTimeout(9, TimeUnit.SECONDS).build()
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    private fun datei(ctx: Context) = File(ctx.filesDir, "intro_song.wav")
    @Volatile var daten: ByteArray? = null

    fun conf(ctx: Context): JSONObject = (try { JSONObject(prefs(ctx).getString("intro", "") ?: "") } catch (_: Exception) { JSONObject() })
        .apply { if (!has("quelle")) put("quelle", "klang"); if (!has("an")) put("an", true); if (!has("laut")) put("laut", 60) }

    fun stand(ctx: Context): JSONObject = conf(ctx).put("sperre", sperre(ctx))

    /** Nur bekannte Felder übernehmen; ein neuer Song setzt den Rest zurück. */
    fun setze(ctx: Context, neu: JSONObject): JSONObject {
        val c = conf(ctx)
        if (neu.has("quelle")) for (k in listOf("id", "titel", "kuenstler", "cover", "grund", "einsatz")) c.remove(k)
        for (k in listOf("an", "vib", "laut", "quelle", "id", "titel", "kuenstler", "cover", "grund", "einsatz")) if (neu.has(k)) c.put(k, neu.get(k))
        c.put("t", System.currentTimeMillis() / 1000)
        prefs(ctx).edit().putString("intro", c.toString()).apply()
        return stand(ctx)
    }

    /** Warum er gerade still bleiben muss ("" = darf spielen). */
    fun sperre(ctx: Context): String {
        val am = ctx.getSystemService(AudioManager::class.java)
        val h = Calendar.getInstance().get(Calendar.HOUR_OF_DAY)
        return when {
            try { Modes.silent(ctx) } catch (_: Exception) { false } -> "Schulmodus"
            am.mode != AudioManager.MODE_NORMAL -> "du telefonierst"
            am.isMusicActive -> "es läuft schon Musik"
            Wachmacher.laeuft -> "der Wecker läuft"
            h >= 22 || h < 7 -> "Nachtruhe"
            am.ringerMode == AudioManager.RINGER_MODE_SILENT && !kopfhoerer(am) -> "Handy ist lautlos"
            am.ringerMode == AudioManager.RINGER_MODE_VIBRATE && !conf(ctx).optBoolean("vib") && !kopfhoerer(am) -> "Handy ist auf Vibration"
            else -> ""
        }
    }
    private fun kopfhoerer(am: AudioManager) = am.getDevices(AudioManager.GET_DEVICES_OUTPUTS).any {
        it.type == AudioDeviceInfo.TYPE_WIRED_HEADPHONES || it.type == AudioDeviceInfo.TYPE_WIRED_HEADSET ||
            it.type == AudioDeviceInfo.TYPE_BLUETOOTH_A2DP || it.type == AudioDeviceInfo.TYPE_USB_HEADSET || it.type == 26 /* BLE_HEADSET */ }

    private fun json(url: String): JSONObject = http.newCall(Request.Builder().url(url).build()).execute().use { JSONObject(it.body?.string() ?: "{}") }

    fun suche(q: String, n: Int = 12): JSONArray {
        val out = JSONArray()
        val d = try { json("https://api.deezer.com/search?limit=$n&q=" + URLEncoder.encode(q, "UTF-8")).optJSONArray("data") } catch (_: Exception) { null } ?: return out
        for (i in 0 until d.length()) {
            val t = d.optJSONObject(i) ?: continue
            if (t.optString("preview").isBlank()) continue
            out.put(JSONObject().put("id", t.optLong("id")).put("titel", t.optString("title_short").ifBlank { t.optString("title") })
                .put("kuenstler", t.optJSONObject("artist")?.optString("name") ?: "").put("cover", t.optJSONObject("album")?.optString("cover_medium") ?: ""))
        }
        return out
    }

    /** Ton laden: eigene Datei vom Gerät oder die Deezer-Vorschau frisch aus dem Netz. */
    fun hole(ctx: Context): Boolean {
        daten = null
        val c = conf(ctx)
        daten = try {
            when (c.optString("quelle")) {
                "datei" -> datei(ctx).takeIf { it.exists() }?.readBytes()
                "deezer" -> {
                    val url = json("https://api.deezer.com/track/" + c.optLong("id")).optString("preview")
                    val u = android.net.Uri.parse(url)
                    if (u.scheme != "https" || !(u.host ?: "").endsWith(".dzcdn.net")) null
                    else http.newCall(Request.Builder().url(url).build()).execute().use { r -> if (r.isSuccessful) r.body?.bytes()?.takeIf { it.size < 4_000_000 } else null }
                }
                else -> null
            }
        } catch (_: Exception) { null }
        return daten != null
    }

    fun eigene(ctx: Context, b64: String, o: JSONObject): JSONObject? {
        val b = try { android.util.Base64.decode(b64, android.util.Base64.DEFAULT) } catch (_: Exception) { return null }
        if (b.size < 1000 || b.size > 8_000_000) return null
        datei(ctx).writeBytes(b)
        return setze(ctx, JSONObject().put("quelle", "datei").put("titel", o.optString("titel").take(80)).put("einsatz", o.optDouble("einsatz", -1.0)))
    }

    /** Vector sucht sich seinen Song selbst aus – passend zu ihm und zu dem, was du gern hörst. */
    fun waehle(ctx: Context, wunsch: String = ""): JSONObject {
        val key = prefs(ctx).getString("groq_key", "") ?: ""
        val tops = try { Interests.topTracks(ctx, 12).joinToString("; ") { it.first + " – " + it.second } } catch (_: Exception) { "" }
        val alt = conf(ctx).let { if (it.optString("quelle") == "deezer") it.optString("titel") + " – " + it.optString("kuenstler") else "" }
        val r = try {
            JSONObject(Groq.chat(key, JSONArray().put(JSONObject().put("role", "system").put("content",
                "Du bist VECTOR, ein persönlicher KI-Assistent im Stil eines Hologramms: ruhig, schlau, trocken-witzig, stark. Such dir DEINEN Intro-Song aus, " +
                "der beim Hochfahren läuft, während du dich aus fliegenden Panzerplatten zusammensetzt. Er braucht einen klaren Aufbau und einen fetten Drop oder Einsatz. " +
                "Echter, bekannter Song, den es auf Deezer gibt. Am besten trifft er auch den Geschmack deines Nutzers, muss aber zu DIR passen. " +
                "Nenne 4 verschiedene, deinen Favoriten zuerst. Antworte NUR mit JSON {\"songs\":[{\"titel\":\"\",\"kuenstler\":\"\",\"grund\":\"ein kurzer Satz in Ich-Form, warum das dein Song ist\"}]}."))
                .put(JSONObject().put("role", "user").put("content", "Er hört gerade gern: ${tops.ifBlank { "unbekannt" }}." +
                    (if (alt.isNotBlank()) " Dein bisheriger Song (nimm einen anderen): $alt." else "") + (if (wunsch.isNotBlank()) " Sein Wunsch: $wunsch" else ""))), 500, json = true))
        } catch (_: Exception) { return JSONObject().put("ok", false).put("text", "Ich komme gerade nicht an mein Sprachmodell. Gleich nochmal?") }
        val l = r.optJSONArray("songs") ?: JSONArray()
        for (i in 0 until l.length()) {
            val s = l.optJSONObject(i) ?: continue
            val t = suche(s.optString("titel") + " " + s.optString("kuenstler"), 5)
            // nur nehmen, wenn Deezer wirklich diesen Künstler gefunden hat – sonst wäre es irgendein Cover
            val hit = (0 until t.length()).mapNotNull { t.optJSONObject(it) }.firstOrNull { norm(it.optString("kuenstler")).let { a -> val b = norm(s.optString("kuenstler")); a.isNotBlank() && (b.contains(a) || a.contains(b)) } } ?: continue
            setze(ctx, hit.put("quelle", "deezer").put("grund", s.optString("grund").take(140)).put("einsatz", -1).put("an", true))
            return JSONObject().put("ok", true).put("text", "Mein Intro-Song ist jetzt ${hit.optString("titel")} von ${hit.optString("kuenstler")}. ${s.optString("grund")}")
        }
        return JSONObject().put("ok", false).put("text", "Ich hab gerade keinen passenden Song gefunden. Nochmal versuchen?")
    }
    private fun norm(s: String) = s.lowercase().replace(Regex("[^\\p{L}\\p{N}]"), "")

    /** Per Sprache: „dein Intro-Song ist …“, „such dir einen Intro-Song aus“, „Intro-Song aus“. */
    fun sag(ctx: Context, a: JSONObject): String {
        val name = a.optString("song").let { if (it == "null") "" else it.trim() }
        val text = when {
            a.optBoolean("aus") -> { setze(ctx, JSONObject().put("an", false)); "Okay, ich starte ohne Song." }
            name.isBlank() -> waehle(ctx).optString("text")
            else -> { val t = suche(name, 1).optJSONObject(0)
                if (t == null) "Den Song finde ich auf Deezer nicht."
                else { setze(ctx, t.put("quelle", "deezer").put("einsatz", -1).put("an", true)); "Mein Intro-Song ist jetzt ${t.optString("titel")} von ${t.optString("kuenstler")}." } }
        }
        try { Bus.emit("intro_neu") } catch (_: Exception) {}
        return text
    }
}

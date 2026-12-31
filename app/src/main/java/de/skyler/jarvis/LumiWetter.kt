package de.skyler.jarvis

import android.content.Context
import okhttp3.OkHttpClient
import okhttp3.Request
import org.json.JSONObject
import java.util.concurrent.TimeUnit

/** Das Wetter von jetzt für Lumis Kleidung (Open-Meteo, höchstens alle 30 Minuten). Nie auf dem Hauptfaden aufrufen. */
object LumiWetter {
    private val http = OkHttpClient.Builder().connectTimeout(8, TimeUnit.SECONDS).readTimeout(10, TimeUnit.SECONDS).build()
    @Volatile private var stand: JSONObject? = null
    @Volatile private var um = 0L

    fun jetzt(ctx: Context): JSONObject? {
        stand?.let { if (System.currentTimeMillis() - um < 30 * 60_000L) return it }
        return try {
            val h = Route.home(ctx) ?: return null
            val url = "https://api.open-meteo.com/v1/forecast?latitude=${h.lat}&longitude=${h.lon}&current=temperature_2m,precipitation,weather_code,is_day"
            val c = JSONObject(http.newCall(Request.Builder().url(url).build()).execute().use { it.body?.string() ?: "{}" }).getJSONObject("current")
            val code = c.getInt("weather_code")
            val o = JSONObject().put("temp", c.getDouble("temperature_2m")).put("code", code).put("tag", c.optInt("is_day") == 1)
                .put("schnee", code in 71..77 || code in 85..86)
                .put("regen", code in 51..67 || code in 80..82 || code >= 95)
            stand = o; um = System.currentTimeMillis(); o
        } catch (_: Exception) { null }
    }
}

package de.skyler.jarvis

import okhttp3.HttpUrl
import okhttp3.HttpUrl.Companion.toHttpUrl
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody
import okhttp3.RequestBody.Companion.toRequestBody
import okhttp3.Response
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Locale
import java.util.TimeZone
import java.util.concurrent.TimeUnit

/**
 * Liest SmartTags über die Webseite „SmartThings Find“ (smartthingsfind.samsung.com) – nur lesen.
 * Samsung bietet dafür keine offizielle Schnittstelle an: Ändert Samsung die Seite, kann das hier ausfallen.
 * Ohne Android-Teile, damit es sich einzeln testen lässt. Die Anmeldung kommt von außen (Cookies aus dem Anmeldefenster).
 *
 * Abläufe nach HA-SmartThings-Find (Vedeneb, © 2024 Benedikt Frey) und ha-smarthings-find (© 2026 sgbeitia), beide MIT-Lizenz.
 */
class TagNetz(
    private val agent: String,
    private val cookieLesen: (String) -> String?,
    private val cookieSetzen: (String, String) -> Unit,
    basis: String = BASIS,
) {
    companion object {
        const val BASIS = "https://smartthingsfind.samsung.com"
        private const val KONTO = "https://account.samsung.com/iam/oauth2/authorize"
        private val JSON = "application/json; charset=utf-8".toMediaType()
        private val AKKU = mapOf("FULL" to 100, "MEDIUM" to 50, "LOW" to 15, "VERY_LOW" to 5)
        private val ORTE = setOf("LOCATION", "LASTLOC", "OFFLINE_LOC")

        /** Namen kommen doppelt maskiert an („Rad&amp;#39;s“). */
        private fun klar(s: String): String {
            var t = s
            repeat(2) {
                t = Regex("&#(\\d{1,6});").replace(t) { m -> try { String(Character.toChars(m.groupValues[1].toInt())) } catch (_: Exception) { m.value } }
                    .replace("&quot;", "\"").replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&")
            }
            return t.trim()
        }

        private fun zeit(s: String): Long = if (!Regex("\\d{14}").matches(s)) 0L else try {
            SimpleDateFormat("yyyyMMddHHmmss", Locale.US).apply { timeZone = TimeZone.getTimeZone("UTC"); isLenient = false }.parse(s)?.time ?: 0L
        } catch (_: Exception) { 0L }

        /** Nur die eigenen Tags – Geräte von Familienmitgliedern (childrenDeviceList) bleiben bewusst draußen. */
        fun tagsAus(o: JSONObject): List<JSONObject> {
            val a = o.optJSONArray("deviceList") ?: return emptyList()
            return (0 until a.length()).mapNotNull { a.optJSONObject(it) }.mapNotNull { d ->
                if (!d.optString("deviceType").ifBlank { d.optString("deviceTypeCode") }.equals("TAG", true)) return@mapNotNull null
                val id = d.optString("dvceID").ifBlank { d.optString("dvceId") }
                if (id.isBlank()) null
                else JSONObject().put("id", id).put("name", klar(d.optString("modelName").ifBlank { d.optString("displayName") }).ifBlank { "SmartTag" })
            }.distinctBy { it.getString("id") }
        }

        /** Neuester lesbarer Standort und Akku. zu = Standort ist da, aber mit der Samsung-PIN verschlüsselt. */
        fun standAus(o: JSONObject): JSONObject {
            val r = JSONObject()
            val ops = o.optJSONArray("operation") ?: JSONArray()
            var best = 0L; var zu = false
            for (i in 0 until ops.length()) {
                val op = ops.optJSONObject(i) ?: continue
                val art = op.optString("oprnType")
                if (art == "CHECK_CONNECTION" && op.has("battery") && !r.has("akku")) {
                    val b = op.optString("battery")
                    (AKKU[b] ?: b.toDoubleOrNull()?.toInt()?.coerceIn(0, 100))?.let { r.put("akku", it) }
                }
                if (art !in ORTE) continue
                val enc = op.optJSONObject("encLocation")
                if (!op.has("latitude") && enc != null && enc.optString("encrypted").equals("true", true)) { zu = true; continue }
                val l = if (op.has("latitude")) op else enc ?: continue
                val lat = l.optDouble("latitude"); val lon = l.optDouble("longitude")
                if (lat.isNaN() || lon.isNaN() || lat !in -90.0..90.0 || lon !in -180.0..180.0 || (lat == 0.0 && lon == 0.0)) continue
                val t = listOf(l.optString("gpsUtcDt"), op.optJSONObject("extra")?.optString("gpsUtcDt") ?: "", op.optString("oprnDt"))
                    .map { zeit(it) }.firstOrNull { it > 0 } ?: continue
                if (t <= best) continue
                best = t
                r.put("lat", lat).put("lon", lon).put("t", t).remove("genau")
                l.optDouble("horizontalUncertainty").takeIf { !it.isNaN() }?.let { r.put("genau", it.toInt()) }
            }
            if (zu && best == 0L) r.put("zu", true)
            return r
        }
    }

    /** Die Anmeldung fehlt oder ist abgelaufen – neu anmelden hilft. */
    class Abgemeldet : Exception("Die Samsung-Anmeldung fehlt oder ist abgelaufen.")
    class Fehler(m: String) : Exception(m)

    private val basis = basis.trimEnd('/')
    private val http = OkHttpClient.Builder().connectTimeout(10, TimeUnit.SECONDS).readTimeout(20, TimeUnit.SECONDS)
        .followRedirects(false).build()   // Weiterleitung = Anmeldeseite; Cookies sollen nie auf eine andere Adresse mitwandern
    private var csrf = ""

    private fun ruf(url: HttpUrl, body: RequestBody? = null): Response {
        val b = Request.Builder().url(url).header("Accept", "application/json").header("User-Agent", agent)
        cookieLesen(url.toString())?.takeIf { it.isNotBlank() }?.let { b.header("Cookie", it) }
        if (body != null) b.post(body)
        val r = http.newCall(b.build()).execute()
        r.headers("Set-Cookie").forEach { cookieSetzen(basis, it) }
        return r
    }

    /** Adresse der Samsung-Anmeldeseite, die danach zu SmartThings Find zurückführt. */
    fun anmeldeUrl(): String {
        val state = ruf("$basis/getState.do?payload=hound".toHttpUrl()).use { r ->
            if (r.code != 200) throw Fehler("SmartThings Find antwortet mit Fehler ${r.code}.")
            try { JSONObject(r.body?.string() ?: "").optString("state") } catch (_: Exception) { "" }
        }
        if (state.isBlank()) throw Fehler("SmartThings Find hat keine Anmeldung gestartet.")
        return KONTO.toHttpUrl().newBuilder()
            .addQueryParameter("client_id", "ntly6zvfpn").addQueryParameter("redirect_uri", "$basis/login.do")
            .addQueryParameter("response_type", "code").addQueryParameter("scope", "iot.client")
            .addQueryParameter("state", state).addQueryParameter("locale", "de-DE")
            .addQueryParameter("acr_values", "urn:samsungaccount:acr:basic").addQueryParameter("goBackURL", "$basis/login")
            .build().toString()
    }

    private fun holeCsrf() {
        for (weg in listOf("/init.do", "/chkLogin.do")) ruf((basis + weg).toHttpUrl()).use { r ->
            val c = r.header("_csrf") ?: ""
            if (r.code == 200 && c.isNotBlank()) { csrf = c; return }
            val t = if (r.code == 200) (r.body?.string() ?: "").trim().lowercase() else ""
            if (r.code in 300..399 || r.code == 401 || r.code == 403 || t == "logout" || t == "fail") throw Abgemeldet()
        }
        throw Fehler("SmartThings Find antwortet anders als erwartet.")
    }

    private fun post(weg: String, body: () -> RequestBody): JSONObject {
        for (versuch in 1..2) {
            if (csrf.isBlank()) holeCsrf()
            val url = (basis + weg).toHttpUrl().newBuilder().addQueryParameter("_csrf", csrf).build()
            ruf(url, body()).use { r ->
                val t = r.body?.string() ?: ""
                if (r.code in 300..399 || r.code == 401 || r.code == 403 || r.code == 404 || t.trim().equals("Logout", true)) csrf = ""   // einmal mit frischem Zugang
                else if (r.code != 200) throw Fehler("SmartThings Find antwortet mit Fehler ${r.code}.")
                else return try { JSONObject(t) } catch (_: Exception) { throw Fehler("SmartThings Find antwortet anders als erwartet.") }
            }
        }
        throw Abgemeldet()
    }

    /** Alle eigenen Tags: [{id, name, akku?, lat?, lon?, genau?, t?, zu?, fehler?}] */
    @Synchronized
    fun lesen(): JSONArray {
        val liste = post("/device/getDeviceList.do") { ByteArray(0).toRequestBody("application/x-www-form-urlencoded".toMediaType()) }
        if (!liste.has("deviceList") && !liste.has("childrenDeviceList")) throw Fehler("SmartThings Find antwortet anders als erwartet.")
        val out = JSONArray()
        for (d in tagsAus(liste)) {
            try {
                val s = standAus(post("/device/setLastSelect.do") {
                    JSONObject().put("dvceId", d.getString("id")).put("removeDevice", JSONArray()).toString().toRequestBody(JSON) })
                s.keys().forEach { k -> d.put(k, s.get(k)) }
            } catch (e: Abgemeldet) { throw e } catch (_: Exception) { d.put("fehler", true) }   // ein Tag hakt: die anderen trotzdem zeigen
            out.put(d)
        }
        return out
    }
}

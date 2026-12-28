package de.skyler.jarvis

import android.content.Context
import android.util.Log
import android.webkit.CookieManager
import android.webkit.WebSettings
import org.json.JSONArray
import org.json.JSONObject

/**
 * Zugriff auf die Samsung SmartTags – der Grundstein, noch ohne Funktion obendrauf.
 * Später benutzen: Tags.alle(ctx) gibt Name, letzten Standort, Zeit und Akku. Nicht im Haupt-Thread aufrufen.
 *
 * Angemeldet wird einmal im Samsung-Fenster (TagsActivity); Vector sieht das Passwort nie. Die Sitzung liegt nur im
 * Browser-Speicher der App. Standorte werden nicht gespeichert, und von selbst fragt hier nichts ab.
 * Der PC bekommt die Tags über die Kopplung vom Handy (PhoneCtl „tags_get“) und braucht keine eigene Anmeldung.
 */
object Tags {
    private const val TAG = "JarvisTags"
    /** Eigene Ablage: „jarvis“ wandert in die Konto-Sicherung, das hier soll auf dem Handy bleiben. */
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("tags", Context.MODE_PRIVATE)
    @Volatile private var netz: TagNetz? = null
    @Volatile private var zuletzt: JSONArray? = null
    @Volatile private var zuletztT = 0L

    /** Nur in der eigenen App, nicht in den verteilten Ausgaben (Konto, Lernen). */
    fun da() = BuildConfig.FLAVOR == "privat"
    fun verbunden(ctx: Context) = da() && prefs(ctx).getBoolean("ok", false)

    fun netz(ctx: Context): TagNetz = netz ?: synchronized(this) {
        netz ?: TagNetz(WebSettings.getDefaultUserAgent(ctx.applicationContext),
            { u -> CookieManager.getInstance().getCookie(u) },
            { u, c -> CookieManager.getInstance().setCookie(u, c) }).also { netz = it }
    }

    /** {ok, text, stand, tags:[{id, name, akku?, lat?, lon?, genau?, t?, zu?}]} – höchstens maxAlt ms alt. */
    @Synchronized
    fun alle(ctx: Context, maxAlt: Long = 60_000L): JSONObject {
        if (!verbunden(ctx)) return JSONObject().put("ok", false).put("tags", JSONArray())
            .put("text", if (da()) "SmartTags sind noch nicht verbunden (am Handy: Einstellungen → PC & Fernzugriff → SmartTags)." else "SmartTags gibt es in dieser Ausgabe nicht.")
        val alt = zuletzt
        if (alt != null && System.currentTimeMillis() - zuletztT < maxAlt) return gut(alt)
        return hole(ctx)
    }

    /** Fragt wirklich bei Samsung nach. Klappt es, gelten die Tags ab da als verbunden. */
    @Synchronized
    fun hole(ctx: Context): JSONObject = try {
        val a = netz(ctx).lesen()
        zuletzt = a; zuletztT = System.currentTimeMillis()
        prefs(ctx).edit().putBoolean("ok", true).apply()
        CookieManager.getInstance().flush()
        gut(a)
    } catch (e: TagNetz.Abgemeldet) {
        prefs(ctx).edit().putBoolean("ok", false).apply(); zuletzt = null
        JSONObject().put("ok", false).put("ab", true).put("tags", JSONArray()).put("text", e.message + " Bitte am Handy neu verbinden.")
    } catch (e: Exception) {
        Log.w(TAG, "tags: ${e.javaClass.simpleName}")   // ohne Einzelheiten, damit kein Standort ins Protokoll kommt
        JSONObject().put("ok", false).put("tags", JSONArray())
            .put("text", if (e is TagNetz.Fehler) e.message else "SmartThings Find ist gerade nicht erreichbar.")
    }

    private fun gut(a: JSONArray) = JSONObject().put("ok", true).put("tags", a).put("stand", zuletztT)
        .put("text", if (a.length() == 0) "Verbunden, aber in deinem Samsung-Konto ist kein SmartTag."
            else "Verbunden, ${a.length()} SmartTag${if (a.length() == 1) "" else "s"}: " + (0 until a.length()).joinToString(", ") { a.getJSONObject(it).optString("name") } + ".")

    /** Verbindung lösen: Samsung-Sitzung in der App löschen. Andere Seiten nutzen in der App keine Anmelde-Cookies. */
    @Synchronized
    fun trennen(ctx: Context) {
        prefs(ctx).edit().clear().apply(); zuletzt = null; netz = null
        val cm = CookieManager.getInstance()
        cm.removeAllCookies(null); cm.flush()
    }
}

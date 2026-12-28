package de.skyler.jarvis

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import okhttp3.OkHttpClient
import okhttp3.Request
import org.json.JSONObject
import java.util.concurrent.TimeUnit

/**
 * Vector Lernen aktualisiert sich selbst (Wunsch 09.12.): alle 30 Minuten und beim Öffnen auf GitHub nachsehen,
 * neue Version laden und still installieren – nicht während die App offen ist, sondern sobald sie verlassen wird.
 * Beim allerersten Mal will Android einmal „Unbekannte Apps installieren“ für Vector Lernen erlaubt haben.
 */
object LernUpdate {
    private val http = OkHttpClient.Builder().connectTimeout(10, TimeUnit.SECONDS).readTimeout(20, TimeUnit.SECONDS).build()
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)

    @Volatile var ON_ERG: ((String) -> Unit)? = null
    fun ergebnis(ctx: Context): String = prefs(ctx).getString("lupd_result", "") ?: ""
    private fun melde(ctx: Context, r: String) { prefs(ctx).edit().putString("lupd_result", r).apply(); try { ON_ERG?.invoke(r) } catch (_: Exception) {} }

    /**
     * [sofort] = „Jetzt nachsehen“ (ohne 15-Min.-Pause), [installieren] = „Jetzt updaten“: gleich einspielen.
     * Ergebnis wie in der großen App: aktuell, laedt:N, installiert:N, erlaubnis, ratenlimit, fehler.
     */
    fun pruefen(ctx: Context, sofort: Boolean = false, installieren: Boolean = false) {
        val p = prefs(ctx); val jetzt = System.currentTimeMillis()
        if (!sofort && jetzt - p.getLong("lupd_check", 0) < 15 * 60_000L) { Updater.versuchen(ctx); return }
        p.edit().putLong("lupd_check", jetzt).apply()
        if (sofort) Updater.sperreWeg(ctx)
        try {
            val req = Request.Builder().url("https://api.github.com/repos/sky3nb-prog/jarvis-android/releases/tags/" + BuildConfig.RELEASE_TAG)
                .header("Accept", "application/vnd.github+json")
            if (!sofort) p.getString("lupd_etag", null)?.let { req.header("If-None-Match", it) }
            var limit = false
            val build = http.newCall(req.build()).execute().use { r ->
                when {
                    r.code == 304 -> p.getLong("lupd_build", -1L).takeIf { it > 0 }
                    r.isSuccessful -> {
                        val b = Regex("Build (\\d+)").find(JSONObject(r.body?.string() ?: "{}").optString("name"))?.groupValues?.get(1)?.toLongOrNull()
                        r.header("ETag")?.let { e -> if (b != null) p.edit().putString("lupd_etag", e).putLong("lupd_build", b).apply() }
                        b
                    }
                    r.code == 403 || r.code == 429 -> { limit = true; null }
                    else -> null
                }
            }
            if (build == null) { if (sofort) melde(ctx, if (limit) "ratenlimit" else "fehler"); return }
            if (build <= Updater.mine(ctx)) { if (sofort) melde(ctx, "aktuell"); Updater.versuchen(ctx); return }
            if (!Updater.canInstall(ctx)) { melde(ctx, "erlaubnis"); return }
            if (installieren) { melde(ctx, "holt:$build"); melde(ctx, if (Updater.jetzt(ctx, build)) "installiert:$build" else "fehler"); return }
            melde(ctx, if (Updater.found(ctx, build)) "laedt:$build" else "gefunden:$build")
        } catch (_: Exception) { if (sofort) melde(ctx, "fehler") }
    }

    /** Wecker alle 30 Min. – auch wenn die App zu ist. */
    fun planen(ctx: Context) {
        val am = ctx.getSystemService(AlarmManager::class.java)
        val pi = PendingIntent.getBroadcast(ctx, 7501, Intent(ctx, LernUpdateReceiver::class.java), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        am.setInexactRepeating(AlarmManager.RTC_WAKEUP, System.currentTimeMillis() + AlarmManager.INTERVAL_HALF_HOUR, AlarmManager.INTERVAL_HALF_HOUR, pi)
    }
}

class LernUpdateReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_MY_PACKAGE_REPLACED) {   // gerade aktualisiert: aufräumen und weiter regelmäßig nachsehen
            try { Updater.replaced(ctx) } catch (_: Exception) {}
            try { LernUpdate.planen(ctx) } catch (_: Exception) {}
            return
        }
        val p = goAsync()
        Thread { try { LernUpdate.pruefen(ctx.applicationContext) } finally { p.finish() } }.start()
    }
}

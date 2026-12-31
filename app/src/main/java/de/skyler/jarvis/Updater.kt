package de.skyler.jarvis

import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.pm.PackageInstaller
import android.net.Uri
import android.os.Build
import android.os.PowerManager
import android.provider.Settings
import android.telephony.TelephonyManager
import android.util.Log
import okhttp3.OkHttpClient
import okhttp3.Request
import java.io.File
import java.util.concurrent.TimeUnit

/**
 * Updates selbst installieren: neue APK im Hintergrund laden und sofort einspielen, egal ob der Bildschirm an ist –
 * nur nicht, während Lumi selbst offen ist, beim Telefonieren, beim Wecken oder mitten im Gespräch mit ihm.
 * Wunsch 28.12.: nichts antippen müssen. Wunsch 29.12.: danach kurz Bescheid geben (eine stille Meldung). Was neu ist, steht beim Öffnen in der App (neues.js).
 * Will Android doch einmal gefragt werden, kommt die Frage beim nächsten Öffnen der App.
 * Voraussetzung: „Unbekannte Apps installieren“ für Jarvis erlaubt (Einstellungen → System → Updates).
 */
object Updater {
    private const val TAG = "JarvisUpd"
    val APK = "https://github.com/sky3nb-prog/jarvis-android/releases/download/" + BuildConfig.RELEASE_TAG + "/" + BuildConfig.APK_NAME
    private val http = OkHttpClient.Builder().connectTimeout(15, TimeUnit.SECONDS).readTimeout(60, TimeUnit.SECONDS).build()
    @Volatile private var busy = false

    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    fun auto(ctx: Context) = prefs(ctx).getBoolean("upd_auto", true)
    fun setAuto(ctx: Context, on: Boolean) = prefs(ctx).edit().putBoolean("upd_auto", on).apply()
    fun canInstall(ctx: Context) = Build.VERSION.SDK_INT < 26 || ctx.packageManager.canRequestPackageInstalls()
    fun pending(ctx: Context) = prefs(ctx).getLong("upd_pending", 0L)

    fun mine(ctx: Context): Long {
        val pi = ctx.packageManager.getPackageInfo(ctx.packageName, 0)
        return if (Build.VERSION.SDK_INT >= 28) pi.longVersionCode else @Suppress("DEPRECATION") pi.versionCode.toLong()
    }

    /** Noch nie aktualisiert? Dann gibt es auch kein „Das ist neu“. */
    fun geradeInstalliert(ctx: Context) = try { ctx.packageManager.getPackageInfo(ctx.packageName, 0).let { it.firstInstallTime == it.lastUpdateTime } } catch (_: Exception) { false }

    fun allowIntent(ctx: Context): Intent =
        if (Build.VERSION.SDK_INT >= 26) Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + ctx.packageName))
        else Intent(Settings.ACTION_SECURITY_SETTINGS)

    /** Neuere Version gefunden (läuft im Hintergrund-Thread). true = wird selbst installiert. */
    fun found(ctx: Context, build: Long): Boolean {
        if (!auto(ctx) || !canInstall(ctx)) return false
        // Ging diese Version eben nicht: nicht alle 15 Minuten neu laden, erst nach 6 Stunden wieder
        val p = prefs(ctx)
        if (p.getLong("upd_sperre", 0L) == build && System.currentTimeMillis() - p.getLong("upd_sperre_t", 0L) < 6 * 3_600_000L) return false
        val f = file(ctx, build)
        if (!f.exists() || f.length() < 1_000_000) {
            if (!download(f)) return false
            ctx.cacheDir.listFiles()?.filter { it.name.startsWith("upd-") && it != f }?.forEach { it.delete() }
        }
        prefs(ctx).edit().putLong("upd_pending", build).apply()
        if (goodMoment(ctx)) install(ctx, f, build)
        return true
    }

    /** „Jetzt updaten“ (Lern-App): laden und sofort einspielen, auch wenn die App gerade offen ist – du hast es ja selbst angetippt. */
    fun jetzt(ctx: Context, build: Long): Boolean {
        if (!canInstall(ctx)) return false
        val f = file(ctx, build)
        if (!f.exists() || f.length() < 1_000_000) { if (!download(f)) return false }
        prefs(ctx).edit().putLong("upd_pending", build).apply()
        install(ctx, f, build)
        return true
    }

    /** Bildschirm ging aus: wartendes Update jetzt einspielen. */
    fun screenOff(ctx: Context) {
        val b = pending(ctx)
        if (b <= 0) return
        if (b <= mine(ctx)) { prefs(ctx).edit().remove("upd_pending").apply(); return }
        if (wartet != null || System.currentTimeMillis() - frageT < 5 * 60_000L) return   // Android wartet auf dein „Aktualisieren“ – das zeigt die App beim nächsten Öffnen
        val f = file(ctx, b)
        if (f.exists() && goodMoment(ctx)) install(ctx, f, b)
    }

    private fun file(ctx: Context, build: Long) = File(ctx.cacheDir, "upd-$build.apk")

    /**
     * Wunsch 09.12.: rund um die Uhr selbst updaten, ohne Antippen. Einzige Bremsen: kein Telefonat, kein lautes Wecken,
     * und nicht, während du gerade in Lumi bist (das Update beendet die App kurz) – dann gleich, wenn du sie verlässt.
     */
    private fun goodMoment(ctx: Context): Boolean {
        val screenOn = ctx.getSystemService(PowerManager::class.java)?.isInteractive ?: true
        val call = try { (ctx.getSystemService(Context.TELEPHONY_SERVICE) as TelephonyManager).callState != TelephonyManager.CALL_STATE_IDLE } catch (_: Exception) { false }
        val inApp = screenOn && JarvisService.appVisible
        return !call && !inApp && !Silvester.nichtStoeren() && !Wachmacher.laeuft && !JarvisService.imGespraech
    }

    /** Wartendes Update einspielen, sobald der Moment passt (jede Minute aus dem Dienst und beim Verlassen der App). */
    fun versuchen(ctx: Context) = screenOff(ctx)

    /** Android will beim allerersten Selbst-Update einmal „Aktualisieren“ bestätigt haben. */
    @Volatile var wartet: Intent? = null
    @Volatile private var frageT = 0L

    /** App ist gerade offen: eine wartende Android-Frage jetzt zeigen (einmal). */
    fun zeigeFrage(act: android.app.Activity) {
        val i = wartet ?: return
        wartet = null; frageT = System.currentTimeMillis()   // solange die Frage offen ist, keinen zweiten Versuch starten
        try { act.startActivity(i) } catch (e: Exception) { Log.w(TAG, "frage: $e") }
    }

    fun sperreWeg(ctx: Context) = prefs(ctx).edit().remove("upd_sperre").remove("upd_sperre_t").apply()

    private fun download(f: File): Boolean = try {
        val tmp = File(f.path + ".part")
        http.newCall(Request.Builder().url(APK).build()).execute().use { r ->
            if (!r.isSuccessful) throw Exception("HTTP ${r.code}")
            r.body!!.byteStream().use { inp -> tmp.outputStream().use { inp.copyTo(it) } }
        }
        tmp.renameTo(f)
    } catch (e: Exception) { Log.w(TAG, "download: $e"); false }

    private fun install(ctx: Context, f: File, build: Long) {
        if (busy) return
        busy = true
        try {
            val pi = ctx.packageManager.packageInstaller
            val params = PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL)
            params.setAppPackageName(ctx.packageName)
            if (Build.VERSION.SDK_INT >= 31) params.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED)
            val id = pi.createSession(params)
            pi.openSession(id).use { s ->
                s.openWrite("base.apk", 0, f.length()).use { out -> f.inputStream().use { it.copyTo(out) }; s.fsync(out) }
                prefs(ctx).edit().putLong("upd_from", mine(ctx)).apply()
                val flags = PendingIntent.FLAG_UPDATE_CURRENT or (if (Build.VERSION.SDK_INT >= 31) PendingIntent.FLAG_MUTABLE else 0)
                val pend = PendingIntent.getBroadcast(ctx, 777, Intent(ctx, UpdateReceiver::class.java).putExtra("build", build), flags)
                s.commit(pend.intentSender)
            }
        } catch (e: Exception) { Log.w(TAG, "install: $e"); busy = false }
    }

    internal fun result(ctx: Context, i: Intent) {
        busy = false
        val st = i.getIntExtra(PackageInstaller.EXTRA_STATUS, -999)
        when (st) {
            PackageInstaller.STATUS_PENDING_USER_ACTION -> {
                @Suppress("DEPRECATION") val confirm = i.getParcelableExtra<Intent>(Intent.EXTRA_INTENT) ?: return
                confirm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                wartet = confirm   // keine Benachrichtigung: beim nächsten Öffnen direkt zeigen
                if (JarvisService.appVisible) ON_FRAGE?.invoke()
            }
            PackageInstaller.STATUS_SUCCESS -> {}
            else -> {
                Log.w(TAG, "Update ging nicht: $st ${i.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE)}")
                val p = prefs(ctx); val build = i.getLongExtra("build", 0L)
                p.edit().remove("upd_pending").putLong("upd_sperre", build).putLong("upd_sperre_t", System.currentTimeMillis()).apply()
                file(ctx, build).delete()
            }
        }
    }

    /** Gesetzt, solange die App offen ist: Android will „Aktualisieren“ bestätigt haben. */
    @Volatile var ON_FRAGE: (() -> Unit)? = null

    private const val NID = 361
    /** Ploppt kurz auf, ohne Ton, und bleibt bis zum Öffnen in der Leiste. */
    private fun bescheid(ctx: Context) {
        val nm = ctx.getSystemService(android.app.NotificationManager::class.java)
        if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(android.app.NotificationChannel("vector_update", "Updates", android.app.NotificationManager.IMPORTANCE_HIGH)
            .apply { description = "Sagt kurz Bescheid, wenn Lumi sich selbst aktualisiert hat"; setSound(null, null); enableVibration(false) })
        val auf = PendingIntent.getActivity(ctx, NID, Intent(ctx, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        nm.notify(NID, androidx.core.app.NotificationCompat.Builder(ctx, "vector_update").setSmallIcon(android.R.drawable.stat_sys_download_done)
            .setContentTitle("Lumi hat sich aktualisiert").setContentText("Build ${mine(ctx)}. Antippen zeigt, was neu ist.")
            .setPriority(androidx.core.app.NotificationCompat.PRIORITY_HIGH).setContentIntent(auf).setAutoCancel(true).build())
    }

    /** Nach dem Update (MY_PACKAGE_REPLACED): still aufräumen und den Dienst wieder starten. */
    fun replaced(ctx: Context) {
        val selbst = prefs(ctx).getLong("upd_from", 0L).let { it > 0 && it < mine(ctx) }
        prefs(ctx).edit().remove("upd_from").remove("upd_pending").remove("upd_sperre").remove("upd_sperre_t").apply()
        ctx.cacheDir.listFiles()?.filter { it.name.startsWith("upd-") }?.forEach { it.delete() }
        try { ctx.getSystemService(android.app.NotificationManager::class.java).cancel(360) } catch (_: Exception) {}   // alte Update-Meldung
        if (selbst && BuildConfig.FLAVOR != "lernen") try { bescheid(ctx) } catch (e: Exception) { Log.w(TAG, "bescheid: $e") }
        if (BuildConfig.FLAVOR != "lernen") try { JarvisService.start(ctx) } catch (e: Exception) { Log.w(TAG, "neustart: $e") }
    }
}

class UpdateReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) { Updater.result(ctx, intent) }
}

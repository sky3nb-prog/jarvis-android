package de.skyler.jarvis

import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.media.AudioDeviceInfo
import android.media.AudioManager
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.os.BatteryManager
import android.os.Environment
import android.os.StatFs
import org.json.JSONObject
import java.util.Calendar

/** Was gerade auf dem Handy los ist: Das Handy ist Lumis Körper, danach richten sich Laune und Stickeralbum (lumiwelt.js). Nichts davon verlässt das Gerät. */
object LumiLage {
    fun stand(ctx: Context): JSONObject {
        val o = JSONObject(); fun tu(f: () -> Unit) { try { f() } catch (_: Exception) {} }
        tu { ctx.registerReceiver(null, IntentFilter(Intent.ACTION_BATTERY_CHANGED))?.let { b -> o.put("akku", b.getIntExtra(BatteryManager.EXTRA_LEVEL, 50) * 100 / b.getIntExtra(BatteryManager.EXTRA_SCALE, 100).coerceAtLeast(1)).put("laedt", b.getIntExtra(BatteryManager.EXTRA_PLUGGED, 0) != 0).put("grad", b.getIntExtra(BatteryManager.EXTRA_TEMPERATURE, 250) / 10.0) } }
        tu { val c = ctx.getSystemService(ConnectivityManager::class.java); o.put("netz", c.getNetworkCapabilities(c.activeNetwork)?.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) == true) }
        tu { val a = ctx.getSystemService(AudioManager::class.java); o.put("musik", a.isMusicActive).put("lautlos", a.ringerMode != AudioManager.RINGER_MODE_NORMAL)
            .put("kopfhoerer", a.getDevices(AudioManager.GET_DEVICES_OUTPUTS).any { it.type in setOf(AudioDeviceInfo.TYPE_WIRED_HEADPHONES, AudioDeviceInfo.TYPE_WIRED_HEADSET, AudioDeviceInfo.TYPE_USB_HEADSET, AudioDeviceInfo.TYPE_BLUETOOTH_A2DP) }) }
        tu { val f = StatFs(Environment.getDataDirectory().path); o.put("platz", f.availableBytes * 100 / f.totalBytes.coerceAtLeast(1)) }
        tu { val t = Calendar.getInstance().apply { set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0) }.timeInMillis
            Handyzeit.zeitraum(ctx, t, t + 86_400_000L)?.let { o.put("handyzeit", it.apps.values.sum() / 60_000L) }
            Handyzeit.zeitraum(ctx, t - 86_400_000L, t)?.let { o.put("gestern", it.apps.values.sum() / 60_000L) } }
        tu { o.put("tage", (System.currentTimeMillis() - ctx.packageManager.getPackageInfo(ctx.packageName, 0).firstInstallTime) / 86_400_000L) }
        tu { o.put("songs", Jahr.songsGesamt(ctx)) }
        tu { o.put("km", Alltag.fahrten(ctx).sumOf { it.optDouble("km", 0.0) }) }
        tu { if (Health.connected(ctx)) Health.day(ctx, 0)?.let { o.put("schritte", it.optLong("schritte", 0)) } }
        return o
    }
}

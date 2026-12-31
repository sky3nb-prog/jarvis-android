package de.skyler.jarvis

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioFormat
import android.media.AudioManager
import android.media.AudioTrack
import android.os.Build
import android.os.PowerManager
import android.os.VibrationEffect
import android.os.Vibrator
import android.provider.Settings
import android.telephony.TelephonyManager
import org.json.JSONObject
import java.util.Calendar

/**
 * Silvester (Wunsch 31.12.): 23:45 eine leise Meldung, 23:59 geht der Bildschirm an, einmal Vibrieren, Ding-Dong,
 * Lumi steht da (silvester.js), zählt die letzten zehn Sekunden laut herunter und feiert.
 * Die Zahlen werden vorher gesprochen und liegen fertig bereit, damit jede auf die Sekunde genau kommt.
 */
object Silvester {
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    const val VOR = "de.skyler.jarvis.SILVESTER_VOR"
    const val LOS = "de.skyler.jarvis.SILVESTER_LOS"
    const val PROBE = "de.skyler.jarvis.SILVESTER_PROBE"
    /** So lange vor dem Auftritt wacht der Dienst auf: Zahlen sprechen, dann auf die Sekunde warten. */
    private const val ANLAUF = 45_000L
    /** So lange vor Mitternacht geht es los: Musik aus, Bildschirm an, lange vibrieren, dann von 10 herunterzählen, jede Zahl etwas lauter. */
    private const val VORLAUF = 20_000L
    private const val AB = 10

    fun an(ctx: Context) = prefs(ctx).getBoolean("silvester_an", true)
    fun setzen(ctx: Context, an: Boolean) { prefs(ctx).edit().putBoolean("silvester_an", an).apply(); planen(ctx) }

    /** Nächstes Neujahr, 0:00 Uhr */
    fun neujahr(): Long = Calendar.getInstance().apply { clear(Calendar.MILLISECOND); set(get(Calendar.YEAR) + 1, Calendar.JANUARY, 1, 0, 0, 0); set(Calendar.MILLISECOND, 0) }.timeInMillis
    /** Rund um Mitternacht darf kein Update dazwischenkommen. */
    fun nichtStoeren(): Boolean { val t = System.currentTimeMillis(); return neujahr() - t < 30 * 60_000L || laeuft || Calendar.getInstance().let { it.get(Calendar.DAY_OF_YEAR) == 1 && it.get(Calendar.HOUR_OF_DAY) == 0 } }

    // Sind beide Ausgaben auf einem Handy, feiert nur eine
    private fun doppelt(ctx: Context) = ctx.packageName != "de.skyler.jarvis" && try { ctx.packageManager.getPackageInfo("de.skyler.jarvis", 0); true } catch (_: Exception) { false }

    private fun pi(ctx: Context, action: String, code: Int, ziel: Long) = PendingIntent.getBroadcast(ctx, code,
        Intent(ctx, SilvesterReceiver::class.java).setAction(action).putExtra("ziel", ziel), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    private fun genau(ctx: Context, at: Long, p: PendingIntent) {
        val am = ctx.getSystemService(AlarmManager::class.java)
        try { if (Build.VERSION.SDK_INT >= 31 && !am.canScheduleExactAlarms()) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p) else am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p) }
        catch (_: Exception) { try { am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p) } catch (_: Exception) {} }
    }

    fun planen(ctx: Context) {
        if (BuildConfig.FLAVOR == "lernen") return
        val am = ctx.getSystemService(AlarmManager::class.java); val z = neujahr(); val jetzt = System.currentTimeMillis()
        val vor = pi(ctx, VOR, 7401, z); val los = pi(ctx, LOS, 7402, z); am.cancel(vor); am.cancel(los)
        if (!an(ctx) || doppelt(ctx)) return
        if (z - 15 * 60_000L > jetzt) genau(ctx, z - 15 * 60_000L, vor)
        val t = z - VORLAUF - ANLAUF
        if (t > jetzt) genau(ctx, t, los) else if (z - 12_000L > jetzt && !laeuft) starten(ctx, z, false)   // erst in der letzten Minute eingeschaltet
    }

    /** Probelauf: in [sek] Sekunden geht der Bildschirm an, danach läuft es genau wie um Mitternacht. */
    fun probe(ctx: Context, sek: Int) { val z = System.currentTimeMillis() + sek * 1000L + VORLAUF; genau(ctx, z - VORLAUF - sek * 1000L + 300, pi(ctx, PROBE, 7403, z)) }

    fun vorher(ctx: Context) {
        if (!an(ctx) || neujahr() - System.currentTimeMillis() > 20 * 60_000L) return
        Alltag.melden(ctx, 371, "Noch 15 Minuten", "Kurz vor Mitternacht mache ich dein Display an, dann zählen wir zusammen runter.")
    }

    @Volatile var laeuft = false; private set
    @Volatile private var nr = 0
    /** Beendet Ton und Zählen (Fenster geschlossen) */
    fun stopp() { nr++; laeuft = false }

    fun starten(ctx0: Context, ziel: Long, probe: Boolean) {
        val ctx = ctx0.applicationContext; if (laeuft) return; laeuft = true; val my = ++nr
        Thread({
            val wl = (ctx.getSystemService(Context.POWER_SERVICE) as PowerManager).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "lumi:silvester")
            val am = ctx.getSystemService(AudioManager::class.java); var weiter: (() -> Unit)? = null; var fokus: AudioFocusRequest? = null
            try {
                wl.acquire(4 * 60_000L)
                val auftritt = ziel - VORLAUF
                val zahlen = arrayOfNulls<Pair<FloatArray, Int>>(AB + 1); var gruss: Pair<FloatArray, Int>? = null; var froh: Pair<FloatArray, Int>? = null
                val nach = arrayOfNulls<Pair<FloatArray, Int>>(NACH.size)
                val jahr = Calendar.getInstance().apply { timeInMillis = if (probe) neujahr() else ziel }.get(Calendar.YEAR)
                // Auftritt und Sprechen laufen nebeneinander: Ist die Stimme noch nicht warm, kommt sie trotzdem pünktlich
                val sprich = Thread({
                    gruss = klein(PiperPhone.render(ctx, "Hey, gleich ist es so weit!"))
                    val w = listOf("", "Eins!", "Zwei!", "Drei!", "Vier!", "Fünf!", "Sechs!", "Sieben!", "Acht!", "Neun!", "Zehn!", "Elf!", "Zwölf!", "Dreizehn!", "Vierzehn!", "Fünfzehn!")
                    for (i in AB downTo 1) if (my == nr) zahlen[i] = klein(PiperPhone.render(ctx, w[i]))   // in der Reihenfolge, in der sie gebraucht werden
                    if (my == nr) froh = klein(PiperPhone.render(ctx, "Frohes neues Jahr!"))
                    if (!probe) for ((k, z) in NACH.withIndex()) if (my == nr) nach[k] = klein(PiperPhone.render(ctx, z.second))
                }, "lumi-silvester-stimme").apply { start() }
                // Reserve: Lädt ihre Stimme nicht, zählt die Stimme vom Handy
                val main = android.os.Handler(android.os.Looper.getMainLooper()); main.post { try { reserve = android.speech.tts.TextToSpeech(ctx) { ok -> if (ok == 0) try { reserve?.language = java.util.Locale.GERMAN; reserve?.setAudioAttributes(ATT) } catch (_: Exception) {} } } catch (_: Exception) {} }
                warte(auftritt, my); if (my != nr) return@Thread
                zeigen(ctx, ziel, probe)
                val telefon = try { (ctx.getSystemService(Context.TELEPHONY_SERVICE) as TelephonyManager).callState != TelephonyManager.CALL_STATE_IDLE } catch (_: Exception) { false }
                if (telefon) { Thread.sleep((ziel - System.currentTimeMillis()).coerceIn(0, 90_000)); return@Thread }   // telefoniert er gerade, bleibt es still
                // Musik aus, danach geht sie wieder an. Die Lautstärke bleibt, wie sie ist: Auf einer Box wäre lauter viel zu laut.
                weiter = MusikPhone.anhalten(ctx)
                if (Build.VERSION.SDK_INT >= 26) { fokus = AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT).setAudioAttributes(ATT).build(); try { am.requestAudioFocus(fokus!!) } catch (_: Exception) {} }
                val v = ctx.getSystemService(Vibrator::class.java)
                try { if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createWaveform(LongArray(20) { if (it == 0) 0L else if (it % 2 == 1) 550L else 250L }, IntArray(20) { if (it % 2 == 1) 255 else 0 }, -1)) } catch (_: Exception) {}   // zehnmal lang, acht Sekunden
                spiele(dingDong(), 44100)
                warte(ziel - 14_500, my); if (my != nr) { try { v.cancel() } catch (_: Exception) {}; return@Thread }
                gruss?.let { spiele(it.first, it.second, .5f) } ?: sag("Gleich ist es so weit!")
                for (n in AB downTo 1) { warte(ziel - n * 1000L, my); if (my != nr) return@Thread; if (System.currentTimeMillis() - (ziel - n * 1000L) < 350) { val laut = .5f + .5f * (AB - n) / (AB - 1); zahlen[n]?.let { Thread { spiele(it.first, it.second, laut) }.start() } ?: sag("$n", laut) } }
                warte(ziel + 60, my); if (my != nr) return@Thread
                froh?.let { spiele(it.first, it.second) } ?: run { sag("Frohes neues Jahr!"); Thread.sleep(1900) }
                spiele(fanfare(), 44100)
                if (!probe) { for ((k, z) in NACH.withIndex()) { warte(ziel + z.first, my); if (my != nr) return@Thread; if (System.currentTimeMillis() - ziel - z.first < 2500) nach[k]?.let { spiele(it.first, it.second) } ?: sag(z.second) }; warte(ziel + 63_000, my) }
            } catch (_: Exception) {} finally {
                if (Build.VERSION.SDK_INT >= 26) fokus?.let { try { am.abandonAudioFocusRequest(it) } catch (_: Exception) {} }
                try { weiter?.invoke() } catch (_: Exception) {}
                if (my == nr) laeuft = false
                try { reserve?.shutdown() } catch (_: Exception) {}; reserve = null
                try { if (wl.isHeld) wl.release() } catch (_: Exception) {}
                planen(ctx)
            }
        }, "lumi-silvester").start()
    }

    /** Nach dem Gruß (fest.js, gleiche Zeiten): Millisekunden nach Mitternacht, Satz */
    private val NACH = listOf(13_000L to "Äh. Moment mal.", 16_000L to "Das alte Jahr klemmt.", 19_300L to "Nein, nein, nein! Nicht alles nochmal!", 24_200L to "Zur Seite. Ich mach das.", 28_700L to "Hoppla.",
        31_300L to "Passt. Bitte nicht anfassen.", 35_200L to "Gute Vorsätze: nicht gefunden. Schlaf: gelöscht. Unsinn: vollständig geladen.", 43_000L to "Das hat jetzt keiner gesehen, okay?", 47_000L to "Ich gehe ins Bett.", 53_000L to "Gute Nacht.", 57_000L to "Das war das Jahr. Nicht ich.")

    @Volatile private var reserve: android.speech.tts.TextToSpeech? = null
    private fun sag(t: String, laut: Float = 1f) { try { reserve?.speak(t, android.speech.tts.TextToSpeech.QUEUE_FLUSH, android.os.Bundle().apply { putFloat(android.speech.tts.TextToSpeech.Engine.KEY_PARAM_VOLUME, laut) }, "silvester") } catch (_: Exception) {} }
    private fun warte(bis: Long, my: Int) { while (my == nr) { val r = bis - System.currentTimeMillis(); if (r <= 0) return; Thread.sleep(minOf(r, 200)) } }

    /** App über dem Sperrbildschirm nach vorn holen. Geht das nicht, bleibt eine Meldung. */
    private fun zeigen(ctx: Context, ziel: Long, probe: Boolean) {
        @Suppress("DEPRECATION") try { (ctx.getSystemService(Context.POWER_SERVICE) as PowerManager).newWakeLock(PowerManager.SCREEN_BRIGHT_WAKE_LOCK or PowerManager.ACQUIRE_CAUSES_WAKEUP, "lumi:silvester-licht").acquire(15_000L) } catch (_: Exception) {}
        try { ctx.startActivity(Intent(ctx, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP).putExtra("wake", true).putExtra("silvester", ziel).putExtra("silvester_probe", probe)) } catch (_: Exception) {}
        if (Build.VERSION.SDK_INT >= 29 && !Settings.canDrawOverlays(ctx) && !JarvisService.appVisible) Alltag.melden(ctx, 372, "Gleich ist Mitternacht!", "Tipp hier, dann zählen wir zusammen runter.")
    }

    // --- Töne ---
    private val ATT = AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build()
    /** Stille am Anfang und Ende weg, sonst kommt die Zahl zu spät */
    private fun klein(p: Pair<FloatArray, Int>?): Pair<FloatArray, Int>? { val (s, r) = p ?: return null; val a = s.indexOfFirst { Math.abs(it) > .02f }; val b = s.indexOfLast { Math.abs(it) > .01f }; return if (a < 0 || b <= a) null else s.copyOfRange((a - r / 100).coerceAtLeast(0), (b + r / 20).coerceAtMost(s.size)) to r }
    private fun spiele(s: FloatArray, rate: Int, laut: Float = 1f) {
        try {
            val t = AudioTrack.Builder().setAudioAttributes(ATT).setAudioFormat(AudioFormat.Builder().setEncoding(AudioFormat.ENCODING_PCM_FLOAT).setSampleRate(rate).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build())
                .setTransferMode(AudioTrack.MODE_STATIC).setBufferSizeInBytes(s.size * 4).build()
            t.write(s, 0, s.size, AudioTrack.WRITE_BLOCKING); t.setVolume(laut); t.play(); Thread.sleep(s.size * 1000L / rate + 120); t.stop(); t.release()
        } catch (_: Exception) {}
    }
    private fun toene(sek: Double, noten: List<Triple<Double, Double, Double>>): FloatArray {   // (Beginn, Frequenz, Lautstärke)
        val r = 44100; val a = FloatArray((sek * r).toInt())
        for ((ab, f, l) in noten) { val i0 = (ab * r).toInt(); for (i in i0 until a.size) { val t = (i - i0) / r.toDouble(); val h = Math.min(1.0, t * 400)
            a[i] += (l * h * (Math.exp(-t * 2.6) * Math.sin(6.28318 * f * t) + .42 * Math.exp(-t * 4.2) * Math.sin(6.28318 * f * 2.76 * t) + .2 * Math.exp(-t * 7) * Math.sin(6.28318 * f * 5.4 * t))).toFloat() } }
        val m = a.maxOf { Math.abs(it) }.coerceAtLeast(.01f); val aus = r / 20; for (i in a.indices) { a[i] = a[i] / m * .85f; if (i > a.size - aus) a[i] *= (a.size - i) / aus.toFloat() }
        return a
    }
    private fun dingDong() = toene(2.1, listOf(Triple(0.0, 659.3, 1.0), Triple(.62, 523.3, 1.0)))
    private fun fanfare() = toene(3.4, listOf(Triple(0.0, 523.3, .7), Triple(.16, 659.3, .7), Triple(.32, 784.0, .7), Triple(.5, 1046.5, 1.0), Triple(1.0, 784.0, .5), Triple(1.0, 1318.5, .7), Triple(1.0, 1046.5, .7)))
}

class SilvesterReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, i: Intent) {
        val z = i.getLongExtra("ziel", 0L)
        when (i.action) {
            Silvester.VOR -> { val p = goAsync(); Thread { try { Silvester.vorher(ctx.applicationContext) } catch (_: Exception) {} finally { p.finish() } }.start() }
            Silvester.LOS -> if (Silvester.an(ctx) && z > System.currentTimeMillis()) Silvester.starten(ctx, z, false)
            Silvester.PROBE -> if (z > System.currentTimeMillis()) Silvester.starten(ctx, z, true)
        }
    }
}

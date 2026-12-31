package de.skyler.jarvis

import android.content.ComponentName
import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.media.MediaMetadata
import android.media.session.MediaController
import android.media.session.MediaSessionManager
import android.media.session.PlaybackState
import android.net.Uri
import android.os.SystemClock
import android.util.Base64
import org.json.JSONObject
import java.io.ByteArrayOutputStream

/**
 * Daten für den Musikscreen am Handy (musik.js): was gerade läuft, Cover, Zeit und Steuerung.
 * Gegenstück zu pc_musik.py. Kommt aus Androids „Läuft gerade“, darum braucht es den Benachrichtigungszugriff (wie MediaWatch).
 */
object MusikPhone {
    private val MUSIK = Regex("deezer|spotify|music|musik|soundcloud|tidal|vlc|poweramp|podcast|audible", RegexOption.IGNORE_CASE)

    /** Wirft SecurityException, wenn der Benachrichtigungszugriff fehlt. Was spielt, geht vor. Sonst zuerst Musik-Apps. */
    private fun sitzung(ctx: Context): MediaController? {
        val m = ctx.getSystemService(Context.MEDIA_SESSION_SERVICE) as MediaSessionManager
        val l = m.getActiveSessions(ComponentName(ctx, MediaWatch::class.java)).filter { titel(it).isNotBlank() }
        fun an(c: MediaController) = c.playbackState?.state in setOf(PlaybackState.STATE_PLAYING, PlaybackState.STATE_BUFFERING)
        fun musik(c: MediaController) = MUSIK.containsMatchIn(c.packageName ?: "")
        return l.firstOrNull { an(it) && musik(it) } ?: l.firstOrNull { an(it) } ?: l.firstOrNull { musik(it) } ?: l.firstOrNull()
    }
    private fun titel(c: MediaController): String = c.metadata?.let { (it.getString(MediaMetadata.METADATA_KEY_TITLE) ?: it.getString(MediaMetadata.METADATA_KEY_DISPLAY_TITLE)) } ?: ""

    fun stand(ctx: Context): JSONObject {
        val c = try { sitzung(ctx) } catch (_: SecurityException) { return JSONObject().put("leer", true).put("zugriff", false) }
            ?: return JSONObject().put("leer", true)
        val md = c.metadata ?: return JSONObject().put("leer", true)
        val ps = c.playbackState
        val spielt = ps?.state == PlaybackState.STATE_PLAYING
        val dauer = md.getLong(MediaMetadata.METADATA_KEY_DURATION).coerceAtLeast(0)
        var pos = (ps?.position ?: 0L).coerceAtLeast(0)
        if (spielt && ps != null && ps.lastPositionUpdateTime > 0) pos += ((SystemClock.elapsedRealtime() - ps.lastPositionUpdateTime) * ps.playbackSpeed).toLong()
        if (dauer > 0) pos = pos.coerceAtMost(dauer)
        val app = try { ctx.packageManager.let { p -> p.getApplicationLabel(p.getApplicationInfo(c.packageName, 0)).toString() } } catch (_: Exception) { "" }
        return JSONObject().put("titel", titel(c)).put("app", app).put("spielt", spielt)
            .put("kuenstler", md.getString(MediaMetadata.METADATA_KEY_ARTIST) ?: md.getString(MediaMetadata.METADATA_KEY_ALBUM_ARTIST) ?: "")
            .put("album", md.getString(MediaMetadata.METADATA_KEY_ALBUM) ?: "")
            .put("pos", pos / 1000.0).put("dauer", dauer / 1000.0)
            .put("spulen", ((ps?.actions ?: 0L) and PlaybackState.ACTION_SEEK_TO) != 0L)
    }

    /** Cover als data:-Bild, höchstens 640 Pixel. Leer, wenn es (noch) keins gibt: die App liefert es oft erst kurz nach dem Titel. */
    fun cover(ctx: Context): String = try {
        val md = sitzung(ctx)?.metadata
        val b = md?.getBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART) ?: md?.getBitmap(MediaMetadata.METADATA_KEY_ART) ?: md?.getBitmap(MediaMetadata.METADATA_KEY_DISPLAY_ICON)
            ?: listOf(MediaMetadata.METADATA_KEY_ALBUM_ART_URI, MediaMetadata.METADATA_KEY_ART_URI, MediaMetadata.METADATA_KEY_DISPLAY_ICON_URI)
                .firstNotNullOfOrNull { k -> md?.getString(k)?.takeIf { it.startsWith("content:") } }
                ?.let { u -> ctx.contentResolver.openInputStream(Uri.parse(u))?.use { BitmapFactory.decodeStream(it) } }
        if (b == null) "" else {
            val f = minOf(1f, 640f / maxOf(b.width, b.height))
            val k = if (f < 1f) Bitmap.createScaledBitmap(b, (b.width * f).toInt().coerceAtLeast(1), (b.height * f).toInt().coerceAtLeast(1), true) else b
            val o = ByteArrayOutputStream(); k.compress(Bitmap.CompressFormat.JPEG, 86, o)
            "data:image/jpeg;base64," + Base64.encodeToString(o.toByteArray(), Base64.NO_WRAP)
        }
    } catch (_: Throwable) { "" }

    /** play | next | prev | seek (Sekunden) | app (Musik-App öffnen) */
    fun ctl(ctx: Context, was: String, wert: Double): Boolean {
        val c = try { sitzung(ctx) } catch (_: Exception) { null }
        if (was == "app") {
            val pm = ctx.packageManager
            val i = (c?.packageName?.let { pm.getLaunchIntentForPackage(it) } ?: pm.getLaunchIntentForPackage("deezer.android.app")) ?: return false
            return try { ctx.startActivity(i.addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK)); true } catch (_: Exception) { false }
        }
        val t = c?.transportControls
        if (t == null) {   // keine Sitzung: Taste wie am Kopfhörer, damit startet die letzte Musik-App
            if (was == "seek") return false
            PhoneCtl.ctl(ctx, JSONObject().put("what", "media").put("key", when (was) { "next" -> "next"; "prev" -> "previous"; else -> "play" })); return true
        }
        when (was) {
            "play" -> if (c.playbackState?.state == PlaybackState.STATE_PLAYING) t.pause() else t.play()
            "next" -> t.skipToNext()
            "prev" -> t.skipToPrevious()
            "seek" -> t.seekTo((wert * 1000).toLong().coerceAtLeast(0))
            else -> return false
        }
        return true
    }
}

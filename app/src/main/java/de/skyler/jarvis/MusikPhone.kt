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
        // Beim Songwechsel meldet Deezer kurz „lädt“: das zählt als spielen, sonst flackert der Knopf
        val laeuft = ps?.state == PlaybackState.STATE_PLAYING
        val spielt = laeuft || ps?.state in setOf(PlaybackState.STATE_BUFFERING, PlaybackState.STATE_CONNECTING, PlaybackState.STATE_SKIPPING_TO_NEXT,
            PlaybackState.STATE_SKIPPING_TO_PREVIOUS, PlaybackState.STATE_SKIPPING_TO_QUEUE_ITEM)
        fun kann(a: Long) = ((ps?.actions ?: 0L) and a) != 0L
        val dauer = md.getLong(MediaMetadata.METADATA_KEY_DURATION).coerceAtLeast(0)
        var pos = (ps?.position ?: 0L).coerceAtLeast(0)
        if (laeuft && ps != null && ps.lastPositionUpdateTime > 0) pos += ((SystemClock.elapsedRealtime() - ps.lastPositionUpdateTime) * ps.playbackSpeed).toLong()
        if (dauer > 0) pos = pos.coerceAtMost(dauer)
        val app = try { ctx.packageManager.let { p -> p.getApplicationLabel(p.getApplicationInfo(c.packageName, 0)).toString() } } catch (_: Exception) { "" }
        return JSONObject().put("titel", titel(c)).put("app", app).put("spielt", spielt)
            .put("kuenstler", md.getString(MediaMetadata.METADATA_KEY_ARTIST) ?: md.getString(MediaMetadata.METADATA_KEY_ALBUM_ARTIST) ?: "")
            .put("album", md.getString(MediaMetadata.METADATA_KEY_ALBUM) ?: "")
            .put("pos", pos / 1000.0).put("dauer", dauer / 1000.0)
            .put("spulen", kann(PlaybackState.ACTION_SEEK_TO)).put("aktiv", ps?.activeQueueItemId ?: -1L)
            .put("schlange", try { c.queue?.size ?: 0 } catch (_: Exception) { 0 })
            .put("suche", kann(PlaybackState.ACTION_PLAY_FROM_SEARCH)).put("uri", kann(PlaybackState.ACTION_PLAY_FROM_URI)).also { o -> val h = herz(ctx, c); o.put("herz", h?.an?.let { if (it) 1 else 0 } ?: -1).put("herzSig", h?.sig ?: "").put("liebt", BuildConfig.FLAVOR == "privat") }
    }

    // --- Herz: Favoriten in der Musik-App selbst, so wie der Herz-Knopf in ihrer Benachrichtigung ---
    /** an = aus dem Namen geraten, sig = wie der Knopf gerade heißt und aussieht. Was sig bedeutet, lernt musikherz.js. */
    private class Herz(val an: Boolean?, val name: String, val sig: String, val los: (Boolean) -> Unit)
    private val HERZ = Regex("fav|lieb|like|love|heart|herz|gef[aä]ll", RegexOption.IGNORE_CASE)
    private val NEIN = Regex("dislike|\\bban|_ban|block|never|nie wieder|nicht empfehlen|thumb.?down", RegexOption.IGNORE_CASE)
    private val AUS = Regex("unfill|empty|outline|border|unselect|inactive|_off|\\badd|_add|hinzu|not_?lik", RegexOption.IGNORE_CASE)
    private val AN = Regex("remove|entfern|unlike|unfav|unlove|nicht mehr|delete|fill|full|solid|select|_active|\\bactive|_on\\b|liked|loved", RegexOption.IGNORE_CASE)
    private val WEG = Regex("remove|entfern|unlike|unfav|unlove|nicht mehr|delete", RegexOption.IGNORE_CASE)
    /** Steht „entfernen“ dran, ist der Song schon Favorit. Sonst verrät es der Name vom Symbol. null = nicht zu erkennen. */
    private fun schonHerz(s: String): Boolean? { val hin = Regex("\\badd|_add|hinzu", RegexOption.IGNORE_CASE).containsMatchIn(s); val weg = WEG.containsMatchIn(s)
        return if (hin && weg) null else if (weg) true else if (AUS.containsMatchIn(s)) false else if (AN.containsMatchIn(s)) true else null }
    private val symbole = HashMap<String, String>()
    private fun symbol(ctx: Context, pkg: String, id: Int): String = synchronized(symbole) { symbole.getOrPut("$pkg:$id") { try { ctx.packageManager.getResourcesForApplication(pkg).getResourceEntryName(id) } catch (_: Exception) { "" } } }
    private fun herz(ctx: Context, c: MediaController): Herz? = try {
        val pkg = c.packageName ?: ""
        c.playbackState?.customActions?.firstNotNullOfOrNull { a -> val s = "${a.name} ${a.action} ${symbol(ctx, pkg, a.icon)}"
            if (HERZ.containsMatchIn(s) && !NEIN.containsMatchIn(s)) Herz(schonHerz(s), "Knopf: $s", "k:$s") { c.transportControls.sendCustomAction(a, a.extras) } else null }
            ?: (if (c.ratingType == android.media.Rating.RATING_HEART) c.metadata?.getRating(MediaMetadata.METADATA_KEY_USER_RATING).let { r -> val an = r?.hasHeart() == true; Herz(if (r == null) null else an, "Bewertung", "b:$an") { soll -> c.transportControls.setRating(android.media.Rating.newHeartRating(soll)) } } else null)
            ?: MediaWatch.knoepfe(pkg).firstNotNullOfOrNull { a -> val s = "${a.title ?: ""} ${try { if (android.os.Build.VERSION.SDK_INT >= 28) symbol(ctx, pkg, a.getIcon().resId) else "" } catch (_: Exception) { "" }}"
                if (HERZ.containsMatchIn(s) && !NEIN.containsMatchIn(s)) Herz(schonHerz(s), "Meldung: $s", "m:$s") { a.actionIntent.send() } else null }
    } catch (_: Exception) { null }
    /** Den Favoriten-Knopf der Musik-App einmal drücken. Ob das hinzufügt oder entfernt, weiß musikherz.js. */
    fun herzDruecken(ctx: Context, titel: String, soll: Boolean): Boolean = try {
        val c = sitzung(ctx); val h = c?.let { herz(ctx, it) }
        if (c == null || titel(c) != titel || h == null) false else { h.los(soll); true }
    } catch (_: Exception) { false }
    /** Was die Musik-App an Knöpfen anbietet, für die Fehlersuche (Herz lange drücken) */
    fun herzInfo(ctx: Context): String = try {
        val c = sitzung(ctx); if (c == null) "Es läuft nichts." else { val p = c.packageName ?: ""
            "Erkannt: " + (herz(ctx, c)?.let { it.name + " → " + (when (it.an) { true -> "ist Favorit"; false -> "kein Favorit"; else -> "unklar" }) } ?: "nichts") +
                "\nKnöpfe: " + (c.playbackState?.customActions?.joinToString(" | ") { "${it.name} / ${it.action} / ${symbol(ctx, p, it.icon)}" }?.ifBlank { null } ?: "keine") +
                "\nBewertung: ${c.ratingType}\nMeldung: " + MediaWatch.knoepfe(p).joinToString(" | ") { "${it.title}" }.ifBlank { "keine" } }
    } catch (e: Exception) { "Fehler: ${e.message}" }

    /** Cover als data:-Bild, höchstens 640 Pixel, mit dem Titel, zu dem es gemeldet wurde. Leer, wenn es (noch) keins gibt: die App liefert es oft erst kurz nach dem Titel. */
    fun cover(ctx: Context): JSONObject {
        val c = try { sitzung(ctx) } catch (_: Exception) { null }; val md = c?.metadata
        return JSONObject().put("titel", c?.let { titel(it) } ?: "").put("kuenstler", md?.getString(MediaMetadata.METADATA_KEY_ARTIST) ?: md?.getString(MediaMetadata.METADATA_KEY_ALBUM_ARTIST) ?: "").put("src", bild(ctx, md))
    }
    private fun bild(ctx: Context, md: MediaMetadata?): String = try {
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

    /** Läuft Musik, anhalten. Zurück kommt, wie sie wieder weiterspielt, oder null, wenn nichts lief. */
    fun anhalten(ctx: Context): (() -> Unit)? = try {
        val c = sitzung(ctx); if (c?.playbackState?.state == PlaybackState.STATE_PLAYING) { c.transportControls.pause(); { c.transportControls.play() } } else null
    } catch (_: Exception) { null }

    // --- Mithören: Android meldet Songwechsel sofort, der Musikscreen muss nicht warten ---
    private val haupt = android.os.Handler(android.os.Looper.getMainLooper())
    private var ruf: ((String, JSONObject) -> Unit)? = null
    private var gehoert: MediaController? = null
    private val beimSong = object : MediaController.Callback() {
        override fun onMetadataChanged(metadata: MediaMetadata?) { ruf?.invoke("neu", JSONObject().put("song", true)) }
        override fun onPlaybackStateChanged(state: PlaybackState?) { ruf?.invoke("neu", JSONObject()) }
        override fun onQueueChanged(queue: MutableList<android.media.session.MediaSession.QueueItem>?) { ruf?.invoke("neu", JSONObject().put("liste", true)) }
    }
    private val beiSitzungen = MediaSessionManager.OnActiveSessionsChangedListener { umhaengen() }
    private var app: Context? = null
    private fun umhaengen() {
        val c = try { app?.let { sitzung(it) } } catch (_: Exception) { null }
        if (c?.sessionToken == gehoert?.sessionToken) return
        try { gehoert?.unregisterCallback(beimSong) } catch (_: Exception) {}
        gehoert = c; c?.registerCallback(beimSong, haupt)
        ruf?.invoke("neu", JSONObject().put("song", true).put("liste", true))
    }
    fun horchen(ctx: Context, r: ((String, JSONObject) -> Unit)?) = haupt.post {
        val m = ctx.getSystemService(Context.MEDIA_SESSION_SERVICE) as MediaSessionManager
        try { m.removeOnActiveSessionsChangedListener(beiSitzungen) } catch (_: Exception) {}
        ruf = r; app = ctx.applicationContext
        if (r == null) { try { gehoert?.unregisterCallback(beimSong) } catch (_: Exception) {}; gehoert = null; regalZu() }
        else { try { m.addOnActiveSessionsChangedListener(beiSitzungen, ComponentName(ctx, MediaWatch::class.java), haupt) } catch (_: Exception) {}; umhaengen() }
    }.let { }

    // --- Warteschlange, so weit die Musik-App sie herausgibt ---
    private fun link(u: Uri?) = u?.toString()?.takeIf { it.startsWith("https://") } ?: ""
    fun schlange(ctx: Context): JSONObject {
        val l = org.json.JSONArray(); val c = try { sitzung(ctx) } catch (_: Exception) { null }
        val q = try { c?.queue } catch (_: Exception) { null } ?: emptyList()
        val hier = q.indexOfFirst { it.queueId == c?.playbackState?.activeQueueItemId }.coerceAtLeast(0)
        for (i in q.drop((hier - 200).coerceAtLeast(0)).take(600)) l.put(JSONObject().put("q", i.queueId).put("titel", i.description.title?.toString() ?: "")
            .put("kuenstler", i.description.subtitle?.toString() ?: "").put("ico", link(i.description.iconUri)))
        return JSONObject().put("titel", c?.queueTitle?.toString() ?: "").put("l", l)
    }

    /** art: q (Platz in der Warteschlange) | mid (Eintrag aus der Bibliothek) | uri | suche | link (öffnet die App) */
    fun spiel(ctx: Context, d: JSONObject): Boolean = try {
        val t = sitzung(ctx)?.transportControls; val w = d.optString("wert")
        when (d.optString("art")) {
            "q" -> { t?.skipToQueueItem(w.toLong()); t != null }
            "mid" -> { val r = regal?.takeIf { it.isConnected }?.let { MediaController(ctx, it.sessionToken).transportControls } ?: t; r?.playFromMediaId(w, null); r != null }
            "uri" -> { t?.playFromUri(Uri.parse(w), null); t != null }
            "suche" -> { t?.playFromSearch(w, android.os.Bundle().apply {
                putString(android.provider.MediaStore.EXTRA_MEDIA_FOCUS, "vnd.android.cursor.item/audio")
                putString(android.provider.MediaStore.EXTRA_MEDIA_TITLE, d.optString("titel")); putString(android.provider.MediaStore.EXTRA_MEDIA_ARTIST, d.optString("kuenstler")) }); t != null }
            "link" -> {
                val u = Uri.parse(w); require(u.scheme == "https" && u.host == "www.deezer.com")
                val i = android.content.Intent(android.content.Intent.ACTION_VIEW, u).addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK)
                try { ctx.startActivity(android.content.Intent(i).setPackage("deezer.android.app")) } catch (_: Exception) { ctx.startActivity(i) }; true }
            else -> false
        }
    } catch (_: Exception) { false }

    // --- Bibliothek der Musik-App (wie Android Auto sie liest). Ob die App uns das erlaubt, entscheidet sie selbst. ---
    private var regal: android.media.browse.MediaBrowser? = null
    private fun regalZu() { try { regal?.disconnect() } catch (_: Exception) {}; regal = null }
    fun regal(ctx: Context, ort: String, fertig: (JSONObject) -> Unit) = haupt.post {
        var schon = false
        fun ende(o: JSONObject) { if (!schon) { schon = true; fertig(o) } }
        fun nein(warum: String) = ende(JSONObject().put("ok", false).put("warum", warum))
        fun lies(b: android.media.browse.MediaBrowser) {
            val wo = ort.ifBlank { b.root }
            b.unsubscribe(wo)
            b.subscribe(wo, object : android.media.browse.MediaBrowser.SubscriptionCallback() {
                override fun onChildrenLoaded(parentId: String, children: MutableList<android.media.browse.MediaBrowser.MediaItem>) {
                    val l = org.json.JSONArray()
                    for (k in children.take(800)) l.put(JSONObject().put("mid", k.mediaId ?: "").put("titel", k.description.title?.toString() ?: "")
                        .put("kuenstler", k.description.subtitle?.toString() ?: "").put("ico", link(k.description.iconUri)).put("spielbar", k.isPlayable).put("ordner", k.isBrowsable))
                    ende(JSONObject().put("ok", true).put("l", l))
                }
                override fun onError(parentId: String) = nein("Ordner gesperrt")
            })
        }
        haupt.postDelayed({ nein("keine Antwort") }, 7000)
        try {
            val da = regal
            if (da != null && da.isConnected) { lies(da); return@post }
            regalZu()
            val pkg = try { sitzung(ctx)?.packageName } catch (_: Exception) { null } ?: "deezer.android.app"
            val dienst = ctx.packageManager.queryIntentServices(android.content.Intent("android.media.browse.MediaBrowserService").setPackage(pkg), 0).firstOrNull()?.serviceInfo
            if (dienst == null) { nein("keine Bibliothek"); return@post }
            var b: android.media.browse.MediaBrowser? = null
            b = android.media.browse.MediaBrowser(ctx.applicationContext, ComponentName(dienst.packageName, dienst.name), object : android.media.browse.MediaBrowser.ConnectionCallback() {
                override fun onConnected() { b?.let { regal = it; try { lies(it) } catch (e: Exception) { nein("Fehler") } } }
                override fun onConnectionFailed() = nein("abgelehnt")
            }, null)
            b.connect()
        } catch (_: Exception) { nein("abgelehnt") }
    }.let { }

    // --- Netz: nur Deezers öffentliche Daten und Songtexte von LRCLIB, sonst nichts ---
    private val DARF = setOf("api.deezer.com", "lrclib.net", "link.deezer.com", "www.deezer.com", "deezer.page.link")
    fun hol(url: String): JSONObject = try {
        var u = url; var o: JSONObject? = null; var n = 0
        while (o == null && n++ < 6) {
            val p = java.net.URL(u); require(p.protocol == "https" && p.host in DARF)
            val c = p.openConnection() as java.net.HttpURLConnection
            c.connectTimeout = 8000; c.readTimeout = 12000; c.instanceFollowRedirects = false; c.setRequestProperty("User-Agent", "Lumi-App (github.com/sky3nb-prog/jarvis-android)")
            try {
                val r = c.responseCode
                if (r in 300..399) { u = java.net.URL(p, c.getHeaderField("Location")).toString(); if (java.net.URL(u).host !in DARF) o = JSONObject().put("code", r).put("url", u).put("text", "") }
                else o = JSONObject().put("code", r).put("url", u).put("text", if (r == 200) c.inputStream.bufferedReader().use { b -> val a = CharArray(8192); val s = StringBuilder(); while (s.length < 3_000_000) { val k = b.read(a); if (k < 0) break; s.append(a, 0, k) }; s.toString() } else "")
            } finally { c.disconnect() }
        }
        o ?: JSONObject().put("code", 0).put("text", "")
    } catch (_: Exception) { JSONObject().put("code", 0).put("text", "") }
}

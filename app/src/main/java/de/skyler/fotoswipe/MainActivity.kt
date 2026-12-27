package de.skyler.fotoswipe

import android.Manifest
import android.annotation.SuppressLint
import android.content.ContentUris
import android.content.ContentValues
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.ImageDecoder
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.MediaStore
import android.provider.Settings
import android.util.Size
import android.view.HapticFeedbackConstants
import android.view.View
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.IntentSenderRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayInputStream
import java.io.ByteArrayOutputStream
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.concurrent.Executors
import kotlin.math.max
import kotlin.math.roundToInt

/**
 * Foto-Swipe: alle Bilder (oder Videos) der Galerie, eins nach dem anderen.
 * Links = Papierkorb-Stapel, rechts = behalten, hoch = in ein Album sortieren (mit KI-Vorschlag).
 * Fotos groß mit Zoom, Videos im eigenen Player (Spieler.kt).
 *
 * Schlüssel für ein Medium: "b123" (Bild) oder "v456" (Video) – 123/456 = MediaStore-ID.
 * Die Oberfläche ist assets/swipe.html; Bilder liefert diese Klasse unter
 *   /m/<größe>/<key>  (Foto, bzw. Vorschaubild eines Videos)
 */
class MainActivity : ComponentActivity() {

    private lateinit var web: WebView
    private lateinit var spieler: Spieler
    private val prefs by lazy { getSharedPreferences("foto_swipe", MODE_PRIVATE) }
    private val ki by lazy { KiAlben(this) }
    private val hinten = Executors.newFixedThreadPool(2)

    data class Medium(val key: String, val id: Long, val video: Boolean, val name: String, val album: String, val pfad: String,
                      val datum: Long, val groesse: Long, val w: Int, val h: Int, val dauer: Long)

    // Zustand
    private val liste = ArrayList<Medium>()
    private val verlauf = ArrayList<Array<String>>()     // [key, was, alterPfad]
    private var behalten = HashSet<String>()
    private var stapel = ArrayList<String>()
    private var ausstehend: List<String> = emptyList()
    private var schreibFertig: ((Boolean) -> Unit)? = null

    private val rechteHolen = registerForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) {
        js("window.V && V.rechte(${rechteJson()})")
    }
    private val papierkorb = registerForActivityResult(ActivityResultContracts.StartIntentSenderForResult()) { r ->
        val ok = r.resultCode == RESULT_OK
        var n = 0
        if (ok) {
            val weg = ausstehend.toSet()
            n = weg.size
            stapel.removeAll(weg)
            verlauf.removeAll { it[0] in weg }
            speichern()
        }
        ausstehend = emptyList()
        js("window.V && V.geleert(${zahlenIn(JSONObject().put("ok", ok).put("geloescht", n).put("fehler", 0))})")
    }
    private val schreiben = registerForActivityResult(ActivityResultContracts.StartIntentSenderForResult()) { r ->
        val f = schreibFertig
        schreibFertig = null
        val ok = r.resultCode == RESULT_OK
        if (f != null) hinten.execute { f(ok) }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        laden()
        val rahmen = FrameLayout(this)
        rahmen.setBackgroundColor(0xFF04191C.toInt())
        web = WebView(this)
        rahmen.addView(web, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        spieler = Spieler(this,
            beiGalerie = { k -> oeffnenExtern(k) },
            beiAlbum = { k -> js("window.V && V.albumFuer('$k')") },
            beiZu = { })
        spieler.visibility = View.GONE
        rahmen.addView(spieler, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        setContentView(rahmen)
        ViewCompat.setOnApplyWindowInsetsListener(rahmen) { v, insets ->
            val b = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            v.setPadding(b.left, b.top, b.right, b.bottom)
            WindowInsetsCompat.CONSUMED
        }

        val lader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .addPathHandler("/m/", BildLader())
            .build()
        web.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = false
            allowContentAccess = false
        }
        web.setBackgroundColor(0xFF04191C.toInt())
        web.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
                lader.shouldInterceptRequest(request.url)

            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
                request.url.host != "appassets.androidplatform.net"
        }
        web.addJavascriptInterface(Bruecke(), "Android")
        web.loadUrl("https://appassets.androidplatform.net/assets/swipe.html")

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (spieler.visibility == View.VISIBLE) { spieler.zu(); return }
                web.evaluateJavascript("window.V ? V.zurueck() : false") { r -> if (r != "true") finish() }
            }
        })
    }

    override fun onResume() {
        super.onResume()
        js("window.V && V.rechte(${rechteJson()})")
    }

    override fun onPause() {
        super.onPause()
        if (spieler.visibility == View.VISIBLE) spieler.zu()
    }

    override fun onDestroy() {
        spieler.freigeben()
        hinten.shutdown()
        schreiber.shutdown()
        super.onDestroy()
    }

    private fun js(code: String) = runOnUiThread { if (::web.isInitialized) web.evaluateJavascript(code, null) }

    // ------------------------------------------------------------ Rechte
    private fun hat(p: String) = ContextCompat.checkSelfPermission(this, p) == PackageManager.PERMISSION_GRANTED
    private fun rechteJson(): String {
        val voll = if (Build.VERSION.SDK_INT >= 33) hat(Manifest.permission.READ_MEDIA_IMAGES) else hat(Manifest.permission.READ_EXTERNAL_STORAGE)
        val video = if (Build.VERSION.SDK_INT >= 33) hat(Manifest.permission.READ_MEDIA_VIDEO) else voll
        val teil = Build.VERSION.SDK_INT >= 34 && !voll && hat(Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED)
        val verwalten = Build.VERSION.SDK_INT >= 31 && MediaStore.canManageMedia(this)
        return JSONObject().put("voll", voll).put("video", video).put("teil", teil).put("verwalten", verwalten).toString()
    }

    // ------------------------------------------------------------ Speichern
    private fun laden() {
        // alte Versionen speicherten nur Zahlen (= Bilder)
        fun key(s: String) = if (s.isNotEmpty() && s[0].isDigit()) "b$s" else s
        behalten = (prefs.getStringSet("behalten", emptySet()) ?: emptySet()).map { key(it) }.toHashSet()
        stapel = ArrayList((prefs.getString("stapel", "") ?: "").split(",").filter { it.isNotBlank() }.map { key(it) })
    }

    private fun speichern() {
        prefs.edit()
            .putStringSet("behalten", HashSet(behalten))
            .putString("stapel", stapel.joinToString(","))
            .apply()
    }

    private fun zahlenIn(o: JSONObject): JSONObject {
        val video = prefs.getString("modus", "bild") == "video"
        return o.put("uebrig", synchronized(liste) { liste.size }).put("stapel", stapel.size)
            .put("behalten", behalten.count { it.startsWith(if (video) "v" else "b") })
    }

    private fun zahlen(): String = zahlenIn(JSONObject()).toString()

    // ------------------------------------------------------------ Galerie lesen
    private fun sammlung(video: Boolean): Uri =
        if (video) MediaStore.Video.Media.EXTERNAL_CONTENT_URI else MediaStore.Images.Media.EXTERNAL_CONTENT_URI

    private fun uriVon(key: String): Uri? {
        val id = key.drop(1).toLongOrNull() ?: return null
        return ContentUris.withAppendedId(sammlung(key.startsWith("v")), id)
    }

    private fun abfrage(video: Boolean, nurIds: Collection<Long>? = null): List<Medium> {
        val raus = ArrayList<Medium>()
        val spalten = arrayListOf(
            MediaStore.MediaColumns._ID, MediaStore.MediaColumns.DISPLAY_NAME, MediaStore.MediaColumns.BUCKET_DISPLAY_NAME,
            MediaStore.MediaColumns.RELATIVE_PATH, MediaStore.MediaColumns.DATE_TAKEN, MediaStore.MediaColumns.DATE_MODIFIED,
            MediaStore.MediaColumns.SIZE, MediaStore.MediaColumns.WIDTH, MediaStore.MediaColumns.HEIGHT,
            MediaStore.MediaColumns.ORIENTATION, MediaStore.MediaColumns.DURATION)
        var wo: String? = null
        if (nurIds != null) {
            if (nurIds.isEmpty()) return raus
            wo = "${MediaStore.MediaColumns._ID} IN (${nurIds.joinToString(",")})"
        }
        try {
            contentResolver.query(sammlung(video), spalten.toTypedArray(), wo, null,
                "${MediaStore.MediaColumns.DATE_MODIFIED} DESC")?.use { c ->
                while (c.moveToNext()) {
                    val taken = c.getLong(4)
                    val datum = if (taken > 0) taken else c.getLong(5) * 1000
                    val ori = c.getInt(9)
                    var w = c.getInt(7); var h = c.getInt(8)
                    if (ori == 90 || ori == 270) { val t = w; w = h; h = t }
                    val id = c.getLong(0)
                    raus.add(Medium((if (video) "v" else "b") + id, id, video, c.getString(1) ?: "", c.getString(2) ?: "",
                        c.getString(3) ?: "", datum, c.getLong(6), w, h, c.getLong(10)))
                }
            }
        } catch (_: Exception) {}
        return raus
    }

    private fun mediumVon(key: String): Medium? {
        val id = key.drop(1).toLongOrNull() ?: return null
        return abfrage(key.startsWith("v"), listOf(id)).firstOrNull()
    }

    private fun mediumJson(m: Medium): JSONObject {
        val datum = SimpleDateFormat("dd.MM.yyyy, HH:mm", Locale.GERMANY).format(Date(m.datum))
        val s = m.dauer / 1000
        return JSONObject()
            .put("key", m.key).put("pfad", m.key).put("video", m.video)
            .put("src", "https://appassets.androidplatform.net/m/1600/${m.key}")
            .put("voll", "https://appassets.androidplatform.net/m/4000/${m.key}")
            .put("name", m.name).put("ordner", m.album).put("datum", datum)
            .put("groesse", (m.groesse / 104857.6).roundToInt() / 10.0).put("w", m.w).put("h", m.h)
            .put("dauer", if (m.video) String.format(Locale.GERMANY, "%d:%02d", s / 60, s % 60) else "")
    }

    /** Alle Alben (Ordner) aus Bildern und Videos zusammen – für die Album-Leiste.
     *  Wird einmal gelesen (schnelle Abfrage mit nur 3 Spalten) und danach nur noch im Speicher angepasst. */
    @Volatile private var albenCache: ArrayList<JSONObject>? = null

    private fun alleAlben(neuLesen: Boolean = false): List<JSONObject> {
        albenCache?.let { if (!neuLesen) return synchronized(it) { ArrayList(it) } }
        data class A(val name: String, val pfad: String, var n: Int, val cover: String)
        val m = LinkedHashMap<String, A>()
        for (v in listOf(false, true)) {
            try {
                contentResolver.query(sammlung(v), arrayOf(MediaStore.MediaColumns._ID, MediaStore.MediaColumns.BUCKET_DISPLAY_NAME,
                    MediaStore.MediaColumns.RELATIVE_PATH), null, null, "${MediaStore.MediaColumns.DATE_MODIFIED} DESC")?.use { c ->
                    while (c.moveToNext()) {
                        val pfad = c.getString(2) ?: continue
                        val a = m[pfad]
                        if (a == null) m[pfad] = A((c.getString(1) ?: "").ifBlank { pfad.trimEnd('/').substringAfterLast('/') }, pfad, 1,
                            (if (v) "v" else "b") + c.getLong(0))
                        else a.n++
                    }
                }
            } catch (_: Exception) {}
        }
        val l = ArrayList(m.values.sortedByDescending { it.n }.map {
            JSONObject().put("name", it.name).put("pfad", it.pfad).put("n", it.n)
                .put("cover", "https://appassets.androidplatform.net/m/240/${it.cover}")
        })
        albenCache = l
        return ArrayList(l)
    }

    /** Album-Liste im Speicher nachführen (statt alles neu zu lesen). */
    private fun albenZaehlen(pfad: String, name: String, key: String, plus: Int) {
        val l = albenCache ?: return
        synchronized(l) {
            val a = l.firstOrNull { it.optString("pfad") == pfad }
            if (a != null) a.put("n", max(0, a.optInt("n") + plus))
            else if (plus > 0) l.add(0, JSONObject().put("name", name).put("pfad", pfad).put("n", plus)
                .put("cover", "https://appassets.androidplatform.net/m/240/$key"))
        }
    }

    // ------------------------------------------------------------ Bilder an die Seite (verkleinert, richtig gedreht)
    private fun bitmap(key: String, maxKante: Int): Bitmap? {
        val uri = uriVon(key) ?: return null
        return try {
            if (key.startsWith("v")) {
                contentResolver.loadThumbnail(uri, Size(maxKante, maxKante), null)
            } else {
                ImageDecoder.decodeBitmap(ImageDecoder.createSource(contentResolver, uri)) { dec, info, _ ->
                    val w = info.size.width; val h = info.size.height
                    val f = maxKante.toFloat() / max(w, h)
                    if (f < 1f) dec.setTargetSize(max(1, (w * f).roundToInt()), max(1, (h * f).roundToInt()))
                    dec.allocator = ImageDecoder.ALLOCATOR_SOFTWARE
                }
            }
        } catch (e: Exception) { null }
    }

    inner class BildLader : WebViewAssetLoader.PathHandler {
        override fun handle(path: String): WebResourceResponse? {
            val teile = path.split("/")
            val maxKante = teile.getOrNull(0)?.toIntOrNull() ?: 1600
            var key = teile.getOrNull(1) ?: return null
            if (key.isNotEmpty() && key[0].isDigit()) key = "b$key"
            val bmp = bitmap(key, maxKante)
                ?: return WebResourceResponse("text/plain", "utf-8", 404, "Nicht gefunden", emptyMap(), ByteArrayInputStream(ByteArray(0)))
            val aus = ByteArrayOutputStream()
            bmp.compress(Bitmap.CompressFormat.JPEG, if (maxKante > 600) 90 else 78, aus)
            bmp.recycle()
            return WebResourceResponse("image/jpeg", null, ByteArrayInputStream(aus.toByteArray())).apply {
                responseHeaders = mapOf("Cache-Control" to "max-age=3600")
            }
        }
    }

    // ------------------------------------------------------------ Schreiben (Album verschieben)
    // Schnell, weil:
    //  1. die Karte sofort weg ist – verschoben wird danach im Hintergrund (der Reihe nach)
    //  2. Android nicht bei jedem Bild fragt: Wir holen die Erlaubnis gleich für die nächsten 200 Karten auf einmal
    //     (oder gar nicht, wenn „Medien verwalten“ erlaubt ist)
    //  3. die Album-Liste nicht jedes Mal neu gelesen wird
    private val schreiber = Executors.newSingleThreadExecutor()
    private val freigegeben = java.util.Collections.synchronizedSet(HashSet<String>())

    /** Fragt nach Schreibrecht für mehrere Dateien auf einmal und wartet auf die Antwort (nur im schreiber-Thread aufrufen). */
    private fun schreibrechtHolen(keys: List<String>): Boolean {
        val uris = keys.mapNotNull { uriVon(it) }
        if (uris.isEmpty()) return false
        val warten = java.util.concurrent.CountDownLatch(1)
        var ergebnis = false
        runOnUiThread {
            try {
                schreibFertig = { ok -> ergebnis = ok; warten.countDown() }
                val pi = MediaStore.createWriteRequest(contentResolver, uris)
                schreiben.launch(IntentSenderRequest.Builder(pi.intentSender).build())
            } catch (e: Exception) {
                schreibFertig = null
                warten.countDown()
            }
        }
        warten.await(5, java.util.concurrent.TimeUnit.MINUTES)
        if (ergebnis) freigegeben.addAll(keys)
        return ergebnis
    }

    /** Für den Fall, dass ein Rückgängig o. Ä. nur eine Datei braucht. */
    private fun mitSchreibrecht(uris: List<Uri>, fertig: (Boolean) -> Unit) {
        runOnUiThread {
            try {
                schreibFertig = fertig
                val pi = MediaStore.createWriteRequest(contentResolver, uris)
                schreiben.launch(IntentSenderRequest.Builder(pi.intentSender).build())
            } catch (e: Exception) {
                schreibFertig = null
                hinten.execute { fertig(false) }
            }
        }
    }

    private fun sauber(name: String) = name.trim().replace(Regex("[\\\\/:*?\"<>|]"), "").take(60)

    /** Direkt verschieben. false = keine Erlaubnis (oder ging nicht). */
    private fun verschieben(key: String, zielPfad: String): Boolean {
        val uri = uriVon(key) ?: return false
        return try {
            contentResolver.update(uri, ContentValues().apply { put(MediaStore.MediaColumns.RELATIVE_PATH, zielPfad) }, null, null) > 0
        } catch (e: Exception) { false }
    }

    /** Verschieben mit Erlaubnis: erst direkt probieren, sonst Erlaubnis für diese + die nächsten Karten holen. */
    private fun verschiebenMitRecht(key: String, ziel: String): Boolean {
        if (verschieben(key, ziel)) return true
        if (key in freigegeben) return false
        val stapelweise = ArrayList<String>()
        stapelweise.add(key)
        synchronized(liste) { liste.asSequence().map { it.key }.filter { it != key && it !in freigegeben }.take(199).forEach { stapelweise.add(it) } }
        return schreibrechtHolen(stapelweise) && verschieben(key, ziel)
    }

    /** Sofort-Antwort für die Oberfläche; das eigentliche Verschieben läuft danach im Hintergrund. */
    private fun einsortierenSofort(key: String, pfadIn: String, neuName: String): JSONObject {
        val m = synchronized(liste) { liste.firstOrNull { it.key == key } } ?: mediumVon(key)
            ?: return JSONObject().put("ok", false).put("key", key).put("fehler", "Datei nicht gefunden")
        val name: String
        var ziel = pfadIn
        if (neuName.isNotBlank()) { name = sauber(neuName); ziel = "Pictures/$name/" }
        else name = ziel.trimEnd('/').substringAfterLast('/')
        if (!ziel.endsWith("/")) ziel += "/"
        if (name.isBlank()) return JSONObject().put("ok", false).put("key", key).put("fehler", "Kein Albumname")
        if (!m.video && ziel.startsWith("Movies/")) return JSONObject().put("ok", false).put("key", key).put("fehler", "Fotos dürfen nicht in den Ordner Movies")
        // sofort: Karte gilt als erledigt
        synchronized(liste) { liste.removeAll { it.key == key } }
        behalten.add(key)
        verlauf.add(arrayOf(key, "album", m.pfad))
        speichern()
        runOnUiThread { web.performHapticFeedback(HapticFeedbackConstants.CONFIRM) }
        if (ziel != m.pfad) {
            albenZaehlen(ziel, name, key, 1); albenZaehlen(m.pfad, m.album, key, -1)
            schreiber.execute {
                val ok = verschiebenMitRecht(key, ziel)
                if (ok) ki.labelsBekannt(key)?.let { ki.lernen(name, it) }
                else {   // zurück: Karte wieder zeigen
                    albenZaehlen(ziel, name, key, -1); albenZaehlen(m.pfad, m.album, key, 1)
                    behalten.remove(key)
                    verlauf.removeAll { it[0] == key && it[1] == "album" }
                    synchronized(liste) { liste.add(0, m) }
                    speichern()
                    js("window.V && V.einsortierFehler(${zahlenIn(JSONObject().put("key", key).put("album", name)
                        .put("fehler", if (key in freigegeben) "Verschieben ging nicht" else "Nicht erlaubt"))})")
                }
            }
        } else ki.labelsBekannt(key)?.let { ki.lernen(name, it) }
        return zahlenIn(JSONObject().put("ok", true).put("key", key).put("album", name).put("pfad", ziel))
    }

    // ------------------------------------------------------------ Extern öffnen
    private fun oeffnenExtern(key: String) = runOnUiThread {
        val uri = uriVon(key) ?: return@runOnUiThread
        try {
            startActivity(Intent(Intent.ACTION_VIEW).setDataAndType(uri, if (key.startsWith("v")) "video/*" else "image/*")
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION))
        } catch (_: Exception) {}
    }

    // ------------------------------------------------------------ Brücke zur Seite (window.Android)
    inner class Bruecke {
        @JavascriptInterface fun rechte(): String = rechteJson()

        @JavascriptInterface fun rechteHolen() = runOnUiThread {
            val p = when {
                Build.VERSION.SDK_INT >= 34 -> arrayOf(Manifest.permission.READ_MEDIA_IMAGES, Manifest.permission.READ_MEDIA_VIDEO,
                    Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED)
                Build.VERSION.SDK_INT >= 33 -> arrayOf(Manifest.permission.READ_MEDIA_IMAGES, Manifest.permission.READ_MEDIA_VIDEO)
                else -> arrayOf(Manifest.permission.READ_EXTERNAL_STORAGE)
            }
            rechteHolen.launch(p)
        }

        @JavascriptInterface fun einstellungenOeffnen() = runOnUiThread {
            startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", packageName, null)))
        }

        /** „Medien verwalten“: dann fragt Android beim Einsortieren und Löschen nicht jedes Mal nach. */
        @JavascriptInterface fun verwaltenOeffnen() = runOnUiThread {
            try {
                if (Build.VERSION.SDK_INT < 31) throw IllegalStateException("zu alt")
                startActivity(Intent(Settings.ACTION_REQUEST_MANAGE_MEDIA, Uri.fromParts("package", packageName, null)))
            } catch (_: Exception) {
                startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", packageName, null)))
            }
        }

        @JavascriptInterface fun hallo(): String = zahlenIn(JSONObject())
            .put("reihenfolge", prefs.getString("reihenfolge", "neu")).put("album", prefs.getString("album", ""))
            .put("modus", prefs.getString("modus", "bild")).toString()

        @JavascriptInterface fun alben(modus: String): String {
            val zaehl = LinkedHashMap<String, Triple<String, Int, String>>()
            for (b in abfrage(modus == "video")) {
                val alt = zaehl[b.album]
                zaehl[b.album] = Triple(b.album, (alt?.second ?: 0) + 1, alt?.third ?: b.key)
            }
            val arr = JSONArray()
            zaehl.values.sortedByDescending { it.second }.forEach { (name, n, cover) ->
                arr.put(JSONObject().put("id", name).put("name", name.ifEmpty { "Ohne Album" }).put("n", n)
                    .put("cover", "https://appassets.androidplatform.net/m/240/$cover"))
            }
            return arr.toString()
        }

        @JavascriptInterface fun zielAlben(): String = JSONArray(alleAlben()).toString()

        @JavascriptInterface fun scannen(modus: String, album: String, reihenfolge: String): String {
            prefs.edit().putString("reihenfolge", reihenfolge).putString("album", album).putString("modus", modus).apply()
            val gesehen = behalten + stapel
            var alle = abfrage(modus == "video").filter { it.key !in gesehen && (album.isEmpty() || it.album == album) }
            alle = when (reihenfolge) {
                "alt" -> alle.sortedBy { it.datum }
                "zufall" -> alle.shuffled()
                else -> alle.sortedByDescending { it.datum }
            }
            synchronized(liste) { liste.clear(); liste.addAll(alle) }
            verlauf.clear()
            hinten.execute { alleAlben(neuLesen = true) }   // für die Album-Leiste schon mal vorbereiten
            return zahlen()
        }

        @JavascriptInterface fun bild(i: Int): String = synchronized(liste) { liste.getOrNull(i)?.let { mediumJson(it).toString() } ?: "null" }

        @JavascriptInterface fun entscheiden(key: String, was: String): String {
            synchronized(liste) { liste.removeAll { it.key == key } }
            if (was == "weg") { if (key !in stapel) stapel.add(key) } else behalten.add(key)
            verlauf.add(arrayOf(key, was, ""))
            speichern()
            runOnUiThread { web.performHapticFeedback(if (was == "weg") HapticFeedbackConstants.REJECT else HapticFeedbackConstants.CONFIRM) }
            return zahlen()
        }

        @JavascriptInterface fun rueckgaengig(): String {
            if (verlauf.isEmpty()) return "null"
            val (key, was, alterPfad) = verlauf.removeAt(verlauf.size - 1)
            if (was == "weg") stapel.remove(key) else behalten.remove(key)
            speichern()
            if (was == "album" && alterPfad.isNotBlank()) {
                // zurück in den alten Ordner verschieben, danach wieder als Karte zeigen
                schreiber.execute {   // läuft nach evtl. noch offenem Verschieben
                    val ok = verschieben(key, alterPfad) || (schreibrechtHolen(listOf(key)) && verschieben(key, alterPfad))
                    mediumVon(key)?.let { m -> synchronized(liste) { liste.add(0, m) } }
                    js("window.V && V.zurueckGeholt(${zahlenIn(JSONObject().put("was", "album").put("ok", ok))})")
                }
                return JSONObject().put("warte", true).toString()
            }
            mediumVon(key)?.let { b -> synchronized(liste) { liste.add(0, b) } }
            return zahlenIn(JSONObject().put("was", was)).toString()
        }

        @JavascriptInterface fun zahlen(): String = this@MainActivity.zahlen()

        @JavascriptInterface fun stapelListe(): String {
            val da = HashSet<String>()
            for (v in listOf(false, true)) {
                val ids = stapel.filter { it.startsWith(if (v) "v" else "b") }.mapNotNull { it.drop(1).toLongOrNull() }
                abfrage(v, ids).forEach { da.add(it.key) }
            }
            if (da.size != stapel.size) { stapel.retainAll(da); speichern() }
            val arr = JSONArray()
            stapel.forEach { arr.put(JSONObject().put("id", it).put("video", it.startsWith("v"))
                .put("src", "https://appassets.androidplatform.net/m/320/$it")) }
            return arr.toString()
        }

        @JavascriptInterface fun retten(key: String): String {
            stapel.remove(key); behalten.add(key)
            verlauf.removeAll { it[0] == key }
            speichern()
            return zahlen()
        }

        @JavascriptInterface fun leeren(): String {
            if (stapel.isEmpty()) return "false"
            ausstehend = ArrayList(stapel)
            runOnUiThread {
                try {
                    val uris = ausstehend.mapNotNull { uriVon(it) }
                    val pi = MediaStore.createTrashRequest(contentResolver, uris, true)
                    papierkorb.launch(IntentSenderRequest.Builder(pi.intentSender).build())
                } catch (e: Exception) {
                    ausstehend = emptyList()
                    js("window.V && V.geleert(${zahlenIn(JSONObject().put("ok", false).put("geloescht", 0).put("fehler", stapel.size))})")
                }
            }
            return "true"
        }

        @JavascriptInterface fun oeffnen(key: String) = oeffnenExtern(if (key.isNotEmpty() && key[0].isDigit()) "b$key" else key)

        @JavascriptInterface fun videoAbspielen(key: String) = runOnUiThread {
            val uri = uriVon(key) ?: return@runOnUiThread
            spieler.abspielen(key, uri)
        }

        @JavascriptInterface fun albenZiel(): String = zielAlben()

        @JavascriptInterface fun einsortieren(key: String, pfad: String, neuName: String): String =
            einsortierenSofort(key, pfad, neuName).toString()

        /** KI: Stichwörter fürs Bild holen und Alben vorschlagen. Antwort kommt über V.vorschlaege(...). */
        @JavascriptInterface fun vorschlaege(key: String): String {
            hinten.execute {
                val alben = alleAlben().map { it.getString("name") to it.getString("pfad") }
                val fertig = { labels: List<KiAlben.Label> ->
                    val v = ki.vorschlaege(labels, alben)
                    val arr = JSONArray()
                    v.forEach { arr.put(JSONObject().put("name", it.name).put("pfad", it.relPfad ?: "").put("neu", it.neu)
                        .put("grund", it.grund).put("punkte", it.punkte)) }
                    val st = JSONArray(); labels.forEach { st.put(it.text) }
                    js("window.V && V.vorschlaege(${JSONObject().put("key", key).put("liste", arr).put("stichworte", st)})")
                }
                ki.labelsBekannt(key)?.let { fertig(it); return@execute }
                val bmp = bitmap(key, 640)
                if (bmp == null) fertig(emptyList()) else ki.erkennen(key, bmp) { l -> hinten.execute { fertig(l) } }
            }
            return "true"
        }

        @JavascriptInterface fun vergessen(): String { behalten.clear(); speichern(); return zahlen() }
    }
}

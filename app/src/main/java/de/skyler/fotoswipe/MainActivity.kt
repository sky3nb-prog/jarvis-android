package de.skyler.fotoswipe

import android.Manifest
import android.annotation.SuppressLint
import android.content.ContentUris
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.ImageDecoder
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.MediaStore
import android.view.HapticFeedbackConstants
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
import kotlin.math.max
import kotlin.math.roundToInt

/**
 * Foto-Swipe: alle Bilder der Galerie, eins nach dem anderen.
 * Links wischen = auf den Papierkorb-Stapel, rechts = behalten. Erst beim Bestätigen des Stapels
 * wandern die Bilder in den Papierkorb der Galerie (30 Tage wiederherstellbar) – Android fragt dabei selbst nach.
 * Die Oberfläche ist eine Webseite (assets/swipe.html), die Bilder liefert diese Klasse unter /m/<größe>/<id>.
 */
class MainActivity : ComponentActivity() {

    private lateinit var web: WebView
    private val prefs by lazy { getSharedPreferences("foto_swipe", MODE_PRIVATE) }

    // Zustand
    private val liste = ArrayList<Bild>()          // noch zu entscheiden
    private val verlauf = ArrayList<Pair<Long, String>>()
    private var behalten = HashSet<Long>()
    private var stapel = ArrayList<Long>()

    data class Bild(val id: Long, val name: String, val album: String, val datum: Long, val groesse: Long, val w: Int, val h: Int)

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
            verlauf.removeAll { it.first in weg }
            speichern()
        }
        ausstehend = emptyList()
        js("window.V && V.geleert(${JSONObject().put("ok", ok).put("geloescht", n).put("fehler", 0).also { zahlenIn(it) }})")
    }
    private var ausstehend: List<Long> = emptyList()

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        laden()
        val rahmen = FrameLayout(this)
        rahmen.setBackgroundColor(0xFF030A09.toInt())
        web = WebView(this)
        rahmen.addView(web, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        setContentView(rahmen)
        // Android 15 zeichnet bis unter die Leisten – Platz lassen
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
            mediaPlaybackRequiresUserGesture = true
        }
        web.setBackgroundColor(0xFF030A09.toInt())
        web.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
                lader.shouldInterceptRequest(request.url)

            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
                request.url.host != "appassets.androidplatform.net"   // nirgendwo anders hin
        }
        web.addJavascriptInterface(Bruecke(), "Android")
        web.loadUrl("https://appassets.androidplatform.net/assets/swipe.html")

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                web.evaluateJavascript("window.V ? V.zurueck() : false") { r ->
                    if (r != "true") finish()
                }
            }
        })
    }

    override fun onResume() {
        super.onResume()
        js("window.V && V.rechte(${rechteJson()})")
    }

    private fun js(code: String) = runOnUiThread { if (::web.isInitialized) web.evaluateJavascript(code, null) }

    // ------------------------------------------------------------ Rechte
    private fun hat(p: String) = ContextCompat.checkSelfPermission(this, p) == PackageManager.PERMISSION_GRANTED
    private fun rechteJson(): String {
        val voll = if (Build.VERSION.SDK_INT >= 33) hat(Manifest.permission.READ_MEDIA_IMAGES) else hat(Manifest.permission.READ_EXTERNAL_STORAGE)
        val teil = Build.VERSION.SDK_INT >= 34 && !voll && hat(Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED)
        return JSONObject().put("voll", voll).put("teil", teil).toString()
    }

    // ------------------------------------------------------------ Speichern
    private fun laden() {
        behalten = (prefs.getStringSet("behalten", emptySet()) ?: emptySet()).mapNotNull { it.toLongOrNull() }.toHashSet()
        stapel = ArrayList((prefs.getString("stapel", "") ?: "").split(",").mapNotNull { it.toLongOrNull() })
    }

    private fun speichern() {
        prefs.edit()
            .putStringSet("behalten", behalten.map { it.toString() }.toSet())
            .putString("stapel", stapel.joinToString(","))
            .apply()
    }

    private fun zahlenIn(o: JSONObject): JSONObject =
        o.put("uebrig", liste.size).put("stapel", stapel.size).put("behalten", behalten.size)

    private fun zahlen(): String = zahlenIn(JSONObject()).toString()

    // ------------------------------------------------------------ Galerie lesen
    private fun abfrage(album: String?, nurIds: Collection<Long>? = null): List<Bild> {
        val raus = ArrayList<Bild>()
        val spalten = arrayOf(
            MediaStore.Images.Media._ID, MediaStore.Images.Media.DISPLAY_NAME, MediaStore.Images.Media.BUCKET_DISPLAY_NAME,
            MediaStore.Images.Media.BUCKET_ID, MediaStore.Images.Media.DATE_TAKEN, MediaStore.Images.Media.DATE_MODIFIED,
            MediaStore.Images.Media.SIZE, MediaStore.Images.Media.WIDTH, MediaStore.Images.Media.HEIGHT, MediaStore.Images.Media.ORIENTATION
        )
        var wo: String? = null
        var args: Array<String>? = null
        if (!album.isNullOrEmpty()) { wo = "${MediaStore.Images.Media.BUCKET_ID}=?"; args = arrayOf(album) }
        if (nurIds != null) {
            if (nurIds.isEmpty()) return raus
            wo = "${MediaStore.Images.Media._ID} IN (${nurIds.joinToString(",")})"
            args = null
        }
        try {
            contentResolver.query(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, spalten, wo, args,
                "${MediaStore.Images.Media.DATE_MODIFIED} DESC")?.use { c ->
                while (c.moveToNext()) {
                    val taken = c.getLong(4)
                    val datum = if (taken > 0) taken else c.getLong(5) * 1000
                    val ori = c.getInt(9)
                    var w = c.getInt(7); var h = c.getInt(8)
                    if (ori == 90 || ori == 270) { val t = w; w = h; h = t }
                    raus.add(Bild(c.getLong(0), c.getString(1) ?: "", c.getString(2) ?: "", datum, c.getLong(6), w, h))
                }
            }
        } catch (_: Exception) {}
        return raus
    }

    private fun bildJson(b: Bild): String {
        val datum = SimpleDateFormat("dd.MM.yyyy, HH:mm", Locale.GERMANY).format(Date(b.datum))
        return JSONObject()
            .put("src", "https://appassets.androidplatform.net/m/1600/${b.id}")
            .put("pfad", b.id.toString()).put("name", b.name).put("ordner", b.album).put("datum", datum)
            .put("groesse", (b.groesse / 104857.6).roundToInt() / 10.0).put("w", b.w).put("h", b.h)
            .toString()
    }

    // ------------------------------------------------------------ Bilder an die Seite (verkleinert, richtig gedreht)
    inner class BildLader : WebViewAssetLoader.PathHandler {
        override fun handle(path: String): WebResourceResponse? {
            val teile = path.split("/")
            val maxKante = teile.getOrNull(0)?.toIntOrNull() ?: 1600
            val id = teile.getOrNull(1)?.toLongOrNull() ?: return null
            return try {
                val uri = ContentUris.withAppendedId(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, id)
                val quelle = ImageDecoder.createSource(contentResolver, uri)
                val bmp = ImageDecoder.decodeBitmap(quelle) { dec, info, _ ->
                    val w = info.size.width; val h = info.size.height
                    val f = maxKante.toFloat() / max(w, h)
                    if (f < 1f) dec.setTargetSize(max(1, (w * f).roundToInt()), max(1, (h * f).roundToInt()))
                    dec.allocator = ImageDecoder.ALLOCATOR_SOFTWARE
                }
                val aus = ByteArrayOutputStream()
                bmp.compress(Bitmap.CompressFormat.JPEG, if (maxKante > 600) 88 else 78, aus)
                bmp.recycle()
                WebResourceResponse("image/jpeg", null, ByteArrayInputStream(aus.toByteArray())).apply {
                    responseHeaders = mapOf("Cache-Control" to "max-age=3600")
                }
            } catch (e: Exception) {
                WebResourceResponse("text/plain", "utf-8", 404, "Nicht gefunden", emptyMap(), ByteArrayInputStream(ByteArray(0)))
            }
        }
    }

    // ------------------------------------------------------------ Brücke zur Seite (window.Android)
    inner class Bruecke {
        @JavascriptInterface fun rechte(): String = rechteJson()

        @JavascriptInterface fun rechteHolen() = runOnUiThread {
            val p = if (Build.VERSION.SDK_INT >= 34) arrayOf(Manifest.permission.READ_MEDIA_IMAGES, Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED)
                    else if (Build.VERSION.SDK_INT >= 33) arrayOf(Manifest.permission.READ_MEDIA_IMAGES)
                    else arrayOf(Manifest.permission.READ_EXTERNAL_STORAGE)
            rechteHolen.launch(p)
        }

        @JavascriptInterface fun einstellungenOeffnen() = runOnUiThread {
            startActivity(Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", packageName, null)))
        }

        @JavascriptInterface fun hallo(): String = zahlenIn(JSONObject())
            .put("reihenfolge", prefs.getString("reihenfolge", "neu")).put("album", prefs.getString("album", "")).toString()

        @JavascriptInterface fun alben(): String {
            val zaehl = LinkedHashMap<String, Triple<String, Int, Long>>()   // id -> (name, anzahl, neuestes Bild)
            for (b in abfrage(null)) {
                // BUCKET_ID steht nicht im Bild – über den Namen gruppieren reicht für die Anzeige, gefiltert wird per ID
                val alt = zaehl[b.album]
                zaehl[b.album] = Triple(b.album, (alt?.second ?: 0) + 1, alt?.third ?: b.id)
            }
            val arr = JSONArray()
            zaehl.values.sortedByDescending { it.second }.forEach { (name, n, cover) ->
                arr.put(JSONObject().put("id", name).put("name", name.ifEmpty { "Ohne Album" }).put("n", n)
                    .put("cover", "https://appassets.androidplatform.net/m/240/$cover"))
            }
            return arr.toString()
        }

        @JavascriptInterface fun scannen(album: String, reihenfolge: String): String {
            prefs.edit().putString("reihenfolge", reihenfolge).putString("album", album).apply()
            val gesehen = behalten + stapel
            var alle = abfrage(null).filter { it.id !in gesehen && (album.isEmpty() || it.album == album) }
            alle = when (reihenfolge) {
                "alt" -> alle.sortedBy { it.datum }
                "zufall" -> alle.shuffled()
                else -> alle.sortedByDescending { it.datum }
            }
            synchronized(liste) { liste.clear(); liste.addAll(alle) }
            verlauf.clear()
            return zahlen()
        }

        @JavascriptInterface fun bild(i: Int): String = synchronized(liste) { liste.getOrNull(i)?.let { bildJson(it) } ?: "null" }

        @JavascriptInterface fun entscheiden(id: String, was: String): String {
            val n = id.toLongOrNull() ?: return zahlen()
            synchronized(liste) { liste.removeAll { it.id == n } }
            if (was == "weg") { if (n !in stapel) stapel.add(n) } else behalten.add(n)
            verlauf.add(n to was)
            speichern()
            runOnUiThread { web.performHapticFeedback(if (was == "weg") HapticFeedbackConstants.REJECT else HapticFeedbackConstants.CONFIRM) }
            return zahlen()
        }

        @JavascriptInterface fun rueckgaengig(): String {
            if (verlauf.isEmpty()) return "null"
            val (id, was) = verlauf.removeAt(verlauf.size - 1)
            if (was == "weg") stapel.remove(id) else behalten.remove(id)
            abfrage(null, listOf(id)).firstOrNull()?.let { b -> synchronized(liste) { liste.add(0, b) } }
            speichern()
            return zahlenIn(JSONObject().put("was", was)).toString()
        }

        @JavascriptInterface fun zahlen(): String = this@MainActivity.zahlen()

        @JavascriptInterface fun stapelListe(): String {
            // Was es nicht mehr gibt (woanders gelöscht), fliegt raus
            val da = abfrage(null, stapel).map { it.id }.toHashSet()
            if (da.size != stapel.size) { stapel.retainAll(da); speichern() }
            val arr = JSONArray()
            stapel.forEach { arr.put(JSONObject().put("id", it.toString()).put("src", "https://appassets.androidplatform.net/m/320/$it")) }
            return arr.toString()
        }

        @JavascriptInterface fun retten(id: String): String {
            val n = id.toLongOrNull() ?: return zahlen()
            stapel.remove(n); behalten.add(n)
            verlauf.removeAll { it.first == n }
            speichern()
            return zahlen()
        }

        @JavascriptInterface fun leeren(): String {
            if (stapel.isEmpty()) return "false"
            ausstehend = ArrayList(stapel)
            runOnUiThread {
                try {
                    val uris = ausstehend.map { ContentUris.withAppendedId(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, it) }
                    val pi = MediaStore.createTrashRequest(contentResolver, uris, true)
                    papierkorb.launch(IntentSenderRequest.Builder(pi.intentSender).build())
                } catch (e: Exception) {
                    ausstehend = emptyList()
                    js("window.V && V.geleert(${JSONObject().put("ok", false).put("geloescht", 0).put("fehler", stapel.size).also { zahlenIn(it) }})")
                }
            }
            return "true"
        }

        @JavascriptInterface fun oeffnen(id: String) = runOnUiThread {
            val n = id.toLongOrNull() ?: return@runOnUiThread
            try {
                startActivity(Intent(Intent.ACTION_VIEW).setDataAndType(ContentUris.withAppendedId(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, n), "image/*")
                    .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION))
            } catch (_: Exception) {}
        }

        @JavascriptInterface fun vergessen(): String { behalten.clear(); speichern(); return zahlen() }
    }
}

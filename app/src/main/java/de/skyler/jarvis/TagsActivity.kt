package de.skyler.jarvis

import android.app.Activity
import android.graphics.Color
import android.os.Bundle
import android.view.ViewGroup
import android.view.WindowManager
import android.webkit.CookieManager
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast

/**
 * Anmeldung bei Samsung für die SmartTags. Es ist die echte Samsung-Seite, oben steht immer ihre Adresse.
 * Vector greift nicht in die Seite ein und liest nichts mit; nach dem Anmelden bleibt nur die Sitzung im Browser-Speicher der App.
 */
class TagsActivity : Activity() {
    private lateinit var web: WebView
    private lateinit var kopf: TextView
    private var prueft = false
    private var nochmal = false

    private fun samsung(host: String?): Boolean {
        val h = (host ?: "").lowercase()
        return listOf("samsung.com", "samsungosp.com").any { h == it || h.endsWith(".$it") }
    }

    override fun onCreate(st: Bundle?) {
        super.onCreate(st)
        if (!Tags.da()) { finish(); return }
        window.addFlags(WindowManager.LayoutParams.FLAG_SECURE)   // Passwort-Eingabe: keine Bildschirmfotos
        val box = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setBackgroundColor(Color.parseColor("#05090b")); fitsSystemWindows = true }
        kopf = TextView(this).apply { setTextColor(Color.parseColor("#6fe3d2")); textSize = 13f; setPadding(40, 28, 40, 28); text = "Samsung-Anmeldung wird geladen …" }
        web = WebView(this).apply {
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            settings.allowContentAccess = false
            layoutParams = LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f)
        }
        CookieManager.getInstance().setAcceptCookie(true)
        web.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest): Boolean {
                if (!r.isForMainFrame || (r.url.scheme == "https" && samsung(r.url.host))) return false
                Toast.makeText(this@TagsActivity, "Hier geht nur die Samsung-Seite selbst. Bitte mit E-Mail oder Telefonnummer anmelden.", Toast.LENGTH_LONG).show()
                return true
            }
            override fun onPageStarted(v: WebView, url: String?, icon: android.graphics.Bitmap?) {
                kopf.text = "🔒 " + (android.net.Uri.parse(url ?: "").host ?: "")
            }
            override fun onPageFinished(v: WebView, url: String?) {
                if (android.net.Uri.parse(url ?: "").host == "smartthingsfind.samsung.com") pruefen()
            }
        }
        box.addView(kopf); box.addView(web)
        setContentView(box)
        Thread({
            val ziel = try { Tags.netz(this).anmeldeUrl() } catch (_: Exception) { TagNetz.BASIS + "/" }   // sonst über die Startseite
            runOnUiThread { if (!isDestroyed) web.loadUrl(ziel) }
        }, "tags-anmelden").start()
    }

    /** Zurück bei SmartThings Find: Kommt die Geräteliste, ist alles fertig. Sonst bleibt das Fenster offen. */
    private fun pruefen() {
        if (prueft) { nochmal = true; return }   // Seite hat inzwischen neu geladen: danach noch einmal fragen
        prueft = true
        Thread({
            val r = Tags.hole(this)
            runOnUiThread {
                prueft = false
                if (isDestroyed) return@runOnUiThread
                if (r.optBoolean("ok")) { Toast.makeText(this, r.optString("text"), Toast.LENGTH_LONG).show(); finish() }
                else if (nochmal) { nochmal = false; pruefen() }
                else kopf.text = if (r.optBoolean("ab")) "🔒 smartthingsfind.samsung.com – noch nicht angemeldet" else r.optString("text")
            }
        }, "tags-pruefen").start()
    }

    override fun onBackPressed() { if (web.canGoBack()) web.goBack() else super.onBackPressed() }

    override fun onDestroy() {
        if (::web.isInitialized) { (web.parent as? ViewGroup)?.removeView(web); web.destroy() }
        super.onDestroy()
    }
}

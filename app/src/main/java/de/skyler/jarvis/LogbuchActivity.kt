package de.skyler.jarvis

import android.app.Activity
import android.graphics.Color
import android.os.Bundle
import android.view.View
import android.view.ViewGroup
import android.webkit.WebView
import android.widget.FrameLayout
import android.widget.TextView
import java.io.File

/**
 * Das Logbuch in der App.
 *
 * Es liegt nicht in der App, sondern wird geholt und zwischengespeichert. Grund: Es wächst mit
 * jedem Update um ein Kapitel, und mitgeliefert wäre es nach dem ersten Update schon veraltet –
 * dann müsste man für jedes neue Kapitel eine neue App installieren. So ist es immer das aktuelle,
 * und die zwischengespeicherte Fassung lässt sich auch ohne Internet lesen.
 */
class LogbuchActivity : Activity() {

    companion object {
        /** Immer die aktuelle Fassung aus dem Website-Zweig. */
        const val URL = "https://raw.githubusercontent.com/sky3nb-prog/jarvis-android/seite/logbuch.html"

        fun datei(a: Activity): File = File(a.cacheDir, "logbuch.html")
    }

    private lateinit var web: WebView
    private lateinit var hinweis: TextView

    override fun onCreate(st: Bundle?) {
        super.onCreate(st)
        val wrap = FrameLayout(this)
        wrap.setBackgroundColor(Color.parseColor("#05090b"))
        web = WebView(this).apply {
            settings.javaScriptEnabled = true          // das Logbuch ist interaktiv (Kugel, Diagramme)
            settings.domStorageEnabled = true
            setBackgroundColor(Color.parseColor("#05090b"))
            layoutParams = FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
        }
        hinweis = TextView(this).apply {
            setTextColor(Color.parseColor("#6fe3d2"))
            textSize = 15f
            setPadding(60, 90, 60, 60)
            text = "Logbuch wird geladen …"
        }
        wrap.addView(web)
        wrap.addView(hinweis)
        setContentView(wrap)
        laden()
    }

    private fun zeig(html: String) {
        runOnUiThread {
            hinweis.visibility = View.GONE
            // Ohne Basis-Adresse: alles steht im Dokument selbst, es soll nichts nachladen.
            web.loadDataWithBaseURL(null, html, "text/html", "utf-8", null)
        }
    }

    private fun laden() {
        val d = datei(this)
        if (d.exists() && d.length() > 1000) zeig(d.readText())   // erst das Gespeicherte, dann aktualisieren
        Thread({
            try {
                val r = okhttp3.OkHttpClient().newCall(
                    okhttp3.Request.Builder().url(URL).build()).execute()
                val t = r.use { if (it.isSuccessful) it.body?.string() else null }
                if (t != null && t.length > 1000) {
                    val neu = !d.exists() || d.readText() != t
                    d.writeText(t)
                    if (neu) zeig(t)
                } else if (!d.exists()) {
                    runOnUiThread { hinweis.text = "Das Logbuch ist gerade nicht erreichbar." }
                }
            } catch (e: Exception) {
                if (!d.exists()) runOnUiThread {
                    hinweis.text = "Das Logbuch konnte nicht geladen werden – ohne Internet geht es erst, wenn es einmal da war."
                }
            }
        }, "logbuch").start()
    }

    override fun onBackPressed() {
        if (web.canGoBack()) web.goBack() else super.onBackPressed()
    }
}

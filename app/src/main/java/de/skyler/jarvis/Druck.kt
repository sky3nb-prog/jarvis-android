package de.skyler.jarvis

import android.app.Activity
import android.print.PrintAttributes
import android.print.PrintManager
import android.webkit.WebView
import android.webkit.WebViewClient

/**
 * Drucken oder als PDF speichern (Probearbeit, Wunsch 09.12.). Öffnet den Android-Druckdialog –
 * dort „Als PDF speichern“ oder einen Drucker wählen. Die Seite wird unsichtbar aufgebaut, dann gedruckt.
 */
object Druck {
    private var halten: WebView? = null   // bis der Druck läuft, sonst räumt Android die Seite weg

    fun html(act: Activity, html: String, name: String) = act.runOnUiThread {
        try {
            val w = WebView(act)
            w.settings.javaScriptEnabled = false
            w.webViewClient = object : WebViewClient() {
                override fun onPageFinished(view: WebView, url: String) {
                    val pm = act.getSystemService(PrintManager::class.java) ?: return
                    val titel = name.replace(Regex("[^\\p{L}\\p{N} ._-]"), "").trim().ifBlank { "Probearbeit" }
                    pm.print(titel, view.createPrintDocumentAdapter(titel),
                        PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).setColorMode(PrintAttributes.COLOR_MODE_MONOCHROME).build())
                }
            }
            halten = w
            w.loadDataWithBaseURL("file:///android_asset/web/", html, "text/html", "utf-8", null)
        } catch (_: Exception) {}
    }
}

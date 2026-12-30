package de.skyler.jarvis

import android.Manifest
import android.annotation.SuppressLint
import android.content.pm.PackageManager
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.view.View
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import androidx.activity.ComponentActivity
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import org.json.JSONObject

/**
 * Vector Lernen – nur das Lernmodul, zum Ausprobieren für Freunde (Wunsch 09.12.).
 * Anmeldung mit dem Jarvis-Konto ist Pflicht; danach lässt sich die App [BuildConfig.LERN_MAX] Mal öffnen
 * (ein „Mal“ = höchstens einmal pro halbe Stunde gezählt). Der Zähler steht im Konto, also hilft Neuinstallieren nicht.
 * Danach ist Schluss – ohne Freischalten.
 */
class LernActivity : ComponentActivity() {
    private lateinit var web: WebView
    @Volatile private var bereit = false
    private val prefs by lazy { getSharedPreferences("jarvis", MODE_PRIVATE) }

    private val busListener: (String, JSONObject) -> Unit = { type, data -> send(type, data) }

    private val perms = registerForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { }

    private var fileCb: android.webkit.ValueCallback<Array<Uri>>? = null
    private val pickFiles = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { res ->
        val cb = fileCb; fileCb = null
        cb?.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res.resultCode, res.data))
    }
    private val pickBilder = registerForActivityResult(ActivityResultContracts.PickMultipleVisualMedia(8)) { uris ->
        if (uris.isNullOrEmpty()) { send("lern_galerie", JSONObject().put("n", 0).put("weg", 0)); return@registerForActivityResult }
        Thread({
            var ok = 0; var weg = 0
            for (u in uris) { val b = try { Bild.jpegDataUrl(this, u) } catch (_: Exception) { null }; if (b != null) { ok++; send("lern_bild", JSONObject().put("b", b)) } else weg++ }
            send("lern_galerie", JSONObject().put("n", ok).put("weg", weg))
        }, "lern-galerie").start()
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // Die KI-Schlüssel der Testversion (aus geheimen GitHub-Werten beim Bauen)
        // Eigene Schlüssel (Wunsch 12.12.) haben Vorrang – die eingebauten nur, solange man keinen eigenen eingetragen hat.
        prefs.edit().apply {
            if (BuildConfig.LERN_GEMINI.isNotBlank() && !prefs.getBoolean("eigen_gemini", false)) putString("gemini_key", BuildConfig.LERN_GEMINI)
            if (BuildConfig.LERN_GROQ.isNotBlank() && !prefs.getBoolean("eigen_groq", false)) putString("groq_key", BuildConfig.LERN_GROQ)
        }.apply()
        try { Nvidia.init(this) } catch (_: Exception) {}
        web = WebView(this)
        web.setBackgroundColor(0xFF11091C.toInt())
        web.overScrollMode = View.OVER_SCROLL_NEVER
        with(web.settings) { javaScriptEnabled = true; domStorageEnabled = true; mediaPlaybackRequiresUserGesture = false }
        web.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(view: WebView, cb: android.webkit.ValueCallback<Array<Uri>>, params: FileChooserParams): Boolean {
                fileCb?.onReceiveValue(null); fileCb = cb
                return try { pickFiles.launch(params.createIntent()); true } catch (_: Exception) { fileCb = null; false }
            }
            override fun onPermissionRequest(request: android.webkit.PermissionRequest) {
                runOnUiThread {
                    if (ContextCompat.checkSelfPermission(this@LernActivity, Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED)
                        request.grant(arrayOf(android.webkit.PermissionRequest.RESOURCE_VIDEO_CAPTURE))
                    else { perms.launch(arrayOf(Manifest.permission.CAMERA)); request.deny() }
                }
            }
        }
        web.webViewClient = object : WebViewClient() {
            override fun onPageFinished(view: WebView, url: String) { bereit = true }
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                if (request.url.scheme == "file") return false
                try { startActivity(android.content.Intent(android.content.Intent.ACTION_VIEW, request.url)) } catch (_: Exception) {}
                return true
            }
        }
        web.addJavascriptInterface(Bridge(), "Android")
        web.loadUrl("file:///android_asset/web/lernapp.html")
        val root = FrameLayout(this); root.setBackgroundColor(0xFF11091C.toInt())
        root.addView(web, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT))
        ViewCompat.setOnApplyWindowInsetsListener(root) { v, insets ->
            val b = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            v.setPadding(b.left, b.top, b.right, b.bottom); WindowInsetsCompat.CONSUMED
        }
        setContentView(root)
        Bus.add(busListener)
        try { LernUpdate.planen(this) } catch (_: Exception) {}
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED)
            perms.launch(arrayOf(Manifest.permission.CAMERA))
    }

    override fun onResume() {
        super.onResume(); try { web.onResume() } catch (_: Exception) {}
        JarvisService.appVisible = true   // solange die App offen ist, wird kein Update eingespielt
        Updater.zeigeFrage(this)
        Updater.ON_FRAGE = { runOnUiThread { Updater.zeigeFrage(this) } }
        Thread({ LernUpdate.pruefen(applicationContext) }, "lern-upd").start()
        if (bereit) send("test_wieder", JSONObject())
        // Läuft der große Vector auf dem Handy: seinen Lernstand holen (Stapel, Trainings, Streak …)
        Thread({ val v = try { LernTausch.holen(this) } catch (_: Exception) { false }; if (v) send("lern_tausch", JSONObject().put("verbunden", true)) }, "lern-tausch").start()
    }
    override fun onPause() {
        try { web.onPause() } catch (_: Exception) {}
        JarvisService.appVisible = false
        Updater.ON_FRAGE = null
        Thread({ try { Thread.sleep(1500); if (!JarvisService.appVisible) Updater.versuchen(applicationContext) } catch (_: Exception) {} }, "lern-upd2").start()
        // … und beim Verlassen den eigenen Stand zurückgeben. Nochmal nach 30 s: ein Training passt sich nach dem Durchgang
        // im Hintergrund an, das soll auch drüben ankommen.
        Thread({ try { LernTausch.geben(applicationContext); Thread.sleep(30_000); LernTausch.geben(applicationContext) } catch (_: Exception) {} }, "lern-geben").start()
        super.onPause()
    }
    override fun onDestroy() { Bus.remove(busListener); try { ReadAloud.stop() } catch (_: Exception) {}; super.onDestroy() }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        web.evaluateJavascript("(window.jarvis && window.jarvis.back) ? window.jarvis.back() : false") { r -> if (r != "true") { @Suppress("DEPRECATION") super.onBackPressed() } }
    }

    private fun send(type: String, data: JSONObject) {
        val js = "window.jarvis && window.jarvis.onEvent(${JSONObject.quote(type)}, $data)"
        runOnUiThread { try { web.evaluateJavascript(js, null) } catch (_: Exception) {} }
    }

    // --- Testphase ----------------------------------------------------------------------------------------------
    /** Du selbst (Wunsch 09.12.): kein Limit. Erkannt an deiner E-Mail (geheimer Wert LERN_OWNER_EMAIL, falls gesetzt)
     *  oder daran, dass auf diesem Handy dein privater Vector läuft (de.skyler.jarvis, gleicher Signierschlüssel). */
    private fun besitzer(): Boolean {
        val mail = Konto.email(this).trim()
        val owner = BuildConfig.LERN_OWNER.split(",").map { it.trim() }.filter { it.isNotBlank() }
        if (mail.isNotBlank() && owner.any { it.equals(mail, true) }) return true
        return try {
            val pm = packageManager
            pm.getPackageInfo("de.skyler.jarvis", 0)
            pm.checkSignatures("de.skyler.jarvis", packageName) == PackageManager.SIGNATURE_MATCH
        } catch (_: Exception) { false }
    }

    private fun stand(zaehlen: Boolean): JSONObject {
        if (!Konto.loggedIn(this)) return JSONObject().put("state", "login")
        if (besitzer()) return JSONObject().put("state", "ok").put("besitzer", true).put("rest", -1).put("email", Konto.email(this))
        return try {
            var n = maxOf(Konto.lernZaehler(this), prefs.getLong("lern_test_n", 0))
            val max = BuildConfig.LERN_MAX.toLong()
            if (n >= max) return JSONObject().put("state", "aus").put("max", max).put("email", Konto.email(this))
            val jetzt = System.currentTimeMillis()
            if (zaehlen && jetzt - prefs.getLong("lern_test_last", 0) > 30 * 60_000L) {
                n += 1
                Konto.lernZaehlerSetzen(this, n)
                prefs.edit().putLong("lern_test_n", n).putLong("lern_test_last", jetzt).apply()
            }
            JSONObject().put("state", "ok").put("n", n).put("max", max).put("rest", max - n).put("email", Konto.email(this))
        } catch (e: Exception) {
            JSONObject().put("state", "offline").put("text", "Ich brauche kurz Internet, um dein Konto zu prüfen.")
        }
    }

    inner class Bridge {
        @JavascriptInterface fun updKann(): Boolean = Updater.canInstall(this@LernActivity)
        // Updates wie in der großen App: Stand, Schalter, Erlaubnis, Jetzt nachsehen / Jetzt updaten
        @JavascriptInterface fun updGet(): String = JSONObject().put("erst", Updater.geradeInstalliert(this@LernActivity)).put("auto", Updater.auto(this@LernActivity)).put("can", Updater.canInstall(this@LernActivity))
            .put("pending", Updater.pending(this@LernActivity)).put("result", LernUpdate.ergebnis(this@LernActivity))
            .put("version", try { packageManager.getPackageInfo(packageName, 0).versionName } catch (_: Exception) { "" }).toString()
        @JavascriptInterface fun updSet(on: Boolean) = Updater.setAuto(this@LernActivity, on)
        @JavascriptInterface fun updAllow() { runOnUiThread { try { startActivity(Updater.allowIntent(this@LernActivity)) } catch (_: Exception) {} } }
        @JavascriptInterface fun updNow(installieren: Boolean) {
            LernUpdate.ON_ERG = { r -> send("updresult", JSONObject().put("result", r)) }
            Thread({ LernUpdate.pruefen(applicationContext, sofort = true, installieren = installieren) }, "lern-updnow").start()
        }
        // Stundenplan (gleich wie in Vector – wird zwischen beiden Apps abgeglichen)
        @JavascriptInterface fun getPlan(): String = Melden.plan(this@LernActivity).toString()
        @JavascriptInterface fun setPlan(j: String) = Melden.setPlan(this@LernActivity, j)
        @JavascriptInterface fun lernFachWeg(n: String): String = org.json.JSONArray(Lernen.fachWeg(this@LernActivity, n)).toString()
        @JavascriptInterface fun lernFaecherEigen(): String = org.json.JSONArray(Lernen.eigeneFaecher(this@LernActivity)).toString()
        // KI-Schlüssel selbst eintragen: nur Anfang/Ende zeigen, nie den ganzen Schlüssel an die Seite geben
        private fun maske(k: String) = if (k.length < 12) "" else k.take(6) + "…" + k.takeLast(4)
        @JavascriptInterface fun keysGet(): String {
            val g = prefs.getString("gemini_key", "") ?: ""; val q = prefs.getString("groq_key", "") ?: ""
            return JSONObject().put("gemini", maske(g)).put("groq", maske(q)).put("nvidia", maske(Nvidia.key)).put("nvidiaEigen", Nvidia.da()).put("nvidiaZuerst", Nvidia.zuerst)
                .put("geminiEigen", prefs.getBoolean("eigen_gemini", false)).put("groqEigen", prefs.getBoolean("eigen_groq", false))
                .put("eingebaut", BuildConfig.LERN_GEMINI.isNotBlank() || BuildConfig.LERN_GROQ.isNotBlank()).toString()
        }
        /** art = "gemini" | "groq". Gibt "" zurück oder einen Hinweis, was am Schlüssel nicht stimmt. */
        @JavascriptInterface fun keySet(art: String, key: String): String {
            val k = key.trim().replace(Regex("\\s"), "")
            if (art == "groq" && !k.startsWith("gsk_")) return "Ein Groq-Schlüssel fängt mit gsk_ an."
            if (art == "gemini" && !k.startsWith("AIza")) return "Ein Gemini-Schlüssel fängt mit AIza an."
            if (art == "nvidia" && !k.startsWith("nvapi-")) return "Ein NVIDIA-Schlüssel fängt mit nvapi- an."
            if (art == "nvidia") { if (k.length < 30) return "Der Schlüssel ist zu kurz – ganz kopiert?"; Nvidia.setzen(this@LernActivity, k); return "" }
            if (k.length < 30) return "Der Schlüssel ist zu kurz – ganz kopiert?"
            prefs.edit().putString(art + "_key", k).putBoolean("eigen_$art", true).apply()
            return ""
        }
        @JavascriptInterface fun nvZuerst(an: Boolean) = Nvidia.setzen(this@LernActivity, Nvidia.key, an)
        @JavascriptInterface fun keyWeg(art: String) {
            if (art == "nvidia") { Nvidia.setzen(this@LernActivity, ""); return }
            val ein = if (art == "groq") BuildConfig.LERN_GROQ else BuildConfig.LERN_GEMINI
            prefs.edit().putBoolean("eigen_$art", false).putString(art + "_key", ein).apply()
        }
        @JavascriptInterface fun kontoMail(): String = try { Konto.email(this@LernActivity) } catch (_: Exception) { "" }
        @JavascriptInterface fun updErlauben() { runOnUiThread { try { startActivity(Updater.allowIntent(this@LernActivity)) } catch (_: Exception) {} } }
        @JavascriptInterface fun verbunden(): Boolean = LernTausch.partner(this@LernActivity)
        @JavascriptInterface fun testCheck() { Thread({ send("test", stand(true)) }, "lern-test").start() }
        @JavascriptInterface fun testLogin(email: String, pw: String, neu: Boolean) {
            Thread({
                val r = Konto.signIn(this@LernActivity, email, pw, neu, sync = false)
                send("test", if (r.optBoolean("ok")) stand(true) else JSONObject().put("state", "login").put("fehler", r.optString("text")))
            }, "lern-login").start()
        }
        @JavascriptInterface fun testReset(email: String) { Thread({ send("test_reset", Konto.resetPassword(this@LernActivity, email)) }, "lern-reset").start() }
        @JavascriptInterface fun testAbmelden() { Konto.signOut(this@LernActivity); prefs.edit().remove("lern_test_last").apply() }

        // Lernen (wie in der großen App)
        @JavascriptInterface fun lernUebersicht(): String = Lernen.uebersicht(this@LernActivity).toString()
        @JavascriptInterface fun lernSeite(b64: String): Int = Lernen.seiteDazu(b64)
        @JavascriptInterface fun lernSeitenWeg() = Lernen.seitenWeg()
        @JavascriptInterface
        fun lernFotos(id: String): String = try { Lernen.fotos(this@LernActivity, id).toString() } catch (_: Exception) { "[]" }

        @JavascriptInterface
        fun lernFachDazu(name: String): String = org.json.JSONArray(Lernen.fachDazu(this@LernActivity, name)).toString()
        @JavascriptInterface
        fun lernArbeitDazu(art: String, fach: String, text: String, datum: String): String =
            try { Schule.add(this@LernActivity, if (art == "test") "test" else "arbeit", fach, text, datum).toString() } catch (_: Exception) { "{}" }

        @JavascriptInterface fun lernGalerie(): Boolean = try {
            runOnUiThread { try { pickBilder.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly)) }
                catch (e: Exception) { send("lern_galerie", JSONObject().put("n", 0).put("weg", 0).put("fehler", e.message ?: "")) } }
            true
        } catch (_: Exception) { false }
        @JavascriptInterface fun lernScan(fach: String, ziel: String, hinweis: String, modus: String, text: String) {
            Thread({
                val r = try { Lernen.scan(this@LernActivity, Lernen.seitenHolen(), fach, ziel, hinweis, modus.ifBlank { "auto" }, text) }
                        catch (e: Exception) { JSONObject().put("ok", false).put("text", "Das hat nicht geklappt: " + (e.message ?: "")) }
                if (r.optBoolean("ok")) Lernen.seitenWeg()
                send("lern_scan", r)
            }, "lern-scan").start()
        }
        @JavascriptInterface fun lernKartenNach(id: String) {
            Thread({
                val r = try { Lernen.kartenNach(this@LernActivity, id) } catch (e: Exception) { JSONObject().put("ok", false).put("text", "Ging nicht: " + (e.message ?: "")) }
                send("lern_nach", r)
            }, "lern-nach").start()
        }
        @JavascriptInterface fun lernAnPc() { send("lern_anpc", JSONObject().put("n", 0)) }
        @JavascriptInterface fun lernBlatt(id: String): String = try { Lernen.blatt(this@LernActivity, id).toString() } catch (_: Exception) { "{}" }
        @JavascriptInterface fun lernRunde(fach: String, ziel: String, stapel: String, anzahl: Int): String =
            Lernen.runde(this@LernActivity, fach, ziel, stapel, if (anzahl > 0) anzahl else 10).toString()
        @JavascriptInterface fun lernPruefen(frage: String, richtig: String, gesagt: String) {
            Thread({ send("lern_pruef", Lernen.pruefen(this@LernActivity, frage, richtig, gesagt)) }, "lern-pruef").start()
        }
        @JavascriptInterface fun lernMerken(stapel: String, i: Int, richtig: Boolean) = Lernen.merken(this@LernActivity, stapel, i, richtig)
        @JavascriptInterface fun lernLoeschen(stapel: String) = Lernen.loeschen(this@LernActivity, stapel)
        @JavascriptInterface fun lernHoerenStart(frage: String): Boolean {
            Lernen.themaSetzen(frage)
            if (ContextCompat.checkSelfPermission(this@LernActivity, Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
                runOnUiThread { perms.launch(arrayOf(Manifest.permission.RECORD_AUDIO)) }; return false
            }
            return Lernen.hoerenStart()
        }
        @JavascriptInterface fun lernHoerenStop() { Thread({ send("lern_gehoert", JSONObject().put("text", Lernen.hoerenStop(this@LernActivity))) }, "lern-hoer").start() }
        @JavascriptInterface fun readStart(json: String) = ReadAloud.start(this@LernActivity, json)
        @JavascriptInterface fun readStop() = ReadAloud.stop()

        // Training, alte Arbeiten, Schnell lösen
        @JavascriptInterface fun uebenListe(): String {
            val v = Ueben.vorlagen(this@LernActivity); val vl = org.json.JSONArray()
            for (i in 0 until v.length()) v.optJSONObject(i)?.let { o -> vl.put(JSONObject().put("id", o.optString("id")).put("fach", o.optString("fach"))
                .put("titel", o.optString("titel")).put("note", o.optString("note")).put("ts", o.optLong("ts")).put("niveau", o.optString("niveau"))) }
            return JSONObject().put("trainings", Ueben.liste(this@LernActivity)).put("vorlagen", vl).put("klasse", Ueben.klasse(this@LernActivity)).toString()
        }
        @JavascriptInterface fun uebenTraining(id: String): String = Ueben.training(this@LernActivity, id)?.toString() ?: "{}"
        @JavascriptInterface fun uebenBauen(fach: String, themen: String, ziel: String, anzahl: Int, mix: String, fokus: String) {
            Thread({ send("ueben_bau", try { Ueben.bauen(this@LernActivity, fach, themen, ziel, anzahl, mix, fokus) } catch (e: Exception) { JSONObject().put("ok", false).put("text", e.message ?: "") }) }, "lern-bau").start()
        }
        @JavascriptInterface fun uebenPruefen(aufgabe: String, antwort: String) {
            Thread({ send("ueben_pruef", try { Ueben.pruefen(this@LernActivity, JSONObject(aufgabe), antwort) } catch (_: Exception) { JSONObject().put("unsicher", true) }) }, "lern-up").start()
        }
        @JavascriptInterface fun uebenErgebnis(id: String, json: String) { try { Ueben.ergebnis(this@LernActivity, id, JSONObject(json)) } catch (_: Exception) {} }
        @JavascriptInterface fun uebenLoeschen(id: String) = Ueben.loeschen(this@LernActivity, id)
        @JavascriptInterface fun uebenKlasse(k: String) = Ueben.setKlasse(this@LernActivity, k)
        @JavascriptInterface fun uebenSchule(): String = Ueben.schule(this@LernActivity).toString()
        @JavascriptInterface fun uebenSchuleSet(j: String) = Ueben.setSchule(this@LernActivity, j)
        @JavascriptInterface fun uebenVorlage(fach: String, note: String) {
            Thread({ send("ueben_vorlage", try { Ueben.vorlageAus(this@LernActivity, fach, note, Lernen.seitenHolen()) } catch (e: Exception) { JSONObject().put("ok", false).put("text", e.message ?: "") }) }, "lern-vorl").start()
        }
        @JavascriptInterface fun uebenVorlageWeg(id: String) = Ueben.vorlageWeg(this@LernActivity, id)
        @JavascriptInterface fun uebenSchnell(hinweis: String) {
            Thread({ send("ueben_schnell", try { Ueben.schnell(this@LernActivity, Lernen.seitenHolen(), hinweis) } catch (e: Exception) { JSONObject().put("ok", false).put("text", e.message ?: "") }) }, "lern-schnell").start()
        }


        // --- Probearbeit ---
        @JavascriptInterface fun probeListe(): String {
            val a = Ueben.proben(this@LernActivity); val out = org.json.JSONArray()
            for (i in 0 until a.length()) a.optJSONObject(i)?.let { p -> out.put(JSONObject().put("id", p.optString("id")).put("titel", p.optString("titel"))
                .put("fach", p.optString("fach")).put("ts", p.optLong("ts")).put("minuten", p.optInt("minuten")).put("punkte", p.optInt("punkte"))
                .put("ziel", p.optString("ziel")).put("note", p.optJSONObject("ergebnis")?.optString("note") ?: "")) }
            return out.toString()
        }
        @JavascriptInterface fun probeGet(id: String): String = Ueben.probe(this@LernActivity, id)?.toString() ?: "{}"
        @JavascriptInterface fun probeBauen(fach: String, themen: String, ziel: String, minuten: Int) {
            Thread({ send("probe_bau", try { Ueben.probeBauen(this@LernActivity, fach, themen, ziel, minuten) } catch (e: Exception) { JSONObject().put("ok", false).put("text", e.message ?: "") }) }, "probe-bau").start()
        }
        @JavascriptInterface fun probeKorrigieren(id: String, antworten: String) {
            Thread({ send("probe_korr", try { Ueben.probeKorrigieren(this@LernActivity, id, JSONObject(antworten)) } catch (e: Exception) { JSONObject().put("ok", false).put("text", e.message ?: "") }) }, "probe-korr").start()
        }
        @JavascriptInterface fun probeWeg(id: String) = Ueben.probeWeg(this@LernActivity, id)
        @JavascriptInterface fun drucken(html: String, name: String) = Druck.html(this@LernActivity, html, name)

        // Spiel
        @JavascriptInterface fun spielStand(): String = Spiel.stand(this@LernActivity).toString()
        @JavascriptInterface fun spielXp(punkte: Int, richtig: Boolean, combo: Int, perfekt: Boolean): String = Spiel.xp(this@LernActivity, punkte, richtig, combo, perfekt).toString()
        @JavascriptInterface fun spielZiel(z: Int) = Spiel.setZiel(this@LernActivity, z)
        @JavascriptInterface fun spielMeldungWeg() = Spiel.meldungWeg(this@LernActivity)
    }
}

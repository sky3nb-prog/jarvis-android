package de.skyler.jarvis

import android.annotation.SuppressLint
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.content.pm.ServiceInfo
import android.media.AudioFormat
import android.media.AudioRecord
import android.media.MediaRecorder
import android.media.audiofx.NoiseSuppressor
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.os.VibrationEffect
import android.os.Vibrator
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import android.util.Log
import org.json.JSONArray
import org.json.JSONObject
import org.vosk.Model
import org.vosk.Recognizer
import java.io.ByteArrayOutputStream
import java.util.Locale
import kotlin.math.sqrt

/**
 * Jarvis im Hintergrund: hört dauerhaft (lautlos, auf dem Handy) auf das Aktivierungswort,
 * nimmt danach den Befehl auf, lässt ihn von Groq verstehen, führt ihn aus und antwortet mit der Handy-Stimme.
 */
class JarvisService : Service() {

    companion object {
        @Volatile var appVisible = false
        const val CH = "jarvis_listen"
        const val ACTION_TALK = "de.skyler.jarvis.TALK"   // Gespräch starten (ohne Aktivierungswort)
        const val ACTION_STOP = "de.skyler.jarvis.STOP"     // Schalter aus: nur Mikro + Stimme aus, Meldungen kommen als Nachricht
        const val ACTION_MIC_ON = "de.skyler.jarvis.MIC_ON" // Schalter an: wieder aufs Aktivierungswort hören
        /** Mikro aus (Schalter oder Schulmodus): kein Zuhören, kein Sprechen – Briefings, Erinnerungen usw. kommen als Benachrichtigung (auch auf der Uhr). */
        @Volatile var micOff = false
        const val ACTION_PAUSE = "de.skyler.jarvis.PAUSE" // Mikrofon kurz freigeben (z. B. für ElevenLabs)
        const val ACTION_RESUME = "de.skyler.jarvis.RESUME"
        const val ACTION_RELOAD = "de.skyler.jarvis.RELOAD"
        const val ACTION_SAY = "de.skyler.jarvis.SAY"         // etwas laut sagen (Erinnerung zuhause), Text in "text"
        @Volatile var running = false
            private set
        /** Läuft gerade ohne Mikrofon, weil Android es nach einem Update erst mit offener App wieder erlaubt. */
        @Volatile var ohneMikro = false
            private set
        /** Läuft gerade eine Unterhaltung mit ihm? Dann redet nichts anderes dazwischen. */
        @Volatile var imGespraech = false
            private set

        fun say(ctx: Context, text: String) {
            if (!running) return
            val i = Intent(ctx, JarvisService::class.java).setAction(ACTION_SAY).putExtra("text", text)
            try { if (Build.VERSION.SDK_INT >= 26) ctx.startForegroundService(i) else ctx.startService(i) } catch (_: Exception) {}
        }

        fun start(ctx: Context, action: String? = null) {
            val i = Intent(ctx, JarvisService::class.java)
            if (action != null) i.action = action
            if (Build.VERSION.SDK_INT >= 26) ctx.startForegroundService(i) else ctx.startService(i)
        }
    }

    private val tag = "JarvisSvc"
    private val main = Handler(Looper.getMainLooper())
    private val prefs by lazy { getSharedPreferences("jarvis", MODE_PRIVATE) }
    @Volatile private var alive = false
    @Volatile private var paused = false
    @Volatile private var silentAt = 0L
    @Volatile private var silentVal = false
    // Akku: nachts (du schläfst – Bildschirm 15 Min. aus, bis zum Wecker) ist das Mikro ganz aus. Alle 30 s neu geprüft.
    @Volatile private var nightAt = 0L
    @Volatile private var nightVal = false
    private fun nightNow(): Boolean {
        if (System.currentTimeMillis() - nightAt > 30_000) { nightVal = try { Melden.sleeping(this) } catch (_: Exception) { false }; nightAt = System.currentTimeMillis() }
        return nightVal
    }

    private fun quietNow(): Boolean {   // Schulmodus-Abfrage nur alle 5 s neu (läuft im Audio-Takt)
        if (System.currentTimeMillis() - silentAt > 5000) { silentVal = try { Modes.silent(this) } catch (_: Exception) { false }; silentAt = System.currentTimeMillis() }
        return micOff || silentVal
    }

    // --- Akku ----------------------------------------------------------------------------------------
    // Das Mikrofon läuft ständig, und solange es läuft, schläft das Handy nie richtig. Zwei Bremsen:
    //  1. "Weckwort sparen" (Einstellung): Bildschirm seit 2 Min. aus, kein Laden, keine Kopfhörer -> Mikro aus.
    //     Mit Bildschirm an, am Ladekabel oder mit Kopfhörern hört er wie immer.
    //  2. Die "zweite Chance" (kurze Sätze ohne Treffer vom kleinen Modell trotzdem an Groq) hat ein Budget.
    //     Vorher: in einer lauten Umgebung (Klasse, Fernseher) bis zu 10 Uploads pro Minute, den ganzen Tag.
    @Volatile var screenOffAt = 0L
    private var sparAt = 0L
    private var sparVal = false
    private fun sparPause(): Boolean {
        if (mode != Mode.IDLE) return false
        val now = System.currentTimeMillis()
        if (now - sparAt < 5000) return sparVal
        sparAt = now
        sparVal = try {
            prefs.getBoolean("weck_spar", false) && screenOffAt > 0 && now - screenOffAt > 2 * 60_000L &&
                !(getSystemService(BATTERY_SERVICE) as android.os.BatteryManager).isCharging && !kopfhoerer()
        } catch (_: Exception) { false }
        return sparVal
    }

    /** Kopfhörer, die das Mikrofon nichts hören lässt? Bluetooth zählt nur mit Headset-Profil, sonst ist es meist ein Lautsprecher. */
    private fun amOhr(): Boolean = try {
        val t = (getSystemService(AUDIO_SERVICE) as android.media.AudioManager).getDevices(android.media.AudioManager.GET_DEVICES_OUTPUTS).map { it.type }
        android.media.AudioDeviceInfo.TYPE_WIRED_HEADSET in t || android.media.AudioDeviceInfo.TYPE_WIRED_HEADPHONES in t || android.media.AudioDeviceInfo.TYPE_USB_HEADSET in t ||
            (Build.VERSION.SDK_INT >= 31 && android.media.AudioDeviceInfo.TYPE_BLE_HEADSET in t) ||
            (android.media.AudioDeviceInfo.TYPE_BLUETOOTH_A2DP in t && android.media.AudioDeviceInfo.TYPE_BLUETOOTH_SCO in t)
    } catch (_: Exception) { false }

    private fun kopfhoerer(): Boolean = try {
        val am = getSystemService(AUDIO_SERVICE) as android.media.AudioManager
        val typen = mutableSetOf(android.media.AudioDeviceInfo.TYPE_WIRED_HEADSET, android.media.AudioDeviceInfo.TYPE_WIRED_HEADPHONES,
            android.media.AudioDeviceInfo.TYPE_BLUETOOTH_A2DP, android.media.AudioDeviceInfo.TYPE_BLUETOOTH_SCO, android.media.AudioDeviceInfo.TYPE_USB_HEADSET)
        if (Build.VERSION.SDK_INT >= 31) typen.add(android.media.AudioDeviceInfo.TYPE_BLE_HEADSET)
        am.getDevices(android.media.AudioManager.GET_DEVICES_OUTPUTS).any { it.type in typen }
    } catch (_: Exception) { false }

    private val cloudChecks = ArrayDeque<Long>()
    /** Wie viele Groq-Prüfungen ohne Treffer vom kleinen Modell noch drin sind (pro 10 Minuten). */
    private fun cloudBudget(now: Long): Boolean {
        while (cloudChecks.isNotEmpty() && now - cloudChecks.first() > 10 * 60_000L) cloudChecks.removeFirst()
        val an = try { (getSystemService(POWER_SERVICE) as android.os.PowerManager).isInteractive } catch (_: Exception) { true }
        return cloudChecks.size < (if (an) 5 else 1) && tagesBudget()
    }
    /** Dasselbe für „klingt entfernt nach Lumi“. Läuft Musik, passt fast jeder Song mal: dann noch sparsamer. Treffer zählen nicht. */
    private val vageChecks = java.util.concurrent.ConcurrentLinkedDeque<Long>()
    private fun vageBudget(now: Long): Boolean {
        while ((vageChecks.peekFirst() ?: now) < now - 10 * 60_000L) vageChecks.pollFirst()
        val musik = try { (getSystemService(AUDIO_SERVICE) as android.media.AudioManager).isMusicActive } catch (_: Exception) { false }
        val an = try { (getSystemService(POWER_SERVICE) as android.os.PowerManager).isInteractive } catch (_: Exception) { true }
        return vageChecks.size < (if (musik) 2 else if (an) 6 else 2) && tagesBudget()
    }
    /** Alles, was nur auf Verdacht zu Groq geht: höchstens 500 am Tag. Übersteht auch einen Neustart des Dienstes. */
    private fun tagesBudget(): Boolean { val t = java.time.LocalDate.now().toString()
        return Groq.nebenbei() && (prefs.getString("hoer_tag", "") != t || prefs.getInt("hoer_neben", 0) < 500) }
    private fun zaehle(feld: String) { val t = java.time.LocalDate.now().toString(); val neu = prefs.getString("hoer_tag", "") != t
        val e = prefs.edit().putString("hoer_tag", t); if (neu) { e.putInt("hoer_neben", 0); e.putInt("hoer_echt", 0) }
        e.putInt(feld, (if (neu) 0 else prefs.getInt(feld, 0)) + 1).apply() }
    private val fehlVorn = java.util.concurrent.ConcurrentLinkedDeque<Long>()
    @Volatile private var wakeSicher = false

    /** Mitschreiben ohne Internet, mit dem kleinen Modell im Handy. Ungenauer als Groq, aber besser als nichts. */
    private fun lokal(pcm: ByteArray): String = try {
        model?.let { m -> Recognizer(m, 16000f).use { r -> r.acceptWaveForm(pcm, pcm.size); JSONObject(r.finalResult).optString("text").trim() } } ?: ""
    } catch (_: Throwable) { "" }
    /** Nur den Anfang (höchstens 4 s): Hier geht es allein darum, ob der Name gefallen ist. Läuft in der Mikrofon-Schleife, muss schnell sein. */
    private fun kurz(pcm: ByteArray): String = lokal(if (pcm.size > 128_000) pcm.copyOf(128_000) else pcm)
    @Volatile private var speaking = false
    private var tts: TextToSpeech? = null
    private var ttsReady = false
    private var overlay: Overlay? = null
    private val brain by lazy { Brain(this) }
    private var model: Model? = null
    private var rec: Recognizer? = null

    // IDLE = wartet aufs Aktivierungswort, COMMAND = wartet auf Befehl (kurz), TALK = Gespräch ohne Aktivierungswort
    private enum class Mode { IDLE, COMMAND, TALK }
    @Volatile private var mode = Mode.IDLE
    @Volatile private var deadline = 0L
    @Volatile private var busy = false     // denkt gerade nach
    private var lastCloudCheck = 0L
    private val worker = java.util.concurrent.Executors.newSingleThreadExecutor()  // Sätze der Reihe nach
    private var words = listOf("lumi")
    private var level = 1

    /**
     * Mikrofon + Standort (Standort nur, wenn erlaubt: für Zuhause/weg, Losfahren, Ankunft). Nach einem Update im Hintergrund lässt
     * Android 14+ das Mikro nicht zu: dann erst mal nur mit Standort weiterlaufen (Erinnerungen, Briefings, PC-Verbindung),
     * das Mikro kommt dazu, sobald die App einmal offen ist.
     */
    private fun vordergrund() {
        if (Build.VERSION.SDK_INT < 29) { startForeground(1, notification()); return }
        val loc = checkSelfPermission(android.Manifest.permission.ACCESS_FINE_LOCATION) == android.content.pm.PackageManager.PERMISSION_GRANTED ||
            checkSelfPermission(android.Manifest.permission.ACCESS_COARSE_LOCATION) == android.content.pm.PackageManager.PERMISSION_GRANTED
        val mikro = ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE; val ort = ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION
        val arten = if (loc) listOf(mikro or ort, mikro, ort) else listOf(mikro)
        for ((n, art) in arten.withIndex()) try {
            ohneMikro = (art and mikro) == 0
            startForeground(1, notification(), art)
            return
        } catch (e: Exception) {
            Log.w(tag, "Vordergrund-Dienst Art $art geht nicht: $e")
            if (n == arten.lastIndex) throw e
        }
    }

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        Jahr.app = applicationContext
        Umzug.los(this)
        Geste.looksSetzen(getSharedPreferences("jarvis", MODE_PRIVATE).getString("lumi_looks", "") ?: "")
        try { Nvidia.init(this) } catch (_: Exception) {}
        val nm = getSystemService(NotificationManager::class.java)
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(NotificationChannel(CH, "Lumi hört zu", NotificationManager.IMPORTANCE_LOW).apply {
                setShowBadge(false); description = "Damit Lumi im Hintergrund auf ihr Aktivierungswort hören kann."
            })
        }
        micOff = !prefs.getBoolean("background", !Konto.parallel(this))   // Konto-App neben der normalen: Mikro erst mal aus (sonst antworten beide)
        reload()
        vordergrund()
        running = true
        Bus.emit("power", JSONObject().put("on", !quietNow()))
        tts = TextToSpeech(this) { st ->
            ttsReady = st == TextToSpeech.SUCCESS
            if (ttsReady) setupVoice()
        }
        overlay = Overlay(this, { main.post { endTalk() } }, { main.post { startTalk() } })   // × = beenden, Mikro = weiterreden
        overlay?.appVisible = appVisible
        Bus.add(appListener)
        VoskModel.ensure(this) { ok -> if (ok) loadModel() }
        try { PiperPhone.ensure(this); if (PiperPhone.active(this)) PiperPhone.warm(this) } catch (_: Throwable) {}
        alive = true
        Thread({ audioLoop() }, "jarvis-audio").start()
        Thread({ Link.listenPc(this, { alive }) { m -> onPcTask(m) } }, "jarvis-pc").start()
        // dem PC einmal den aktuellen Stand melden (Seite "Steuern" am PC zeigt ihn dann sofort)
        Thread({ try { Thread.sleep(8000); if (alive && Link.paired(this)) Link.replyPc(this, "", true, "", PhoneCtl.status(this)) } catch (_: Exception) {} }, "jarvis-hallo").start()
        main.post(syncTask)
        main.postDelayed(alltagTask, 20_000)
        startLocation()
        try {
            registerReceiver(unlockReceiver, android.content.IntentFilter(Intent.ACTION_USER_PRESENT).apply { addAction(Intent.ACTION_SCREEN_OFF); addAction(Intent.ACTION_SCREEN_ON) })
        } catch (_: Exception) {}
    }

    // --- Runde 3: Alltag (Zuhause/weg, Losfahren, Ankunft, Briefings, Wochenrückblick) ----------------------
    private val alltagTask = object : Runnable {
        override fun run() {
            if (!alive) return
            Thread({ try { Alltag.tick(this@JarvisService) { t -> announce(t) }; if (Alltag.wantFine != locFine || (Alltag.atHomeWifi && !Alltag.wantFine) != locSlow) main.post { startLocation() } } catch (e: Exception) { Log.w(tag, "alltag: $e") } }, "jarvis-alltag").start()
            main.postDelayed(this, 60_000L)
        }
    }

    private val unlockReceiver = object : android.content.BroadcastReceiver() {
        override fun onReceive(c: Context, i: Intent) {
            if (i.action == Intent.ACTION_SCREEN_OFF) screenOffAt = System.currentTimeMillis()
            if (i.action == Intent.ACTION_SCREEN_ON || i.action == Intent.ACTION_USER_PRESENT) { screenOffAt = 0L; sparAt = 0L }
            if (i.action == Intent.ACTION_SCREEN_OFF) { Thread { try { Sleep.screenOff(this@JarvisService); Melden.screenOff(this@JarvisService) } catch (_: Exception) {}
                try { Updater.screenOff(this@JarvisService) } catch (_: Exception) {} }.start(); return }
            if (i.action == Intent.ACTION_SCREEN_ON) { Thread { try { Sleep.screenOn(this@JarvisService) } catch (_: Exception) {} }.start(); return }
            Thread { try { Sleep.unlock(this@JarvisService); Melden.unlocked(this@JarvisService) } catch (_: Exception) {} }.start()
            try { Zettel.entsperrt(this@JarvisService) } catch (_: Exception) {}
            Alltag.onUnlock(this@JarvisService) { t -> announce(t) }
        }
    }

    private val locListener = android.location.LocationListener { l -> Alltag.onFix(l); Ankunft.onFix(this@JarvisService, l); try { Alltag.checkSchoolAuto(this@JarvisService) } catch (_: Exception) {} }
    @Volatile private var locFine = false
    @Volatile private var locSlow = false

    @SuppressLint("MissingPermission")
    private fun startLocation() {
        val ok = checkSelfPermission(android.Manifest.permission.ACCESS_FINE_LOCATION) == android.content.pm.PackageManager.PERMISSION_GRANTED ||
            checkSelfPermission(android.Manifest.permission.ACCESS_COARSE_LOCATION) == android.content.pm.PackageManager.PERMISSION_GRANTED
        if (!ok) return
        try {
            val lm = getSystemService(Context.LOCATION_SERVICE) as android.location.LocationManager
            lm.removeUpdates(locListener)
            val prov = if (Build.VERSION.SDK_INT >= 31 && lm.hasProvider(android.location.LocationManager.FUSED_PROVIDER))
                android.location.LocationManager.FUSED_PROVIDER else android.location.LocationManager.NETWORK_PROVIDER
            locFine = Alltag.wantFine
            locSlow = Alltag.atHomeWifi && !locFine
            if (locFine && Build.VERSION.SDK_INT >= 31)   // Gassi unterwegs: GPS-genau, alle 20 s
                lm.requestLocationUpdates(prov, android.location.LocationRequest.Builder(20_000L).setQuality(android.location.LocationRequest.QUALITY_HIGH_ACCURACY)
                    .setMinUpdateIntervalMillis(10_000L).build(), mainExecutor, locListener)
            else if (locFine && lm.isProviderEnabled(android.location.LocationManager.GPS_PROVIDER))
                lm.requestLocationUpdates(android.location.LocationManager.GPS_PROVIDER, 20_000L, 0f, locListener, Looper.getMainLooper())
            else lm.requestLocationUpdates(prov, if (locSlow) 5 * 60_000L else 60_000L, 0f, locListener, Looper.getMainLooper())   // zuhause (Heim-WLAN): alle 5 Min. reicht
            listOf(android.location.LocationManager.NETWORK_PROVIDER, android.location.LocationManager.GPS_PROVIDER)
                .mapNotNull { try { lm.getLastKnownLocation(it) } catch (_: Exception) { null } }.maxByOrNull { it.time }?.let { Alltag.onFix(it); try { Alltag.checkSchoolAuto(this@JarvisService) } catch (_: Exception) {} }
        } catch (e: Exception) { Log.w(tag, "standort: $e") }
    }

    /** Von sich aus etwas sagen (Losfahren, Briefing, Ortserinnerung): Karte + Stimme, danach kurz zuhören. */
    private fun announce(text: String) = main.post {
        Thread { try { Feed.log(this, "vonsich", "Lumi", text) } catch (_: Exception) {} }.start()   // alles, was er von sich aus sagt, steht auch in den Mitteilungen
        // Am Handy laut nur zuhause oder mit Kopfhörern; "Nicht stören" = nur Nachricht; in der Schulstunde: bis zur Pause aufheben
        if (quietNow()) { Thread { Melden.note(this, "Lumi", text) }.start(); return@post }   // Mikro aus / Schulmodus: nur als Nachricht (Uhr)
        when (try { Melden.route(this) } catch (_: Exception) { "speak" }) {
            "hold" -> { Thread { Melden.deliver(this, "Lumi", text) }.start(); return@post }
            "note" -> { Thread { Melden.note(this, "Lumi", text) }.start(); overlay?.card(JSONObject().put("kind", "text").put("text", text)); return@post }
        }
        if (!alive || speaking || busy) { overlay?.card(JSONObject().put("kind", "text").put("text", text)); return@post }
        overlay?.card(JSONObject().put("kind", "text").put("text", text))
        speak(text) {
            if (mode != Mode.TALK) { mode = Mode.COMMAND; deadline = System.currentTimeMillis() + 6000 }
            setState("listening")
        }
    }

    // Gedächtnis vom PC holen: beim Start und dann alle 15 Minuten
    private val syncTask = object : Runnable {
        override fun run() {
            if (!alive) return
            syncNow()
            main.postDelayed(this, 15 * 60_000L)
        }
    }

    private fun syncNow() {
        if (!Link.paired(this)) return
        Thread({
            try { if (Link.pull(this)) Bus.emit("synced", JSONObject().put("text", "Gedächtnis vom PC übernommen.")) }
            catch (e: Exception) { Log.w(tag, "sync: $e") }
        }, "jarvis-sync").start()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (ohneMikro) try { vordergrund() } catch (_: Exception) {}   // App ist wieder offen: Mikro zurückholen
        when (intent?.action) {
            ACTION_TALK -> startTalk()
            ACTION_STOP -> {   // Schalter aus (auch in der Mitteilung): Mikro + Stimme aus, er läuft aber weiter und meldet sich per Nachricht
                prefs.edit().putBoolean("background", false).apply()
                micOff = true
                endTalk(); Bus.emit("power", JSONObject().put("on", false)); refreshNote()
            }
            ACTION_MIC_ON -> {
                prefs.edit().putBoolean("background", true).apply()
                micOff = false
                Bus.emit("power", JSONObject().put("on", !quietNow())); refreshNote()
            }
            ACTION_PAUSE -> { paused = true; endTalk() }
            ACTION_RESUME -> paused = false
            ACTION_RELOAD -> { silentAt = 0L; reload(); setupVoice(); syncNow(); startLocation(); if (quietNow()) endTalk(); Bus.emit("power", JSONObject().put("on", !quietNow())); refreshNote() }
            ACTION_SAY -> intent.getStringExtra("text")?.takeIf { it.isNotBlank() }?.let { announce(it) }
        }
        return START_STICKY
    }

    override fun onDestroy() {
        alive = false
        running = false
        main.removeCallbacks(syncTask)
        main.removeCallbacks(alltagTask)
        try { unregisterReceiver(unlockReceiver) } catch (_: Exception) {}
        try { (getSystemService(Context.LOCATION_SERVICE) as android.location.LocationManager).removeUpdates(locListener) } catch (_: Exception) {}
        Butler.stop(this)
        endVolume()
        musikWeiter()
        overlay?.destroy()
        Bus.remove(appListener)
        try { tts?.shutdown() } catch (_: Exception) {}
        try { rec?.close(); model?.close() } catch (_: Exception) {}
        Bus.state("ended")
        super.onDestroy()
    }

    private fun reload() {
        main.post { Butler.start(this) }   // Anruf-Butler (braucht die Telefon-Rechte)
        words = Wake.words(this)
        level = Wake.level(this)
        val nm = getSystemService(NotificationManager::class.java)
        if (running) nm.notify(1, notification())
    }

    fun refreshNote() { try { if (running) getSystemService(NotificationManager::class.java).notify(1, notification()) } catch (_: Exception) {} }

    private fun notification(): Notification {
        val open = PendingIntent.getActivity(this, 0, Intent(this, MainActivity::class.java),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        val stop = PendingIntent.getService(this, 1, Intent(this, JarvisService::class.java).setAction(ACTION_STOP),
            PendingIntent.FLAG_IMMUTABLE)
        val b = if (Build.VERSION.SDK_INT >= 26) Notification.Builder(this, CH) else @Suppress("DEPRECATION") Notification.Builder(this)
        if (quietNow()) {
            val on = PendingIntent.getService(this, 2, Intent(this, JarvisService::class.java).setAction(ACTION_MIC_ON), PendingIntent.FLAG_IMMUTABLE)
            val sch = Modes.silent(this)
            b.setSmallIcon(android.R.drawable.ic_lock_silent_mode)
                .setContentTitle(if (sch) "Lumi ist im Schulmodus" else "Lumi hört nicht zu")
                .setContentText("Mikro und Stimme aus – Meldungen kommen als Nachricht.")
                .setContentIntent(open).setOngoing(true)
            if (!sch) b.addAction(Notification.Action.Builder(null, "Zuhören an", on).build())
            return b.build()
        }
        if (ohneMikro) return b.setSmallIcon(android.R.drawable.ic_btn_speak_now).setContentTitle("Lumi läuft")
            .setContentText("Sobald du die App öffnest, höre ich wieder zu.").setContentIntent(open).setOngoing(true).build()
        return b.setSmallIcon(android.R.drawable.ic_btn_speak_now)
            .setContentTitle("Lumi hört zu")
            .setContentText("Sag „${words.first().replaceFirstChar { it.uppercase() }}“ – ich bin da.")
            .setContentIntent(open)
            .addAction(Notification.Action.Builder(null, "Ausschalten", stop).build())
            .setOngoing(true)
            .build()
    }

    // --- Stimme ---------------------------------------------------------------------------------
    private fun setupVoice() {
        val t = tts ?: return
        if (!ttsReady) return
        t.language = Locale.GERMANY
        val voices = try { t.voices?.filter { it.locale.language == "de" } ?: emptyList() } catch (_: Exception) { emptyList() }
        val wanted = prefs.getString("tts_voice", "") ?: ""
        val chosen = voices.firstOrNull { it.name == wanted }
            ?: voices.firstOrNull { !it.isNetworkConnectionRequired && it.name.contains("male", true) && !it.name.contains("female", true) }
            ?: voices.firstOrNull { it.name.contains("deb") || it.name.contains("deg") }
        chosen?.let { t.voice = it }
        t.setSpeechRate(prefs.getFloat("tts_rate", 1.05f))
        t.setPitch(0.9f)
        val list = JSONObject().put("list", JSONArray(voices.map { it.name }.sorted())).put("current", t.voice?.name ?: "")
        prefs.edit().putString("tts_voices", list.toString()).apply()
    }

    // --- Lautstärke: von Haus aus spricht sie genau so laut, wie die Musik gerade steht – dann wird an der Lautstärke
    // gar nichts verstellt. Wer eine eigene will ("eigene"), bekommt sie nur für die Dauer des Sprechens; die Tasten
    // währenddessen ändern dann genau diese.
    private var savedVol = -1
    private var setVol = -1
    private var focus: android.media.AudioFocusRequest? = null

    private fun beginVolume() {
        val am = getSystemService(AUDIO_SERVICE) as android.media.AudioManager
        if (gespraech == null && focus == null) try { focus = fokus().also { am.requestAudioFocus(it) } } catch (_: Exception) {}   // im Gespräch hält musikAnhalten() ihn schon
        if (savedVol >= 0) return
        val s = android.media.AudioManager.STREAM_MUSIC
        val max = am.getStreamMaxVolume(s); val jetzt = am.getStreamVolume(s)
        val ziel = Lautstaerke.ziel(this, jetzt, max)
        if (ziel == jetzt) return
        savedVol = jetzt; setVol = ziel
        try { am.setStreamVolume(s, setVol, 0) } catch (_: Exception) {}
    }

    private fun endVolume() {
        val am = getSystemService(AUDIO_SERVICE) as android.media.AudioManager
        val s = android.media.AudioManager.STREAM_MUSIC
        if (savedVol >= 0) {
            val now = am.getStreamVolume(s)
            if (Lautstaerke.wieMusik(this)) {   // war fast stumm: zurück, außer du hast selbst gedrückt
                if (now == setVol) try { am.setStreamVolume(s, savedVol, 0) } catch (_: Exception) {}
            } else {
                if (now != setVol) prefs.edit().putInt("jarvis_volume", (now * 100 / maxOf(1, am.getStreamMaxVolume(s))).coerceIn(10, 100)).apply()
                try { am.setStreamVolume(s, savedVol, 0) } catch (_: Exception) {}
            }
        }
        focus?.let { try { am.abandonAudioFocusRequest(it) } catch (_: Exception) {} }
        focus = null; savedVol = -1; setVol = -1
    }

    // --- Musik zurücknehmen, solange wir reden -------------------------------------------------------
    // Weckwort gehört -> Audio-Fokus "kurzzeitig" anfordern. Mit MAY_DUCK dreht Android die Musik von selbst leiser
    // (wie bei einer Navi-Ansage), ohne pausiert sie. Geben wir den Fokus her, ist alles wie vorher – wir müssen
    // nichts starten und brauchen keinen Zugriff auf die andere App.
    @Volatile private var gespraech: android.media.AudioFocusRequest? = null

    private fun fokus(): android.media.AudioFocusRequest {
        val art = Lautstaerke.musik(this)
        val pause = art == "pause" || (art == "leiser" && !amOhr())   // aus dem Lautsprecher würde das Mikro die Musik mithören
        return android.media.AudioFocusRequest.Builder(if (pause) android.media.AudioManager.AUDIOFOCUS_GAIN_TRANSIENT
                else android.media.AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK)
            .setAudioAttributes(android.media.AudioAttributes.Builder()
                .setUsage(android.media.AudioAttributes.USAGE_ASSISTANT)
                .setContentType(android.media.AudioAttributes.CONTENT_TYPE_SPEECH).build())
            .build()
    }

    private fun musikAnhalten() {
        if (gespraech != null) return
        if (Lautstaerke.musik(this) == "aus") return
        val am = getSystemService(AUDIO_SERVICE) as android.media.AudioManager
        try { gespraech = fokus().also { am.requestAudioFocus(it) } } catch (_: Exception) {}
    }

    private fun musikWeiter() {
        val f = gespraech ?: return
        gespraech = null
        val am = getSystemService(AUDIO_SERVICE) as android.media.AudioManager
        try { am.abandonAudioFocusRequest(f) } catch (_: Exception) {}
    }

    private fun speak(text: String, then: () -> Unit) {
        val t = tts
        Bus.emit("agent", JSONObject().put("text", text))
        // Gleiche Stimme wie am PC (Piper), wenn gewählt und geladen
        if (PiperPhone.active(this)) {
            beginVolume(); speaking = true; setState("speaking")
            val ok = try { PiperPhone.speak(this, text, prefs.getFloat("tts_rate", 1.05f)) {
                main.postDelayed({ speaking = false; endVolume(); rec?.reset(); then() }, 250) } } catch (_: Throwable) { false }
            if (ok) return
            speaking = false; endVolume()
        }
        if (t == null || !ttsReady) { then(); return }
        beginVolume()
        speaking = true
        setState("speaking")
        val id = "j" + System.nanoTime()
        t.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
            override fun onStart(utteranceId: String?) {}
            override fun onDone(utteranceId: String?) { if (utteranceId == id) done() }
            @Deprecated("Deprecated in Java")
            override fun onError(utteranceId: String?) { if (utteranceId == id) done() }
            override fun onStop(utteranceId: String?, interrupted: Boolean) { if (utteranceId == id) done() }
            private fun done() {
                main.postDelayed({ speaking = false; endVolume(); rec?.reset(); then() }, 250) // kurz warten: Nachhall nicht mithören
            }
        })
        t.speak(try { Sprechen.sprechbar(text) } catch (_: Throwable) { text }, TextToSpeech.QUEUE_FLUSH, null, id)
    }

    // --- Ist die Jarvis-App gerade vorne? Dann kein Leuchtrand (die App zeigt selbst, was passiert) ---------
    private val appListener: (String, JSONObject) -> Unit = { type, data ->
        if (type == "app_visible") main.post {
            val o = overlay ?: return@post
            val st = Bus.lastState
            o.changeAppVisible(data.optBoolean("on"))
            if (!o.appVisible && st != "ended" && st != "idle") o.applyState(st)
        }
    }

    // --- Zustände -----------------------------------------------------------------------------------
    private fun setState(st: String) {
        Bus.state(st)
        main.post {
            val o = overlay ?: return@post
            o.applyState(st)
        }
    }

    private fun startTalk() {
        paused = false
        mode = Mode.TALK
        imGespraech = true
        deadline = System.currentTimeMillis() + 45_000
        setState("listening")
        buzz()
        musikAnhalten()
    }

    private fun endTalk() {
        tourId++; globusZu()
        mode = Mode.IDLE
        imGespraech = false
        try { tts?.stop() } catch (_: Exception) {}
        try { PiperPhone.stop() } catch (_: Throwable) {}
        speaking = false
        main.post { endVolume(); musikWeiter() }
        setState("ended")
    }

    private fun onOrbTap() {
        tourId++; globusZu()
        if (speaking) { tts?.stop(); try { PiperPhone.stop() } catch (_: Throwable) {}; speaking = false; setState("listening"); deadline = System.currentTimeMillis() + 8000 }
        else endTalk()
    }

    /** Weckwort bei gesperrtem Handy: Bildschirm an und Jarvis über dem Sperrbildschirm zeigen (ohne zu entsperren). */
    @Suppress("DEPRECATION")
    private fun wakeScreen() {
        try {
            val pm = getSystemService(POWER_SERVICE) as android.os.PowerManager
            val km = getSystemService(KEYGUARD_SERVICE) as android.app.KeyguardManager
            if (pm.isInteractive && !km.isKeyguardLocked) return
            pm.newWakeLock(android.os.PowerManager.SCREEN_BRIGHT_WAKE_LOCK or android.os.PowerManager.ACQUIRE_CAUSES_WAKEUP or
                android.os.PowerManager.ON_AFTER_RELEASE, "jarvis:weckwort").acquire(15_000)
            startActivity(Intent(this, MainActivity::class.java).putExtra("wake", true)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_REORDER_TO_FRONT))
        } catch (e: Exception) { Log.w(tag, "Bildschirm: $e") }
    }

    private fun buzz() {
        try {
            val v = getSystemService(Vibrator::class.java)
            if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createOneShot(35, 120))
        } catch (_: Exception) {}
    }

    // --- Vosk ---------------------------------------------------------------------------------------
    private fun loadModel() {
        try {
            val m = Model(VoskModel.dir(this).absolutePath)
            model = m
            rec = Recognizer(m, 16000f)
            Log.i(tag, "Vosk bereit")
        } catch (e: Exception) {
            Log.w(tag, "Vosk: $e")
        }
    }

    /** Hört Vosk im laufenden Satz etwas, das wie das Aktivierungswort klingt? (großzügig, Groq prüft genau nach) */
    private fun voskHeardWake(json: String, key: String): Boolean {
        val t = try { JSONObject(json).optString(key) } catch (_: Exception) { "" }
        if (t.isBlank()) return false
        val treffer = Wake.vielleicht(t, words)
        if (treffer && !wakeSicher && Wake.sicher(t, words)) wakeSicher = true
        if (key == "text" || treffer) Hoeren.notiz("vosk", "„$t“" + if (treffer) " -> passt zum Weckwort" else "")
        return treffer
    }

    // --- Mikrofon-Schleife ---------------------------------------------------------------------------
    @SuppressLint("MissingPermission")
    private fun audioLoop() {
        val rate = 16000
        val minBuf = AudioRecord.getMinBufferSize(rate, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT)
        val ar = try {
            // VOICE_RECOGNITION: teilt sich das Mikrofon mit anderen Apps (WhatsApp-Sprachnachricht, Anrufe gehen vor)
            AudioRecord(MediaRecorder.AudioSource.VOICE_RECOGNITION, rate, AudioFormat.CHANNEL_IN_MONO,
                AudioFormat.ENCODING_PCM_16BIT, maxOf(minBuf, 96_000))   // 3 s Reserve, damit beim Nachprüfen kein Ton verloren geht
        } catch (e: Exception) {
            Bus.emit("error", JSONObject().put("text", "Mikrofon nicht verfügbar: ${e.message}")); stopSelf(); return
        }
        try { if (NoiseSuppressor.isAvailable()) NoiseSuppressor.create(ar.audioSessionId)?.enabled = true } catch (_: Exception) {}
        ar.startRecording()
        Hoeren.mikro = if (ar.recordingState == AudioRecord.RECORDSTATE_RECORDING) "läuft" else "startet nicht"
        Hoeren.notiz("mikro", "Aufnahme " + Hoeren.mikro)
        val chunk = ByteArray(3200) // 100 ms
        val pre = ArrayDeque<ByteArray>()
        var utt: ByteArrayOutputStream? = null
        var quiet = 0
        var loud = 0
        var floor = 300.0
        var wakeSeen = false; var wakeAb = -1   // wo im Satz der Name etwa fiel
        var micPaused = false
        val longQuiet = (getSharedPreferences("jarvis", MODE_PRIVATE).getFloat("pause_lang", 1.8f) * 10).toInt().coerceIn(10, 40)
        val vpre = ArrayDeque<ByteArray>(); var vHang = 0; var vOpen = false
        while (alive) {
            if (paused || ohneMikro || ((quietNow() || nightNow() || sparPause()) && mode == Mode.IDLE)) {   // Mikro aus / nachts / Akku sparen: nur hören, wenn du selbst ein Gespräch startest
                if (!micPaused) { try { ar.stop() } catch (_: Exception) {}; micPaused = true
                    Hoeren.mikro = if (paused) "Schalter aus" else if (ohneMikro) "nach dem Update: App einmal öffnen" else if (sparVal) "Akku sparen (Bildschirm aus)" else "Ruhezeit oder Nacht"
                    Hoeren.notiz("mikro", "Aufnahme angehalten: " + Hoeren.mikro) }
                Thread.sleep(if (paused) 200 else 1000); continue
            } else if (micPaused) { ar.startRecording(); micPaused = false
                Hoeren.mikro = "läuft"; Hoeren.notiz("mikro", "Aufnahme wieder an") }
            val n = ar.read(chunk, 0, chunk.size)
            if (n <= 0) continue
            val buf = chunk.copyOf(n)
            if (mode != Mode.IDLE && System.currentTimeMillis() > deadline && !busy && !speaking && utt == null) {
                mode = Mode.IDLE; imGespraech = false; setState("ended"); main.post { musikWeiter() }
            }
            if (speaking) { pre.clear(); utt = null; continue }   // nicht sich selbst zuhören

            val rms = rms(buf)
            // Akku: Die Weckwort-Erkennung rechnet nur, wenn es laut genug ist (jemand spricht) – bei Stille schläft sie.
            // Beim Aufwachen bekommt sie die letzte halbe Sekunde nachgereicht, damit der Anfang vom Wort nicht fehlt.
            vpre.addLast(buf); if (vpre.size > 6) vpre.removeFirst()
            val voiceLike = rms > maxOf(floor * 1.8, 220.0)
            if (voiceLike) vHang = 15 else if (vHang > 0) vHang--
            if (mode == Mode.IDLE && rec != null) {
                val r = rec!!
                if (vHang > 0) {
                    val feed = if (!vOpen) vpre.toList() else listOf(buf)
                    vOpen = true
                    for (fb in feed) {
                        if (r.acceptWaveForm(fb, fb.size)) { if (voskHeardWake(r.result, "text")) wakeSeen = true }
                        else if (voskHeardWake(r.partialResult, "partial")) wakeSeen = true
                    }
                } else if (vOpen) { vOpen = false; try { r.reset() } catch (_: Exception) {} }
            }
            val thr = maxOf(floor * 2.8, 280.0)
            Hoeren.werte(rms, floor, thr)
            if (utt == null) {
                pre.addLast(buf); if (pre.size > 8) pre.removeFirst()   // 800 ms Vorlauf: sonst fehlt der Satzanfang
                if (rms > thr) {
                    loud++
                    if (loud >= 2) {   // 200 ms Stimme -> Satz beginnt
                        utt = ByteArrayOutputStream().also { o -> pre.forEach { o.write(it) } }
                        quiet = 0
                        if (mode != Mode.IDLE) Bus.emit("level", JSONObject().put("kind", "mic").put("value", 0.6))
                    }
                } else {
                    loud = 0
                    floor = floor * 0.97 + rms * 0.03
                }
                continue
            }
            utt.write(buf)
            if (wakeSeen && wakeAb < 0) wakeAb = maxOf(0, utt.size() - 32000 * 3)   // der Name liegt in den letzten drei Sekunden
            if (mode != Mode.IDLE) Bus.emit("level", JSONObject().put("kind", "mic").put("value", (rms / 4000).coerceIn(0.0, 1.0)))
            quiet = if (rms > thr * 0.7) 0 else quiet + 1
            // Nach dem Aktivierungswort (oder im Gespräch) darfst du zwischendurch nachdenken: längere Pause, bis 55 s am Stück
            val lang = wakeSeen || mode != Mode.IDLE
            val tooLong = utt.size() > 16000 * 2 * (if (mode == Mode.IDLE && wakeSeen && !wakeSicher) 20 else if (lang) 55 else 14)
            if (quiet >= (if (lang) longQuiet else 8) || tooLong) {     // 0,8 s (bzw. Nachdenkpause) -> Satz zu Ende
                // Bei „vielleicht Lumi“ nur ab dem Namen und höchstens 15 s prüfen: sonst geht bei Musik jedes Mal ein halbes Lied zu Groq
                val pcm = utt.toByteArray().let { a -> if (mode == Mode.IDLE && wakeSeen && !wakeSicher && wakeAb >= 0) { val ab = wakeAb and 1.inv(); a.copyOfRange(ab, minOf(a.size, ab + 32000 * 15)) } else a }
                val sicher = wakeSicher; wakeSicher = false; wakeAb = -1
                utt = null; loud = 0; pre.clear()
                val seconds = pcm.size / 32000.0
                val gotWake = wakeSeen
                wakeSeen = false
                Hoeren.notiz("satz", "%.1f s aufgenommen, Weckwort vom kleinen Modell: %s"
                    .format(seconds, if (gotWake) "ja" else "nein"))
                if (seconds < 0.35) { Hoeren.notiz("satz", "zu kurz, verworfen"); continue }
                onUtterance(pcm, seconds, gotWake, sicher)
            }
        }
        try { ar.stop(); ar.release() } catch (_: Exception) {}
    }

    private fun rms(b: ByteArray): Double {
        var s = 0.0; var i = 0; var c = 0
        while (i + 1 < b.size) {
            val v = ((b[i + 1].toInt() shl 8) or (b[i].toInt() and 0xff)).toShort().toDouble()
            s += v * v; i += 4; c++
        }
        return if (c > 0) sqrt(s / c) else 0.0
    }

    /** Ehrlich sagen, woran es lag. Früher hieß jeder Fehler „nicht ins Internet“, auch wenn nur das Groq-Limit voll war. */
    private fun warumNicht(e: Exception): String {
        val netz = try { val cm = getSystemService(android.net.ConnectivityManager::class.java)
            cm.getNetworkCapabilities(cm.activeNetwork)?.hasCapability(android.net.NetworkCapabilities.NET_CAPABILITY_VALIDATED) == true } catch (_: Exception) { true }
        return when {
            e is Groq.Limit -> "Das habe ich nicht verstanden. Die genaue Spracherkennung macht gerade Pause, ich höre nur mit der kleinen im Handy. Sag es noch mal deutlicher oder schreib mir."
            !netz -> "Ich komme gerade nicht ins Internet."
            else -> "Die Spracherkennung antwortet gerade nicht. Versuch es gleich noch mal oder schreib mir."
        }
    }
    private var lastNeedKey = 0L
    private fun onUtterance(pcm: ByteArray, seconds: Double, gehoert: Boolean, sicher: Boolean) {
        val key = prefs.getString("groq_key", "") ?: ""
        val now = System.currentTimeMillis()
        if (key.isBlank()) {   // ohne Schlüssel höchstens alle 30 Minuten fragen, nicht bei jedem Geräusch
            Hoeren.notiz("stop", "kein Groq-Schlüssel eingetragen")
            if (now - lastNeedKey > 30 * 60_000L) { lastNeedKey = now; Bus.emit("needkey") }
            return
        }
        if (mode == Mode.IDLE && Melden.sleeping(this)) {
            Hoeren.notiz("stop", "sie schläft gerade (Nachtruhe) – reagiert absichtlich nicht")
            return
        }
        val vage = mode == Mode.IDLE && gehoert && !sicher
        // „Klingt nach Lumi“ prüft erst das Handy selbst. Fängt der Satz so an, geht er zu Groq. Sonst nur, solange das Budget reicht.
        while ((fehlVorn.peekFirst() ?: now) < now - 10 * 60_000L) fehlVorn.pollFirst()
        val vorn = vage && fehlVorn.size < 4 && Wake.ohneGroq(kurz(pcm), words) != null
        val voskWake = gehoert && (sicher || mode != Mode.IDLE || vorn || vageBudget(now))
        val nebenbei = mode == Mode.IDLE && !sicher && !vorn
        if (vage && !vorn && voskWake) vageChecks.addLast(now)
        if (mode == Mode.IDLE) {
            // Ohne Vosk-Treffer nur im "genauen Modus" (oder solange das Modell noch lädt) kurze Sätze prüfen lassen
            val cloud = prefs.getBoolean("wake_cloud", false) || rec == null
            // Zweite Chance, auch im sparsamen Modus: Das Vosk-Modell ist klein und kennt "Lumi"
            // vielleicht gar nicht – dann kann es das Wort NIE ausgeben, und das Weckwort wäre tot,
            // egal wie gut der Vergleich dahinter ist. Darum darf bei einer kurzen Äußerung (und ein
            // Weckwort ist kurz) alle 6 Sekunden trotzdem Groq nachsehen. Kostet wenig und macht den
            // Namen unabhängig vom Wortschatz des kleinen Modells.
            val budget = voskWake || cloudBudget(now)
            val kurzeChance = seconds < 2.5 && now - lastCloudCheck > 6000 && budget
            if (!voskWake && !kurzeChance && !(cloud && seconds < 6 && now - lastCloudCheck > 2500 && budget)) {
                Hoeren.notiz("stop", if (!budget) "nicht an Groq geschickt (Akku: Budget für Prüfungen ohne Treffer erschöpft)"
                                     else "nicht an Groq geschickt (kein Treffer vom kleinen Modell, zweite Chance noch gesperrt)")
                return
            }
            if (!voskWake) cloudChecks.addLast(now)
            lastCloudCheck = now
        }
        zaehle(if (nebenbei) "hoer_neben" else "hoer_echt")
        busy = true
        worker.execute {
            try {
                // Hinweis = nur die Weckwörter. Ein Beispielsatz als Hinweis wird von Whisper bei
                // undeutlichen Aufnahmen wortwörtlich zurückgegeben und landet dann als "Befehl" bei uns.
                // Kurze Namen nicht als Hinweis mitgeben: Whisper würde sie sonst auch aus Rauschen heraushören.
                val text = try { Groq.transcribe(key, pcm, words.filter { it.length > 5 || mode != Mode.IDLE }.joinToString(", "), nebenbei) }
                           catch (e: Groq.KeyError) { throw e }
                           catch (e: Exception) {   // Limit voll oder kein Netz: mit dem kleinen Modell im Handy weiterhören
                               Hoeren.notiz("stop", "Spracherkennung: ${e.message} – höre ohne Groq")
                               val t = lokal(pcm)
                               if (mode == Mode.IDLE) { val c = Wake.ohneGroq(t, words) ?: return@execute; "Lumi $c".trim() } else {
                                   // Nichts verstanden und nur kurz: war ein Geräusch. Früher kam dann mitten im Gespräch die Ansage vom vollen Limit.
                                   if (t.isBlank() && e is Groq.Limit && seconds < 2.5) return@execute
                                   t.ifBlank { throw e } }
                           }
                Log.i(tag, "gehört: $text")
                if (text.isBlank()) return@execute
                if (mode == Mode.IDLE) {
                    val am = getSystemService(AUDIO_SERVICE) as android.media.AudioManager
                    val strict = if (am.isMusicActive) 0 else level   // läuft ein Video/Musik: nur ganz genaues "Jarvis"
                    val cmd = Wake.commandAfter(text, words, strict)
                    if (cmd == null) {
                        if (vorn) fehlVorn.addLast(now)   // war doch nicht der Name (Lied, Fernseher): nach vier Mal wieder nur mit Budget
                        Hoeren.notiz("stop", "„$text“ passt nicht zu ${words.joinToString("/")} (Genauigkeit $strict)")
                        return@execute
                    }
                    if (vage && !vorn) vageChecks.pollLast()
                    Hoeren.notiz("wach", "erkannt! Befehl danach: " + if (cmd.isBlank()) "(noch keiner)" else cmd)
                    buzz()
                    musikAnhalten()
                    main.post { wakeScreen() }
                    Bus.emit("user", JSONObject().put("text", text))
                    if (cmd.isBlank()) {   // nur das Aktivierungswort: auf den Befehl warten
                        mode = Mode.COMMAND
                        imGespraech = true
                        deadline = System.currentTimeMillis() + 7000
                        setState("listening")
                        return@execute
                    }
                    answer(key, cmd)
                } else {
                    Bus.emit("user", JSONObject().put("text", text))
                    val cmd = Wake.commandAfter(text, words, level)?.takeIf { it.isNotBlank() } ?: text
                    if (Regex("^(tschüss|danke|das war'?s|stopp|ende|gespräch beenden|nichts)\\b", RegexOption.IGNORE_CASE)
                            .containsMatchIn(cmd.trim()) && cmd.split(" ").size <= 4) {
                        main.post { speak(if (cmd.lowercase().startsWith("danke")) "Gern." else "Bis später.") { endTalk() } }
                        return@execute
                    }
                    answer(key, cmd)
                }
            } catch (e: Groq.KeyError) {
                Bus.emit("error", JSONObject().put("text", e.message)); Bus.emit("needkey")
            } catch (e: Exception) {
                Log.w(tag, "utterance: $e")
                if (mode != Mode.IDLE) main.post { speak(warumNicht(e)) { endTalk() } }
            } finally {
                busy = false
            }
        }
    }

    // --- Aufträge vom PC-Jarvis: "ruf Mama an", "trag … ein", "schick mir das Lied aufs Handy" ----------------
    private val pcBrain by lazy { Brain(this) }   // eigener, damit es nicht mit dem Zuhören hier kollidiert

    private fun onPcTask(m: JSONObject) {
        val id = m.optString("id")
        when (m.optString("kind")) {
            "feed" -> worker.execute {   // PC-HUD: Mitteilungen (Briefings) zeigen
                val ls = Feed.list(this); val list = org.json.JSONArray(); val items = JSONObject()
                for (i in 0 until minOf(ls.length(), 25)) {
                    val e = ls.optJSONObject(i) ?: continue
                    list.put(e)
                    if (items.length() < 8 && e.optString("kind") in setOf("morgen", "abend", "woche", "vorschau", "bilanz", "fahrt", "heimweg"))
                        Feed.get(this, e.optString("id"))?.let { items.put(e.optString("id"), it) }
                }
                Link.replyPc(this, id, true, "", extra = JSONObject().put("list", list).put("items", items))
            }
            "intro" -> worker.execute { Link.replyPc(this, id, true, "", extra = JSONObject().put("intro", Intro.conf(this))) }   // PC übernimmt denselben Intro-Song
            "feed_now" -> worker.execute {
                val r = try { when (m.optString("what")) { "woche" -> Alltag.weekAhead(this); "rueckblick" -> Alltag.weekBack(this)
                    "morgen" -> Alltag.eveningBrief(this); else -> Alltag.dayBrief(this, 0) } } catch (_: Exception) { null }
                Link.replyPc(this, id, r != null, r?.first ?: "Ging gerade nicht.", extra = JSONObject().put("feed_id", r?.second ?: ""))
            }
            "do" -> worker.execute {
                val key = prefs.getString("groq_key", "") ?: ""
                val text = m.optString("text")
                val r = try { pcBrain.handle(key, text) } catch (e: Exception) { "Am Handy ging das nicht: ${e.message ?: ""}" }
                Link.replyPc(this, id, true, r)
            }
            "call" -> worker.execute {
                // erst direkt in den Kontakten suchen; kennt er den Namen nicht (z. B. "Mama"), fragt er seine KI,
                // die aus dem Gedächtnis weiß, wer gemeint ist
                val who = m.optString("who").trim()
                val acts = Actions(this)
                val r = if (who.isNotBlank() && acts.number(who) != null)
                    acts.run(JSONObject().put("action", "call").put("who", who)) ?: "Anrufen geht gerade nicht."
                else {
                    val key = prefs.getString("groq_key", "") ?: ""
                    if (key.isBlank()) "$who finde ich nicht in deinen Kontakten."
                    else try { pcBrain.handle(key, "Ruf $who an") } catch (e: Exception) { "$who finde ich nicht in deinen Kontakten." }
                }
                Link.replyPc(this, id, !r.contains("nicht"), r)
            }
            "termin" -> worker.execute {
                val key = prefs.getString("groq_key", "") ?: ""
                val r = try { Termin.add(this, key, m.optString("text")) } catch (e: Exception) { Termin.R("Den Termin konnte ich gerade nicht eintragen.", false) }
                Link.replyPc(this, id, r.ok, r.say, extra = JSONObject().put("title", r.title).put("start", r.start / 1000).put("remind_at", r.remindAt / 1000))
            }
            "route" -> worker.execute {
                val key = prefs.getString("groq_key", "") ?: ""
                val r = try { Route.plan(this, key, m.optString("text"), fromPc = true) } catch (e: Exception) { Route.Result("Den Weg konnte ich gerade nicht planen.", null) }
                Link.replyPc(this, id, r.url != null, r.say, url = r.url,
                    extra = JSONObject().put("send_to", r.sendTo ?: "").put("message", r.message))
            }
            "screen" -> worker.execute {
                val r = try { Vision.screen(this, m.optString("frage")) } catch (e: Exception) { "Das Anschauen ging nicht." }
                Link.replyPc(this, id, true, r)
            }
            "status" -> worker.execute { Link.replyPc(this, id, true, "", PhoneCtl.status(this)) }
            // Antwort auf eine angesagte WhatsApp-Nachricht: über die Benachrichtigung, WhatsApp geht nicht auf
            "wa_reply" -> Thread {
                val ok = Chats.reply(this, m.optString("key"), m.optString("chat"), m.optString("text"))
                Link.replyPc(this, id, ok, if (ok) "Geschickt." else "Die Benachrichtigung ist schon weg.")
            }.start()
            "watch" -> Chats.watch(this, m.optString("name"), m.optInt("hours", 24))
            "ctl" -> Thread {
                val r = try { PhoneCtl.ctl(this, m) } catch (e: Exception) { "Ging nicht: ${e.message ?: ""}" }
                Thread.sleep(400)   // Lautstärke usw. nachziehen lassen, damit der Status stimmt
                Link.replyPc(this, id, !r.contains("nicht"), r, PhoneCtl.status(this))
            }.start()
            "media" -> main.post {
                val q = listOf(m.optString("artist"), m.optString("title")).filter { it.isNotBlank() }.joinToString(" ")
                val video = m.optBoolean("video")
                val url = if (video) "https://www.youtube.com/results?search_query=" + Uri.encode(m.optString("title"))
                          else "https://www.deezer.com/search/" + Uri.encode(q)
                val ok = try {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); true
                } catch (e: Exception) { false }
                Link.replyPc(this, id, ok, if (!ok) "Am Handy ließ sich das nicht öffnen."
                    else if (video) "Das Video ist auf deinem Handy offen." else "Läuft gleich in Deezer auf deinem Handy.")
            }
        }
    }

    private fun answer(key: String, cmd: String) {
        Jahr.zaehl("befehl")
        // Vorlesen einer Mitteilung läuft: "weiter" / "eins weiter" springt zum nächsten Punkt, "stopp" beendet
        if (ReadAloud.active) {
            val low = cmd.lowercase().trim().trim('.', '!', '?')
            if (Regex("^(?:(?:noch )?eins |einen |mach )?(?:weiter|nächste[rns]?(?: punkt)?|überspring\\w*|skip)\\b").containsMatchIn(low)) {
                Bus.emit("read_next", JSONObject()); main.post { setState("idle") }; return
            }
            if (Regex("^(?:stopp?|halt|aufhören|hör auf|ruhe|genug|danke)\\b").containsMatchIn(low)) {
                Bus.emit("read_stop", JSONObject()); main.post { setState("idle") }; return
            }
        }
        // Sticker-Regen übers Handy läuft gerade (PC-Fallback): "Stopp" bricht ab
        if (StickerRain.running && Regex("^(?:stopp?|halt|aufhören|hör auf|abbrech\\w*|genug)\\b").containsMatchIn(cmd.lowercase().trim().trim('.', '!', '?'))) {
            StickerRain.cancel(); main.post { setState("idle") }; return
        }
        setState("thinking")
        brain.onStatus = { t -> main.post { overlay?.panel?.state("searching", t) } }
        val reply = try { brain.handle(key, cmd) } catch (e: Exception) { "Das hat nicht geklappt. ${e.message ?: ""}" }
        val card = brain.card
        val tour = brain.tour
        main.post {
            card?.let { overlay?.card(it) }   // Antwort als Karte im Fenster (außerhalb der Jarvis-App)
            if (tour != null) {
                val warte = globusAuf(tour)
                if (warte == 0L) Bus.emit("lage", JSONObject().put("data", tour).put("tour", true))
                runTour(tour, reply, warte) {
                    if (mode == Mode.TALK) deadline = System.currentTimeMillis() + 45_000
                    else { mode = Mode.COMMAND; deadline = System.currentTimeMillis() + 6000 }
                    setState("listening")
                }
                return@post
            }
            speak(reply) {
                // danach kurz weiterhören wie am PC (ohne Aktivierungswort); im Gespräch länger
                if (mode == Mode.TALK) deadline = System.currentTimeMillis() + 45_000
                else { mode = Mode.COMMAND; deadline = System.currentTimeMillis() + 6000 }
                setState("listening")
            }
        }
    }

    // --- Lage-Tour: auf der Karte von Punkt zu Punkt fliegen und jeweils erzählen, was dort los ist ---------
    @Volatile private var tourId = 0

    /** Der Globus wurde für diesen Bericht aus einer anderen App heraus geöffnet: danach geht es dorthin zurück. */
    @Volatile private var globusNurKurz = false

    /** Steckt man gerade in einer anderen App: Lumi mit der Karte nach vorn holen. Gibt zurück, wie lange das dauern darf (0 = war schon offen). */
    private fun globusAuf(tour: JSONObject): Long {
        globusNurKurz = false
        if (appVisible || overlay?.canShow() != true) return 0L   // ohne „Über anderen Apps“ darf Android die App nicht von selbst öffnen
        try { if ((getSystemService(KEYGUARD_SERVICE) as android.app.KeyguardManager).isKeyguardLocked) return 0L } catch (_: Exception) {}
        return try {
            MainActivity.lageWartet = tour
            val kalt = !MainActivity.lebt
            startActivity(Intent(this, MainActivity::class.java).putExtra("globus", true)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_REORDER_TO_FRONT))
            globusNurKurz = true
            if (kalt) 3800L else 1300L
        } catch (e: Exception) { MainActivity.lageWartet = null; Log.w(tag, "Globus: $e"); 0L }
    }

    /** Bericht vorbei (oder abgebrochen): Karte wieder zu, zurück in die App von vorhin. Nicht, wenn man inzwischen selbst darin herumtippt. */
    private fun globusZu() { if (globusNurKurz) { globusNurKurz = false; Bus.emit("globus_zu", JSONObject()) } }

    private fun runTour(data: JSONObject, intro: String, warte: Long = 0L, after: () -> Unit) {
        val id = ++tourId
        val pts = data.optJSONArray("brennpunkte") ?: JSONArray()
        val idx = (0 until pts.length()).filter { pts.getJSONObject(it).optBoolean("im_briefing") }.take(6)
            .ifEmpty { (0 until minOf(5, pts.length())).toList() }
        fun step(k: Int) {
            if (id != tourId) return
            if (k >= idx.size) {
                Bus.emit("lage_focus", JSONObject().put("i", -1))
                speak("Das war die Lage.") { globusZu(); after() }
                return
            }
            val p = pts.getJSONObject(idx[k])
            Bus.emit("lage_focus", JSONObject().put("i", idx[k]).put("n", k + 1).put("of", idx.size))
            val name = p.optString("ort").ifBlank { p.optString("titel") }
            overlay?.card(JSONObject().put("kind", "text").put("text", "$name: ${p.optString("titel")}\n\n${p.optString("text")}"))
            speaking = true; setState("speaking")
            // erst hinfliegen lassen, dann erzählen
            main.postDelayed({ if (id == tourId) speak("$name. ${p.optString("text")}") { step(k + 1) } }, 1900)
        }
        if (warte == 0L) speak(intro) { step(0) }
        else main.postDelayed({ if (id == tourId) speak(intro) { step(0) } }, warte)
    }
}

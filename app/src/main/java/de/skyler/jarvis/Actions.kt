package de.skyler.jarvis

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.hardware.camera2.CameraManager
import android.media.AudioManager
import android.net.Uri
import android.os.SystemClock
import android.provider.AlarmClock
import android.provider.ContactsContract
import android.provider.Settings
import android.view.KeyEvent
import androidx.core.content.ContextCompat
import org.json.JSONObject

/** Was Jarvis auf dem Handy tun kann. Jede Aktion gibt einen kurzen Text zurück (für die Antwort). */
class Actions(private val ctx: Context) {
    companion object {
        /** Nachricht, die auf dein „Ja“ wartet: (an, text, jarvis, seit) – damit nichts zu früh rausgeht. */
        @Volatile var pending: Array<Any>? = null
        /** Auftrag vom PC: der PC hat schon nachgefragt -> hier nicht noch mal */
        @Volatile var skipConfirm = false
    }

    /** „ja“ -> abschicken, „nein“ -> verwerfen. null = es wartet nichts. */
    fun confirmPending(yes: Boolean): String? {
        val p = pending ?: return null
        pending = null
        if (System.currentTimeMillis() - (p[3] as Long) > 120_000L) return null
        return if (yes) whatsapp(p[0] as String, p[1] as String, p[2] as Boolean, confirmed = true) else "Okay, ich schicke nichts."
    }


    fun run(a: JSONObject): String? = try {
        when (a.optString("action")) {
            "say" -> null
            "open_app" -> openApp(a.optString("name"))
            "media" -> media(a.optString("key"))
            "volume" -> volume(a.optString("what"), a.optInt("value", -1))
            "alarm" -> if (a.optInt("hour", -1) in 0..23) Wecker.weck(ctx, "%d:%02d".format(a.optInt("hour"), a.optInt("minute", 0))) else "Für wann soll der Wecker sein?"
            "weck_mich" -> Wecker.weck(ctx, a.optString("zeit"), a.optString("tage").let { if (it == "null") "" else it })
            "wecker" -> {
                val z = a.optJSONArray("zeiten"); val list = (0 until (z?.length() ?: 0)).map { z!!.optString(it) }.filter { it.isNotBlank() && it != "null" }
                if (a.optBoolean("aus")) Wecker.off(ctx, list)
                else Wecker.set(ctx, list, a.optString("aufstehen").let { if (it == "null") "" else it }, a.optString("tage").let { if (it == "null") "" else it })
            }
            "wecker_zeigen" -> Wecker.openApp(ctx)
            "wecker_tag_aus" -> Ferien.tagAus(ctx, a.optString("datum").let { if (it == "null") "" else it })
            "ferien" -> if (a.optBoolean("ende")) Ferien.beenden(ctx) else Ferien.setzen(ctx, a.optString("von").let { if (it == "null") "" else it }, a.optString("bis").let { if (it == "null") "" else it })
            "hund" -> Wecker.hund(ctx, a.optString("datum").let { if (it == "null") "" else it }, a.optString("zeit").let { if (it == "null") "" else it })
            "abfragen" -> abfragen(a.optString("fach").let { if (it == "null") "" else it })
            "training" -> lernAuftrag(org.json.JSONObject().put("training", true).put("fach", a.optString("fach")).put("themen", a.optString("themen")),
                "Mach ich. Ich hab das Training schon vorbereitet – prüf noch kurz die Themen, dann baue ich dir die Aufgaben.")
            "schnell_loesen" -> lernAuftrag(org.json.JSONObject().put("schnell", true), "Kamera ist auf – fotografier die Aufgabe, ich löse sie dir.")
            "aufstehen" -> Wecker.wakeOnce(ctx, a.optString("datum").let { if (it == "null") "" else it }, a.optString("zeit"))
            "wecker_erinnerung" -> Wecker.reminder(ctx, a.optString("datum").let { if (it == "null") "" else it }, a.optString("zeit"), a.optString("text"), a.optInt("vorlauf", 5))
            "wecker_plan" -> Wecker.setPlan(ctx, a.optString("aufstehen"), a.optString("tage"), a.optString("vorher").let { if (it == "null") "" else it })
            "timer" -> timer(a.optInt("seconds", 0), a.optString("label"))
            "navigate" -> navigate(a.optString("to"), a.optString("mode", "d"))
            "call" -> call(a.optString("who"))
            "pc" -> pc(a.optString("text"))
            "sticker" -> sticker(a.optString("to"), a.optInt("anzahl", 0))
            "scan_login" -> scanLogin()
            "whatsapp" -> whatsapp(a.optString("to"), a.optString("text"), a.optBoolean("jarvis"), a.optBoolean("confirmed") || skipConfirm)
            "youtube" -> start(Intent(Intent.ACTION_SEARCH).setPackage("com.google.android.youtube")
                .putExtra("query", a.optString("query")), "YouTube sucht nach ${a.optString("query")}.")
                ?: url("https://www.youtube.com/results?search_query=" + Uri.encode(a.optString("query")))
            "spotify" -> start(Intent(Intent.ACTION_VIEW, Uri.parse("spotify:search:" + Uri.encode(a.optString("query")))),
                "Spotify sucht.")
            "url" -> url(a.optString("url"))
            "search" -> url("https://www.google.com/search?q=" + Uri.encode(a.optString("query")))
            "torch" -> torch(a.optBoolean("on", true))
            "settings" -> settings(a.optString("what"))
            "calendar_add" -> Cal.add(ctx, a.put("remind", -1))   // Erinnern macht Jarvis selbst (Remind.tick sieht den Termin)
            "zettel" -> Zettel.neu(ctx, a.optString("text"), a.optString("datum").let { if (it == "null") "" else it })
            "erinnerung" -> Remind.addSpoken(ctx, a.optString("text"), a.optString("datum").let { if (it == "null") "" else it },
                a.optString("zeit").let { if (it == "null") "" else it }, a.optInt("in_minuten", 0))
            "calendar_list" -> Cal.list(ctx, a.optString("from"), a.optInt("days", 1))
            "calendar_delete" -> Cal.delete(ctx, a.optString("title"), a.optString("date"))
            "jarvis_volume" -> jarvisVolume(a.optString("what"), a.optInt("value", -1))
            "remember" -> Memory.remember(ctx, a.optString("text"), a.optString("date"))
            "erlebt" -> { Verlauf.merken(ctx, a.optString("text"), a.optString("art"), a.optInt("nachfragen_in")); null }
            "faden_zu" -> { Verlauf.schliessen(ctx, a.optString("id"), a.optString("wie")); null }
            "haltung" -> { Verlauf.haltung(ctx, a.optString("thema"), a.optString("meinung")); null }
            "forget" -> Memory.forget(ctx, a.optString("text"))
            "mood" -> { Memory.mood(ctx, a.optString("text")); null }
            "sms" -> sms(a.optString("to"), a.optString("text"))
            "heute" -> Alltag.setToday(ctx, a.optString("ziel").let { if (it == "null") "" else it }, a.optString("los").let { if (it == "null") "" else it },
                a.optString("zuhause").let { if (it == "null") "" else it }, a.optBoolean("aus"), a.optString("datum").let { if (it == "null") "" else it },
                a.optString("an").let { if (it == "null") "" else it }, a.optString("stopp").let { if (it == "null") "" else it },
                a.optString("was").let { if (it == "null") "" else it })
            "test_fahrt" -> Alltag.testMessage(ctx)
            "test_bahn" -> Alltag.testMessage(ctx, true)
            "heim_sms" -> Gassi.heimSms(ctx, a.optString("an").let { if (it == "null") "" else it }, a.optString("text").let { if (it == "null") "" else it })
            "gassi" -> { ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE).edit().putBoolean("gassi_an", a.optBoolean("an", true)).apply()
                if (a.optBoolean("an", true)) "Viel Spaß mit dem Hund – ich zähle die Runde mit." else "Gassi-Erkennung ist aus." }
            "losfahren" -> Alltag.departNow(ctx, a.optString("ziel"))
            "ort_erinnerung" -> Alltag.addPlaceReminder(ctx, a.optString("ort"), a.optString("text"))
            "briefing" -> Alltag.briefingNow(ctx, a.optString("tag") == "morgen")
            "rueckblick" -> Alltag.weekText(ctx) ?: "Für den Rückblick brauche ich den Groq-Schlüssel."
            "gesundheit" -> Alltag.healthAnswer(ctx, a.optString("was", "heute"))
            "schule" -> Schule.spoken(ctx, a.optString("art"), a.optString("fach").let { if (it == "null") "" else it }, a.optString("text").let { if (it == "null") "" else it }, a.optString("datum").let { if (it == "null") "" else it })
            "idee" -> Ideen.add(ctx, a.optString("text"))
            "note" -> Schule.note(ctx, a.optString("fach"), a.optString("note"), a.optString("art").let { if (it == "null") "" else it })
            "pakete" -> Pakete.summary(ctx)
            "mails" -> Mail.summary(ctx)
            "ausgaben" -> Ausgaben.summary(ctx)
            "notfall" -> notfall()
            "person" -> Leute.about(ctx, a.optString("wer"), a.optBoolean("geschenk"))
            "statuscheck" -> SysCheck.run(ctx).let { a -> try { Bus.emit("checkfx", org.json.JSONObject().put("items", a)) } catch (_: Exception) {}; SysCheck.summary(a) }
            "modus" -> Modes.set(ctx, a.optString("name"))
            "intro_song" -> "Einen Intro-Song gibt es nicht mehr. Meine Startanimation läuft jetzt ohne Ton."
            "wochenvorschau" -> Alltag.weekAhead(ctx)?.first ?: "Für die Vorschau brauche ich den Groq-Schlüssel."
            "youtube_neu" -> Interests.newVideos(ctx, a.optInt("days", 7).coerceIn(1, 30))
            else -> null
        }
    } catch (e: Exception) {
        "Das hat nicht geklappt: ${e.message}"
    }

    private fun start(i: Intent, ok: String): String? = try {
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        ctx.startActivity(i); ok
    } catch (_: Exception) { null }

    /** Lernen mit Auftrag öffnen (Training vorbereiten, Schnell-Lösen). */
    private fun lernAuftrag(auftrag: org.json.JSONObject, sag: String): String {
        try {
            ctx.startActivity(Intent(ctx, MainActivity::class.java)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK).putExtra("lern_auftrag", auftrag.toString()))
        } catch (_: Exception) {}
        return sag
    }

    /** „Frag mich ab“: Abfrage in der App öffnen – mit dem, was er abfotografiert hat. */
    private fun abfragen(fach: String): String {
        val u = Lernen.uebersicht(ctx)
        val st = u.optJSONArray("stapel") ?: org.json.JSONArray()
        val passend = (0 until st.length()).mapNotNull { st.optJSONObject(it) }
            .filter { fach.isBlank() || it.optString("fach").equals(fach, true) }
        if (passend.isEmpty()) return if (st.length() == 0)
            "Dafür habe ich noch keine Karten. Fotografier mir dein Blatt ab – unter Schule, Lernen und Abfragen – dann frag ich dich ab."
        else "In $fach habe ich noch nichts. Fotografier das Blatt ab, dann geht's los."
        val karten = passend.sumOf { it.optInt("karten") }
        val dran = passend.sumOf { it.optInt("faellig") }
        try {
            ctx.startActivity(Intent(ctx, MainActivity::class.java)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK).putExtra("open", "lernen").putExtra("fach", fach))
        } catch (_: Exception) {}
        Bus.emit("lern_los", org.json.JSONObject().put("fach", fach))
        val was = if (passend.size == 1) "„" + passend[0].optString("titel") + "“" else "$karten Karten"
        return "Alles klar – $was" + (if (fach.isNotBlank()) " in $fach" else "") +
            (if (dran > 0) ", $dran wären jetzt dran" else "") + ". Such dir aus, wie ich fragen soll: sagen, schreiben oder Quiz."
    }

    private fun url(u: String): String {
        val uri = Uri.parse(if (u.startsWith("http")) u else "https://$u")
        return start(Intent(Intent.ACTION_VIEW, uri), "Ist offen.") ?: "Das kann ich nicht öffnen."
    }

    // --- Apps ---
    private fun norm(s: String) = s.lowercase().replace(Regex("[^a-z0-9äöüß]"), "")

    fun openApp(name: String): String {
        val pm = ctx.packageManager
        val want = norm(name)
        if (want.isEmpty()) return "Welche App?"
        val apps = pm.queryIntentActivities(Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER), 0)
        val best = apps.map { it to norm(it.loadLabel(pm).toString()) }
            .sortedBy { (_, label) -> when { label == want -> 0; label.startsWith(want) -> 1; label.contains(want) -> 2; want.contains(label) && label.length > 2 -> 3; else -> 9 } }
            .firstOrNull()
        if (best == null || run { val l = best.second; !(l == want || l.startsWith(want) || l.contains(want) || (want.contains(l) && l.length > 2)) })
            return "Die App $name habe ich nicht gefunden."
        val launch = pm.getLaunchIntentForPackage(best.first.activityInfo.packageName) ?: return "$name lässt sich nicht öffnen."
        return start(launch, "${best.first.loadLabel(pm)} ist offen.") ?: "$name lässt sich nicht öffnen."
    }

    // --- Musik und Lautstärke ---
    private fun media(key: String): String {
        val am = ctx.getSystemService(Context.AUDIO_SERVICE) as AudioManager
        val code = when (key) {
            "next" -> KeyEvent.KEYCODE_MEDIA_NEXT
            "previous" -> KeyEvent.KEYCODE_MEDIA_PREVIOUS
            "pause" -> KeyEvent.KEYCODE_MEDIA_PAUSE
            "play" -> KeyEvent.KEYCODE_MEDIA_PLAY
            else -> KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE
        }
        val t = SystemClock.uptimeMillis()
        am.dispatchMediaKeyEvent(KeyEvent(t, t, KeyEvent.ACTION_DOWN, code, 0))
        am.dispatchMediaKeyEvent(KeyEvent(t, t, KeyEvent.ACTION_UP, code, 0))
        return when (key) { "next" -> "Nächster Titel."; "previous" -> "Zurück."; "pause" -> "Pause."; else -> "Okay." }
    }

    private fun volume(what: String, value: Int): String {
        val am = ctx.getSystemService(Context.AUDIO_SERVICE) as AudioManager
        val s = AudioManager.STREAM_MUSIC
        val max = am.getStreamMaxVolume(s)
        when (what) {
            "up" -> repeat(2) { am.adjustStreamVolume(s, AudioManager.ADJUST_RAISE, 0) }
            "down" -> repeat(2) { am.adjustStreamVolume(s, AudioManager.ADJUST_LOWER, 0) }
            "mute" -> am.adjustStreamVolume(s, AudioManager.ADJUST_MUTE, 0)
            "unmute" -> am.adjustStreamVolume(s, AudioManager.ADJUST_UNMUTE, 0)
            "set" -> if (value in 0..100) am.setStreamVolume(s, (max * value / 100.0).toInt(), 0)
        }
        return "Lautstärke ${am.getStreamVolume(s) * 100 / maxOf(1, max)} Prozent."
    }

    /** Eigene Lautstärke von Jarvis (unabhängig von der Musik). */
    private fun jarvisVolume(what: String, value: Int): String {
        if (Lautstaerke.wieMusik(ctx)) return volume(what, value) + " Ich bin immer so laut wie deine Musik."
        val p = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
        var v = p.getInt("jarvis_volume", 70)
        v = when (what) {
            "up" -> v + 15
            "down" -> v - 15
            "max" -> 100
            "set" -> if (value in 0..100) value else v
            else -> v
        }.coerceIn(10, 100)
        p.edit().putInt("jarvis_volume", v).apply()
        return "Meine Stimme steht jetzt auf $v Prozent."
    }

    private fun sms(to: String, text: String): String {
        val nr = number(to) ?: return "$to finde ich nicht in deinen Kontakten."
        val i = Intent(Intent.ACTION_SENDTO, Uri.parse("smsto:" + Uri.encode(nr))).putExtra("sms_body", text)
        return start(i, "Die SMS an $to ist vorbereitet, tipp nur noch auf Senden.") ?: "SMS geht gerade nicht."
    }

    // --- Wecker, Timer ---
    private fun alarm(h: Int, m: Int, label: String): String {
        if (h !in 0..23) return "Für wann soll der Wecker sein?"
        val i = Intent(AlarmClock.ACTION_SET_ALARM).putExtra(AlarmClock.EXTRA_HOUR, h).putExtra(AlarmClock.EXTRA_MINUTES, m)
            .putExtra(AlarmClock.EXTRA_SKIP_UI, true)
        if (label.isNotBlank()) i.putExtra(AlarmClock.EXTRA_MESSAGE, label)
        return start(i, "Wecker auf %d:%02d gestellt.".format(h, m)) ?: "Ich finde keine Wecker-App."
    }

    private fun timer(sec: Int, label: String): String {
        if (sec <= 0) return "Wie lange?"
        val i = Intent(AlarmClock.ACTION_SET_TIMER).putExtra(AlarmClock.EXTRA_LENGTH, sec).putExtra(AlarmClock.EXTRA_SKIP_UI, true)
        if (label.isNotBlank()) i.putExtra(AlarmClock.EXTRA_MESSAGE, label)
        val min = sec / 60
        return start(i, if (min >= 1) "Timer für $min Minuten läuft." else "Timer für $sec Sekunden läuft.") ?: "Ich finde keine Uhr-App."
    }

    // --- Navigation ---
    private fun navigate(to: String, mode: String): String {
        val m = when (mode) { "b", "bike", "fahrrad" -> "b"; "w", "walk", "fuss" -> "w"; else -> "d" }
        return start(Intent(Intent.ACTION_VIEW, Uri.parse("google.navigation:q=" + Uri.encode(to) + "&mode=$m")),
            "Navigation nach $to gestartet.") ?: url("https://www.google.com/maps/dir/?api=1&destination=" + Uri.encode(to))
    }

    // --- Kontakte, Anrufen, WhatsApp ---
    @SuppressLint("Range")
    fun number(who: String): String? {
        if (who.any { it.isDigit() } && who.count { it.isDigit() } >= 5) return who.filter { it.isDigit() || it == '+' }
        if (ContextCompat.checkSelfPermission(ctx, Manifest.permission.READ_CONTACTS) != PackageManager.PERMISSION_GRANTED) return null
        val uri = ContactsContract.CommonDataKinds.Phone.CONTENT_URI
        val sel = "${ContactsContract.Contacts.DISPLAY_NAME} LIKE ?"
        ctx.contentResolver.query(uri, arrayOf(ContactsContract.CommonDataKinds.Phone.NUMBER), sel, arrayOf("%$who%"), null)?.use { c ->
            if (c.moveToFirst()) return c.getString(0)
        }
        // ungefähr passend (z. B. "Lukas" für "Lucas"): ähnlichsten Namen nehmen
        val want = Wake.norm(who)
        var best: String? = null; var bestD = 99
        ctx.contentResolver.query(uri, arrayOf(ContactsContract.Contacts.DISPLAY_NAME, ContactsContract.CommonDataKinds.Phone.NUMBER),
            null, null, null)?.use { c ->
            while (c.moveToNext()) {
                val name = c.getString(0) ?: continue
                val parts = listOf(name) + name.split(" ")
                val d = parts.minOf { Wake.dist(Wake.norm(it), want) }
                if (d < bestD) { bestD = d; best = c.getString(1) }
            }
        }
        return if (bestD <= maxOf(1, want.length / 4)) best else null
    }

    /** „Jarvis, Notfall“: SMS mit deinem Standort an deine Notfall-Person, dann sofort anrufen. */
    private fun notfall(): String {
        val p = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
        val who = (p.getString("notfall_wer", "") ?: "").ifBlank { "Mama" }
        val nr = number(who) ?: return "Ich finde „$who“ nicht in deinen Kontakten – trag unter Einstellungen → Leute & Anrufe ein, wen ich im Notfall anrufen soll."
        val fix = Alltag.fix?.takeIf { System.currentTimeMillis() - it.time < 15 * 60_000L }
        val ll = fix?.let { it.latitude to it.longitude } ?: Here.latLon(ctx)
        val where = if (ll != null) "Mein Standort: https://maps.google.com/?q=%.5f,%.5f".format(java.util.Locale.US, ll.first, ll.second) +
            (fix?.let { " (±${it.accuracy.toInt()} m)" } ?: "") else "Meinen Standort habe ich gerade nicht."
        val time = java.text.SimpleDateFormat("HH:mm", java.util.Locale.GERMANY).format(java.util.Date())
        val ok = Butler.sms(ctx, nr, "NOTFALL – ich brauche Hilfe ($time Uhr). $where Ich rufe gleich an.", who)
        try { Alltag.fix ?: Here.refresh(ctx, force = true) } catch (_: Exception) {}
        val c = call(who)
        return (if (ok) "Notfall: $who hat eine SMS mit deinem Standort. " else "Die SMS ging nicht (SMS-Recht fehlt?). ") + c
    }

    /** Test: echte SMS mit Standort, aber klar als Test markiert – ohne Anruf. */
    fun notfallTest(): String {
        val p = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
        val who = (p.getString("notfall_wer", "") ?: "").ifBlank { "Mama" }
        val nr = number(who) ?: return "Ich finde „$who“ nicht in deinen Kontakten."
        val ll = Alltag.fix?.takeIf { System.currentTimeMillis() - it.time < 15 * 60_000L }?.let { it.latitude to it.longitude } ?: Here.latLon(ctx)
        val where = if (ll != null) "Standort: https://maps.google.com/?q=%.5f,%.5f".format(java.util.Locale.US, ll.first, ll.second) else "(Standort gerade nicht da)"
        val ok = Butler.sms(ctx, nr, "TEST – nur ein Test der Lumi-Notfallfunktion, alles in Ordnung! So sähe es im Notfall aus. $where", who)
        return if (ok) "Test-SMS an $who ist raus (ohne Anruf). Im echten Notfall ruf ich danach sofort an." else "Die Test-SMS ging nicht – fehlt das SMS-Recht?"
    }

    private fun call(who: String): String {
        val nr = number(who) ?: return if (ContextCompat.checkSelfPermission(ctx, Manifest.permission.READ_CONTACTS) !=
            PackageManager.PERMISSION_GRANTED) "Ich darf deine Kontakte noch nicht lesen. Erlaube es in der App unter Einstellungen."
            else "$who finde ich nicht in deinen Kontakten."
        val canCall = ContextCompat.checkSelfPermission(ctx, Manifest.permission.CALL_PHONE) == PackageManager.PERMISSION_GRANTED
        val i = Intent(if (canCall) Intent.ACTION_CALL else Intent.ACTION_DIAL, Uri.parse("tel:" + Uri.encode(nr)))
        return start(i, "Ich rufe $who an.") ?: "Anrufen geht gerade nicht."
    }

    /**
     * Versandregeln: Antwort auf einen Chat mit offener Benachrichtigung -> über die Benachrichtigung (nichts geht auf).
     * Sonst: PC läuft -> WhatsApp über den PC. Unterwegs -> SMS (Nummer aus den Kontakten).
     * jarvis = "unter deinem Namen": beginnt mit "Hier ist Jarvis.", Antworten aus dem Chat werden angesagt.
     */
    private fun whatsapp(to: String, text0: String, jarvis: Boolean = false, confirmed: Boolean = false): String {
        val text = if (jarvis) "Hier ist Lumi. " + text0.replace(Regex("^hier ist (?:lumi|vector)[.,!]?\\s*", RegexOption.IGNORE_CASE), "") else text0
        // Erst vorlesen, dann senden (Einstellung „Nachrichten vorher bestätigen“, Standard an) – nichts geht zu früh raus
        if (!confirmed && ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE).getBoolean("wa_bestaetigen", true)) {
            pending = arrayOf(to, text0, jarvis, System.currentTimeMillis())
            return "An $to: „${Chats.waStyle(ctx, text)}“ – soll ich das so schicken?"
        }
        if (jarvis) Chats.watch(ctx, to, 24)
        if (Chats.reply(ctx, to, to, text)) return "Geschickt an $to: $text"
        try {
            if (Link.paired(ctx) && Link.pcOnline(ctx)) {
                val r = Link.command(ctx, JSONObject().put("type", "wa_send").put("to", to).put("text", text), 25_000)
                if (r?.optBoolean("ok") == true) return "Geschickt an $to, über WhatsApp am PC."
            }
        } catch (_: Exception) {}
        val sms = number(to)
        if (sms != null && Butler.sms(ctx, sms, text, to)) return "Ich habe $to eine SMS geschickt: $text"
        val nr = number(to)?.let { normNumber(it) }
        val uri = if (nr != null) "https://wa.me/$nr?text=" + Uri.encode(text) else "https://wa.me/?text=" + Uri.encode(text)
        val i = Intent(Intent.ACTION_VIEW, Uri.parse(uri)).setPackage("com.whatsapp")
        return (start(i, if (nr != null) "Die Nachricht an $to ist vorbereitet, tipp nur noch auf Senden."
            else "WhatsApp ist offen, such dir $to aus.") ?: "WhatsApp ist nicht installiert.")
    }

    private fun normNumber(n: String): String {
        var d = n.filter { it.isDigit() || it == '+' }
        if (d.startsWith("00")) d = d.drop(2) else if (d.startsWith("+")) d = d.drop(1) else if (d.startsWith("0")) d = "49" + d.drop(1)
        return d
    }

    // --- Taschenlampe, Einstellungen ---
    private fun torch(on: Boolean): String {
        val cm = ctx.getSystemService(Context.CAMERA_SERVICE) as CameraManager
        val id = cm.cameraIdList.firstOrNull() ?: return "Keine Lampe gefunden."
        cm.setTorchMode(id, on)
        return if (on) "Licht an." else "Licht aus."
    }

    private fun settings(what: String): String {
        val action = when (what) {
            "wifi" -> Settings.Panel.ACTION_WIFI
            "bluetooth" -> Settings.ACTION_BLUETOOTH_SETTINGS
            "internet", "mobile" -> Settings.Panel.ACTION_INTERNET_CONNECTIVITY
            "volume" -> Settings.Panel.ACTION_VOLUME
            "display", "brightness" -> Settings.ACTION_DISPLAY_SETTINGS
            "battery" -> Intent.ACTION_POWER_USAGE_SUMMARY
            else -> Settings.ACTION_SETTINGS
        }
        return start(Intent(action), "Hier sind die Einstellungen.") ?: "Die Einstellungen gehen gerade nicht auf."
    }

    /** Auftrag an den PC-Jarvis ("schick mir das Lied vom PC aufs Handy", "mach am PC Musik an"). */
    /** Sticker-Regen: zuerst über WhatsApp am PC (dort wählst du den Sticker aus). Läuft der PC nicht oder ist
     *  nicht gekoppelt, fällt Lumi auf den Sticker-Regen direkt am Handy zurück (StickerRain, echte WhatsApp-App). */
    private fun sticker(to: String, n: Int): String {
        if (to.isBlank() || n <= 0) return "An wen und wie viele Sticker?"
        if (Link.paired(ctx)) {
            val r = try { Link.command(ctx, JSONObject().put("type", "sticker").put("to", to).put("n", minOf(n, 1000))) } catch (_: Exception) { null }
            if (r != null) return r.optString("text").takeIf { it.isNotBlank() } ?: "Erledigt."
        }
        StickerRain.send(ctx, to, n) { text -> try { JarvisService.say(ctx, text) } catch (_: Exception) {} }
        return "Der PC ist gerade nicht da – ich schick die Sticker direkt vom Handy über WhatsApp, das dauert einen Moment."
    }

    /** „Gerät anmelden“ / „QR scannen“: öffnet den Scanner für den Lumi-Login auf einer fremden Website. */
    private fun scanLogin(): String {
        val i = Intent(ctx, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP).putExtra("open", "scanlogin")
        return start(i, "Ich öffne den QR-Scanner – halt die Kamera über den Code auf der Website.") ?: "Der QR-Scanner lässt sich nicht öffnen."
    }

    private fun pc(text: String): String {
        if (text.isBlank()) return "Was soll der PC machen?"
        if (!Link.paired(ctx)) return "Dein PC ist noch nicht gekoppelt."
        val r = try { Link.command(ctx, JSONObject().put("type", "text").put("text", text)) } catch (_: Exception) { null }
        return if (r == null) "Der PC antwortet gerade nicht." else "Hab's dem PC gesagt."
    }
}

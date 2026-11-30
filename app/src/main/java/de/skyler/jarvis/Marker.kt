package de.skyler.jarvis

import android.content.Context
import android.content.Intent
import androidx.core.content.FileProvider
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/**
 * Marker für den Langzeittest: Geht etwas schief, sagt man "Vector, Marker" (oder "Marker: er hat
 * den Wecker nicht gestellt"), und er schreibt auf, was gerade los war – Zeit, Gerät, Version,
 * Modus, die letzten Sätze, die Hörwerte und der letzte Fehler.
 *
 * Alles landet in einer Datei (marker.jsonl, eine Zeile je Eintrag). Am Ende des Tests macht
 * "Marker schicken" einen lesbaren Bericht daraus, den man als Ganzes weitergeben kann.
 */
object Marker {
    private val de = Locale.GERMANY
    private const val MAX_ZEILEN = 2000

    private fun datei(ctx: Context) = File(ctx.filesDir, "marker.jsonl")
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)

    /** Der letzte Fehler, den irgendwo im Programm jemand gemeldet hat – damit er im Marker steht. */
    @Volatile private var letzterFehler: String = ""
    @Volatile private var letzterFehlerZeit: Long = 0L
    fun fehler(text: String) {
        if (text.isBlank()) return
        letzterFehler = text.take(400); letzterFehlerZeit = System.currentTimeMillis()
    }

    /** Die letzten Sätze: was du gesagt hast, was er geantwortet hat. */
    private val sätze = ArrayDeque<JSONObject>()
    fun satz(wer: String, text: String) {
        if (text.isBlank()) return
        synchronized(sätze) {
            sätze.addLast(JSONObject().put("t", System.currentTimeMillis()).put("wer", wer).put("text", text.take(500)))
            while (sätze.size > 12) sätze.removeFirst()
        }
    }

    private val AUSLOESER = Regex(
        "^(?:vector[,.! ]+)?(?:marker|markier(?:e|en)?(?: das| mal)?|merk dir den fehler|fehler merken|das war (?:falsch|nicht richtig))\\b[:,.! ]*",
        RegexOption.IGNORE_CASE)

    /** Ist das ein Marker-Befehl? Gibt den Rest des Satzes zurück (kann leer sein), sonst null. */
    fun ausloeser(text: String): String? {
        val t = text.trim()
        val m = AUSLOESER.find(t) ?: return null
        return t.substring(m.value.length).trim()
    }

    fun anzahl(ctx: Context): Int = try {
        val f = datei(ctx); if (!f.exists()) 0 else f.readLines().count { it.isNotBlank() }
    } catch (_: Exception) { 0 }

    /**
     * Marker setzen. `was` ist, was du dazu gesagt hast ("er hat den Wecker nicht gestellt") –
     * darf leer sein, dann fragt er einmal nach.
     */
    fun setzen(ctx: Context, was: String): String {
        val o = JSONObject()
        val jetzt = System.currentTimeMillis()
        o.put("t", jetzt).put("zeit", SimpleDateFormat("yyyy-MM-dd HH:mm:ss", de).format(Date(jetzt)))
        o.put("wo", "Handy")
        o.put("was", was)
        try { o.put("version", ctx.packageManager.getPackageInfo(ctx.packageName, 0).versionName ?: "") } catch (_: Exception) {}
        // Umstände
        val u = JSONObject()
        try { u.put("modus", Modes.current(ctx).ifBlank { "keiner" }) } catch (_: Exception) {}
        try {
            val bm = ctx.registerReceiver(null, android.content.IntentFilter(Intent.ACTION_BATTERY_CHANGED))
            val lvl = bm?.getIntExtra(android.os.BatteryManager.EXTRA_LEVEL, -1) ?: -1
            if (lvl >= 0) u.put("akku", lvl)
        } catch (_: Exception) {}
        try {
            val am = ctx.getSystemService(Context.AUDIO_SERVICE) as android.media.AudioManager
            u.put("medien_laut", am.getStreamVolume(android.media.AudioManager.STREAM_MUSIC))
            u.put("klingelton", when (am.ringerMode) {
                android.media.AudioManager.RINGER_MODE_SILENT -> "stumm"
                android.media.AudioManager.RINGER_MODE_VIBRATE -> "vibration"; else -> "normal" })
            u.put("musik_laeuft", am.isMusicActive)
        } catch (_: Exception) {}
        try { u.put("gekoppelt", Link.paired(ctx)) } catch (_: Exception) {}
        try { u.put("bildschirm_an", (ctx.getSystemService(Context.POWER_SERVICE) as android.os.PowerManager).isInteractive) } catch (_: Exception) {}
        o.put("umstaende", u)
        // Gespräch
        val g = JSONArray(); synchronized(sätze) { sätze.forEach { g.put(it) } }
        o.put("gespraech", g)
        // Hören (nur wenn die Aufnahme gerade mitschreibt)
        try { o.put("hoeren", Hoeren.stand()) } catch (_: Exception) {}
        // Letzter Fehler, wenn er frisch ist (letzte 10 Minuten)
        if (letzterFehler.isNotBlank() && jetzt - letzterFehlerZeit < 600_000L)
            o.put("letzter_fehler", JSONObject().put("text", letzterFehler).put("vor_sekunden", (jetzt - letzterFehlerZeit) / 1000))

        schreiben(ctx, o)
        // Kopie an den PC, damit am Ende alles an einer Stelle liegt
        if (try { Link.paired(ctx) } catch (_: Exception) { false })
            Thread({ try { Link.command(ctx, JSONObject().put("type", "marker").put("eintrag", o), 15_000) } catch (_: Exception) {} }, "jarvis-marker").start()

        val n = anzahl(ctx)
        if (was.isBlank()) wartet = System.currentTimeMillis() + 180_000L
        return if (was.isBlank())
            "Marker $n gesetzt, Sir. Ich habe festgehalten, was gerade lief. Was hätte ich stattdessen tun sollen?"
        else "Marker $n gesetzt: $was"
    }

    /** Er hat nach einem Marker ohne Beschreibung nachgefragt – bis wann der nächste Satz dazugehört. */
    @Volatile private var wartet: Long = 0L
    private val BEFEHL = Regex("^(?:mach|stell|öffne|starte|spiel|schick|ruf|zeig|sag|lies|such|geh|komm|hör|setz|schalt|nimm|wie |was |wann |wo |warum |wer )", RegexOption.IGNORE_CASE)

    /** Nachtrag: der Satz direkt nach einem Marker ohne Beschreibung gehört noch dazu. */
    fun nachtragen(ctx: Context, text: String): Boolean {
        if (wartet == 0L || System.currentTimeMillis() > wartet) { wartet = 0L; return false }
        if (text.isBlank() || BEFEHL.containsMatchIn(text.trim())) { wartet = 0L; return false }
        wartet = 0L
        val f = datei(ctx)
        if (!f.exists()) return false
        return try {
            val zeilen = f.readLines().toMutableList()
            val i = zeilen.indexOfLast { it.isNotBlank() }
            if (i < 0) return false
            val o = JSONObject(zeilen[i])
            if (System.currentTimeMillis() - o.optLong("t") > 180_000L || o.optString("was").isNotBlank()) return false
            o.put("was", text.trim())
            zeilen[i] = o.toString()
            f.writeText(zeilen.joinToString("\n") + "\n")
            true
        } catch (_: Exception) { false }
    }

    private fun schreiben(ctx: Context, o: JSONObject) {
        try {
            val f = datei(ctx)
            f.appendText(o.toString() + "\n")
            // Über drei Monate darf das wachsen, aber nicht endlos
            val zeilen = f.readLines().filter { it.isNotBlank() }
            if (zeilen.size > MAX_ZEILEN) f.writeText(zeilen.takeLast(MAX_ZEILEN).joinToString("\n") + "\n")
        } catch (_: Exception) {}
    }

    fun alle(ctx: Context): JSONArray {
        val a = JSONArray()
        try { datei(ctx).readLines().forEach { if (it.isNotBlank()) try { a.put(JSONObject(it)) } catch (_: Exception) {} } } catch (_: Exception) {}
        return a
    }

    /** Lesbarer Bericht über alle Marker – das, was am Ende des Tests weitergegeben wird. */
    fun bericht(ctx: Context): String {
        val a = alle(ctx)
        val sb = StringBuilder()
        sb.append("# Vector – Marker aus dem Langzeittest\n\n")
        sb.append("Gerät: Handy · Einträge: ${a.length()}")
        if (a.length() > 0) sb.append(" · von ${a.optJSONObject(0)?.optString("zeit")} bis ${a.optJSONObject(a.length() - 1)?.optString("zeit")}")
        sb.append("\n\n")
        for (i in 0 until a.length()) {
            val o = a.optJSONObject(i) ?: continue
            sb.append("## ").append(i + 1).append(". ").append(o.optString("zeit")).append(" · ").append(o.optString("wo", "Handy")).append("\n")
            val was = o.optString("was")
            sb.append("**Was schiefging:** ").append(if (was.isBlank()) "_(nichts dazugesagt)_" else was).append("\n\n")
            o.optJSONObject("umstaende")?.let { u ->
                sb.append("**Umstände:** ")
                sb.append(u.keys().asSequence().joinToString(", ") { k -> "$k ${u.opt(k)}" })
                sb.append("\n\n")
            }
            o.optJSONArray("gespraech")?.takeIf { it.length() > 0 }?.let { g ->
                sb.append("**Kurz davor:**\n")
                for (j in 0 until g.length()) g.optJSONObject(j)?.let { z ->
                    sb.append("- ").append(if (z.optString("wer") == "du") "Du" else "Vector").append(": ").append(z.optString("text")).append("\n")
                }
                sb.append("\n")
            }
            o.optJSONObject("letzter_fehler")?.let { sb.append("**Letzter Fehler:** ").append(it.optString("text")).append("\n\n") }
            o.optJSONObject("hoeren")?.let { sb.append("**Hören:** ").append(it.toString().take(600)).append("\n\n") }
            if (o.has("version")) sb.append("_App ").append(o.optString("version")).append("_\n\n")
            sb.append("---\n\n")
        }
        return sb.toString()
    }

    /** Bericht als Datei zum Weitergeben. */
    fun teilen(ctx: Context): String {
        val a = alle(ctx)
        if (a.length() == 0) return "Es gibt noch keine Marker."
        return try {
            val out = File(ctx.cacheDir, "Vector-Marker-Handy.md")
            out.writeText(bericht(ctx))
            val uri = FileProvider.getUriForFile(ctx, ctx.packageName + ".files", out)
            val i = Intent(Intent.ACTION_SEND).setType("text/markdown")
                .putExtra(Intent.EXTRA_STREAM, uri).putExtra(Intent.EXTRA_SUBJECT, "Vector-Marker (${a.length()})")
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
            ctx.startActivity(Intent.createChooser(i, "Marker schicken").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
            "${a.length()} Marker – ich hab dir den Bericht zum Teilen aufgemacht."
        } catch (e: Exception) { "Ging nicht: ${e.message}" }
    }

    fun leeren(ctx: Context): String {
        val n = anzahl(ctx)
        try { datei(ctx).delete() } catch (_: Exception) {}
        prefs(ctx).edit().putLong("marker_geleert", System.currentTimeMillis()).apply()
        return "$n Marker gelöscht."
    }
}

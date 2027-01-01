package de.skyler.jarvis

import android.Manifest
import android.content.ContentUris
import android.content.ContentValues
import android.content.Context
import android.content.pm.PackageManager
import android.graphics.Color
import android.os.Handler
import android.os.Looper
import android.provider.CalendarContract
import androidx.core.content.ContextCompat
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.TimeZone

/**
 * Die Farben aus TimeTree haben eine Bedeutung („Grün = Mama“). Welche es gibt und welcher Termin welche hat, schickt der PC
 * mit seinem Stand (pc_timetree.farben); wofür sie stehen, trägt man in den Einstellungen ein (ttfarben.js) oder sagt es ihr.
 * Die Bedeutungen wandern als gemeinsame Einstellung „tt_bedeutung“ auch zum PC.
 */
object TimeTree {
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    private var ts = -1L; private var stand = JSONObject()
    @Synchronized private fun vomPc(ctx: Context): JSONObject {
        val p = prefs(ctx); val t = p.getLong("snap_ts", 0L); if (t == ts) return stand
        ts = t; stand = try { JSONObject(p.getString("brain_snap", "{}") ?: "{}").optJSONObject("tt") ?: JSONObject() } catch (_: Exception) { JSONObject() }; return stand
    }
    private fun bedeutung(ctx: Context) = try { JSONObject(prefs(ctx).getString("tt_bedeutung", "{}") ?: "{}") } catch (_: Exception) { JSONObject() }

    /** Deutscher Name zum Farbwert, so wie man ihn sagen würde */
    fun farbname(hex: String): String {
        val c = try { Color.parseColor(hex.take(7)) } catch (_: Exception) { return "" }
        val h = FloatArray(3); Color.colorToHSV(c, h)
        return when {
            h[2] < 0.22f -> "Schwarz"; h[1] < 0.14f -> if (h[2] > 0.92f) "Weiß" else "Grau"
            h[0] in 14f..44f && h[2] < 0.66f -> "Braun"
            h[0] < 14f || h[0] >= 346f -> if (h[1] < 0.5f && h[2] > 0.85f) "Rosa" else "Rot"
            h[0] < 41f -> "Orange"; h[0] < 68f -> "Gelb"; h[0] < 160f -> if (h[0] < 95f) "Hellgrün" else "Grün"
            h[0] < 196f -> "Türkis"; h[0] < 215f -> "Hellblau"; h[0] < 255f -> "Blau"; h[0] < 292f -> "Lila"; else -> "Rosa"
        }
    }
    /** Eigene Namen aus TimeTree bleiben, die vorgegebenen englischen werden zur deutschen Farbe. */
    private val STANDARD = Regex("(?i)(?:(?:emerald|modern|deep|sky|pastel|midnight|apple|french|coral|bright|soft|light|dark|navy|royal|olive|forest|lime|mint|hot)\\s+)*(?:green|cyan|blue|brown|black|red|rose|pink|orange|violet|purple|yellow|gr[ae]y|white|teal|turquoise|lavender)")
    private fun anzeige(f: JSONObject): String { val n = f.optString("n").trim(); val d = farbname(f.optString("c")); return if (n.isEmpty() || STANDARD.matches(n)) d.ifEmpty { n.ifEmpty { "Farbe" } } else if (d.isEmpty() || n.contains(d, true)) n else "$n ($d)" }
    /** Hat die Farbe in TimeTree einen eigenen Namen („Familie“), gilt der, solange nichts anderes eingetragen ist. */
    private fun eigen(f: JSONObject) = f.optString("n").trim().let { if (STANDARD.matches(it)) "" else it }
    private fun liste(ctx: Context): List<JSONObject> { val a = vomPc(ctx).optJSONArray("farben") ?: return emptyList(); return (0 until a.length()).mapNotNull { a.optJSONObject(it) } }

    /** Für die Einstellungen: [{k, n, c, b, bsp}] */
    fun farben(ctx: Context): String {
        val b = bedeutung(ctx); val l = liste(ctx); val doppelt = l.groupingBy { anzeige(it) }.eachCount()
        val zahl = HashMap<String, Int>(); val out = JSONArray()
        for (f in l) { var n = anzeige(f); if ((doppelt[n] ?: 0) > 1) { val i = (zahl[n] ?: 0) + 1; zahl[n] = i; n = "$n $i" }
            out.put(JSONObject().put("k", f.optString("k")).put("n", n).put("c", f.optString("c").take(7)).put("b", b.optString(f.optString("k"))).put("tn", eigen(f)).put("bsp", f.optJSONArray("bsp") ?: JSONArray())) }
        return JSONObject().put("farben", out).put("gefaerbt", prefs(ctx).getBoolean("tt_gefaerbt", false)).put("rest", prefs(ctx).getString("tt_rest", "")).toString()
    }
    fun setze(ctx: Context, k: String, wert: String) {
        if (k.isBlank()) return
        val b = bedeutung(ctx); val w = wert.trim().take(40); if (w.isEmpty()) b.remove(k) else b.put(k, w)
        prefs(ctx).edit().putString("tt_bedeutung", b.toString()).apply()
        Thread { try { Link.pushSettings(ctx) } catch (_: Exception) {} }.start()
        if (w.isNotEmpty()) main.post { erstesMal(ctx) }
    }

    /** Wofür die Farbe dieses Termins steht („Mama“), sonst leer */
    fun wer(ctx: Context, titel: String, beginn: Long, ganztags: Boolean): String {
        val k = kennung(ctx, titel, beginn, ganztags); if (k.isEmpty()) return ""
        return bedeutung(ctx).optString(k).ifEmpty { liste(ctx).firstOrNull { it.optString("k") == k }?.let { eigen(it) } ?: "" }
    }
    /** Titel vergleichbar machen: ohne Symbole, Satzzeichen und doppelte Leerzeichen */
    private fun norm(t: String) = t.lowercase().replace(Regex("[^\\p{L}\\p{N}]+"), " ").trim().ifEmpty { t.trim() }
    private var idxTs = -2L; private var idx: Map<String, List<Pair<Int, List<String>>>> = emptyMap()
    /** Vom PC kommt: Titel -> [[Nummer der Farbe, Zeit, Zeit, …], …] */
    @Synchronized private fun index(ctx: Context): Map<String, List<Pair<Int, List<String>>>> {
        val o = vomPc(ctx).optJSONObject("ev") ?: JSONObject(); if (idxTs == ts) return idx
        val m = HashMap<String, MutableList<Pair<Int, List<String>>>>()
        for (k in o.keys()) { val l = o.optJSONArray(k) ?: continue; for (i in 0 until l.length()) { val a = l.optJSONArray(i) ?: continue; m.getOrPut(norm(k)) { ArrayList() }.add(a.optInt(0) to (1 until a.length()).map { a.optString(it) }) } }
        idxTs = ts; idx = m; return m
    }
    /**
     * Farbe eines Termins und wie sicher sie ist: 1 = Titel und Zeit genau, 2 = gleicher Titel am selben Tag (oder der Titel ist etwas länger),
     * 3 = nur der Titel, der in TimeTree aber immer dieselbe Farbe hat (verschobene Termine, die Google noch am alten Tag hat). 0 = nicht gefunden.
     */
    private fun treffer(ctx: Context, titel: String, beginn: Long, ganztags: Boolean): Pair<String, Int> {
        val m = index(ctx); val n = norm(titel); val z = SimpleDateFormat("yyMMddHHmm", Locale.US).apply { if (ganztags) timeZone = TimeZone.getTimeZone("UTC") }.format(Date(beginn)); val tag = z.take(6)
        fun k(nr: Int) = vomPc(ctx).optJSONArray("farben")?.optJSONObject(nr)?.optString("k") ?: ""
        val g = m[n] ?: emptyList()
        g.firstOrNull { z in it.second }?.let { return k(it.first) to 1 }
        g.filter { f -> f.second.any { it.startsWith(tag) } }.map { it.first }.distinct().let { if (it.size == 1) return k(it[0]) to 2 }
        if (g.isEmpty() && n.length >= 5) m.filter { (t, _) -> t.length >= 5 && (t.startsWith("$n ") || n.startsWith("$t ")) }.values.flatten().filter { f -> f.second.any { it.startsWith(tag) } }.map { it.first }.distinct().let { if (it.size == 1) return k(it[0]) to 2 }
        g.map { it.first }.distinct().let { if (it.size == 1) return k(it[0]) to 3 }
        return "" to 0
    }
    private fun kennung(ctx: Context, titel: String, beginn: Long, ganztags: Boolean) = treffer(ctx, titel, beginn, ganztags).first

    // --- Google Kalender einfärben -----------------------------------------------------------------------------
    private val main = Handler(Looper.getMainLooper())
    private val gleich = HashMap<String, Runnable>()
    @Volatile private var laeuft = false
    private fun abstand(a: Int, b: Int): Double {   // wie verschieden zwei Farben aussehen: Farbton zählt am meisten
        val x = FloatArray(3); val y = FloatArray(3); Color.colorToHSV(a, x); Color.colorToHSV(b, y)
        val h = Math.abs(x[0] - y[0]).let { minOf(it, 360f - it) } / 180.0; val s = minOf(x[1], y[1]).toDouble()
        return h * 3.2 * (0.25 + 0.75 * s) * minOf(1.0, s * 3) + Math.abs(x[1] - y[1]) * 0.6 + Math.abs(x[2] - y[2]) * 0.8
    }
    /** Die Terminfarben, die Google für dieses Konto kennt: Schlüssel -> Farbe */
    private fun google(ctx: Context, konto: String): Map<String, Int> {
        val out = LinkedHashMap<String, Int>()
        ctx.contentResolver.query(CalendarContract.Colors.CONTENT_URI, arrayOf(CalendarContract.Colors.COLOR_KEY, CalendarContract.Colors.COLOR),
            "${CalendarContract.Colors.ACCOUNT_NAME}=? AND ${CalendarContract.Colors.ACCOUNT_TYPE}=? AND ${CalendarContract.Colors.COLOR_TYPE}=${CalendarContract.Colors.TYPE_EVENT}",
            arrayOf(konto, "com.google"), null)?.use { c -> while (c.moveToNext()) out[c.getString(0) ?: continue] = c.getInt(1) or (0xFF shl 24) }
        return out
    }
    /** Jede TimeTree-Farbe bekommt eine ähnliche Google-Farbe, möglichst jede eine eigene: so lange tauschen, bis es insgesamt am besten passt. */
    fun zuordnen(farben: List<Pair<String, Int>>, google: Map<String, Int>): Map<String, String> {
        val g = google.keys.toList(); if (g.isEmpty() || farben.isEmpty()) return emptyMap()
        val d = farben.map { f -> g.map { k -> abstand(f.second, google.getValue(k)).let { it * it } } }
        fun preis(a: IntArray) = a.indices.sumOf { d[it][a[it]] } + 0.2 * (a.size - a.toSet().size)
        var a = IntArray(farben.size) { i -> d[i].indices.minByOrNull { d[i][it] }!! }; var p = preis(a)
        while (true) {
            var best: IntArray? = null
            for (i in a.indices) for (k in g.indices) {
                val n = a.copyOf(); n[i] = k; preis(n).let { if (it < p - 1e-9) { p = it; best = n } }
                for (j in a.indices) if (j != i) { val m = n.copyOf(); m[j] = a[i]; preis(m).let { if (it < p - 1e-9) { p = it; best = m } } }
            }
            a = best ?: break
        }
        return farben.indices.associate { farben[it].first to g[a[it]] }
    }

    /**
     * Termine im Google Kalender wie in TimeTree färben. Nur Termine, die es in TimeTree gibt (siehe treffer); was übrig bleibt, steht mit Grund in „tt_rest“.
     * [alle] = auch schon gefärbte überschreiben (das erste Mal und per Knopf), sonst nur neue. Gibt die Zahl der geänderten zurück, -1 = geht nicht.
     */
    @Synchronized fun faerben(ctx: Context, alle: Boolean, weg: Boolean = false): Int {
        if (ContextCompat.checkSelfPermission(ctx, Manifest.permission.WRITE_CALENDAR) != PackageManager.PERMISSION_GRANTED ||
            ContextCompat.checkSelfPermission(ctx, Manifest.permission.READ_CALENDAR) != PackageManager.PERMISSION_GRANTED) return -1
        val farben = liste(ctx).mapNotNull { f -> try { f.optString("k") to Color.parseColor(f.optString("c").take(7)) } catch (_: Exception) { null } }; if (farben.isEmpty()) return -1
        val unsere = try { JSONObject(prefs(ctx).getString("tt_termine", "{}") ?: "{}") } catch (_: Exception) { JSONObject() }
        val plan = HashMap<String, Map<String, String>>(); val gesehen = HashSet<Long>(); val neu = JSONObject(); var n = 0
        val jetzt = System.currentTimeMillis()
        val uri = CalendarContract.Instances.CONTENT_URI.buildUpon().also { ContentUris.appendId(it, jetzt - 92 * 86_400_000L); ContentUris.appendId(it, jetzt + 366 * 86_400_000L) }.build()
        class T(val id: Long, val titel: String, val von: Long, val ganz: Boolean, val farbe: String, val konto: String, val darf: Boolean)
        val l = ArrayList<T>()
        ctx.contentResolver.query(uri, arrayOf(CalendarContract.Instances.EVENT_ID, CalendarContract.Instances.TITLE, CalendarContract.Instances.BEGIN, CalendarContract.Instances.ALL_DAY,
            CalendarContract.Events.EVENT_COLOR_KEY, CalendarContract.Events.ACCOUNT_NAME, CalendarContract.Events.CALENDAR_ACCESS_LEVEL),
            "${CalendarContract.Events.ACCOUNT_TYPE}='com.google' AND ${CalendarContract.Events.VISIBLE}=1", null, null)?.use { c ->
            while (c.moveToNext()) l.add(T(c.getLong(0), c.getString(1) ?: "", c.getLong(2), c.getInt(3) == 1, c.getString(4) ?: "", c.getString(5) ?: "", c.getInt(6) >= CalendarContract.Calendars.CAL_ACCESS_CONTRIBUTOR)) }
        val fremd = LinkedHashSet<String>(); val gesperrt = LinkedHashSet<String>(); val abgelehnt = LinkedHashSet<String>()
        // Serien haben eine Nummer für alle Termine: erst die sicheren Treffer, dann die ungefähren
        for ((t, f) in l.map { it to treffer(ctx, it.titel, it.von, it.ganz) }.sortedBy { if (it.second.second == 0) 9 else it.second.second }) {
            if (t.id in gesehen) continue
            val (k, art) = f; if (k.isEmpty()) { if (t.darf && t.farbe.isEmpty() && t.von > jetzt - 86_400_000L && t.von < jetzt + 60 * 86_400_000L) fremd.add(t.titel.trim()); continue }
            gesehen.add(t.id); if (!t.darf) { gesperrt.add(t.titel.trim()); continue }
            val id = t.id.toString(); val vonUns = unsere.optString(id)
            val ziel = if (weg) "" else plan.getOrPut(t.konto) { zuordnen(farben, google(ctx, t.konto)) }[k]; if (ziel == null) { abgelehnt.add(t.titel.trim()); continue }
            // Selbst umgefärbte Termine bleiben nach dem ersten Mal in Ruhe, und immer, wenn nur der Titel passt
            val darf = if (weg) vonUns.isNotEmpty() && t.farbe == vonUns else (alle && art < 3) || t.farbe.isEmpty() || (vonUns.isNotEmpty() && t.farbe == vonUns)
            if (!darf) { if (vonUns.isNotEmpty() && !weg) neu.put(id, vonUns); continue }
            if (t.farbe != ziel) {
                val v = ContentValues(); if (ziel.isEmpty()) v.putNull(CalendarContract.Events.EVENT_COLOR_KEY) else v.put(CalendarContract.Events.EVENT_COLOR_KEY, ziel)
                val ok = try { ctx.contentResolver.update(ContentUris.withAppendedId(CalendarContract.Events.CONTENT_URI, t.id), v, null, null) > 0 } catch (_: Exception) { false }
                if (ok) n++ else { abgelehnt.add(t.titel.trim()); continue }
            }
            if (!weg) neu.put(id, ziel)
        }
        fun namen(x: Set<String>) = x.filter { it.isNotEmpty() }.let { it.take(5).joinToString(", ") + if (it.size > 5) " und ${it.size - 5} weitere" else "" }
        val rest = if (weg) "" else listOfNotNull(
            namen(fremd).ifEmpty { null }?.let { "Nicht in TimeTree gefunden: $it." },
            namen(gesperrt).ifEmpty { null }?.let { "Der Kalender erlaubt nur Lesen: $it." },
            namen(abgelehnt).ifEmpty { null }?.let { "Google hat die Farbe nicht angenommen: $it." }).joinToString(" ")
        prefs(ctx).edit().putString("tt_rest", rest).putInt("tt_fassung", 2).putString("tt_termine", neu.toString()).putBoolean("tt_gefaerbt", !weg && (n > 0 || neu.length() > 0)).putBoolean("tt_aus", weg).apply()
        return n
    }
    /** Nach dem Eintragen der Bedeutungen: beim ersten Mal alle Termine färben, kurz nachdem nichts mehr getippt wurde. */
    private fun erstesMal(ctx: Context) {
        val p = prefs(ctx); if (p.getBoolean("tt_gefaerbt", false) || p.getBoolean("tt_aus", false)) return
        gleich.remove("x")?.let { main.removeCallbacks(it) }
        val r = Runnable { if (!p.getBoolean("tt_gefaerbt", false)) starten(ctx.applicationContext, false) }; gleich["x"] = r; main.postDelayed(r, 40_000L)
    }
    /** Knopf in den Einstellungen oder das erste Mal von selbst; Ergebnis kommt als Ereignis „ttfarben“ und im Hintergrund als Meldung. */
    fun starten(ctx: Context, weg: Boolean) {
        if (laeuft) return; laeuft = true
        Thread {
            val n = try { faerben(ctx, true, weg) } catch (_: Exception) { -1 }; laeuft = false
            val t = when { n < 0 -> "Das ging nicht. Ich brauche den Kalender-Zugriff und die Farben vom PC."
                n == 0 -> if (weg) "Es war nichts zurückzusetzen." else "Ich habe keine Termine gefunden, die ich ändern müsste."
                weg -> "$n ${if (n == 1) "Termin hat" else "Termine haben"} wieder die normale Farbe."
                else -> "$n ${if (n == 1) "Termin ist" else "Termine sind"} jetzt im Google Kalender so gefärbt wie in TimeTree." }
            Bus.emit("ttfarben", JSONObject().put("text", t))
            if (n > 0 && !JarvisService.appVisible) Alltag.melden(ctx, 377, "Kalender eingefärbt", t)
        }.start()
    }
    private var zuletzt = 0L
    /** Ab und zu: neue Termine aus TimeTree bekommen ihre Farbe auch. */
    fun nachfaerben(ctx: Context) {
        val t = System.currentTimeMillis(); if (t - zuletzt < 30 * 60_000L || !prefs(ctx).getBoolean("tt_gefaerbt", false)) return; zuletzt = t
        Thread { try { faerben(ctx, prefs(ctx).getInt("tt_fassung", 1) < 2) } catch (_: Exception) {} }.start()
    }

    private val SAGT = Regex("(?i)^(?:lumi[, ]+)?(?:die farbe |merk dir[,:]? )?(hellgrün|hellblau|grün|blau|rot|gelb|orange|lila|violett|rosa|pink|türkis|braun|schwarz|grau|weiß)(?:e termine)? (?:heißt|heißen|bedeutet|bedeuten|steht für|stehen für|ist|sind|gehört|gehören) (.+)$")
    private val ORT = Regex("(?i)\\s*\\b(?:im|in meinem|in unserem|in|bei|auf) (?:kalender|time ?tree)\\b\\s*")
    fun handle(ctx: Context, text: String): String? {
        if (!Regex("(?i)kalender|time ?tree|die farbe|termine").containsMatchIn(text)) return null
        val t = text.trim().trimEnd('.', '!', '?').replace(ORT, " ").trim()
        val m = SAGT.find(t) ?: return null
        val farbe = m.groupValues[1].lowercase().replace("violett", "lila").replace("pink", "rosa"); val was = m.groupValues[2].trim().removePrefix("immer ").trim().take(40).ifEmpty { return null }
        val l = liste(ctx); if (l.isEmpty()) return "Ich kenne deine TimeTree-Farben noch nicht. Dafür muss ich einmal am PC laufen und TimeTree abgleichen."
        val passt = l.filter { farbname(it.optString("c")).lowercase() == farbe }.ifEmpty { l.filter { farbname(it.optString("c")).lowercase().endsWith(farbe) } }
        if (passt.isEmpty()) return "${m.groupValues[1].replaceFirstChar { it.uppercase() }} finde ich in TimeTree nicht."
        if (passt.size > 1) return "Davon gibt es mehrere. Stell es bitte in den Einstellungen unter Allgemein bei den TimeTree-Farben ein."
        setze(ctx, passt[0].optString("k"), was.replaceFirstChar { it.uppercase() })
        return "Gemerkt. ${m.groupValues[1].replaceFirstChar { it.uppercase() }} steht im Kalender für ${was.replaceFirstChar { it.uppercase() }}."
    }
}

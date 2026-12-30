package de.skyler.jarvis

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.location.Location
import android.os.Build
import android.util.Log
import androidx.core.app.NotificationCompat
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.concurrent.Executors
import kotlin.math.ceil

/**
 * Ankunft ankündigen: EINE Rechnung und EINE Nachricht pro Fahrt.
 *  - Bei jedem Standort: Womit bist du unterwegs, bist du auf einer gelernten Strecke, wie lange noch? (Rechnung: Fahrtweg.kt)
 *  - Mit dem Rad auf der gewohnten Strecke merkt er es von selbst, man muss nichts sagen. Im Auto schickt er nie.
 *  - Stimmt die angesagte Zeit nicht mehr (langsamer, Halt beim Einkaufen), korrigiert er sich, höchstens zweimal pro Fahrt.
 *  - Nach jeder Fahrt vergleicht er Ansage und echte Ankunft und wird dadurch genauer.
 *  - Ist er nicht sicher (neue Strecke oder dort geht es oft woanders hin), fragt er einmal.
 *  - Einstellungen → Unterwegs zeigt Strecke, Sendepunkt und die Restzeit (ankunft.js).
 */
object Ankunft {
    private const val TAG = "JarvisAnkunft"
    private const val CH = "jarvis_fahrt"
    private const val NID = 366
    private const val SPERRE = 90 * 60_000L       // so lange bekommt dieselbe Nummer für denselben Ort keine zweite Nachricht
    private val de = Locale.GERMANY
    private val werk = Executors.newSingleThreadExecutor { Thread(it, "jarvis-ankunft") }   // alles nacheinander, nie zwei Rechnungen gleichzeitig

    private class Ziel(val name: String, val wer: LinkedHashSet<String>, val p: Route.P, val wege: List<Fahrtweg.Weg>, val typ: Fahrtweg.Weg?, val andere: Int) {
        val sicher get() = wege.size >= 2 && wege.size.toDouble() / (wege.size + andere) >= .6
    }

    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    fun vorlauf(ctx: Context) = prefs(ctx).getInt("ankunft_min", 3).coerceIn(2, 10)
    private fun uhr(t: Long) = SimpleDateFormat("H:mm", de).format(Date(t))
    private fun schoen(s: String) = s.split(" ").joinToString(" ") { if (it in setOf("und", "der", "die", "das", "am", "im", "bei")) it else it.replaceFirstChar { c -> c.uppercase() } }

    /** Genau und oft orten (GPS alle 20 s)? Nur, solange du fährst und ein Ziel in der Nähe liegt. Sonst reicht die sparsame, grobe Ortung. */
    @Volatile var fein = false; private set
    private var spur = ArrayList<Fahrtweg.Punkt>()
    private var letzte = ArrayList<Fahrtweg.Punkt>()       // die gerade beendete Fahrt, zum Lernen
    private val grob = ArrayList<Fahrtweg.Punkt>()         // die letzten Minuten, auch ungenaue Standorte
    private val gefragt = HashSet<String>()
    private val erinnert = HashSet<String>()
    private var live: JSONObject? = null
    private var liveWege: List<Fahrtweg.Weg> = emptyList()   // die gelernten Fahrten, denen du gerade folgst
    private var haltOrt: Fahrtweg.Punkt? = null; private var haltName = ""
    @Volatile private var bild = "{}"

    // --- Standorte ------------------------------------------------------------------------------------------------
    fun onFix(ctx: Context, l: Location) {
        val app = ctx.applicationContext
        val p = Fahrtweg.Punkt(l.time, l.latitude, l.longitude, if (l.hasAccuracy()) l.accuracy.toDouble() else 60.0,
            if (l.hasSpeed() && l.hasAccuracy() && l.accuracy < 35) l.speed * 3.6 else -1.0)
        werk.execute { try { neu(app, p) } catch (e: Throwable) { Log.w(TAG, "fix: $e") } }
    }

    private fun ende(ctx: Context) {
        synchronized(this) { if (spur.size >= 5) letzte = ArrayList(spur); spur.clear() }
        gefragt.clear(); erinnert.clear(); live = null; liveWege = emptyList(); haltOrt = null; haltName = ""; fein = false
        prefs(ctx).edit().remove("ankunft_antwort").apply()
        ctx.getSystemService(NotificationManager::class.java).cancel(NID)
    }

    private fun neu(ctx: Context, p: Fahrtweg.Punkt) {
        if (System.currentTimeMillis() - p.t > 3 * 60_000L) return
        grob.add(p); while (p.t - grob.first().t > 6 * 60_000L) grob.removeAt(0)
        val g0 = grob.first()
        fein = !Alltag.atHomeWifi && (offen(ctx) != null || Fahrtweg.meter(g0.lat, g0.lon, p.lat, p.lon) > maxOf(250.0, p.acc, g0.acc)) &&
            ziele(ctx).any { Fahrtweg.meter(p.lat, p.lon, it.p.lat, it.p.lon) in 130.0..8000.0 }
        if (p.acc > 150) return
        val vor = spur.lastOrNull(); if (vor != null && p.t - vor.t < 4_000) return
        if (vor != null && p.t - vor.t > 20 * 60_000L) ende(ctx)
        val heim = Route.home(ctx)
        if (Alltag.atHomeWifi || heim != null && Fahrtweg.meter(p.lat, p.lon, heim.lat, heim.lon) < 150) { if (spur.isNotEmpty()) ende(ctx); bauen(ctx); return }
        synchronized(this) {
            // Acht Minuten am selben Fleck (Schule, Laden): Dort fängt die nächste Fahrt neu an
            val alt = spur.indexOfLast { p.t - it.t >= 8 * 60_000L }
            if (alt >= 0 && spur.subList(alt, spur.size).all { Fahrtweg.meter(it.lat, it.lon, p.lat, p.lon) < 130 }) spur.clear()
            spur.add(p); while (spur.size > 1200) spur.removeAt(0)
        }
        halt(p); try { nachsehen(ctx) } catch (e: Exception) { Log.w(TAG, "nachsehen: $e") }
        rechnen(ctx); bauen(ctx)
    }

    /** Aufgezeichnete Fahrt ab [start] als [Zeit, Breite, Länge] (dichter als die Minuten-Punkte), oder null. Für das Lernen der Strecke. */
    fun aufzeichnung(start: Long): JSONArray? = synchronized(this) {
        val q = (if (spur.size >= 5) spur else letzte).filter { it.t >= start - 60_000L }
        if (q.size < 5 || q.first().t - start > 3 * 60_000L || System.currentTimeMillis() - q.last().t > 10 * 60_000L) return null
        val a = JSONArray(); var z: Fahrtweg.Punkt? = null
        for (x in q) { val v = z; if (v == null || Fahrtweg.meter(v.lat, v.lon, x.lat, x.lon) > maxOf(40.0, x.acc)) { a.put(JSONArray().put(x.t).put(x.lat).put(x.lon)); z = x } }
        a
    }
    fun warAuto(start: Long): Boolean = synchronized(this) { Fahrtweg.womit((if (spur.size >= 5) spur else letzte).filter { it.t >= start - 60_000L }) == "auto" }

    // --- Ziele und gelernte Strecken ------------------------------------------------------------------------------
    private var zieleUm = 0L; private var strasseFehlt = false
    private var zieleFuer = ""; private var zieleListe: List<Ziel> = emptyList()

    private fun pfad(o: JSONObject): List<DoubleArray> { val a = o.optJSONArray("path") ?: return emptyList(); return (0 until a.length()).map { a.getJSONArray(it).let { q -> doubleArrayOf(q.getDouble(0), q.getDouble(1)) } } }

    private fun ort(ctx: Context, name: String): Route.P? = if (Route.bekannt(ctx, name) || name.any { it.isDigit() } || name.contains(',')) Route.place(ctx, name) else null

    private fun ziele(ctx: Context): List<Ziel> {
        val g = gesagt(ctx)
        val fuer = listOf(prefs(ctx).getString("ankunft", ""), prefs(ctx).getString("orte", ""), prefs(ctx).getString("wege", ""), vorlauf(ctx), Alltag.fahrtenStand(ctx), g?.optString("name"), g?.optString("wer")).joinToString("|")
        // Fehlt noch ein Straßenverlauf (kein Netz), alle halbe Stunde nochmal versuchen
        if (fuer == zieleFuer && !(strasseFehlt && System.currentTimeMillis() - zieleUm > 31 * 60_000L)) return zieleListe
        var fehlt = false
        val roh = ArrayList<Triple<String, LinkedHashSet<String>, Route.P>>()
        fun dazu(name: String, wer: String) {
            val p = ort(ctx, name) ?: run { fehlt = true; return }
            val da = roh.indexOfFirst { Route.distKm(it.third, p) < .25 }   // „Opa“ und „Oma und Opa“ sind derselbe Ort
            if (da < 0) roh.add(Triple(name, linkedSetOf(wer), p))
            else { roh[da].second.add(wer); if (name.length > roh[da].first.length) roh[da] = Triple(name, roh[da].second, roh[da].third) }
        }
        for ((n, w) in Route.lines(ctx, "ankunft")) dazu(n, w)
        if (g != null) { val w = g.optString("wer"); if (w.isNotBlank()) dazu(g.optString("name"), w) }
        val alle = Alltag.fahrten(ctx).filter { it.optString("mode") == "rad" }.map { it to pfad(it) }.filter { it.second.size >= 3 }
        zieleListe = roh.map { (name, wer, p) ->
            val hin = alle.filter { (_, w) -> Fahrtweg.meter(w.last()[0], w.last()[1], p.lat, p.lon) < 400 }
            val tempo = Fahrtweg.mitte(hin.map { (o, _) -> o.optDouble("km") / maxOf(1.0, o.optDouble("min")) })
            val gut = hin.filter { (o, _) -> hin.size < 4 || o.optDouble("km") / maxOf(1.0, o.optDouble("min")) < tempo * 1.35 }.takeLast(20)   // Ausreißer (alte Autofahrten) raus
            val wege = gut.mapNotNull { (o, w) -> Fahrtweg.weg(w, o.optDouble("min"), o.optJSONArray("zeiten")?.let { z -> DoubleArray(z.length()) { i -> z.getDouble(i) } }, p.lat, p.lon)?.let { roh ->
                    val s = Strassen.zu(ctx, "${o.optLong("start")}|1", roh.pts) { werk.execute { zieleFuer = ""; try { bauen(ctx) } catch (e: Exception) { Log.w(TAG, "strasse: $e") } } }
                    if (s.isNullOrEmpty()) roh else Fahrtweg.aufStrasse(roh, s) } }
            val typ = Fahrtweg.typisch(wege)
            Ziel(schoen(name), wer, p, wege, typ, typ?.let { t -> Fahrtweg.andere(t, vorlauf(ctx).toDouble(), alle.filter { a -> hin.none { it.first === a.first } }.takeLast(60).map { it.second }) } ?: 0)
        }
        if (!fehlt) zieleFuer = fuer
        zieleUm = System.currentTimeMillis(); strasseFehlt = zieleListe.any { z -> z.wege.any { !it.strasse } }
        return zieleListe
    }

    // --- „Ich fahre jetzt zu …“ und feste Wege ---------------------------------------------------------------------
    /** [fest] = aus einem festen Weg (nicht gesagt), [bahn] = ein Stück geht mit der Bahn: dann stört hohes Tempo davor nicht. */
    fun merken(ctx: Context, name: String, wer: String, min: Double, bahn: Boolean, fest: Boolean) {
        prefs(ctx).edit().putString("ankunft_gesagt", JSONObject().put("name", name).put("wer", wer).put("start", System.currentTimeMillis()).put("min", min).put("bahn", bahn).put("fest", fest).toString())
            .remove("ankunft_antwort").apply()
    }
    private fun gesagt(ctx: Context): JSONObject? = try {
        JSONObject(prefs(ctx).getString("ankunft_gesagt", "") ?: "").takeIf { System.currentTimeMillis() - it.optLong("start") < 3 * 3_600_000L }
    } catch (_: Exception) { null }
    /** Läuft schon ein gesagtes Ziel? Dann überschreibt ein fester Weg es nicht. */
    fun hatZiel(ctx: Context) = gesagt(ctx) != null

    /** „Ja“/„Nein“ auf „Fährst du zu …?“ und „Nicht schicken“ in der Fahrt-Anzeige */
    fun antwort(ctx: Context, name: String, ja: Boolean) {
        prefs(ctx).edit().putString("ankunft_antwort", JSONObject().put("name", name).put("ja", ja).put("t", System.currentTimeMillis()).toString()).commit()
        val nm = ctx.getSystemService(NotificationManager::class.java); nm.cancel(363); if (!ja) nm.cancel(NID)
        val app = ctx.applicationContext
        werk.execute { try { if (spur.isNotEmpty()) rechnen(app); bauen(app) } catch (e: Throwable) { Log.w(TAG, "antwort: $e") } }
    }

    // --- Halt unterwegs und Korrektur --------------------------------------------------------------------------------
    /** Steht er seit drei Minuten? Dann merken wo, und ob das ein Laden ist (Apotheke und Bank gehen niemanden etwas an). */
    private fun halt(p: Fahrtweg.Punkt) {
        haltOrt?.let { if (Fahrtweg.meter(it.lat, it.lon, p.lat, p.lon) > 150) { haltOrt = null; haltName = "" } }
        if (haltOrt == null && spur.size >= 5 && Fahrtweg.steht(spur) >= 3) { haltOrt = p; haltName = Halte.shopAt(p.lat, p.lon)?.takeIf { it.second != "pharmacy" && it.second != "bank" }?.first ?: "" }
    }

    /** Die verschickte, noch nicht eingelöste Ansage */
    private fun offen(ctx: Context): JSONObject? = try { JSONObject(prefs(ctx).getString("ankunft_offen", "") ?: "") } catch (_: Exception) { null }
    private fun offenSetzen(ctx: Context, o: JSONObject?) { prefs(ctx).edit().apply { if (o == null) remove("ankunft_offen") else putString("ankunft_offen", o.toString()) }.commit() }

    /** Verlauf: wo er geschickt hat, was angesagt war und wann er wirklich da war. Bleibt auf dem Handy. */
    private fun verlauf(ctx: Context): List<JSONObject> = try { JSONArray(prefs(ctx).getString("ankunft_log", "[]")).let { a -> (0 until a.length()).map { a.getJSONObject(it) } } } catch (_: Exception) { emptyList() }
    private fun verlauf(ctx: Context, p: Route.P) = verlauf(ctx).filter { Fahrtweg.meter(it.optDouble("lat"), it.optDouble("lon"), p.lat, p.lon) < 400 }
    private fun einloesen(ctx: Context, o: JSONObject, da: Long) {
        val l = verlauf(ctx) + o.put("an", da)
        prefs(ctx).edit().putString("ankunft_log", JSONArray(l.takeLast(60)).toString()).commit(); offenSetzen(ctx, null)
    }

    /** Um so viele Minuten lag er hier zuletzt im Schnitt daneben (ohne Fahrten mit Halt). Wird auf die nächste Ansage aufgeschlagen. */
    private fun lehre(ctx: Context, p: Route.P): Double {
        val f = verlauf(ctx, p).filter { it.optLong("an") > 0 && !it.optBoolean("stopp") }.takeLast(8).map { (it.optLong("an") - it.optLong("roh")) / 60_000.0 }
        return if (f.size < 3) 0.0 else Fahrtweg.mitte(f).coerceIn(-1.0, 3.0)
    }

    private fun nachsehen(ctx: Context) {
        val o = offen(ctx) ?: return; val h = spur.lastOrNull() ?: return; val now = System.currentTimeMillis()
        val d = Fahrtweg.meter(h.lat, h.lon, o.optDouble("lat"), o.optDouble("lon"))
        if (d < 130) { einloesen(ctx, o, now + 20_000); return }       // die letzten Meter bis zur Tür
        if (now - o.optLong("t") > 75 * 60_000L) { einloesen(ctx, o, 0); return }
        if (Fahrtweg.womit(spur) == "auto" || o.optInt("korr") >= 2) return
        if (d > o.optDouble("weit") + 700) {       // er fährt wieder weg: nichts Falsches schreiben, sondern ihn fragen
            offenSetzen(ctx, o.put("korr", 9).put("stopp", true))
            Alltag.melden(ctx, 320, "Fährst du woanders hin?", "Ich hatte bei ${o.optString("name")} schon Bescheid gegeben. Sag am besten kurz selbst ab."); return
        }
        val z = ziele(ctx).firstOrNull { Fahrtweg.meter(it.p.lat, it.p.lon, o.optDouble("lat"), o.optDouble("lon")) < 400 } ?: return
        val st = Fahrtweg.stand(spur, z.wege, z.p.lat, z.p.lon) ?: return
        val rest = if (st.aufWeg) st.rest else z.wege.map { Fahrtweg.stelle(it, h.lat, h.lon) }.filter { it.abstand < Fahrtweg.NAH }.map { it.rest }.let { if (it.isEmpty()) st.rest else Fahrtweg.mitte(it) }
        val ho = o.optJSONArray("halt")
        val was = Fahrtweg.korrektur(o.optInt("korr"), (now - o.optLong("zuletzt")) / 60_000.0, (now + rest * 60_000 - o.optLong("sagt")) / 60_000.0, Fahrtweg.steht(spur),
            ho != null, if (ho == null) 0.0 else Fahrtweg.meter(ho.getDouble(0), ho.getDouble(1), h.lat, h.lon))
        if (was.isEmpty()) return
        var sagt = now + (rest * 60_000).toLong(); val min = ceil(rest - .2).toInt().coerceAtLeast(1)
        val text = when (was) {
            "halt" -> {
                val bei = haltName.ifBlank { null }; val dort = bei?.let { Halte.minutes(ctx, it) }
                o.put("halt", JSONArray().put(h.lat).put(h.lon)).put("stopp", true)
                val noch = dort?.let { (it - Fahrtweg.steht(spur)).coerceAtLeast(1.0) }
                if (noch != null) sagt += (noch * 60_000).toLong()
                "Hier ist Vector. Kleine Korrektur: Es gibt gerade noch einen kurzen Halt${if (bei != null) " bei $bei" else ""}. " +
                    if (noch != null) "Die Ankunft ist dann etwa um ${uhr(sagt)} Uhr." else "Danach sind es noch etwa $min Minuten. Ich melde mich, wenn es weitergeht."
            }
            "weiter" -> { o.remove("halt"); "Hier ist Vector. Es geht weiter, Ankunft ist jetzt etwa um ${uhr(sagt)} Uhr." }
            else -> "Hier ist Vector. Kleine Korrektur: Es dauert etwas länger, Ankunft ist jetzt etwa um ${uhr(sagt)} Uhr."
        }
        // Erst merken, dann schicken: nie zweimal dasselbe
        offenSetzen(ctx, o.put("korr", o.optInt("korr") + 1).put("zuletzt", now).put("sagt", sagt))
        val l = o.optJSONArray("leute") ?: return
        for (i in 0 until l.length()) { val w = l.getJSONObject(i); raus(ctx, w.optString("nr"), w.optString("wer"), text, "Ankunft korrigiert", o.optString("name"), sagt) }
    }

    private fun raus(ctx: Context, nr: String, wer: String, text: String, titel: String, ort: String, um: Long): Boolean {
        val ok = Butler.sms(ctx, nr, text, wer); val t = if (ok) titel else "Ankunft: SMS ging nicht"
        val fid = Feed.add(ctx, "ankunft", t, if (ok) "An $wer: $text" else "SMS-Recht fehlt", if (ok) "An $wer: $text" else "Erlaube SMS in den Einstellungen unter Leute.",
            JSONObject().put("an", wer).put("sms", text).put("ok", ok).put("ort", ort).put("um", um))
        Alltag.melden(ctx, 320, t, if (ok) "An $wer: $text" else "Erlaube SMS in den Einstellungen unter Leute.", fid)
        return ok
    }

    // --- Die eine Rechnung -----------------------------------------------------------------------------------------
    private fun rechnen(ctx: Context) {
        val p = spur.toList(); if (p.size < 3) { live = JSONObject().put("text", "Du bist unterwegs. Ich schaue noch, wohin."); return }
        val hier = p.last(); val vor = vorlauf(ctx).toDouble(); val g = gesagt(ctx)
        val an = try { JSONObject(prefs(ctx).getString("ankunft_antwort", "") ?: "") } catch (_: Exception) { null }
        var best: JSONObject? = null; var bestRest = 1e9; var auto = false; val bei = if (haltOrt == null) "" else if (haltName.isBlank()) "Kurzer Halt. " else "Kurzer Halt bei $haltName. "
        for (z in ziele(ctx)) {
            val d = Fahrtweg.meter(hier.lat, hier.lon, z.p.lat, z.p.lon)
            val meins = g != null && ort(ctx, g.optString("name"))?.let { Route.distKm(it, z.p) < .25 } == true
            if (d < 130) {   // da
                val dauer = hier.t - p.first().t
                if (dauer > 3 * 60_000L) { if (meins) prefs(ctx).edit().remove("ankunft_gesagt").apply(); ende(ctx) }
                live = JSONObject().put("text", "Du bist bei ${z.name}."); return
            }
            val st = Fahrtweg.stand(p, z.wege, z.p.lat, z.p.lon) ?: continue
            if (st.rest > 90) continue
            val roh = st.rest; val rest = maxOf(.3, roh + lehre(ctx, z.p) * minOf(1.0, roh / vor))   // plus das, was er aus früheren Fahrten gelernt hat
            val womit = Fahrtweg.womit(p, if (meins && g!!.optBoolean("bahn")) hier.t - 4 * 60_000L else 0L)
            val nein = an != null && !an.optBoolean("ja") && an.optString("name") == z.name
            val ja = an != null && an.optBoolean("ja") && an.optString("name") == z.name
            val raus = gesendet(ctx, z)
            if (womit == "auto") { if (st.passt) auto = true; continue }
            val erkannt = womit == "rad" && st.passt && st.aufWeg && z.sicher
            val sicher = erkannt || (meins || ja) && (st.passt || g != null && !g.optBoolean("fest") && meins && womit.isNotEmpty())
            if (!sicher) {
                if (womit == "rad" && st.passt && !nein && !raus && rest <= vor + 6 && (st.aufWeg || st.km < 3) && gefragt.add(z.name)) Alltag.askZiel(ctx, z.name)
                continue
            }
            if (rest < bestRest) {
                bestRest = rest; liveWege = st.wege
                val r = ceil(rest - .2).toInt().coerceAtLeast(1)
                val inMin = ceil(rest - vor).toInt()
                best = JSONObject().put("name", z.name).put("rest", r).put("km", st.km).put("aufWeg", st.aufWeg).put("gesendet", raus).put("nein", nein).put("um", System.currentTimeMillis() + (rest * 60_000).toLong())
                    .put("text", bei + when { raus -> offen(ctx)?.let { "Nachricht ist raus, angesagt ist ${uhr(it.optLong("sagt"))} Uhr." } ?: "Nachricht ist raus."; nein -> "Diesmal schicke ich nichts."; inMin <= 0 -> "Nachricht geht jetzt raus."; inMin == 1 -> "Nachricht geht in etwa 1 Minute raus."; else -> "Nachricht geht in etwa $inMin Minuten raus." })
            }
            if (erinnert.add(z.name) && !meins) {
                val denk = Alltag.remindersFor(ctx, z.name)
                if (denk.isNotEmpty()) Alltag.melden(ctx, 364, "Unterwegs zu ${z.name}", "Denk an: ${denk.joinToString(", ")}")
            }
            if (!raus && !nein && haltOrt == null && rest <= vor + .1) {
                val now = System.currentTimeMillis(); val los = p.first().t; val da = now + (rest * 60_000).toLong(); val leute = JSONArray()
                for (w in z.wer) schicken(ctx, z, w, da, los, ceil(rest - .2).toInt().coerceAtLeast(1))?.let { leute.put(JSONObject().put("nr", it).put("wer", w)) }
                if (leute.length() > 0) offenSetzen(ctx, JSONObject().put("name", z.name).put("lat", z.p.lat).put("lon", z.p.lon).put("t", now).put("zuletzt", now).put("weit", d)
                    .put("hier", paar(doubleArrayOf(hier.lat, hier.lon))).put("roh", now + (roh * 60_000).toLong()).put("da", da).put("sagt", da).put("leute", leute))
                best?.put("gesendet", true)?.put("text", "Nachricht ist raus, angesagt ist ${uhr(da)} Uhr.")
            }
        }
        if (auto && best == null) fein = false
        if (best == null) liveWege = emptyList()
        live = best ?: JSONObject().put("text", if (auto) "Auto oder Bahn erkannt, ich schicke nichts." else bei + "Du bist unterwegs, aber zu keinem dieser Orte.")
        if (best != null) anzeige(ctx, best) else ctx.getSystemService(NotificationManager::class.java).cancel(NID)
    }

    // --- Genau eine Nachricht --------------------------------------------------------------------------------------
    private fun sperren(ctx: Context): JSONArray = try { JSONArray(prefs(ctx).getString("ankunft_sperre", "[]")) } catch (_: Exception) { JSONArray() }
    private fun gilt(o: JSONObject, z: Ziel) = System.currentTimeMillis() - o.optLong("t") < SPERRE && Fahrtweg.meter(o.optDouble("lat"), o.optDouble("lon"), z.p.lat, z.p.lon) < 400
    private fun gesendet(ctx: Context, z: Ziel): Boolean { val a = sperren(ctx); return (0 until a.length()).any { gilt(a.getJSONObject(it), z) } }
    private fun ziffern(nr: String) = nr.filter { it.isDigit() }.takeLast(9)

    /** @return die Nummer, wenn die SMS raus ist */
    private fun schicken(ctx: Context, z: Ziel, wer: String, da: Long, los: Long, min: Int): String? {
        val nr = Actions(ctx).number(wer)
        // Erst fest sperren, dann schreiben: So kann nichts dazwischen ein zweites Mal losgehen. Auch dieselbe Nummer unter zwei Namen bekommt nur eine.
        val kenn = nr?.let { ziffern(it) } ?: wer.lowercase()
        val a = sperren(ctx); val neu = JSONArray()
        for (i in 0 until a.length()) { val o = a.getJSONObject(i); if (System.currentTimeMillis() - o.optLong("t") < SPERRE) { neu.put(o); if (gilt(o, z) && o.optString("nr") == kenn) return null } }
        neu.put(JSONObject().put("nr", kenn).put("lat", z.p.lat).put("lon", z.p.lon).put("t", System.currentTimeMillis()))
        prefs(ctx).edit().putString("ankunft_sperre", neu.toString()).commit()
        if (nr == null) { Alltag.melden(ctx, 320, "Ankunft", "$wer finde ich nicht in deinen Kontakten."); return null }
        val atS = uhr(da); val losS = uhr(los); val inMin = if (min == 1) "etwa einer Minute" else "etwa $min Minuten"
        var text = "Hier ist Vector. Ankunft in $inMin, um $atS Uhr, losgefahren um $losS Uhr. Ihr könnt schon mal runterkommen."
        val key = prefs(ctx).getString("groq_key", "") ?: ""
        if (key.isNotBlank()) try {
            val out = Groq.chat(key, JSONArray().put(JSONObject().put("role", "system").put("content",
                "Schreib eine kurze SMS (1 bis 2 Sätze). Sie beginnt genau mit \"Hier ist Vector.\" und sagt in der dritten Person: " +
                    "Ankunft in $inMin, um $atS Uhr, losgefahren um $losS Uhr, man kann schon runterkommen. " +
                    "Formuliere es jedes Mal etwas anders, freundlich und locker, ohne Emojis. Nur der SMS-Text."))
                .put(JSONObject().put("role", "user").put("content", "Empfänger: $wer")), 150).trim().trim('"')
            if (out.startsWith("Hier ist Vector") && out.length < 300 && out.contains(atS)) text = out
        } catch (_: Exception) {}
        return if (raus(ctx, nr, wer, text, "Ankunft angekündigt", z.name, da)) nr else null
    }

    // --- Anzeige ---------------------------------------------------------------------------------------------------
    /** Stille Zeile während der Fahrt: Restzeit und wann die Nachricht rausgeht, mit „Nicht schicken“. */
    private fun anzeige(ctx: Context, o: JSONObject) {
        val nm = ctx.getSystemService(NotificationManager::class.java)
        if (o.optBoolean("nein")) { nm.cancel(NID); return }
        if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(NotificationChannel(CH, "Restzeit während der Fahrt", NotificationManager.IMPORTANCE_LOW))
        val b = NotificationCompat.Builder(ctx, CH).setSmallIcon(android.R.drawable.ic_dialog_map).setContentTitle("Noch ${o.optInt("rest")} Min. zu ${o.optString("name")}")
            .setContentText(o.optString("text")).setOnlyAlertOnce(true).setSilent(true).setOngoing(true).setTimeoutAfter(6 * 60_000L)
            .setContentIntent(PendingIntent.getActivity(ctx, NID, Intent(ctx, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE))
        if (!o.optBoolean("gesendet")) b.addAction(0, "Nicht schicken", PendingIntent.getBroadcast(ctx, 703, Intent(ctx, AlltagReceiver::class.java).setAction(Alltag.ACTION_ZIEL)
            .putExtra("place", o.optString("name")).putExtra("yes", false), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE))
        try { nm.notify(NID, b.build()) } catch (_: Exception) {}
    }

    /** Jede Minute: Kein Standort, obwohl ein Ziel gesagt ist? Dann nicht raten, sondern einmal Bescheid geben. */
    fun tick(ctx: Context) {
        val app = ctx.applicationContext
        werk.execute {
            try {
                val l = spur.lastOrNull(); val now = System.currentTimeMillis()
                if (l != null && now - l.t > 6 * 60_000L) { fein = false; live = null }
                val g = gesagt(app)
                if (g != null && !g.optBoolean("fest") && !g.optBoolean("blind") && !Alltag.isHome(app) && (l == null || now - l.t > 8 * 60_000L) && now > g.optLong("start") + ((g.optDouble("min") - 5) * 60_000).toLong()) {
                    prefs(app).edit().putString("ankunft_gesagt", g.put("blind", true).toString()).apply()
                    Alltag.melden(app, 320, "Kein Standort", "Ich sehe gerade nicht, wo du bist, und schicke deshalb nichts. Gib bei ${schoen(g.optString("name"))} bitte selbst Bescheid.")
                }
            } catch (e: Throwable) { Log.w(TAG, "tick: $e") }
        }
    }

    /** Für Einstellungen → Unterwegs. Antwortet sofort mit dem letzten Stand und rechnet im Hintergrund neu. */
    fun stand(ctx: Context): String { val app = ctx.applicationContext; werk.execute { try { bauen(app) } catch (e: Throwable) { Log.w(TAG, "bild: $e") } }; return bild }
    fun setzeVorlauf(ctx: Context, m: Int) { prefs(ctx).edit().putInt("ankunft_min", m.coerceIn(2, 10)).apply(); stand(ctx) }

    private fun paar(d: DoubleArray) = JSONArray().put(d[1]).put(d[0])
    private fun linie(w: Fahrtweg.Weg) = JSONArray().apply { (if (w.strasse) w.pts.dropLast(1) else w.pts).forEach { put(paar(it)) } }   // ohne den Strich von der Straße zur Haustür
    private fun bauen(ctx: Context) {
        val v = vorlauf(ctx); val z = JSONArray(); val tag = SimpleDateFormat("EE d.M.", de)
        for (x in ziele(ctx)) {
            val o = JSONObject().put("name", x.name).put("wer", x.wer.joinToString(", ")).put("ort", paar(doubleArrayOf(x.p.lat, x.p.lon))).put("fahrten", x.wege.size).put("andere", x.andere).put("sicher", x.sicher)
            if (x.wege.isNotEmpty()) {
                val lehre = lehre(ctx, x.p); val g = Fahrtweg.gruppen(x.wege); val unterwegs = live?.optString("name") == x.name
                o.put("dauer", Fahrtweg.mitte(x.wege.map { it.rest.first() }) + lehre)
                    // Unterwegs der Weg, dem du gerade folgst, sonst der häufigste
                    .put("jetzt", if (unterwegs) g.indices.maxByOrNull { k -> g[k].count { it in liveWege } }?.takeIf { k -> g[k].any { it in liveWege } } ?: 0 else 0)
                    .put("wege", JSONArray().apply { g.take(6).forEach { w -> val t = Fahrtweg.typisch(w.filter { it.strasse }.ifEmpty { w }) ?: w[0]
                        put(JSONObject().put("n", w.size).put("dauer", Fahrtweg.mitte(w.map { it.rest.first() }) + lehre).put("km", Fahrtweg.km(t)).put("strasse", t.strasse).put("weg", linie(t)).put("punkt", paar(Fahrtweg.punktBei(t, (v - lehre).coerceAtLeast(.5))))) } })
            }
            val alt = verlauf(ctx, x.p); val lauf = offen(ctx)?.takeIf { Fahrtweg.meter(it.optDouble("lat"), it.optDouble("lon"), x.p.lat, x.p.lon) < 400 }
            o.put("gesendet", JSONArray().apply { (alt + listOfNotNull(lauf)).takeLast(12).reversed().forEach {
                put(JSONObject().put("ort", it.optJSONArray("hier")).put("tag", tag.format(Date(it.optLong("t")))).put("um", uhr(it.optLong("t"))).put("sagt", uhr(it.optLong("da")))
                    .put("da", if (it.optLong("an") > 0) uhr(it.optLong("an")) else "").put("korr", it.optInt("korr").let { k -> if (k == 9) 0 else k })) } })
            val f = alt.filter { it.optLong("an") > 0 && !it.optBoolean("stopp") }.takeLast(8).map { kotlin.math.abs(it.optLong("an") - it.optLong("da")) / 60_000.0 }
            if (f.size >= 2) o.put("daneben", Fahrtweg.mitte(f))
            z.put(o)
        }
        val unbekannt = JSONArray(Route.lines(ctx, "ankunft").keys.filter { ort(ctx, it) == null }.map { schoen(it) })
        val h = spur.lastOrNull()?.takeIf { System.currentTimeMillis() - it.t < 5 * 60_000L }
        // Wo er zuletzt nachgesehen hat: die laufende, sonst die letzte Fahrt
        val s = JSONArray(); var q: Fahrtweg.Punkt? = null
        for (x in (if (spur.size >= 5) spur else letzte).takeLast(600)) { val a = q; if (a == null || Fahrtweg.meter(a.lat, a.lon, x.lat, x.lon) > 40) { s.put(paar(doubleArrayOf(x.lat, x.lon))); q = x } }
        bild = JSONObject().put("da", true).put("vor", v).put("ziele", z).put("unbekannt", unbekannt).put("live", live ?: JSONObject.NULL).put("spur", s).put("hier", h?.let { paar(doubleArrayOf(it.lat, it.lon)) } ?: JSONObject.NULL).toString()
    }
}

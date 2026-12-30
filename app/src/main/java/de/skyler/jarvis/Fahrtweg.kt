package de.skyler.jarvis

import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.hypot

/**
 * Rechnet mit einer laufenden Fahrt und gelernten Strecken: Womit bist du unterwegs, bist du auf dem Weg zum Ziel,
 * wie lange dauert es noch, und wo auf der Strecke ist der Punkt „noch 3 Minuten“. Reine Rechnung ohne Android (testbar).
 */
object Fahrtweg {
    /** Ein Standort: Zeit (ms), Ort, Genauigkeit (m), Tempo vom GPS (km/h, -1 = unbekannt) */
    class Punkt(val t: Long, val lat: Double, val lon: Double, val acc: Double = 20.0, val kmh: Double = -1.0)
    /** Gelernte Strecke: Punkte (Breite, Länge) und je Punkt die Restzeit in Minuten bis zum Ziel */
    class Weg(val pts: List<DoubleArray>, val rest: DoubleArray, val strasse: Boolean = false) {
        /** Höchstens rund 60 Punkte zum schnellen Vergleichen */
        val proben: List<DoubleArray> by lazy { val s = maxOf(1, pts.size / 60); pts.filterIndexed { i, _ -> i % s == 0 || i == pts.size - 1 } }
    }
    /** Wo auf der Strecke: Restminuten dort und Abstand zur Strecke in Metern */
    class Treffer(val rest: Double, val abstand: Double)

    private const val M = 111_320.0
    const val NAH = 120.0          // so weit darf ein Standort neben der gelernten Strecke liegen (Meter)

    fun meter(aLat: Double, aLon: Double, bLat: Double, bLon: Double) = hypot((bLat - aLat) * M, (bLon - aLon) * M * cos(Math.toRadians(aLat)))
    private fun meter(a: Punkt, b: Punkt) = meter(a.lat, a.lon, b.lat, b.lon)

    /**
     * Aus einer gemerkten Fahrt eine Strecke mit Restzeiten machen. [zeiten] = Minuten seit dem Start je Punkt; fehlen sie
     * (ältere Fahrten), wird gleichmäßiges Tempo angenommen. Das letzte Stück bis zur Tür kommt dazu.
     */
    fun weg(pfad: List<DoubleArray>, minuten: Double, zeiten: DoubleArray?, zielLat: Double, zielLon: Double): Weg? {
        if (pfad.size < 3 || minuten < 2) return null
        val lang = DoubleArray(pfad.size)
        for (i in 1 until pfad.size) lang[i] = lang[i - 1] + meter(pfad[i - 1][0], pfad[i - 1][1], pfad[i][0], pfad[i][1])
        val ganz = lang.last(); if (ganz < 500) return null
        val jeMeter = minuten / ganz
        val letztes = meter(pfad.last()[0], pfad.last()[1], zielLat, zielLon)
        val dazu = letztes * 1.2 * jeMeter
        val z = zeiten?.takeIf { it.size == pfad.size }
        val rest = DoubleArray(pfad.size) { (if (z != null) maxOf(0.0, minuten - z[it]) else (ganz - lang[it]) * jeMeter) + dazu }
        for (i in rest.size - 2 downTo 0) if (rest[i] < rest[i + 1]) rest[i] = rest[i + 1]   // nie wieder steigend
        return Weg(pfad + doubleArrayOf(zielLat, zielLon), rest + 0.0)
    }

    /** Nächste Stelle auf der Strecke. Kreuzt sich die Strecke selbst, gewinnt bei fast gleichem Abstand die Stelle näher an [erwartet]. */
    fun stelle(w: Weg, lat: Double, lon: Double, erwartet: Double = -1.0): Treffer {
        var best = Treffer(0.0, 1e9); var wert = 1e9
        val k = cos(Math.toRadians(lat))
        for (i in 1 until w.pts.size) {
            val a = w.pts[i - 1]; val b = w.pts[i]
            val bx = (b[1] - a[1]) * M * k; val by = (b[0] - a[0]) * M
            val px = (lon - a[1]) * M * k; val py = (lat - a[0]) * M
            val l2 = bx * bx + by * by
            val u = if (l2 < 1) 0.0 else ((px * bx + py * by) / l2).coerceIn(0.0, 1.0)
            val d = hypot(px - u * bx, py - u * by)
            val r = w.rest[i - 1] + (w.rest[i] - w.rest[i - 1]) * u
            val v = d + if (erwartet >= 0) minOf(80.0, abs(r - erwartet) * 10) else 0.0
            if (v < wert) { wert = v; best = Treffer(r, d) }
        }
        return best
    }

    /** Punkt auf der Strecke, an dem noch [min] Minuten übrig sind. */
    fun punktBei(w: Weg, min: Double): DoubleArray {
        if (min >= w.rest.first()) return w.pts.first()
        for (i in 1 until w.pts.size) if (w.rest[i] <= min) {
            val s = w.rest[i - 1] - w.rest[i]; val u = if (s < 1e-6) 1.0 else (w.rest[i - 1] - min) / s
            return doubleArrayOf(w.pts[i - 1][0] + (w.pts[i][0] - w.pts[i - 1][0]) * u, w.pts[i - 1][1] + (w.pts[i][1] - w.pts[i - 1][1]) * u)
        }
        return w.pts.last()
    }

    fun mitte(x: List<Double>): Double { val s = x.sorted(); return if (s.isEmpty()) 0.0 else if (s.size % 2 == 1) s[s.size / 2] else (s[s.size / 2 - 1] + s[s.size / 2]) / 2 }

    /** Die typischste Strecke: die, der die anderen am ähnlichsten sind (für die Karte und den Sendepunkt). */
    fun typisch(w: List<Weg>): Weg? = w.maxByOrNull { a ->
        w.sumOf { b -> b.proben.count { stelle(a, it[0], it[1]).abstand < NAH }.toDouble() / b.proben.size } - abs(a.rest.first() - mitte(w.map { it.rest.first() })) * .1
    }

    // --- Auf echte Straßen legen (Strassen.kt holt den Verlauf) ---
    fun laenge(l: List<DoubleArray>) = (1 until l.size).sumOf { meter(l[it - 1][0], l[it - 1][1], l[it][0], l[it][1]) }

    /** Gepackte Linie des Straßendienstes (6 Nachkommastellen) auspacken */
    fun entpacken(s: String): List<DoubleArray> {
        val out = ArrayList<DoubleArray>(); var i = 0; var la = 0; var lo = 0
        fun zahl(): Int { var r = 0; var sh = 0; while (true) { val b = s[i++].code - 63; r = r or ((b and 31) shl sh); sh += 5; if (b < 32) break }; return if (r and 1 != 0) (r shr 1).inv() else r shr 1 }
        while (i < s.length) { la += zahl(); lo += zahl(); out.add(doubleArrayOf(la / 1e6, lo / 1e6)) }
        return out
    }

    /** Kurze Abstecher hin und zurück (ein ungenauer Punkt lag an einer Seitenstraße) herausschneiden */
    fun ohneStiche(l: List<DoubleArray>): List<DoubleArray> {
        val out = ArrayList<DoubleArray>(); var i = 0
        while (i < l.size) {
            out.add(l[i]); var weit = 0.0; var bis = -1; var j = i + 1
            while (j < l.size) { weit += meter(l[j - 1][0], l[j - 1][1], l[j][0], l[j][1]); if (weit > 220) break; if (weit > 16 && meter(l[i][0], l[i][1], l[j][0], l[j][1]) < 6) bis = j; j++ }
            i = if (bis > 0) bis + 1 else i + 1
        }
        return out
    }

    /** Passt der Straßenverlauf zu den aufgezeichneten Punkten (nah dran und ähnlich lang)? */
    fun glaubhaft(roh: List<DoubleArray>, l: List<DoubleArray>): Boolean {
        if (l.size < 3 || roh.size < 3) return false
        val w = Weg(l, DoubleArray(l.size)); val v = laenge(l) / maxOf(1.0, laenge(roh))
        return v in .8..1.45 && roh.count { stelle(w, it[0], it[1]).abstand < 110 } >= roh.size * .85
    }

    /** Gelernte Zeiten auf den Straßenverlauf übertragen: Jeder GPS-Punkt hängt an seiner Stelle der Straße, dazwischen gleichmäßig. */
    fun aufStrasse(w: Weg, l: List<DoubleArray>): Weg {
        val s = DoubleArray(l.size); for (i in 1 until l.size) s[i] = s[i - 1] + meter(l[i - 1][0], l[i - 1][1], l[i][0], l[i][1])
        val ort = ArrayList<Double>(); val zeit = ArrayList<Double>(); var ab = 0.0
        for (n in 0 until w.pts.size - 1) {           // der letzte Punkt ist die Haustür
            val p = w.pts[n]; val k = cos(Math.toRadians(p[0]))
            val fenster = if (n == 0) 600.0 else meter(w.pts[n - 1][0], w.pts[n - 1][1], p[0], p[1]) * 2.5 + 200
            var best = 150.0; var wo = -1.0
            for (i in 1 until l.size) {
                if (s[i] < ab) continue; if (s[i - 1] > ab + fenster) break
                val bx = (l[i][1] - l[i - 1][1]) * M * k; val by = (l[i][0] - l[i - 1][0]) * M; val px = (p[1] - l[i - 1][1]) * M * k; val py = (p[0] - l[i - 1][0]) * M
                val q = bx * bx + by * by; val u = if (q < 1e-6) 0.0 else ((px * bx + py * by) / q).coerceIn(0.0, 1.0); val d = hypot(px - u * bx, py - u * by); val x = s[i - 1] + (s[i] - s[i - 1]) * u
                if (d < best && x >= ab) { best = d; wo = x }
            }
            if (wo >= 0 && (ort.isEmpty() || wo > ort.last() + 1)) { ort.add(wo); zeit.add(w.rest[n]); ab = wo }
        }
        if (ort.size < 2) return w
        val rest = DoubleArray(l.size) { i ->
            val x = s[i]; val j = ort.indexOfFirst { it >= x }.let { if (it < 0) ort.size - 1 else maxOf(1, it) }
            maxOf(0.0, zeit[j - 1] + (zeit[j] - zeit[j - 1]) * (x - ort[j - 1]) / (ort[j] - ort[j - 1]))
        }
        for (i in rest.size - 2 downTo 0) if (rest[i] < rest[i + 1]) rest[i] = rest[i + 1]
        return Weg(l + w.pts.last(), rest + 0.0, true)
    }

    /** Fahrten zu verschiedenen Wegen zusammenfassen, der häufigste zuerst. Gleicher Weg = liegen in beide Richtungen zu 85 % aufeinander. */
    fun gruppen(w: List<Weg>): List<List<Weg>> {
        fun liegt(a: Weg, b: Weg) = b.proben.count { stelle(a, it[0], it[1]).abstand < NAH }.toDouble() / b.proben.size >= .85
        val g = ArrayList<ArrayList<Weg>>()
        for (x in w) { val da = g.firstOrNull { liegt(it[0], x) && liegt(x, it[0]) }; if (da != null) da.add(x) else g.add(arrayListOf(x)) }
        return g.sortedByDescending { it.size }
    }
    fun km(w: Weg) = (1 until w.pts.size).sumOf { meter(w.pts[it - 1][0], w.pts[it - 1][1], w.pts[it][0], w.pts[it][1]) } / 1000

    /** Tempi der Fahrt in km/h (Zeit, Tempo). GPS-Tempo, sonst aus zwei Standorten, die weit genug auseinander liegen. */
    private fun tempi(p: List<Punkt>): List<Pair<Long, Double>> {
        val out = ArrayList<Pair<Long, Double>>()
        for (i in 1 until p.size) {
            if (p[i].kmh >= 0) { out.add(p[i].t to p[i].kmh); continue }
            val dt = (p[i].t - p[i - 1].t) / 1000.0; if (dt < 8 || dt > 300) continue
            val d = meter(p[i - 1], p[i]); val unscharf = p[i].acc + p[i - 1].acc
            if (d < unscharf && d > 30) continue          // könnte reines Springen des Standorts sein
            out.add(p[i].t to d / dt * 3.6)
        }
        return out
    }

    /**
     * "rad", "auto" (auch Zug), "fuss" oder "" (noch unklar). Ein E-Bike hat bei 25 km/h Schluss, bergab geht kurz mehr;
     * ein Auto ist immer wieder deutlich schneller. [seit]: nur ab dieser Zeit schauen (nach einer Bahnfahrt).
     */
    fun womit(p: List<Punkt>, seit: Long = 0L): String {
        val fahrend = tempi(p).filter { it.first >= seit && it.second > 2.5 }
        if (fahrend.size < 3) return ""
        val v = fahrend.map { it.second }
        val schnell = v.count { it > 43 }
        val zuletzt = fahrend.filter { it.first >= p.last().t - 6 * 60_000L }.map { it.second }
        if (v.count { it > 62 } >= 2 || (schnell >= 3 && schnell >= v.size * .15) || (v.size >= 6 && mitte(v) > 30) || (zuletzt.size >= 5 && mitte(zuletzt) > 31)) return "auto"
        if (v.count { it > 10.5 } >= 3 && mitte(v) > 8) return "rad"
        return if (v.size >= 5 && mitte(v) < 8) "fuss" else ""
    }

    /** Seit wie vielen Minuten steht er an derselben Stelle? */
    fun steht(p: List<Punkt>): Double {
        val h = p.lastOrNull() ?: return 0.0
        var seit = h.t; for (x in p.asReversed()) { if (meter(x, h) > 70) break; seit = x.t }
        return (h.t - seit) / 60_000.0
    }

    /**
     * Muss eine schon verschickte Ankunft korrigiert werden? "spaeter", "halt" (steht länger), "weiter" (nach einem Halt) oder "".
     * Höchstens zwei Korrekturen, mit Abstand, und nur wenn es sich wirklich um Minuten verschiebt.
     * [seitMin] seit der letzten Nachricht, [spaeter] Minuten nach der angesagten Zeit, [vomHalt] Meter weg vom Halt.
     */
    fun korrektur(schon: Int, seitMin: Double, spaeter: Double, stehtMin: Double, imHalt: Boolean, vomHalt: Double): String {
        if (schon >= 2) return ""
        if (imHalt) return if (vomHalt > 150 && seitMin >= 2) "weiter" else ""
        if (stehtMin >= 3) return if (seitMin >= 2 && spaeter >= 1.5) "halt" else ""
        if (stehtMin >= 1) return ""                      // Ampel: abwarten
        return if (schon == 0 && seitMin >= 2 && spaeter >= 2 || schon == 1 && seitMin >= 5 && spaeter >= 3) "spaeter" else ""
    }

    /** Ergebnis: Restminuten (heutiges Tempo eingerechnet), Kilometer Luftlinie, auf der gelernten Strecke?, kommst du näher?, die gelernten Fahrten, denen du gerade folgst */
    class Stand(val rest: Double, val km: Double, val aufWeg: Boolean, val passt: Boolean, val wege: List<Weg> = emptyList())

    fun stand(p: List<Punkt>, wege: List<Weg>, zielLat: Double, zielLon: Double): Stand? {
        val hier = p.lastOrNull() ?: return null
        val luft = meter(hier.lat, hier.lon, zielLat, zielLon)
        // Punkte ausdünnen: alle 60 m einer, die letzten 14
        val spur = ArrayList<Punkt>(); for (x in p.asReversed()) { if (spur.isEmpty() || meter(spur.last(), x) > 60) spur.add(x); if (spur.size >= 14) break }
        spur.reverse()
        val gefahren = (1 until p.size).sumOf { meter(p[it - 1], p[it]) }
        class T(val w: Weg, val rest: Double, val anteil: Double, val faktor: Double, val naeher: Boolean)
        val treffer = wege.mapNotNull { w ->
            val jetzt = stelle(w, hier.lat, hier.lon); if (jetzt.abstand > NAH + minOf(60.0, hier.acc)) return@mapNotNull null
            val st = spur.map { x -> x to stelle(w, x.lat, x.lon, jetzt.rest + (hier.t - x.t) / 60_000.0) }
            val an = st.filter { it.second.abstand < NAH + minOf(60.0, it.first.acc) }
            val a = an.firstOrNull() ?: return@mapNotNull null
            val gelernt = a.second.rest - jetzt.rest; val heute = (hier.t - a.first.t) / 60_000.0
            // Heute schneller oder langsamer als sonst? Erst nach drei Minuten auf der Strecke glaubwürdig.
            val f = if (gelernt >= 2.0 && heute >= 3.0) (heute / gelernt).coerceIn(.8, 1.5) else 1.0
            T(w, jetzt.rest, an.size.toDouble() / st.size, f, gelernt > .4)
        }
        val gut = treffer.filter { it.naeher && it.anteil >= .75 }
        if (gut.isNotEmpty()) return Stand(mitte(gut.map { it.rest }) * mitte(gut.map { it.faktor }), luft / 1000, true, spur.size >= 5 && gefahren >= 700, gut.map { it.w })
        // Unbekannte Strecke: Luftlinie mit Umweg, durch dein Tempo auf dieser Fahrt
        val v = mitte(tempi(p).map { it.second }.filter { it > 7 }).let { if (it > 0) it.coerceIn(10.0, 24.0) else 16.0 }
        val davor = spur.firstOrNull { hier.t - it.t <= 5 * 60_000L } ?: hier
        return Stand(luft / 1000 * 1.3 / v * 60, luft / 1000, false, meter(davor.lat, davor.lon, zielLat, zielLon) - luft > 150 && gefahren >= 700)
    }

    /** Wie viele Fahrten woandershin kommen in gleicher Richtung am Sendepunkt vorbei? */
    fun andere(w: Weg, vorlauf: Double, fahrten: List<List<DoubleArray>>): Int {
        val s = punktBei(w, vorlauf)
        return fahrten.count { f ->
            if (f.size < 3) return@count false
            val gerade = Weg(f, DoubleArray(f.size) { (f.size - it).toDouble() })
            val t = stelle(gerade, s[0], s[1]); if (t.abstand > NAH) return@count false
            val i = (f.size - t.rest).toInt()
            val vor = f[maxOf(0, i - 1)]; val nach = f[minOf(f.size - 1, i + 2)]
            stelle(w, nach[0], nach[1]).let { it.abstand < NAH * 1.5 && it.rest < stelle(w, vor[0], vor[1]).rest - .2 }
        }
    }
}

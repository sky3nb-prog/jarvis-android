package de.skyler.jarvis

/**
 * Text so umschreiben, dass die Stimme ihn richtig ausspricht und richtig betont.
 *
 * Warum das nötig ist: Fast alles, was nach "schlechter Stimme" klingt, ist in Wahrheit schlechter Text.
 * Piper liest "1200 km" als "eins zwei null null k m", "18:30" als "achtzehn Doppelpunkt dreißig" und
 * "z. B." als "z punkt b punkt". Das löst keine bessere Stimme – das löst man, indem man der Stimme
 * ausgeschriebenen Text gibt. Und weil Pausen in einer Sprachausgabe an der Zeichensetzung hängen, wird
 * hier auch die Betonung gemacht.
 *
 * Gilt nur für das, was GESPROCHEN wird. Auf dem Bildschirm steht weiter "18:30" und "12 km".
 * Gegenstück am PC: pc_sprechen.py – gleiche Regeln, gleiche Reihenfolge.
 */
object Sprechen {

    private val EINER = listOf("null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht",
        "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn",
        "achtzehn", "neunzehn")
    private val ZEHNER = mapOf(2 to "zwanzig", 3 to "dreißig", 4 to "vierzig", 5 to "fünfzig",
        6 to "sechzig", 7 to "siebzig", 8 to "achtzig", 9 to "neunzig")
    private val MONATE = listOf("", "Januar", "Februar", "März", "April", "Mai", "Juni", "Juli",
        "August", "September", "Oktober", "November", "Dezember")
    /** Die Stunde, die man bei "halb" nennt: halb sieben = 6:30 */
    private val STUNDE = listOf("zwölf", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben",
        "acht", "neun", "zehn", "elf")

    /** Ganze Zahl in Worten. "hundertachtzig", nicht "einhundertachtzig" – gesprochen sagt das niemand. */
    fun zahl(n: Long): String = when {
        n < 0 -> "minus " + zahl(-n)
        n < 20 -> EINER[n.toInt()]
        n < 100 -> {
            val z = (n / 10).toInt(); val e = (n % 10).toInt()
            if (e == 0) ZEHNER[z]!! else (if (e == 1) "ein" else EINER[e]) + "und" + ZEHNER[z]!!
        }
        n < 1000 -> {
            val h = (n / 100).toInt(); val r = n % 100
            (if (h == 1) "" else EINER[h]) + "hundert" + (if (r > 0) zahl(r) else "")
        }
        n < 1_000_000 -> {
            val t = n / 1000; val r = n % 1000
            (if (t == 1L) "" else zahl(t)) + "tausend" + (if (r > 0) zahl(r) else "")
        }
        n < 1_000_000_000 -> {
            val m = n / 1_000_000; val r = n % 1_000_000
            (if (m == 1L) "eine Million" else zahl(m) + " Millionen") + (if (r > 0) " " + zahl(r) else "")
        }
        else -> {
            val m = n / 1_000_000_000; val r = n % 1_000_000_000
            (if (m == 1L) "eine Milliarde" else zahl(m) + " Milliarden") + (if (r > 0) " " + zahl(r) else "")
        }
    }

    /**
     * 1. -> erste, 3. -> dritte … [dativ] entscheidet die Endung, und die lässt sich ohne Grammatik nicht
     * sicher bestimmen: "am dritteN Dezember", aber "die zweitE Stunde". Darum zwei Formen – Datumsangaben
     * bekommen -n, alles andere -e. Das trifft die häufigen Fälle.
     */
    fun ordnung(n: Int, dativ: Boolean = true): String {
        val sonder = mapOf(1 to "erste", 3 to "dritte", 7 to "siebte", 8 to "achte")
        val g = sonder[n] ?: (zahl(n.toLong()) + if (n < 20) "te" else "ste")
        return if (dativ) g + "n" else g
    }

    /** So, wie man es sagt: halb sieben, Viertel nach drei, zehn vor acht, sieben Uhr. */
    fun uhrzeit(hh: Int, m: Int): String {
        val h = ((hh % 24) + 24) % 24
        val naechste = STUNDE[(h + 1) % 12]
        return when {
            m == 0 -> "${STUNDE[h % 12]} Uhr"
            m == 30 -> "halb $naechste"
            m == 15 -> "Viertel nach ${STUNDE[h % 12]}"
            m == 45 -> "Viertel vor $naechste"
            m < 30 -> "${zahl(m.toLong())} nach ${STUNDE[h % 12]}"
            else -> "${zahl((60 - m).toLong())} vor $naechste"
        }
    }

    /** Abkürzungen, die eine Stimme buchstabiert statt liest. */
    private val KURZ = listOf(
        "\\bz\\.\\s?B\\." to "zum Beispiel", "\\bu\\.\\s?a\\." to "unter anderem", "\\bd\\.\\s?h\\." to "das heißt",
        "\\busw\\." to "und so weiter", "\\betc\\." to "et cetera", "\\bca\\." to "circa",
        "\\bbzw\\." to "beziehungsweise", "\\bggf\\." to "gegebenenfalls", "\\bevtl\\." to "eventuell",
        "\\binkl\\." to "inklusive", "\\bexkl\\." to "exklusive", "\\bNr\\." to "Nummer",
        "\\bS\\.\\s?(?=\\d)" to "Seite ", "\\bStr\\." to "Straße", "\\bmin\\." to "mindestens",
        "\\bmax\\." to "maximal", "\\bvgl\\." to "vergleiche", "\\bAufg\\." to "Aufgabe")
    /** Namen, die falsch gelesen werden. */
    private val NAMEN = listOf(
        "\\bETS\\s?2\\b" to "E T S zwei", "\\bETS\\b" to "E T S", "\\bGTA\\b" to "G T A", "\\bPC\\b" to "Pe Ce",
        "\\bKI\\b" to "Ka I", "\\bURL\\b" to "U Er El", "\\bSMS\\b" to "Es Em Es", "\\bOK\\b" to "okay",
        "\\bWhatsApp\\b" to "Whats App", "\\bYouTube\\b" to "You Tube", "\\bkmh\\b" to "Stundenkilometer",
        "\\bkm/h\\b" to "Stundenkilometer", "\\bEUR\\b" to "Euro")
    /** Einheiten nur ausschreiben, wenn eine Zahl davor steht. */
    private val EINHEIT = listOf(
        "(\\d)\\s?km\\b" to "$1 Kilometer", "(\\d)\\s?cm\\b" to "$1 Zentimeter", "(\\d)\\s?mm\\b" to "$1 Millimeter",
        "(\\d)\\s?m\\b" to "$1 Meter", "(\\d)\\s?kg\\b" to "$1 Kilo", "(\\d)\\s?g\\b" to "$1 Gramm",
        "(\\d)\\s?ml\\b" to "$1 Milliliter", "(\\d)\\s?l\\b" to "$1 Liter", "(\\d)\\s?h\\b" to "$1 Stunden",
        "(\\d)\\s?Min\\b" to "$1 Minuten", "(\\d)\\s?Sek\\b" to "$1 Sekunden",
        "(\\d)\\s?%" to "$1 Prozent", "(\\d)\\s?°C?" to "$1 Grad", "(\\d)\\s?€" to "$1 Euro")

    private fun ziffern(s: String) = s.map { EINER[it - '0'] }.joinToString(" ")

    /**
     * Schriftdeutsch -> gesprochenes Deutsch. Die Reihenfolge ist wichtig: erst Uhrzeiten und Daten,
     * dann Einheiten, dann einzelne Zahlen – sonst wird aus 18:30 "achtzehn Uhr Doppelpunkt dreißig".
     */
    fun sprechbar(text: String?): String {
        var t = text ?: return ""
        if (t.isBlank()) return ""

        t = t.replace(Regex("[*#`_~|]"), " ").replace("&", " und ").replace("@", " at ").replace("+", " plus ")
        t = t.replace(Regex("https?://\\S+"), " ein Link ")
        t = t.replace(Regex("\\.{3,}|…"), " … ")

        for ((muster, ersatz) in KURZ + NAMEN) t = t.replace(Regex(muster), ersatz)

        // (?:\s+Uhr)? statt \s*(Uhr)?: sonst schluckt \s* das Leerzeichen zum nächsten Wort und es
        // kommt "um zwölf Uhrist Mittag" heraus.
        t = Regex("\\b(\\d{1,2}):(\\d{2})(?::\\d{2})?(?:\\s+Uhr)?\\b").replace(t) {
            uhrzeit(it.groupValues[1].toInt(), it.groupValues[2].toInt())
        }
        t = Regex("\\b(\\d{1,2})\\.(\\d{1,2})\\.(\\d{4})\\b").replace(t) { m ->
            val mo = m.groupValues[2].toInt()
            if (mo in 1..12) "${ordnung(m.groupValues[1].toInt())} ${MONATE[mo]} ${zahl(m.groupValues[3].toLong())}" else m.value
        }
        t = Regex("\\b(\\d{1,2})\\.(\\d{1,2})\\.(?!\\d)").replace(t) { m ->
            val mo = m.groupValues[2].toInt()
            if (mo in 1..12) "${ordnung(m.groupValues[1].toInt())} ${MONATE[mo]}" else m.value
        }
        t = Regex("\\b(\\d{4})-(\\d{2})-(\\d{2})\\b").replace(t) { m ->
            val mo = m.groupValues[2].toInt()
            if (mo in 1..12) "${ordnung(m.groupValues[3].toInt())} ${MONATE[mo]} ${zahl(m.groupValues[1].toLong())}" else m.value
        }

        for ((muster, ersatz) in EINHEIT) t = t.replace(Regex(muster), ersatz)

        // Lange Ziffernfolgen sind Nummern, keine Zahlen: einzeln sprechen
        t = Regex("\\b\\d{7,}\\b").replace(t) { ziffern(it.value) }
        // Geld sagt man anders als eine Kommazahl
        t = Regex("\\b(\\d+),(\\d{2})\\s*(?:€|Euro)\\b").replace(t) { m ->
            val c = m.groupValues[2].toInt()
            zahl(m.groupValues[1].toLong()) + " Euro" + if (c > 0) " " + zahl(c.toLong()) else ""
        }
        t = Regex("\\b(\\d+),(\\d+)\\b").replace(t) { m ->
            zahl(m.groupValues[1].toLong()) + " Komma " + ziffern(m.groupValues[2])
        }
        t = Regex("\\b(\\d{1,3})\\.(\\d{3})\\b").replace(t, "$1$2")
        t = Regex("\\b(\\d{1,2})\\.\\s(?=[A-ZÄÖÜ][a-zäöü])").replace(t) {
            ordnung(it.groupValues[1].toInt(), dativ = false) + " "
        }
        t = Regex("-?\\d+").replace(t) { m ->
            val n = m.value.toLongOrNull()
            if (n != null && kotlin.math.abs(n) < 1_000_000_000_000L) zahl(n) else m.value
        }

        // Betonung: Pausen entstehen in einer Sprachausgabe an der Zeichensetzung. Sehr lange Sätze ohne
        // Komma liest sie in einem Zug herunter – darum vor Nebensätzen eins setzen. Vor "und" NICHT:
        // das klingt gesprochen nach einem Stolperer.
        t = t.split(Regex("(?<=[.!?])\\s+")).joinToString(" ") { satz ->
            if (satz.length < 90) satz
            else {
                var n = 0
                Regex("\\s+(weil|damit|obwohl|wenn|dass|denn|aber|sondern)\\s+").replace(satz) { m ->
                    if (n++ < 2) ", ${m.groupValues[1]} " else m.value
                }
            }
        }
        t = Regex("\\s+([,.!?;:])").replace(t, "$1")
        t = Regex(",\\s*,").replace(t, ",")
        return Regex("[ \\t]{2,}").replace(t, " ").trim()
    }
}

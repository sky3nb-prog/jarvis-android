package de.skyler.jarvis

/**
 * Englische und eigene Wörter so umschreiben, wie man sie spricht – nur für die Stimmen, die auf dem Gerät laufen.
 * Die lesen alles nach deutschen Regeln: „Sir“ wird sonst „Sier“, „YouTube“ „Ju-tube“.
 * Gegenstück am PC: pc_laut.py – gleiche Liste, gleiche Reihenfolge. Nur zum Sprechen, auf dem Bildschirm bleibt alles.
 */
object Laut {
    private val LISTE = listOf(
        "Sir" to "Sör", "Skyler" to "Skailer", "Jarvis" to "Dscharwis", "Friday" to "Freidey", "Whats ?App" to "Wottsäpp",
        "You ?Tube" to "Juhtjuhb", "Spotify" to "Spottifei", "Deezer" to "Diehser", "Groq" to "Grock", "Snap ?chat" to "Snäpptschätt",
        "Tik ?Tok" to "Ticktock", "Instagram" to "Instagramm", "Euro Truck Simulator" to "Juro Track Simulejter", "Pe Ce" to "Pehzeh", "Ka I" to "Kah-Ih",
        "WLAN" to "Wehlahn", "USB" to "Uh-Es-Beh", "GPS" to "Geh-Peh-Es", "ETA" to "Eh-Teh-Ah", "Updates" to "Appdehts", "Update" to "Appdeht",
        "Downloads" to "Daunlohds", "Download" to "Daunlohd", "E-?Mails" to "Ihmehls", "E-?Mail" to "Ihmehl", "Mails" to "Mehls", "Mail" to "Mehl",
        "Smartphone" to "Smartfohn", "Laptop" to "Läpptop", "online" to "onnlein", "offline" to "offlein", "Chats" to "Tschätts", "Chat" to "Tschätt",
        "Timer" to "Teimer", "Playlists?" to "Pläjlist", "Gaming" to "Gähming", "Games?" to "Gehm", "Livestream" to "Leifstriem", "Stream" to "Striem",
        "Team" to "Tiem", "Songs?" to "Song", "Screenshots?" to "Skrihnschott", "Bluetooth" to "Bluhtuhs", "Mountainbike" to "Mauntenbeik",
        "E-?Bike" to "Ihbeik", "Bike" to "Beik", "Apps" to "Äpps", "App" to "Äpp", "Feedback" to "Fiedbäck", "Bug" to "Bagg", "cool" to "kuhl",
        "okay" to "okeh", "Master" to "Mahster", "Level" to "Lewel", "Browser" to "Brauser", "Homework" to "Hohmwörk", "Dashboard" to "Däschbord",
        "Display" to "Displäj", "Headset" to "Hedsett")
    private val REGELN = LISTE.map { (a, b) -> (if (a == a.lowercase()) Regex("\\b$a\\b", RegexOption.IGNORE_CASE) else Regex("\\b$a\\b")) to b }

    // „A8“, „B 295“, „S1“: Buchstabe und Zahl zusammen verschlucken die Stimmen („die 8“). Darum der Buchstabe so, wie man ihn sagt.
    private val BUCHSTABE = mapOf("A" to "Ah", "B" to "Beh", "C" to "Zeh", "E" to "Eh", "G" to "Geh", "K" to "Kah", "L" to "Ell", "M" to "Emm", "R" to "Err", "S" to "Ess", "U" to "Uh")
    private val STRASSE = Regex("(?<![\\p{L}\\d])([ABCEGKLMRSU]) ?(\\d{1,4})(?![\\d\\p{L}])")

    fun laut(text: String): String { var t = STRASSE.replace(text) { BUCHSTABE.getValue(it.groupValues[1]) + " " + it.groupValues[2] }; for ((r, b) in REGELN) t = t.replace(r, b); return t }
}

package de.skyler.jarvis

/**
 * Englische und eigene Wörter so umschreiben, wie man sie spricht – nur für die Stimmen, die auf dem Gerät laufen.
 * Die lesen alles nach deutschen Regeln: „Sir“ wird sonst „Sier“, „YouTube“ „Ju-tube“.
 * Gegenstück am PC: pc_laut.py – gleiche Liste, gleiche Reihenfolge. Nur zum Sprechen, auf dem Bildschirm bleibt alles.
 */
object Laut {
    private val LISTE = listOf(
        "Sir" to "Sör", "Skyler" to "Skailer", "Vector" to "Wecktor", "Jarvis" to "Dscharwis", "Friday" to "Freidey", "Whats ?App" to "Wottsäpp",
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

    fun laut(text: String): String { var t = text; for ((r, b) in REGELN) t = t.replace(r, b); return t }
}

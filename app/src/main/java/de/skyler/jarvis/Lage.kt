package de.skyler.jarvis

import android.content.Context
import okhttp3.OkHttpClient
import okhttp3.Request
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.net.URLEncoder
import java.util.concurrent.Executors
import java.util.concurrent.TimeUnit

/**
 * Die Lage wie am PC: holt Nachrichten (tagesschau, DW, BBC, Google News und lokale Meldungen aus dem Wohnort),
 * lässt Groq daraus ein Briefing und Brennpunkte mit Ort machen und setzt die Punkte über OpenStreetMap genau
 * auf den Ort (Tunnel, Platz, Bahnhof ...). Alles wird 15 Minuten zwischengespeichert.
 */
object Lage {
    const val MAX_AGE = 15 * 60 * 1000L
    private val http = OkHttpClient.Builder().callTimeout(12, TimeUnit.SECONDS).build()
    private val pool = Executors.newFixedThreadPool(6)
    private val lock = Any()
    private val mem = HashMap<String, JSONObject>()

    private val FEEDS = listOf(
        "tagesschau" to "https://www.tagesschau.de/index~rss2.xml",
        "tagesschau Ausland" to "https://www.tagesschau.de/ausland/index~rss2.xml",
        "DW" to "https://rss.dw.com/xml/rss-de-all",
        "BBC World" to "https://feeds.bbci.co.uk/news/world/rss.xml",
        "Google Top" to "https://news.google.com/rss?hl=de&gl=DE&ceid=DE:de",
        "Google Welt" to "https://news.google.com/rss/headlines/section/topic/WORLD?hl=de&gl=DE&ceid=DE:de",
    )

    private fun localFeeds(city: String): List<Pair<String, String>> {
        val q = listOf("Lokal $city" to city, "Lokal $city Verkehr" to "$city Verkehr OR Sperrung OR Unfall",
            "Lokal $city Blaulicht" to "$city Polizei OR Feuerwehr OR Unfall")
        return q.map { (n, s) -> n to "https://news.google.com/rss/search?q=${enc("$s when:3d")}&hl=de&gl=DE&ceid=DE:de" }
    }

    private fun enc(s: String) = URLEncoder.encode(s, "UTF-8")

    private fun fetch(url: String): String = http.newCall(Request.Builder().url(url)
        .header("User-Agent", "Mozilla/5.0 (Linux; Android 14) Jarvis").build()).execute().use { if (it.isSuccessful) it.body?.string() ?: "" else "" }

    private fun clean(s: String): String = android.text.Html.fromHtml(
        s.replace(Regex("<!\\[CDATA\\[|]]>"), ""), android.text.Html.FROM_HTML_MODE_LEGACY).toString()
        .replace(Regex("<[^>]+>"), " ").replace(Regex("\\s+"), " ").trim()

    /** RSS / RDF -> Meldungen {titel, text, quelle, link} */
    private fun parse(xml: String, src: String, limit: Int): List<JSONObject> {
        val out = ArrayList<JSONObject>()
        val skip = Regex("^(faq|liveblog|live|ticker|newsblog|podcast|video|kommentar)\\b", RegexOption.IGNORE_CASE)
        for (m in Regex("<item[\\s>].*?</item>", RegexOption.DOT_MATCHES_ALL).findAll(xml)) {
            val it = m.value
            fun tag(t: String) = Regex("<$t[^>]*>(.*?)</$t>", RegexOption.DOT_MATCHES_ALL).find(it)?.groupValues?.get(1) ?: ""
            var title = clean(tag("title"))
            if (title.isBlank() || skip.containsMatchIn(title)) continue
            if (src.startsWith("Google") || src.startsWith("Lokal")) title = title.replace(Regex(" - [^-]{2,40}$"), "")
            out.add(JSONObject().put("titel", title).put("text", clean(tag("description")).take(300))
                .put("quelle", src).put("link", clean(tag("link"))))
            if (out.size >= limit) break
        }
        return out
    }

    // --- Ganzen Artikel holen -------------------------------------------------------------------------------
    private val leser = OkHttpClient.Builder().callTimeout(20, TimeUnit.SECONDS).followRedirects(true).followSslRedirects(true).build()
    private const val UA = "Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36"

    private fun seite(url: String): Pair<String, String>? = try {
        leser.newCall(Request.Builder().url(url).header("User-Agent", UA)
            .header("Accept-Language", "de-DE,de;q=0.9").build()).execute().use { r ->
            if (r.isSuccessful) (r.body?.string() ?: "") to r.request.url.toString() else null
        }
    } catch (_: Exception) { null }

    /** Aus einer Google-News-Zwischenseite den echten Artikel-Link fischen. */
    private fun echterLink(html: String): String? {
        Regex("data-n-au=\"(https?://[^\"]+)\"").find(html)?.let { return it.groupValues[1] }
        Regex("url=(https?://[^\"'&<>]+)").find(html)?.let { if ("google." !in it.groupValues[1]) return it.groupValues[1] }
        for (m in Regex("<a[^>]+href=\"(https?://[^\"]+)\"", RegexOption.IGNORE_CASE).findAll(html)) {
            val u = m.groupValues[1]
            if (Regex("(google|gstatic|youtube|facebook|twitter|x\\.com)\\.").containsMatchIn(u)) continue
            return u
        }
        return null
    }

    private fun absatz(html: String): String {
        var h = html
        for (t in listOf("script", "style", "noscript", "nav", "header", "footer", "aside", "form", "figure"))
            h = h.replace(Regex("<$t[^>]*>.*?</$t>", setOf(RegexOption.DOT_MATCHES_ALL, RegexOption.IGNORE_CASE)), " ")
        h = h.replace(Regex("<!--.*?-->", RegexOption.DOT_MATCHES_ALL), " ")
        // Wenn es ein <article> gibt, nur daraus lesen – sonst steht die halbe Startseite mit drin
        val art = Regex("<article[^>]*>(.*?)</article>", setOf(RegexOption.DOT_MATCHES_ALL, RegexOption.IGNORE_CASE))
            .findAll(h).maxByOrNull { it.groupValues[1].length }?.groupValues?.get(1)
        val quelle = art ?: h
        val raus = ArrayList<String>()
        val gesehen = HashSet<String>()
        for (m in Regex("<p[^>]*>(.*?)</p>", setOf(RegexOption.DOT_MATCHES_ALL, RegexOption.IGNORE_CASE)).findAll(quelle)) {
            val t = clean(m.groupValues[1])
            if (t.length < 45) continue
            if (Regex("(?i)^(cookie|datenschutz|newsletter|abonnieren|anmelden|werbung|anzeige|teilen|folgen sie)").containsMatchIn(t)) continue
            if (gesehen.add(t)) raus.add(t)
            if (raus.sumOf { it.length } > 12000) break
        }
        return raus.joinToString("\n\n")
    }

    /**
     * Den ganzen Artikel hinter einer Meldung holen. Google-News-Links zeigen auf eine Zwischenseite,
     * darum wird dort nochmal nach dem echten Link gesucht. Klappt nicht überall (Bezahlschranken,
     * Seiten die alles per JavaScript nachladen) – dann sagt das Ergebnis ehrlich, dass es nichts wurde.
     */
    fun artikel(url: String): JSONObject {
        val leer = JSONObject().put("ok", false).put("url", url)
        if (url.isBlank() || !url.startsWith("http")) return leer.put("text", "Zu dieser Meldung habe ich keinen Link.")
        var (html, ziel) = seite(url) ?: return leer.put("text", "Die Seite war gerade nicht erreichbar.")
        if ("news.google." in ziel || "google.com/url" in ziel) {
            val echt = echterLink(html)
            if (echt != null) seite(echt)?.let { html = it.first; ziel = it.second }
        }
        var text = absatz(html)
        if (text.length < 300) {
            // Manche Seiten schieben den Text erst per JavaScript nach – dann hilft der AMP-Abzug öfter weiter
            Regex("<link[^>]+rel=\"amphtml\"[^>]+href=\"([^\"]+)\"", RegexOption.IGNORE_CASE).find(html)?.groupValues?.get(1)?.let { amp ->
                seite(amp)?.let { val t = absatz(it.first); if (t.length > text.length) { text = t; ziel = it.second } }
            }
        }
        val titel = Regex("<h1[^>]*>(.*?)</h1>", setOf(RegexOption.DOT_MATCHES_ALL, RegexOption.IGNORE_CASE))
            .find(html)?.groupValues?.get(1)?.let { clean(it) } ?: ""
        val host = try { java.net.URI(ziel).host?.removePrefix("www.") ?: "" } catch (_: Exception) { "" }
        return if (text.length >= 300)
            JSONObject().put("ok", true).put("titel", titel).put("text", text).put("quelle", host).put("url", ziel)
        else JSONObject().put("ok", false).put("url", ziel).put("quelle", host)
            .put("text", "Den vollen Text bekomme ich von dieser Seite nicht heraus – wahrscheinlich Bezahlschranke oder alles per JavaScript. Im Browser geht es.")
    }

    private fun headlines(city: String): List<JSONObject> {
        val all = FEEDS + localFeeds(city)
        val futures = all.map { (src, url) -> pool.submit<List<JSONObject>> {
            try { parse(fetch(url), src, if (src.startsWith("Lokal")) 10 else 12) } catch (_: Exception) { emptyList() } } }
        val items = ArrayList<JSONObject>(); val seen = HashSet<String>()
        for (f in futures) {
            val list = try { f.get(15, TimeUnit.SECONDS) } catch (_: Exception) { emptyList() }
            for (it in list) { val k = it.optString("titel").lowercase().take(60); if (seen.add(k)) items.add(it) }
        }
        // Die KI bekommt nur 45 Schlagzeilen: Lokales darf dabei nicht hinten herunterfallen
        val (lokal, welt) = items.partition { it.optString("quelle").startsWith("Lokal") }
        return welt.take(45 - minOf(14, lokal.size)) + lokal.take(14)
    }

    private const val GENAU = """   "genau" (wie genau der Ort ist: "punkt" = ein bestimmtes Gebäude, Platz, Tunnel, Brücke, Bahnhof, Kreuzung oder
   Autobahnabschnitt; "strasse"; "stadtteil"; "stadt"; "region"; "land") und "suche" (der genaueste Ort aus der Meldung
   als Suchbegriff für eine Karte, immer mit Stadt, z. B. "Römerberg, Frankfurt", "Hauptbahnhof, Köln";
   bei Ländern nur das Land). Nimm den genauesten Ort, den die Meldung hergibt."""

    private fun prompt(city: String, themen: String = "") = """Du bist die Lage-Analystin von Lumi. Unten stehen nummerierte Schlagzeilen (#Nummer [Quelle] Titel: Text).
${if (themen.isNotBlank()) "Der Nutzer interessiert sich besonders für: $themen. Meldungen dazu nimmst du bevorzugt auf (art passend, \"fuer_dich\": true)." else ""}
Meldungen mit [Lokal ...] stammen aus dem Wohnort des Nutzers ($city) und der Umgebung.
Erstelle:
1. "briefing": eine kurze gesprochene Einleitung auf Deutsch, 1 bis 2 Sätze, wie eine persönliche Assistentin ("Die Lage: ...", ohne Anrede), die sagt, was heute das Wichtigste ist.
2. "brennpunkte": die 6 bis 10 wichtigsten Meldungen aus Welt und Deutschland UND zusätzlich bis zu 8 lokale Meldungen aus $city
   und Umgebung (art "lokal"; Verkehr wie Sperrungen, Tunnel, Baustellen, Stau, dazu Blaulicht, Stadtpolitik, Veranstaltungen).
   Doppelte Meldungen nur einmal. Wähle 4 bis 6 davon für die Tour aus ("im_briefing": true): die wichtigsten aus der Welt
   und Deutschland zuerst, die lokalen aus $city am Ende. Die Tour-Punkte stehen zuerst, in der Reihenfolge der Tour.
   Für jede: "nr" (Nummer der Schlagzeile), "titel" (höchstens 6 Wörter, Deutsch), "ort" (Stadt oder Land; lokal: Ortsteil,
   Straße oder Gebäude), "lat", "lon" (Zahlen, so genau wie möglich), "art" (konflikt, politik, wirtschaft, wetter,
   katastrophe, gesellschaft, sport, wissenschaft, lokal), "wichtig" (1 bis 3), "im_briefing" (true/false),
   "text" (2 bis 3 gesprochene Sätze, was dort los ist, sachlich, ohne Sonderzeichen; beginnt NICHT mit dem Ortsnamen),
$GENAU
Antworte NUR mit JSON: {"briefing": "...", "brennpunkte": [ ... ]}"""

    private fun placePrompt(place: String) = """Du bist die Lage-Analystin von Lumi. Unten stehen nummerierte Schlagzeilen über $place.
Erstelle:
1. "briefing": eine kurze gesprochene Einleitung auf Deutsch, 1 Satz, beginnt mit "Aus $place:".
2. "brennpunkte": die 4 bis 10 interessantesten Meldungen aus $place und Umgebung. Die 3 bis 5 wichtigsten mit "im_briefing": true zuerst.
   Für jede: "nr", "titel" (höchstens 6 Wörter), "ort" (Stadtteil, Straße oder Gebäude), "lat", "lon", "art" (konflikt, politik,
   wirtschaft, wetter, katastrophe, gesellschaft, sport, wissenschaft, lokal), "wichtig" (1 bis 3), "im_briefing",
   "text" (2 bis 3 gesprochene Sätze, was dort los ist; beginnt NICHT mit dem Ortsnamen),
$GENAU
Antworte NUR mit JSON: {"briefing": "...", "brennpunkte": [ ... ]}"""

    private fun summarize(key: String, items: List<JSONObject>, sys: String): JSONObject {
        val use = items.take(45)
        val lines = use.mapIndexed { i, it -> "#$i [${it.optString("quelle")}] ${it.optString("titel")}: ${it.optString("text").take(130)}" }.joinToString("\n")
        val msgs = JSONArray().put(JSONObject().put("role", "system").put("content", sys)).put(JSONObject().put("role", "user").put("content", lines))
        val raw = Groq.chat(key, msgs, 3500, json = true)
        val obj = JSONObject(Regex("\\{.*\\}", RegexOption.DOT_MATCHES_ALL).find(raw.replace(Regex("```(json)?"), ""))?.value ?: raw)
        val pts = JSONArray()
        val arr = obj.optJSONArray("brennpunkte") ?: JSONArray()
        for (i in 0 until arr.length()) {
            val p = arr.optJSONObject(i) ?: continue
            val lat = p.optDouble("lat", Double.NaN); val lon = p.optDouble("lon", Double.NaN)
            if (lat.isNaN() || lon.isNaN() || lat !in -90.0..90.0 || lon !in -180.0..180.0) continue
            val src = use.getOrNull(p.optInt("nr", -1))
            pts.put(JSONObject().put("titel", p.optString("titel").take(60)).put("ort", p.optString("ort"))
                .put("lat", lat).put("lon", lon).put("art", p.optString("art", "politik")).put("wichtig", p.optInt("wichtig", 2))
                .put("im_briefing", p.optBoolean("im_briefing")).put("text", p.optString("text").take(400))
                .put("genau", p.optString("genau").lowercase().trim()).put("suche", p.optString("suche").trim())
                .put("link", src?.optString("link") ?: "").put("quelle", src?.optString("quelle") ?: "")
                .put("thema", p.optString("thema")).put("warum", p.optString("warum")).put("fuer_dich", p.optBoolean("fuer_dich")))
        }
        return JSONObject().put("briefing", obj.optString("briefing").trim()).put("brennpunkte", pts)
    }

    // --- genaue Orte über Photon / OpenStreetMap ------------------------------------------------------------
    private fun geoFile(ctx: Context) = File(ctx.filesDir, "orte_genau.json")
    private var geoMem: JSONObject? = null

    /** Nur aus dem Speicher (ohne Internet) – für schnelle Antworten an die Oberfläche. */
    fun geocodeCached(ctx: Context, query: String): Pair<Double, Double>? {
        val k = query.lowercase().trim(); if (k.isEmpty()) return null
        synchronized(lock) {
            if (geoMem == null) geoMem = try { JSONObject(geoFile(ctx).readText()) } catch (_: Exception) { JSONObject() }
            return geoMem!!.optJSONArray(k)?.let { it.getDouble(0) to it.getDouble(1) }
        }
    }

    /** Zuhause aus den Einstellungen (Adresse + Wohnort, sonst nur Wohnort) neu bestimmen. */
    @Volatile private var homeBusy = false
    @Volatile private var warmed = ""
    fun updateHome(ctx: Context, onDone: () -> Unit = {}) {
        if (homeBusy) return
        homeBusy = true
        val p = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
        val city = city(ctx); val addr = (p.getString("address", "") ?: "").trim()
        Thread({
            try {
                val hit = (if (addr.isNotBlank()) geocode(ctx, "$addr, $city") else null) ?: geocode(ctx, city)
                if (hit != null) {
                    p.edit().putFloat("home_lat", hit.first.toFloat()).putFloat("home_lon", hit.second.toFloat())
                        .putString("home_for", "$addr|$city").apply()
                    homeBusy = false
                    onDone()   // nur bei Erfolg melden (sonst würde die Oberfläche es endlos neu versuchen)
                }
            } catch (_: Exception) {} finally { homeBusy = false }
        }, "jarvis-home").start()
    }

    /** Lieblingsorte schon mal im Voraus finden (damit ein Tipp sofort hinfliegt). */
    fun warmFavorites(ctx: Context) {
        val list = favorites(ctx); val key = list.joinToString(",")
        if (key == warmed) return
        warmed = key
        Thread({ for (f in list) try { geocode(ctx, f) } catch (_: Exception) {} }, "jarvis-orte").start()
    }

    fun geocode(ctx: Context, query: String, near: Pair<Double, Double>? = null): Pair<Double, Double>? {
        val k = query.lowercase().trim(); if (k.isEmpty()) return null
        synchronized(lock) {
            if (geoMem == null) geoMem = try { JSONObject(geoFile(ctx).readText()) } catch (_: Exception) { JSONObject() }
            geoMem!!.optJSONArray(k)?.let { return it.getDouble(0) to it.getDouble(1) }
            if (geoMem!!.has(k)) return null
        }
        var hit: Pair<Double, Double>? = null; var failed = false
        try {
            val bias = near?.let { "&lat=${it.first}&lon=${it.second}&location_bias_scale=0.5&zoom=12" } ?: ""
            val f = JSONObject(fetch("https://photon.komoot.io/api/?q=${enc(query)}&limit=1&lang=de$bias")).optJSONArray("features")
            f?.optJSONObject(0)?.optJSONObject("geometry")?.optJSONArray("coordinates")?.let { hit = it.getDouble(1) to it.getDouble(0) }
        } catch (_: Exception) { failed = true }
        if (hit == null) try {
            val a = JSONArray(http.newCall(Request.Builder().url("https://nominatim.openstreetmap.org/search?q=${enc(query)}&format=json&limit=1&accept-language=de")
                .header("User-Agent", "Jarvis-Handy/1.0 (privat)").build()).execute().use { it.body?.string() ?: "[]" })
            a.optJSONObject(0)?.let { hit = it.getString("lat").toDouble() to it.getString("lon").toDouble() }
        } catch (_: Exception) { failed = true }
        if (hit != null || !failed) synchronized(lock) {
            geoMem!!.put(k, hit?.let { JSONArray().put(it.first).put(it.second) } ?: JSONObject.NULL)
            try { geoFile(ctx).writeText(geoMem.toString()) } catch (_: Exception) {}
        }
        return hit
    }

    private fun km(a: Double, b: Double, c: Double, d: Double): Double {
        val r = Math.PI / 180; val x = (d - b) * r * Math.cos((a + c) / 2 * r); val y = (c - a) * r
        return Math.sqrt(x * x + y * y) * 6371
    }

    private fun refine(ctx: Context, pts: JSONArray) {
        val todo = (0 until pts.length()).map { pts.getJSONObject(it) }
            .filter { it.optString("suche").isNotBlank() && it.optString("genau") in setOf("punkt", "strasse", "stadtteil") }
        val fs = todo.map { p -> pool.submit {
            val hit = geocode(ctx, p.optString("suche"), p.optDouble("lat") to p.optDouble("lon"))
            if (hit == null || km(hit.first, hit.second, p.optDouble("lat"), p.optDouble("lon")) > 80) p.put("genau", "stadt")
            else { p.put("lat", hit.first).put("lon", hit.second).put("genau_ok", true) }
        } }
        for (f in fs) try { f.get(10, TimeUnit.SECONDS) } catch (_: Exception) {}
    }

    private fun cacheFile(ctx: Context, key: String) = File(ctx.cacheDir, "lage_" + key.replace(Regex("[^a-z0-9]"), "_") + ".json")

    fun city(ctx: Context): String = (ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE).getString("city", "") ?: "")
        .ifBlank { Memory.snap(ctx).optString("city").takeUnless { it.lowercase() in setOf("deutschland", "germany", "de") } ?: "" }.ifBlank { try { Here.name(ctx).substringBefore("-").trim() } catch (_: Exception) { "" } }.ifBlank { "Berlin" }

    /** Lage (ort leer = Welt + Wohnort). Liefert {briefing, brennpunkte, zeit, ort, lat, lon}. */
    fun get(ctx: Context, key: String, ort: String = "", maxAge: Long = MAX_AGE): JSONObject {
        val city = city(ctx)
        var place = ort.trim().trim('.', '?', '!')
        if (place.lowercase() in setOf("hier", "hier in der nähe", "in der nähe", "um mich herum")) place = Here.name(ctx).ifBlank { city }
        val k = if (place == "@fuerdich") "fuerdich" else if (place == "@stadt") "stadt_" + city.lowercase() else if (place.isBlank() || place.equals(city, true)) "welt" else place.lowercase()
        synchronized(lock) {
            val m = mem[k] ?: try { JSONObject(cacheFile(ctx, k).readText()).also { mem[k] = it } } catch (_: Exception) { null }
            if (m != null && System.currentTimeMillis() - m.optLong("zeit") < maxAge) return m
        }
        val data: JSONObject
        if (k == "fuerdich") {
            data = personal(ctx, key)
            data.put("ort", "Für dich")
        } else if (place == "@stadt") {
            data = lokal(ctx, key, city)
        } else if (k == "welt") {
            val items = headlines(city)
            if (items.isEmpty()) throw RuntimeException("Ich komme gerade an keine Nachrichten.")
            data = summarize(key, items, prompt(city, Themen.summary(ctx)))
            data.put("ort", city)
            geocode(ctx, city)?.let { data.put("lat", it.first).put("lon", it.second) }
        } else {
            val q = if (place.contains(" ")) "\"$place\"" else place
            val urls = listOf("Lokal $place" to "https://news.google.com/rss/search?q=${enc("$q when:3d")}&hl=de&gl=DE&ceid=DE:de",
                "Lokal $place (en)" to "https://news.google.com/rss/search?q=${enc("$q when:2d")}&hl=en-US&gl=US&ceid=US:en")
            val items = ArrayList<JSONObject>(); val seen = HashSet<String>()
            for ((src, u) in urls) try { for (it in parse(fetch(u), src, 15)) if (seen.add(it.optString("titel").lowercase().take(60))) items.add(it) } catch (_: Exception) {}
            if (items.isEmpty()) throw RuntimeException("Zu $place habe ich gerade keine Meldungen gefunden.")
            data = summarize(key, items, placePrompt(place))
            data.put("ort", place)
            geocode(ctx, place)?.let { data.put("lat", it.first).put("lon", it.second) }
        }
        refine(ctx, data.getJSONArray("brennpunkte"))
        data.put("zeit", System.currentTimeMillis()).put("stadt", city)
        synchronized(lock) { mem[k] = data; try { cacheFile(ctx, k).writeText(data.toString()) } catch (_: Exception) {} }
        return data
    }

    /** Alles aus deinem Ort: Google News der letzten Tage. In kleinen Orten ist es ruhig, dann schaut er weiter zurück. */
    private fun lokal(ctx: Context, key: String, city: String): JSONObject {
        val items = ArrayList<JSONObject>(); val seen = HashSet<String>()
        for (tage in listOf(3, 7, 21)) {
            val fs = listOf(city, "$city Verkehr OR Sperrung OR Baustelle OR Unfall", "$city Polizei OR Feuerwehr", "$city Gemeinderat OR Veranstaltung OR Verein").map { s -> pool.submit<List<JSONObject>> {
                try { parse(fetch("https://news.google.com/rss/search?q=${enc("$s when:${tage}d")}&hl=de&gl=DE&ceid=DE:de"), "Lokal $city", 14) } catch (_: Exception) { emptyList() } } }
            for (f in fs) for (it in (try { f.get(15, TimeUnit.SECONDS) } catch (_: Exception) { emptyList() })) if (seen.add(it.optString("titel").lowercase().take(60))) items.add(it)
            if (items.size >= 8) break
        }
        if (items.isEmpty()) throw RuntimeException("Aus $city finde ich gerade keine Meldungen.")
        val mitte = geocode(ctx, city)
        var d = try { summarize(key, items, placePrompt(city)) } catch (_: Exception) { null }
        if ((d?.optJSONArray("brennpunkte")?.length() ?: 0) == 0) {   // KI gerade nicht da: die Schlagzeilen selbst zeigen, rund um die Ortsmitte
            val m = mitte ?: throw RuntimeException("Die Meldungen aus $city kann ich gerade nicht aufbereiten.")
            d = JSONObject().put("briefing", "Aus $city: ${items[0].optString("titel")}.").put("brennpunkte", JSONArray().apply { items.take(8).forEachIndexed { i, it ->
                put(JSONObject().put("titel", it.optString("titel").take(90)).put("ort", city).put("lat", m.first + if (i == 0) 0.0 else .012 * Math.sin(i * .9)).put("lon", m.second + if (i == 0) 0.0 else .018 * Math.cos(i * .9))
                    .put("art", "lokal").put("wichtig", 2).put("im_briefing", i < 3).put("text", "").put("genau", "stadt").put("suche", "").put("link", it.optString("link")).put("quelle", it.optString("quelle"))) } })
        }
        d!!.put("ort", city).put("ansicht", "stadt"); mitte?.let { d.put("lat", it.first).put("lon", it.second) }
        return d
    }

    /** "Für dich": Nachrichten zu den Themen, die dich interessieren (wird mit der Zeit immer persönlicher). */
    private fun personal(ctx: Context, key: String): JSONObject {
        Themen.refresh(ctx, key)
        val themen = Themen.list(ctx).take(7)
        if (themen.isEmpty()) throw RuntimeException("Ich kenne deine Interessen noch nicht gut genug. Frag mich ein paar Dinge oder trag unter Einstellungen → Lage Themen ein.")
        val futures = themen.map { t -> pool.submit<List<JSONObject>> {
            val u = "https://news.google.com/rss/search?q=${enc(t.optString("suche") + " when:4d")}&hl=de&gl=DE&ceid=DE:de"
            try { parse(fetch(u), "Thema: " + t.optString("name"), 6) } catch (_: Exception) { emptyList() } } }
        val items = ArrayList<JSONObject>(); val seen = HashSet<String>()
        for (f in futures) for (it in (try { f.get(15, TimeUnit.SECONDS) } catch (_: Exception) { emptyList() }))
            if (seen.add(it.optString("titel").lowercase().take(60))) items.add(it)
        if (items.isEmpty()) throw RuntimeException("Zu deinen Themen gibt es gerade nichts Neues.")
        val names = themen.joinToString(", ") { it.optString("name") }
        val sys = """Du bist die persönliche Nachrichten-Redakteurin von Lumi. Der Nutzer interessiert sich für: $names.
Unten stehen nummerierte Meldungen zu diesen Themen (#Nummer [Thema: ...] Titel: Text).
Erstelle:
1. "briefing": 1 bis 2 gesprochene Sätze auf Deutsch, persönlich ("Passend zu deinen Interessen: ...", ohne Anrede), was es Neues gibt.
2. "brennpunkte": die 6 bis 12 interessantesten, wirklich neuen Meldungen (keine Werbung, keine Dopplungen), höchstens 3 pro Thema.
   Die 3 bis 5 besten mit "im_briefing": true zuerst. Für jede: "nr", "titel" (höchstens 6 Wörter), "thema" (welches Thema von oben),
   "warum" (ganz kurz, warum das zu ihm passt, z. B. "weil du ETS2 spielst"), "ort" (wo es passiert oder wo die Firma/der Verein sitzt),
   "lat", "lon" (dieser Ort), "art" (gesellschaft, sport, wissenschaft, wirtschaft, politik, lokal), "wichtig" (1 bis 3), "im_briefing",
   "text" (2 bis 3 gesprochene Sätze, was es Neues gibt; beginnt NICHT mit dem Ortsnamen), "genau" ("punkt", "stadt", "land"), "suche" (Ort für die Karte)
Antworte NUR mit JSON: {"briefing": "...", "brennpunkte": [ ... ]}"""
        val d = summarize(key, items, sys)
        val pts = d.getJSONArray("brennpunkte")
        for (i in 0 until pts.length()) pts.getJSONObject(i).put("fuer_dich", true)
        d.put("themen", JSONArray(themen.map { it.optString("name") }))
        return d
    }

    /** Nur aus dem Speicher (für den schnellen Start der Seite). */
    fun cached(ctx: Context, ort: String = ""): JSONObject? {
        val city = city(ctx)
        val k = if (ort == "@fuerdich") "fuerdich" else if (ort == "@stadt") "stadt_" + city.lowercase() else if (ort.isBlank() || ort.equals(city, true)) "welt" else ort.lowercase()
        synchronized(lock) { return mem[k] ?: try { JSONObject(cacheFile(ctx, k).readText()) } catch (_: Exception) { null } }
    }

    /** Lieblingsorte (Einstellungen), z. B. "Stuttgart, Seoul" */
    fun favorites(ctx: Context): List<String> = (ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
        .getString("lage_orte", "Stuttgart") ?: "").split(",").map { it.trim() }.filter { it.isNotEmpty() }
}

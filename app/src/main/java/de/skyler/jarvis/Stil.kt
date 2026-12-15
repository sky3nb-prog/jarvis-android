package de.skyler.jarvis

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.RemoteInput
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.ContactsContract
import android.util.Log
import androidx.core.app.NotificationCompat
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

/**
 * Dein Schreibstil:
 *  - lernt mit: jede eigene WhatsApp-Nachricht (aus den Benachrichtigungen) + exportierte Chats („Chat exportieren“ → Jarvis)
 *  - Stil-Quiz: echte Antwort von dir vs. Jarvis' Antwort – erkennst du, welche von dir ist?
 *    Wenn Jarvis dich oft genug täuscht (≥ 40 % bei mindestens 10 Runden), ist „selbst schreiben“ freigeschaltet.
 *  - Antworten für ausgewählte Chats: erst mit einem Tipp bestätigen, später (nach dem Quiz) ganz selbst.
 *  - Geburtstagsnachrichten und „plan ein Treffen mit …“ in deinem Stil (Antippen öffnet WhatsApp mit dem Text).
 */
object Stil {
    private const val TAG = "JarvisStil"
    private const val CH = "jarvis_stil"
    private val de = Locale.GERMANY
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)

    // --- Sammeln ------------------------------------------------------------------------------------------------
    // stil_ich: alle eigenen Nachrichten (global), stil_c_<chat>: deine Nachrichten pro Person/Gruppe,
    // stil_paare: {q (Nachricht davor), a (deine Antwort), chat, ctx (Verlauf davor), src} fürs Quiz und als Beispiele
    private fun arr(ctx: Context, k: String) = try { JSONArray(prefs(ctx).getString(k, "[]")) } catch (_: Exception) { JSONArray() }
    private fun strs(a: JSONArray) = (0 until a.length()).map { a.optString(it) }.filter { it.isNotBlank() }
    fun samples(ctx: Context): List<String> = strs(arr(ctx, "stil_ich"))
    fun chatSamples(ctx: Context, ck: String): List<String> = strs(arr(ctx, "stil_c_$ck"))
    fun pairs(ctx: Context): List<JSONObject> = arr(ctx, "stil_paare").let { a -> (0 until a.length()).mapNotNull { a.optJSONObject(it) } }
    fun mitlesen(ctx: Context) = prefs(ctx).getBoolean("stil_mitlesen", true)

    private fun good(t: String) = t.length in 2..300 && !t.startsWith("(") && !t.contains("Medien ausgeschlossen") && !t.contains("<Medien") &&
        !t.contains("Nachricht wurde gelöscht") && !t.contains("Diese Nachricht") && !t.startsWith("http") && !t.contains("null")

    /** Welche Chats schon drin sind: [{name, ck, n (deine Nachrichten), stellen (Quiz)}], meiste zuerst. */
    fun learnedChats(ctx: Context): JSONArray {
        val keys = (prefs(ctx).getString("stil_chats_all", "") ?: "").split("|").filter { it.isNotBlank() }
        val ps = pairs(ctx).groupingBy { it.optString("chat") }.eachCount()
        return JSONArray(keys.map { k -> JSONObject().put("ck", k).put("name", prefs(ctx).getString("stil_cn_$k", "")?.ifBlank { null } ?: k.replaceFirstChar { it.uppercase() })
            .put("n", chatSamples(ctx, k).size).put("stellen", ps[k] ?: 0) }.sortedByDescending { it.optInt("n") })
    }

    /** Person vergessen: ihre Beispiele und Quiz-Stellen raus. */
    @Synchronized fun forgetChat(ctx: Context, ck: String) {
        val mine = chatSamples(ctx, ck).toSet()
        prefs(ctx).edit().remove("stil_c_$ck").putString("stil_ich", JSONArray(samples(ctx).filter { it !in mine }).toString())
            .putString("stil_paare", JSONArray(pairs(ctx).filter { it.optString("chat") != ck }).toString()).apply()
    }

    /** Mehrere neue eigene Nachrichten auf einmal speichern (schnell, auch für große Exporte). */
    @Synchronized private fun addAll(ctx: Context, ck: String, mine: List<String>, newPairs: List<JSONObject>): Int {
        if (ck.isNotBlank() && Leute.isIgnored(ctx, ck)) return 0   // vergessene Person: nichts mehr lernen
        val ok = mine.map { it.trim() }.filter { good(it) }
        if (ok.isEmpty() && newPairs.isEmpty()) return 0
        val g = LinkedHashSet(samples(ctx)); val before = g.size
        ok.forEach { g.remove(it); g.add(it) }
        val e = prefs(ctx).edit().putString("stil_ich", JSONArray(g.toList().takeLast(800)).toString())
        if (ck.isNotBlank()) {
            val c = LinkedHashSet(chatSamples(ctx, ck)); ok.forEach { c.remove(it); c.add(it) }
            e.putString("stil_c_$ck", JSONArray(c.toList().takeLast(80)).toString())
            val known = (prefs(ctx).getString("stil_chats_all", "") ?: "").split("|").filter { it.isNotBlank() }.toMutableSet()
            if (known.add(ck)) e.putString("stil_chats_all", known.joinToString("|"))
        }
        if (newPairs.isNotEmpty()) {
            val seen = HashSet<String>()
            val all = (pairs(ctx) + newPairs).reversed().filter { seen.add(it.optString("chat") + "|" + it.optString("a")) }.reversed()
            e.putString("stil_paare", JSONArray(all.takeLast(500)).toString())
        }
        val added = g.size - before
        val n = prefs(ctx).getInt("stil_neu", 0) + maxOf(added, 0)
        e.putInt("stil_neu", if (n >= 25) 0 else n).apply()
        if (n >= 25) { toPc(ctx); Thread { try { profile(ctx, false) } catch (_: Exception) {} }.start() }
        return added
    }

    private fun pair(q: String, a: String, ck: String, cx: String, src: String) =
        JSONObject().put("q", q.trim().take(300)).put("a", a.trim()).put("chat", ck).put("ctx", cx.take(500)).put("src", src)

    /** Aus Chats.hist: deine eigene Nachricht aus der Benachrichtigung. */
    fun learn(ctx: Context, text: String, before: String? = null, ck: String = "") {
        val t = text.trim(); if (!good(t)) return
        addAll(ctx, ck, listOf(t), if (!before.isNullOrBlank() && good(before.trim())) listOf(pair(before, t, ck, "", "live")) else emptyList())
    }

    /** Aus der Bedienungshilfe: was gerade im offenen WhatsApp-Chat auf dem Bildschirm steht (auch beim Hochscrollen). */
    private val bg = java.util.concurrent.Executors.newSingleThreadExecutor()
    private val screenSeen = LinkedHashSet<String>()

    fun fromScreen(ctx: Context, chat: String, rows: List<Pair<String, String>>) {
        if (rows.size < 2) return
        val sig = rows.map { Chats.norm(chat) + "|" + it.first + "|" + it.second }
        synchronized(screenSeen) {
            if (sig.all { it in screenSeen }) return   // nichts Neues auf dem Bildschirm
            sig.forEach { screenSeen.add(it) }
            while (screenSeen.size > 3000) screenSeen.remove(screenSeen.first())
        }
        bg.execute { try { fromScreenNow(ctx, chat, rows) } catch (_: Exception) {} }
    }

    private fun fromScreenNow(ctx: Context, chat: String, rows: List<Pair<String, String>>) {
        val ck = Chats.norm(chat)
        val mine = mutableListOf<String>(); val ps = mutableListOf<JSONObject>()
        val clean = rows.map { (v, x) -> Triple(v, x.substringBefore('\u0000'), x.substringAfter('\u0000', "")) }   // (von, text, zitiert)
        for (i in clean.indices) {
            val (von, t, quote) = clean[i]
            if (von != "ich") continue
            mine.add(t)
            // Worauf antwortest du? 1) zitierte Nachricht („Antworten“ in WhatsApp)  2) sonst NUR die direkt davor stehende fremde Nachricht
            val cx = clean.subList(maxOf(0, i - 4), maxOf(0, i - 1)).joinToString("\n") { (v, x, _) -> "${if (v == "ich") "ICH" else v}: $x" }
            if (quote.isNotBlank() && good(quote)) { ps.add(pair(quote, t, ck, cx, "bildschirm")); continue }
            val prev = clean.getOrNull(i - 1) ?: continue
            if (prev.first == "ich" || prev.third.isNotBlank() || !good(prev.second)) continue
            ps.add(pair("${prev.first}: ${prev.second}", t, ck, cx, "bildschirm"))
        }
        val rows2 = clean.map { it.first to it.second }
        if (rows2.isEmpty()) return
        val names = prefs(ctx).getString("stil_names", "") ?: ""
        if (!names.split("|").contains(ck)) prefs(ctx).edit().putString("stil_names", "$names|$ck").putString("stil_cn_$ck", chat).apply()
        addAll(ctx, ck, mine, ps)
    }

    /** Neue Beispiele auch an den PC (der schreibt am PC Antworten in deinem Namen). */
    private fun toPc(ctx: Context) {
        if (!Link.paired(ctx)) return
        Thread { try { Link.toPc(ctx, JSONObject().put("kind", "stil").put("from", "phone").put("texte", JSONArray(samples(ctx).takeLast(60))).put("ts", System.currentTimeMillis() / 1000)) } catch (_: Exception) {} }.start()
    }

    /** WhatsApp-Export („Chat exportieren“ → „Ohne Medien“ → Jarvis). Gibt zurück, wie viele Nachrichten von dir gelernt wurden. */
    fun importExport(ctx: Context, fileName: String, text: String): Int {
        val partner = Regex("(?:WhatsApp[- ]Chat mit|WhatsApp Chat with)\\s+(.+?)(?:\\.txt)?$", RegexOption.IGNORE_CASE).find(fileName)?.groupValues?.get(1)?.trim() ?: ""
        val line = Regex("^\\[?(\\d{1,2}[./]\\d{1,2}[./]\\d{2,4}),? (\\d{1,2}:\\d{2})(?::\\d{2})?\\]?\\s*[-–]?\\s*([^:]{1,40}): (.*)$")
        val msgs = mutableListOf<Pair<String, String>>()
        for (raw in text.lines()) {
            val l = raw.replace(Regex("[\u200e\u200f\u202a-\u202e]"), "")
            val m = line.find(l)
            if (m != null) msgs.add(m.groupValues[3].trim() to m.groupValues[4].trim())
            else if (msgs.isNotEmpty() && l.isNotBlank()) msgs[msgs.size - 1] = msgs.last().first to (msgs.last().second + "\n" + l.trim())
        }
        if (msgs.isEmpty()) return 0
        val senders = msgs.groupingBy { it.first }.eachCount()
        var me = prefs(ctx).getString("stil_name", "") ?: ""
        if (me.isBlank() || me !in senders) {
            me = if (partner.isNotBlank()) senders.keys.firstOrNull { !it.equals(partner, true) && senders.size == 2 } ?: "" else ""
            if (me.isBlank()) return -1
            prefs(ctx).edit().putString("stil_name", me).apply()
        }
        val ck = Chats.norm(partner.ifBlank { senders.keys.firstOrNull { it != me } ?: "" })
        if (ck.isNotBlank()) prefs(ctx).edit().putString("stil_cn_$ck", partner.ifBlank { ck }).apply()
        val last = msgs.takeLast(4000)
        val mine = mutableListOf<String>(); val ps = mutableListOf<JSONObject>()
        for (i in last.indices) {
            val (s, t) = last[i]
            if (s != me) continue
            mine.add(t)
            val prev = last.getOrNull(i - 1)
            if (prev != null && prev.first != me && good(prev.second)) {
                val cx = last.subList(maxOf(0, i - 4), i - 1).joinToString("\n") { (v, x) -> "${if (v == me) "ICH" else v}: ${x.take(150)}" }
                ps.add(pair("${prev.first}: ${prev.second}", t, ck, cx, "export"))
            }
        }
        addAll(ctx, ck, mine, ps)
        toPc(ctx)
        Thread { try { profile(ctx, true) } catch (_: Exception) {} }.start()
        return mine.size
    }

    private fun learnQuiet(ctx: Context, t0: String, before: String?, ck: String = "") {
        addAll(ctx, ck, listOf(t0), if (!before.isNullOrBlank() && good(before.trim())) listOf(pair(before, t0, ck, "", "bestaetigt")) else emptyList())
    }

    /** Kurze Beschreibung deines Stils (KI), wird bei jedem Vorschlag mitgegeben. */
    fun profile(ctx: Context, force: Boolean): String {
        val p = prefs(ctx)
        val old = p.getString("stil_profil", "") ?: ""
        if (!force && old.isNotBlank() && System.currentTimeMillis() - p.getLong("stil_profil_t", 0) < 3 * 86_400_000L) return old
        val s = samples(ctx); if (s.size < 15) return old
        val key = p.getString("groq_key", "") ?: ""; if (key.isBlank()) return old
        val raw = Groq.chat(key, JSONArray().put(JSONObject().put("role", "system").put("content",
            "Beschreibe in höchstens 6 knappen Stichpunkten, WIE diese Person auf WhatsApp schreibt (Länge, Groß-/Kleinschreibung, Satzzeichen, " +
                "typische Wörter/Abkürzungen/Begrüßungen, Emojis, Ton). Nur die Stichpunkte."))
            .put(JSONObject().put("role", "user").put("content", s.shuffled().take(150).joinToString("\n"))), 300)
        val prof = raw.trim().take(900)
        if (prof.isNotBlank()) p.edit().putString("stil_profil", prof).putLong("stil_profil_t", System.currentTimeMillis()).apply()
        return prof.ifBlank { old }
    }

    // --- Fingerabdruck: wie du WIRKLICH schreibst (gezählt, nicht geraten) – Wunsch 15.12. ---------------------------------
    private fun istEmoji(cp: Int) = cp in 0x1F000..0x1FAFF || cp in 0x2600..0x27BF || cp in 0x1F1E6..0x1F1FF
    private fun emojis(t: String): List<String> { val l = mutableListOf<String>(); var i = 0
        while (i < t.length) { val cp = t.codePointAt(i); if (istEmoji(cp)) l.add(String(Character.toChars(cp))); i += Character.charCount(cp) }; return l }
    private val STOP = setOf("ich","du","er","sie","es","wir","ihr","und","oder","aber","der","die","das","den","dem","ein","eine","einen","ist","bin","bist","hab","habe","hast",
        "nicht","auch","mit","von","zu","in","im","am","an","auf","für","so","ja","nein","was","wie","wo","wann","dann","mal","noch","schon","jetzt","da","bei","nur","mir","mich","dich","dir","uns","man","kann","war","wird","sind")

    /** {n, laenge, klein, punkt, ausruf, frage, mehrfach, dreipunkt, komma, emojiRate, topEmojis, woerter, gross} aus deinen letzten Nachrichten. */
    fun fingerabdruck(ctx: Context, chat: String = ""): JSONObject {
        val per = if (chat.isNotBlank()) chatSamples(ctx, chat) else emptyList()
        val s = (if (per.size >= 25) per else per + samples(ctx).takeLast(400)).filter { it.isNotBlank() }
        val o = JSONObject().put("n", s.size)
        if (s.size < 10) return o
        fun anteil(f: (String) -> Boolean) = s.count(f) * 100 / s.size
        val lens = s.map { it.length }.sorted()
        o.put("laenge", lens[lens.size / 2])
        o.put("klein", anteil { it.first().isLowerCase() })
        o.put("gross", anteil { t -> t.count { it.isLetter() } >= 4 && t.filter { it.isLetter() }.all { it.isUpperCase() } })
        val ohneEmo = { t: String -> t.trimEnd().let { x -> var e = x; while (e.isNotEmpty() && (istEmoji(e.codePointBefore(e.length)) || e.last() == '\uFE0F' || e.last() == ' ')) e = e.substring(0, e.length - Character.charCount(e.codePointBefore(e.length))); e } }
        o.put("punkt", anteil { ohneEmo(it).endsWith(".") && !ohneEmo(it).endsWith("..") })
        o.put("ausruf", anteil { it.contains("!") }); o.put("frage", anteil { it.contains("?") })
        o.put("mehrfach", anteil { Regex("[!?]{2,}").containsMatchIn(it) })
        o.put("dreipunkt", anteil { it.contains("..") || it.contains("…") })
        o.put("komma", anteil { it.contains(",") })
        val em = s.map { emojis(it) }
        o.put("emojiRate", anteil { emojis(it).isNotEmpty() })
        o.put("emojiProNachricht", (em.sumOf { it.size } * 10 / s.size) / 10.0)
        o.put("topEmojis", JSONArray(em.flatten().groupingBy { it }.eachCount().entries.sortedByDescending { it.value }.take(8).map { it.key }))
        val w = s.flatMap { Regex("[\\p{L}]{2,}").findAll(it.lowercase()).map { m -> m.value }.toList() }
        val zaehl = w.groupingBy { it }.eachCount()
        o.put("woerter", JSONArray(zaehl.entries.filter { it.key !in STOP && it.value >= 3 && it.key.length <= 8 }.sortedByDescending { it.value }.take(18).map { it.key }))
        // Lach-/Slang-Formen genau so, wie du sie schreibst (lol, LOL, xD, haha, hahaha …)
        val slang = Regex("(?i)\\b(lol+|xd+|haha[ha]*|hehe|digga|bro|bruder|safe|wallah|junge|ok+|oke|okay|kk|jo+|ne|nö|jaa+|achso|krass|alter|omg|wtf|lmao|idk|hdl|hdgdl)\\b")
        o.put("slang", JSONArray(s.flatMap { t -> slang.findAll(t).map { it.value }.toList() }.groupingBy { it }.eachCount().entries.sortedByDescending { it.value }.take(8).map { it.key }))
        return o
    }

    private fun regeln(f: JSONObject): String {
        if (f.optInt("n") < 10) return ""
        val r = mutableListOf<String>()
        r += "Typische Länge: etwa ${f.optInt("laenge")} Zeichen."
        r += when { f.optInt("klein") >= 70 -> "Fängt fast immer klein an."; f.optInt("klein") <= 25 -> "Schreibt am Anfang groß."; else -> "Groß/klein gemischt." }
        r += when { f.optInt("punkt") >= 40 -> "Setzt oft einen Punkt ans Ende."; f.optInt("punkt") <= 10 -> "KEIN Punkt am Ende."; else -> "Punkt am Ende nur manchmal." }
        if (f.optInt("ausruf") >= 20) r += "Benutzt gern ! (in ${f.optInt("ausruf")} % der Nachrichten)" + (if (f.optInt("mehrfach") >= 8) ", auch !! oder ??" else "") + "."
        if (f.optInt("frage") >= 10) r += "Fragezeichen schreibt er mit."
        if (f.optInt("dreipunkt") >= 10) r += "Benutzt gern ... ."
        if (f.optInt("komma") <= 8) r += "Fast keine Kommas."
        val te = f.optJSONArray("topEmojis"); val tl = (0 until (te?.length() ?: 0)).map { te!!.optString(it) }
        r += if (f.optInt("emojiRate") >= 15 && tl.isNotEmpty()) "Emojis in etwa ${f.optInt("emojiRate")} % der Nachrichten (im Schnitt ${f.optDouble("emojiProNachricht")} pro Nachricht), am liebsten: ${tl.joinToString(" ")} – genau die, nicht andere."
             else "Fast nie Emojis."
        val sl = f.optJSONArray("slang"); val sll = (0 until (sl?.length() ?: 0)).map { sl!!.optString(it) }
        if (sll.isNotEmpty()) r += "Seine Ausdrücke, GENAU so geschrieben (auch Groß/klein): ${sll.joinToString(", ")}."
        val wo = f.optJSONArray("woerter"); val wl = (0 until (wo?.length() ?: 0)).map { wo!!.optString(it) }
        if (wl.isNotEmpty()) r += "Wörter, die er oft benutzt: ${wl.joinToString(", ")}."
        return r.joinToString(" ")
    }

    /** Nach dem Schreiben: nur das glätten, was du selbst nie machst – alles andere (Satzzeichen, Emojis, LOL) bleibt. */
    fun anpassen(ctx: Context, t0: String): String {
        var t = t0.trim().trim('"', '„', '“').replace(Regex("\\s*\\n\\s*"), " ")
        t = t.replace(Regex("\\s+[–—]\\s+"), ", ").replace(Regex("[–—]"), "-")   // KI-Gedankenstriche schreibt kein Mensch auf WhatsApp
        val f = fingerabdruck(ctx)
        if (f.optInt("n") < 10) return Chats.waStyle(t0)
        if (f.optInt("punkt") <= 10) t = t.replace(Regex("(?<![.\\d])\\.(\\s*(\\p{So}|\\p{Cs})*\\s*)$"), "$1")
        if (f.optInt("komma") <= 5) t = t.replace(Regex("(?<!\\d),(?!\\d)"), "")
        if (f.optInt("dreipunkt") < 5) t = t.replace(Regex("\\.{2,}|…"), " ")
        if (f.optInt("klein") >= 75 && t.isNotEmpty() && t[0].isUpperCase() && !(t.length > 1 && t[1].isUpperCase())) t = t[0].lowercase() + t.substring(1)
        if (ohneEmojis(ctx) || f.optInt("emojiRate") < 3) t = emojisWeg(t)
        return t.replace(Regex("[ \\t]{2,}"), " ").trim()
    }

    // --- Schreiben wie du -------------------------------------------------------------------------------------------
    /** chat = an wen (normalisiert): dann zählen vor allem deine Nachrichten an genau diese Person / Gruppe. */
    fun write(ctx: Context, aufgabe: String, verlauf: String = "", person: String = "", chat: String = "", exclude: String = ""): String {
        val key = prefs(ctx).getString("groq_key", "") ?: ""; if (key.isBlank()) return ""
        val per = if (chat.isNotBlank()) chatSamples(ctx, chat).filter { it != exclude }.let { it.takeLast(8) + it.dropLast(8).shuffled().take(8) } else emptyList()
        val ex = samples(ctx).filter { it !in per && it != exclude }.let { l -> (l.takeLast(6) + l.dropLast(6).shuffled().take(if (per.isEmpty()) 16 else 8)) }
        val fixes = pairs(ctx).filter { it.optString("src") == "quiz" && (chat.isBlank() || it.optString("chat") == chat) }.takeLast(6)
        val who = prefs(ctx).getString("stil_cn_$chat", "")?.ifBlank { null } ?: chat
        val fp = fingerabdruck(ctx, chat)
        val sys = "Du bist er. Du schreibst eine WhatsApp-Nachricht IM NAMEN des Nutzers, so dass niemand merkt, dass sie nicht von ihm ist – " +
            "auch nicht seine besten Freunde. Kopiere seinen Stil EXAKT: Länge, Groß-/Kleinschreibung, Satzzeichen (auch !!, ??, ...), Lach-Wörter " +
            "wie lol/LOL/xd/haha GENAU in seiner Schreibweise, Emojis (welche und wie oft), Tippfehler-Art, Slang. Schreib NICHT ordentlicher, höflicher " +
            "oder vollständiger als er – eher kürzer und lockerer. Keine Gedankenstriche, keine perfekten Sätze, wenn er die nicht schreibt.\n" +
            "Erfinde nichts über IHN (keine Pläne, Orte, Gefühle, Erlebnisse von ihm). Ist eine Sachfrage dabei (Schule, Wissen, Fakten), " +
            "beantworte sie WIRKLICH RICHTIG, kurz und in seinem Ton. Nur wenn wirklich unklar ist, worum es geht: kurz und neutral statt zu raten.\n" +
            "Er redet mit jeder Person anders. Sprüche, Beleidigungen oder Insider, die er zu EINER Person gesagt hat, gelten nur für diese Person. " +
            "Richte Ton und Nähe nach seinen Nachrichten an genau diese Person.\n" +
            "EINE Nachricht, eine Zeile.\n" +
            (if (ohneEmojis(ctx)) "KEINE Emojis, gar keine.\n" else "") +
            regeln(fp).takeIf { it.isNotBlank() }?.let { "GEZÄHLT AUS SEINEN ECHTEN NACHRICHTEN (halte dich daran):\n$it\n" }.orEmpty() +
            (prefs(ctx).getString("stil_profil", "")?.takeIf { it.isNotBlank() }?.let { "Beschreibung:\n$it\n" } ?: "") +
            (if (per.isNotEmpty()) "So schreibt er an $who (am wichtigsten):\n" + per.joinToString("\n") + "\n" else "") +
            (if (ex.isNotEmpty()) "Weitere echte Nachrichten von ihm:\n" + ex.joinToString("\n") + "\n" else "") +
            (if (person.isNotBlank()) "Über die Person: $person\n" else "") +
            "Gib NUR den Nachrichtentext zurück."
        // Echte Gesprächsrunden als Vorbild: Nachricht an ihn -> seine echte Antwort (Korrekturen aus dem Quiz zuerst)
        val runden = (fixes + pairs(ctx).filter { it.optString("chat") == chat && it.optString("src") != "quiz" && it.optString("a") != exclude && !it.optBoolean("ok_false") }.takeLast(10).shuffled().take(6) +
            pairs(ctx).filter { it.optString("chat") != chat && it.optString("src") != "quiz" && !it.optBoolean("ok_false") && it.optString("a") != exclude }.shuffled().take(if (chat.isBlank()) 8 else 4))
            .distinctBy { it.optString("a") }.take(12)
        val msgs = JSONArray().put(JSONObject().put("role", "system").put("content", sys))
        for (r in runden) {
            msgs.put(JSONObject().put("role", "user").put("content", r.optString("q").take(300)))
            msgs.put(JSONObject().put("role", "assistant").put("content", r.optString("a")))
        }
        msgs.put(JSONObject().put("role", "user").put("content", (if (verlauf.isNotBlank()) "Verlauf:\n$verlauf\n\n" else "") + aufgabe))
        val out = Groq.chat(key, msgs, 200)
        return anpassen(ctx, out)
    }

    // --- Quiz ---------------------------------------------------------------------------------------------------
    /**
     * Eine zufällige Stelle aus deinen Chats: wer, was davor war, die Nachricht an dich – und zwei Antworten:
     * deine echte und eine von Jarvis (zufällige Reihenfolge). Du tippst, welche DU schreiben würdest – oder schreibst eine eigene.
     * {chat, ctx, q, a, b, mine: 0|1}
     */
    fun quizNext(ctx: Context): JSONObject {
        val p = pairs(ctx).filter { it.optString("a").length >= 2 && it.optString("src") != "quiz" }
        if (p.size < 5) return JSONObject().put("error", "Ich hab noch zu wenig von dir gelesen. Öffne ein paar WhatsApp-Chats und scroll hoch (ich lese mit) oder lade einen Chat-Export.")
        val asked = (prefs(ctx).getString("stil_quiz_seen", "") ?: "").split("|").toSet()
        val key = prefs(ctx).getString("groq_key", "") ?: ""
        val cand = p.filter { (it.optString("chat") + it.optString("a")).hashCode().toString() !in asked && !it.optBoolean("ok_false") }.ifEmpty { p }.shuffled()
        var pick = cand.first()
        for (c in cand.take(4)) {   // passt die Antwort wirklich zu der Nachricht? (sonst ergibt das Quiz keinen Sinn)
            val ok = c.optBoolean("ok_true") || key.isBlank() || try {
                val r = Groq.chat(key, JSONArray().put(JSONObject().put("role", "system").put("content",
                    "Ist die Antwort eine direkte, sinnvolle Antwort auf die Nachricht (im Verlauf)? Antworte NUR mit JSON {\"passt\":true|false}."))
                    .put(JSONObject().put("role", "user").put("content", "Verlauf:\n${c.optString("ctx")}\nNachricht: ${c.optString("q")}\nAntwort von ICH: ${c.optString("a")}")), 30, json = true)
                JSONObject(Regex("\\{.*\\}", RegexOption.DOT_MATCHES_ALL).find(r)?.value ?: r).optBoolean("passt", true)
            } catch (_: Exception) { true }
            mark(ctx, c, ok)
            if (ok) { pick = c; break }
        }
        prefs(ctx).edit().putString("stil_quiz_seen", (asked.toList().takeLast(200) + (pick.optString("chat") + pick.optString("a")).hashCode().toString()).joinToString("|")).apply()
        val ck = pick.optString("chat")
        val who = prefs(ctx).getString("stil_cn_$ck", "")?.ifBlank { null } ?: ck.replaceFirstChar { it.uppercase() }
        val person = try { Leute.promptFor(ctx, ck) } catch (_: Exception) { "" }
        val fake = try { write(ctx, "Neue Nachricht: ${pick.optString("q")}\nSchreib seine Antwort.", pick.optString("ctx"), person, ck, pick.optString("a")) } catch (e: Exception) { "" }
        if (fake.isBlank()) return JSONObject().put("error", "Gerade keine Verbindung zur KI.")
        val mineFirst = Math.random() < 0.5
        return JSONObject().put("chat", who).put("ck", ck).put("ctx", pick.optString("ctx")).put("q", pick.optString("q"))
            .put("a", if (mineFirst) pick.optString("a") else fake).put("b", if (mineFirst) fake else pick.optString("a"))
            .put("mine", if (mineFirst) 0 else 1).put("fake", fake).put("real", pick.optString("a"))
    }

    /** Stelle fürs Quiz als passend / unpassend merken (unpassend = kommt nicht mehr dran). */
    @Synchronized fun mark(ctx: Context, c: JSONObject, ok: Boolean) {
        val l = pairs(ctx).map { if (it.optString("chat") == c.optString("chat") && it.optString("a") == c.optString("a")) it.put(if (ok) "ok_true" else "ok_false", true) else it }
        prefs(ctx).edit().putString("stil_paare", JSONArray(l).toString()).apply()
    }
    /** „Ergibt keinen Sinn“ im Quiz */
    fun quizBad(ctx: Context, q: JSONObject) = mark(ctx, JSONObject().put("chat", q.optString("ck")).put("a", q.optString("real")), false)

    /**
     * pick: 0/1 = die gewählte Antwort, own = deine eigene Antwort (statt beiden).
     * Lernen: eigene Antwort = stärkstes Beispiel; wählst du Jarvis' Antwort, war sie gut genug (zählt als „getäuscht“ und wird Beispiel).
     */
    fun quizAnswer(ctx: Context, q: JSONObject, pick: Int, own: String): JSONObject {
        val ck = q.optString("ck"); val msg = q.optString("q")
        val res: Int
        when {
            own.isNotBlank() -> { res = 2; addAll(ctx, ck, listOf(own), listOf(pair(msg, own, ck, q.optString("ctx"), "quiz"))) }
            pick == q.optInt("mine") -> res = 1
            else -> { res = 0; addAll(ctx, ck, listOf(q.optString("fake")), emptyList()) }
        }
        val a = arr(ctx, "stil_quiz"); a.put(res)
        val l = (0 until a.length()).map { a.optInt(it) }.takeLast(30)
        val xp = prefs(ctx).getInt("stil_xp", 0) + (if (res == 2) 15 else 10)
        prefs(ctx).edit().putString("stil_quiz", JSONArray(l).toString()).putInt("stil_xp", xp).apply()
        return quizState(ctx).put("res", res)
    }

    fun quizState(ctx: Context): JSONObject {
        val a = arr(ctx, "stil_quiz"); val l = (0 until a.length()).map { a.optInt(it) }
        val rated = l.filter { it != 2 }
        val fooled = rated.count { it == 0 }
        val level = if (rated.isEmpty()) 0 else (fooled * 100 / rated.size * 2).coerceAtMost(100)   // 50 % „würde ich auch schreiben“ = 100 %
        val unlocked = rated.size >= 10 && fooled * 100 / rated.size >= 40
        if (unlocked && !prefs(ctx).getBoolean("stil_frei", false)) prefs(ctx).edit().putBoolean("stil_frei", true).apply()
        val xp = prefs(ctx).getInt("stil_xp", 0)
        return JSONObject().put("runden", l.size).put("getaeuscht", fooled).put("level", level).put("frei", prefs(ctx).getBoolean("stil_frei", false))
            .put("xp", xp).put("rang", RANKS.lastOrNull { xp >= it.first }?.second ?: RANKS[0].second)
            .put("beispiele", samples(ctx).size).put("paare", pairs(ctx).size).put("personen", (prefs(ctx).getString("stil_chats_all", "") ?: "").split("|").count { it.isNotBlank() })
            .put("eigene", l.count { it == 2 }).put("profil", prefs(ctx).getString("stil_profil", "") ?: "").put("mitlesen", mitlesen(ctx))
    }

    private val RANKS = listOf(0 to "Fremder", 50 to "Bekannter", 150 to "Kumpel", 300 to "Schreibt fast wie du", 600 to "Dein Doppelgänger", 1000 to "Nicht mehr zu unterscheiden")

    // --- Selbst antworten (ausgewählte Chats) ---------------------------------------------------------------------
    /** "aus" | "bestaetigen" (ein Tipp) | "selbst" (erst nach dem Quiz) */
    /** Schreibt er ohne Emojis? (Einstellungen -> Leute & Anrufe) */
    fun ohneEmojis(ctx: Context) = prefs(ctx).getBoolean("stil_keine_emojis", false)

    /** Sicherheitsnetz: was das Modell trotzdem an Emojis einbaut, fliegt hier raus. */
    fun emojisWeg(t: String): String {
        val sb = StringBuilder(t.length)
        var i = 0
        while (i < t.length) {
            val cp = t.codePointAt(i)
            val n = Character.charCount(cp)
            val raus = cp in 0x1F000..0x1FAFF || cp in 0x2600..0x27BF || cp in 0xFE00..0xFE0F ||
                cp == 0x200D || cp in 0x1F1E6..0x1F1FF || cp in 0x2190..0x21FF || cp in 0x2B00..0x2BFF
            if (!raus) sb.appendCodePoint(cp)
            i += n
        }
        // Textsmileys mit nehmen, die zaehlen fuer ihn auch als Emoji
        return sb.toString().replace(Regex("(^|\\s)(:\\)|:-\\)|:\\(|;\\)|:D|xD|XD|:P|<3)(?=\\s|$)"), "$1")
            .replace(Regex("[ \\t]{2,}"), " ").trim()
    }

    fun mode(ctx: Context): String = prefs(ctx).getString("stil_modus", "aus") ?: "aus"
    fun setMode(ctx: Context, m: String) {
        val v = if (m == "selbst" && !prefs(ctx).getBoolean("stil_frei", false)) "bestaetigen" else m
        prefs(ctx).edit().putString("stil_modus", v).apply()
    }
    /** Vom PC: eingelesener Chat-Export {chat, mine:[…], pairs:[{q,a,ctx}]} (in Stücken). */
    fun fromPc(ctx: Context, c: JSONObject): String {
        val chat = c.optString("chat"); val ck = Chats.norm(chat)
        if (ck.isNotBlank()) prefs(ctx).edit().putString("stil_cn_$ck", chat).apply()
        val mine = c.optJSONArray("mine")?.let { a -> (0 until a.length()).map { a.optString(it) } } ?: emptyList()
        val ps = c.optJSONArray("pairs")?.let { a -> (0 until a.length()).mapNotNull { a.optJSONObject(it) }.map { pair(it.optString("q"), it.optString("a"), ck, it.optString("ctx"), "export") } } ?: emptyList()
        val n = addAll(ctx, ck, mine, ps)
        if (c.optBoolean("last")) Thread { try { profile(ctx, true) } catch (_: Exception) {} }.start()
        return "ok $n"
    }
    fun setChats(ctx: Context, s: String) {
        prefs(ctx).edit().putString("stil_chats", s.trim()).apply()
        if (s.isNotBlank() && mode(ctx) == "aus") setMode(ctx, "bestaetigen")
    }

    /** „Du darfst Max selbst antworten“ */
    fun grant(ctx: Context, name: String): String {
        val l = autoChats(ctx).filter { Chats.norm(it) != Chats.norm(name) } + name
        prefs(ctx).edit().putString("stil_chats", l.joinToString(", ")).apply()
        val frei = prefs(ctx).getBoolean("stil_frei", false)
        if (mode(ctx) == "aus") setMode(ctx, if (frei) "selbst" else "bestaetigen")
        return if (mode(ctx) == "selbst") "Okay, ab jetzt antworte ich $name selbst – in deinem Stil. Du siehst jede Antwort als Mitteilung."
            else "Okay, bei $name schlag ich dir Antworten vor, du tippst nur „Senden“. Ganz selbst geht, sobald du im Stil-Training oft genug meine Antwort nimmst."
    }
    fun revoke(ctx: Context, name: String): String {
        val l = autoChats(ctx).filter { Chats.norm(it) != Chats.norm(name) }
        prefs(ctx).edit().putString("stil_chats", l.joinToString(", ")).apply()
        return "Okay, $name antworte ich nicht mehr."
    }
    fun autoChats(ctx: Context): List<String> = (prefs(ctx).getString("stil_chats", "") ?: "").split(",").map { it.trim() }.filter { it.isNotBlank() }

    private val pending = HashMap<String, JSONObject>()
    private val seenIn = LinkedHashSet<String>()

    /** Aus Chats.onPosted (Einzelchat, neue Nachricht von jemand anderem). */
    // --- „Übernimm den Chat mit Max“: Jarvis führt das Gespräch selbst (bis du „ich übernehme wieder“ sagst, höchstens 3 Stunden)
    private fun takeoverKey(ck: String) = "stil_ueber_$ck"
    fun takeover(ctx: Context, name: String): String {
        val ck = Chats.norm(name); if (ck.isBlank()) return "Welchen Chat soll ich übernehmen?"
        val l = (prefs(ctx).getString("stil_ueber_alle", "") ?: "").split("|").filter { it.isNotBlank() }.toMutableSet().apply { add(ck) }
        prefs(ctx).edit().putLong(takeoverKey(ck), System.currentTimeMillis() + 3 * 3600_000L).putString("stil_ueber_alle", l.joinToString("|"))
            .putString("stil_cn_$ck", prefs(ctx).getString("stil_cn_$ck", "")?.ifBlank { null } ?: name).apply()
        return "Okay, ich übernehme den Chat mit $name und antworte selbst in deinem Stil – jede Antwort siehst du als Mitteilung. Sag „ich übernehme wieder“, dann hör ich auf."
    }
    fun release(ctx: Context, name: String = ""): String {
        val all = (prefs(ctx).getString("stil_ueber_alle", "") ?: "").split("|").filter { it.isNotBlank() }
        val ck = Chats.norm(name)
        val off = if (ck.isBlank()) all else all.filter { it == ck || it.contains(ck) || ck.contains(it) }
        if (off.isEmpty()) return "Ich hab gerade keinen Chat übernommen."
        val e = prefs(ctx).edit(); off.forEach { e.remove(takeoverKey(it)) }
        e.putString("stil_ueber_alle", (all - off.toSet()).joinToString("|")).apply()
        return "Okay, du übernimmst wieder."
    }
    fun takenOver(ctx: Context, ck: String) = prefs(ctx).getLong(takeoverKey(ck), 0L) > System.currentTimeMillis()

    /** Chat läuft komplett automatisch (persistent "selbst" + in der Liste, oder ad-hoc übernommen) -> keine
     * WhatsApp-Benachrichtigung dafür anzeigen (Chats.onPosted ruft das auf und blendet sie dann aus). */
    fun autoSilent(ctx: Context, chat: String): Boolean {
        val ck = Chats.norm(chat)
        if (takenOver(ctx, ck)) return true
        if (mode(ctx) != "selbst") return false
        return autoChats(ctx).any { Chats.norm(it) == ck || (Chats.norm(it).length >= 3 && ck.contains(Chats.norm(it))) }
    }

    fun onIncoming(ctx: Context, chat: String, text: String, verlauf: JSONArray) {
        val ck = Chats.norm(chat)
        val over = takenOver(ctx, ck) || (Chats.isTest(ctx, chat) && (prefs(ctx).getString("stil_ueber_alle", "") ?: "").split("|").any { Chats.isTest(ctx, it) && takenOver(ctx, it) })
        val m = if (over) "selbst" else mode(ctx); if (m == "aus") return
        synchronized(seenIn) { if (!seenIn.add("$ck|$text")) return; while (seenIn.size > 40) seenIn.remove(seenIn.first()) }
        if (!over && autoChats(ctx).none { Chats.norm(it) == ck || (Chats.norm(it).length >= 3 && ck.contains(Chats.norm(it))) }) return
        Thread({
            try {
                Thread.sleep(if (over) 6_000 else 45_000)   // kurz warten: antwortest du selbst, lassen wir's
                if (prefs(ctx).getLong("read_$ck", 0) > System.currentTimeMillis() - (if (over) 8_000L else 50_000L)) return@Thread
                val hist = (0 until verlauf.length()).mapNotNull { verlauf.optJSONObject(it) }.takeLast(10)
                    .joinToString("\n") { "${if (it.optString("von") == "ich") "ICH" else it.optString("von")}: ${it.optString("text")}" }
                val person = try { Leute.promptFor(ctx, ck) } catch (_: Exception) { "" }
                val d = write(ctx, "Neue Nachricht von $chat: $text\nSchreib seine Antwort.", hist, person, ck)
                if (d.isBlank()) return@Thread
                // Unsicher? Dann nicht raten, sondern dich dazuholen (Wunsch 15.12.)
                val zweifel = if (m == "selbst") try { unsicher(ctx, chat, text, hist, d) } catch (_: Exception) { "" } else ""
                if (zweifel.isNotBlank()) {
                    synchronized(pending) { pending[ck] = JSONObject().put("chat", chat).put("text", d).put("q", "$chat: $text").put("ctx", hist) }
                    note(ctx, ck, "$chat: „${text.take(60)}“ – da bin ich unsicher", "$zweifel\n\nMein Vorschlag: $d", true, eigene = true)
                    try { Feed.log(ctx, "bescheid", "Unsicher bei $chat", "$zweifel – Vorschlag: $d") } catch (_: Exception) {}
                    return@Thread
                }
                if (m == "selbst") {
                    val ok = Chats.reply(ctx, ck, chat, d)
                    Log.i(TAG, "selbst-Antwort an $chat (ok=$ok): $d")   // keine Mitteilung – komplett im Hintergrund, wie gewünscht
                } else {
                    synchronized(pending) { pending[ck] = JSONObject().put("chat", chat).put("text", d) }
                    note(ctx, ck, "Antwort an $chat?", d, true)
                }
            } catch (e: Exception) { Log.w(TAG, "auto: $e") }
        }, "jarvis-stil-auto").start()
    }

    /**
     * Würde ER das selbst so schreiben können, ohne nachzudenken? Unsicher bei: Zusagen/Absagen, Treffen, Uhrzeiten, Geld, Pläne,
     * persönliche oder ernste Themen, Gefühle, Streit, Fragen, die nur er beantworten kann – oder wenn die Antwort ausweicht.
     * Gibt den Grund zurück (kurz, für die Mitteilung) oder "" = passt, darf raus.
     */
    private fun unsicher(ctx: Context, chat: String, text: String, hist: String, entwurf: String): String {
        val key = prefs(ctx).getString("groq_key", "") ?: ""; if (key.isBlank()) return ""
        val r = Groq.chat(key, JSONArray().put(JSONObject().put("role", "system").put("content",
            "Ein Assistent antwortet auf WhatsApp im Namen eines Jugendlichen. Prüfe streng, ob der Entwurf ohne ihn rausgehen darf. " +
            "NICHT sicher, wenn: es um eine Zusage/Absage, ein Treffen, eine Uhrzeit, Geld, Hausaufgaben-Abgabe oder Pläne geht; nach etwas gefragt wird, " +
            "das nur er wissen kann (wo er ist, was er macht/vorhat, was er fühlt, ob er etwas hat/darf); es ernst, traurig, ein Streit oder etwas " +
            "Peinliches ist; der Entwurf etwas behauptet, das im Verlauf nicht steht; oder der Entwurf der Frage ausweicht. " +
            "Sicher bei Smalltalk, Lachen, Reaktionen, Grüßen, Danke, allgemeinen Sachfragen. " +
            "Antworte NUR mit JSON {\"sicher\":0-100,\"grund\":\"max 8 Wörter, du-Form an ihn, z. B. 'Sie fragt, ob du heute Zeit hast'\"}."))
            .put(JSONObject().put("role", "user").put("content", "Chat mit: $chat\nVerlauf:\n$hist\n\nNeue Nachricht: $text\nEntwurf: $entwurf")), 80, json = true)
        val o = try { JSONObject(Regex("\\{.*\\}", RegexOption.DOT_MATCHES_ALL).find(r)?.value ?: r) } catch (_: Exception) { return "" }
        return if (o.optInt("sicher", 100) < 70) o.optString("grund").ifBlank { "Da weiß ich nicht genug" } else ""
    }

    /** Du hast in der Mitteilung selbst etwas eingetippt: das schicken – und als stärkstes Vorbild merken. */
    fun eigene(ctx: Context, ck: String, text: String) {
        val o = synchronized(pending) { pending.remove(ck) } ?: return
        ctx.getSystemService(NotificationManager::class.java).cancel(ck.hashCode())
        val t = text.trim(); if (t.isBlank()) return
        val ok = Chats.reply(ctx, ck, o.optString("chat"), t)
        if (ok) addAll(ctx, ck, listOf(t), if (o.optString("q").isNotBlank()) listOf(pair(o.optString("q"), t, ck, o.optString("ctx"), "quiz")) else emptyList())
    }

    fun confirm(ctx: Context, ck: String, send: Boolean) {
        val o = synchronized(pending) { pending.remove(ck) } ?: return
        ctx.getSystemService(NotificationManager::class.java).cancel(ck.hashCode())
        if (!send) return
        val ok = Chats.reply(ctx, ck, o.optString("chat"), o.optString("text"))
        if (ok) { learnQuiet(ctx, o.optString("text"), null); prefs(ctx).edit().putInt("stil_ok", prefs(ctx).getInt("stil_ok", 0) + 1).apply() }
    }

    // --- Geburtstag und Treffen ---------------------------------------------------------------------------------
    fun number(ctx: Context, name: String): String? = try {
        ctx.contentResolver.query(ContactsContract.CommonDataKinds.Phone.CONTENT_URI, arrayOf(ContactsContract.CommonDataKinds.Phone.NUMBER),
            "${ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME} LIKE ?", arrayOf("%$name%"), null)?.use { c ->
            if (c.moveToFirst()) c.getString(0) else null
        }?.replace(Regex("[^+\\d]"), "")?.let { if (it.startsWith("00")) "+" + it.drop(2) else if (it.startsWith("0")) "+49" + it.drop(1) else it }?.removePrefix("+")
    } catch (_: Exception) { null }

    /** WhatsApp mit fertigem Text öffnen (du tippst nur noch auf Senden). */
    fun openIntent(ctx: Context, name: String, text: String): Intent {
        val nr = number(ctx, name)
        val u = if (nr != null) "https://wa.me/$nr?text=" + Uri.encode(text) else "https://wa.me/?text=" + Uri.encode(text)
        return Intent(Intent.ACTION_VIEW, Uri.parse(u)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
    }

    fun birthday(ctx: Context, name: String) {
        val d = try { write(ctx, "Schreib $name eine kurze Geburtstagsnachricht.", person = try { Leute.promptFor(ctx, Chats.norm(name)) } catch (_: Exception) { "" }, chat = Chats.norm(name)) } catch (_: Exception) { "" }
        if (d.isBlank()) return
        noteOpen(ctx, "gb_$name", "$name hat Geburtstag", d, openIntent(ctx, name, d))
    }

    /** „Plan ein Treffen mit Max (am Wochenende)“ -> freie Zeiten aus dem Kalender, Nachricht in deinem Stil. */
    fun meet(ctx: Context, name: String, wann: String): String {
        val now = System.currentTimeMillis()
        val ev = Cal.events(ctx, now, now + 8 * 86_400_000L)
        val free = mutableListOf<String>()
        val c = Calendar.getInstance()
        for (dd in 0..7) {
            val day = (c.clone() as Calendar).apply { add(Calendar.DAY_OF_MONTH, dd) }
            val wd = day.get(Calendar.DAY_OF_WEEK); val we = wd == Calendar.SATURDAY || wd == Calendar.SUNDAY
            if (wann.contains("wochenende", true) && !we) continue
            for (h in if (we) listOf(14, 17) else listOf(17)) {
                val s = (day.clone() as Calendar).apply { set(Calendar.HOUR_OF_DAY, h); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0) }.timeInMillis
                if (s < now + 2 * 3600_000L) continue
                if (ev.none { it.begin < s + 3 * 3600_000L && (if (it.end > 0) it.end else it.begin + 3600_000L) > s && !it.allDay }) free.add(SimpleDateFormat("EEEE HH 'Uhr'", de).format(Date(s)))
            }
            if (free.size >= 3) break
        }
        if (free.isEmpty()) return "In den nächsten Tagen ist dein Kalender ziemlich voll."
        val d = try { write(ctx, "Frag $name, ob er/sie Lust hat sich zu treffen. Schlag diese Zeiten vor: ${free.take(3).joinToString(", ")}.",
            person = try { Leute.promptFor(ctx, Chats.norm(name)) } catch (_: Exception) { "" }, chat = Chats.norm(name)) } catch (_: Exception) { "" }
        if (d.isBlank()) return "Gerade komme ich nicht an die KI."
        noteOpen(ctx, "treffen_$name", "Treffen mit $name", d, openIntent(ctx, name, d))
        return "Du hast ${free.take(3).joinToString(", ")} frei. Vorschlag für $name: „$d“ – tipp auf die Mitteilung, dann ist es in WhatsApp, du musst nur noch senden. Wenn ihr euch einigt, trag ich's ein."
    }

    // --- Mitteilungen --------------------------------------------------------------------------------------------
    private fun channel(ctx: Context): NotificationManager {
        val nm = ctx.getSystemService(NotificationManager::class.java)
        if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(NotificationChannel(CH, "Schreiben in deinem Stil", NotificationManager.IMPORTANCE_HIGH))
        return nm
    }

    private fun note(ctx: Context, ck: String, title: String, text: String, ask: Boolean, eigene: Boolean = false) {
        val b = NotificationCompat.Builder(ctx, CH).setSmallIcon(android.R.drawable.ic_dialog_email).setContentTitle(title)
            .setContentText(text).setStyle(NotificationCompat.BigTextStyle().bigText(text)).setAutoCancel(true)
        fun act(send: Boolean) = PendingIntent.getBroadcast(ctx, ck.hashCode() + (if (send) 1 else 2),
            Intent(ctx, StilReceiver::class.java).putExtra("ck", ck).putExtra("send", send), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        if (ask) b.addAction(0, "Senden", act(true)).addAction(0, "Nein", act(false))
        if (eigene) {   // direkt in der Mitteilung selbst antworten
            val pi = PendingIntent.getBroadcast(ctx, ck.hashCode() + 3, Intent(ctx, StilReceiver::class.java).putExtra("ck", ck),
                PendingIntent.FLAG_UPDATE_CURRENT or (if (Build.VERSION.SDK_INT >= 31) PendingIntent.FLAG_MUTABLE else 0))
            b.addAction(NotificationCompat.Action.Builder(0, "Selbst schreiben", pi).addRemoteInput(androidx.core.app.RemoteInput.Builder("eigene").setLabel("Deine Antwort").build()).build())
            b.setPriority(NotificationCompat.PRIORITY_HIGH).setCategory(NotificationCompat.CATEGORY_MESSAGE)
        }
        try { channel(ctx).notify(ck.hashCode(), b.build()) } catch (_: Exception) {}
    }

    private fun noteOpen(ctx: Context, id: String, title: String, text: String, open: Intent) {
        val b = NotificationCompat.Builder(ctx, CH).setSmallIcon(android.R.drawable.ic_dialog_email).setContentTitle(title)
            .setContentText(text).setStyle(NotificationCompat.BigTextStyle().bigText("$text\n\nAntippen = in WhatsApp öffnen")).setAutoCancel(true)
            .setContentIntent(PendingIntent.getActivity(ctx, id.hashCode(), open, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE))
        try { channel(ctx).notify(id.hashCode(), b.build()) } catch (_: Exception) {}
    }
}

class StilReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        val ck = intent.getStringExtra("ck") ?: return
        val eigen = try { androidx.core.app.RemoteInput.getResultsFromIntent(intent)?.getCharSequence("eigene")?.toString() } catch (_: Exception) { null }
        if (!eigen.isNullOrBlank()) { Thread { try { Stil.eigene(ctx, ck, eigen) } catch (_: Exception) {} }.start(); return }
        val send = intent.getBooleanExtra("send", false)
        Thread { try { Stil.confirm(ctx, ck, send) } catch (_: Exception) {} }.start()
    }
}

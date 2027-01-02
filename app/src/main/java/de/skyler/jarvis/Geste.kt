package de.skyler.jarvis

import org.json.JSONObject

/** „Dreh dich mal“, „wink mal“, „tanz“ … – Lumi macht es sofort, ohne die KI zu fragen. Dieselben Sätze wie in pc_geste.py. */
object Geste {
    private val FUELL = "mal bitte nochmal noch einmal jetzt doch kurz kannst könntest würdest magst willst du lumi vector hey und los schnell für mich mir uns auch gerne dann zeig zeige".split(" ").toSet()
    private val MUSTER = listOf(
        "avatar_aus" to "(?:(?:mach|beende|schließ|verlass)(?:e|st|n)? )?(?:den )?avatar ?(?:modus )?(?:aus|beenden|zu|schließen|weg)|(?:beende|schließ|verlass)(?:e|st)? den avatar ?modus|normale ansicht",
        "avatar" to "(?:(?:mach|starte|öffne|geh|wechsel|schalte?)(?:e|st|n)? )?(?:den |in den |zum )?avatar ?(?:modus)?(?: an| ein| starten| auf)?|nur (?:du|lumi|dich)|mach dich groß",
        "dreh" to "dreh(?:e|st|en)? dich(?: um| im kreis| rum| herum| eine runde| ne runde| um dich selbst)?|dich(?: im kreis| um)? drehen|(?:mach )?eine? (?:drehung|pirouette)|pirouette",
        "handstand" to "(?:mach(?:e|st|en)? )?(?:einen |ein |nen )?hand ?stand(?: machen)?",
        "rad" to "(?:(?:mach|schlag)(?:e|st|en)? )?(?:ein )?rad(?: schlagen| machen)?",
        "salto" to "(?:(?:mach|spring)(?:e|st|en)? )?(?:einen |ein |nen )?(?:salto|überschlag|rolle|flip|backflip)(?: machen| rückwärts| vorwärts)?",
        "bein" to "(?:heb|hebe|hoch)(?:st|en)? (?:mit dem |das |dein |ein |deine )?(?:linkes |rechtes |linke |rechte )?beine?(?: hoch| an)?|(?:das |dein |ein )?(?:linkes |rechtes )?beine? (?:heben|hoch(?:heben)?)|steh(?:e|en)? auf einem bein|kick(?:e|en)?|(?:dein|deine|ein) (?:linkes |rechtes )?beine?",
        "hocke" to "(?:hock|setz|knie)(?:e|st)? dich(?: hin| runter)?|dich (?:hin)?(?:hocken|setzen|knien|hinsetzen|hinhocken|hinknien)|(?:geh |in die )+(?:hocke|knie)|(?:mach )?(?:eine )?(?:kniebeugen?|hocke)|sitz(?: machen)?",
        "arme" to "(?:heb|hebe|streck|nimm)(?:e|st|en)? (?:die |deine |beide )?(?:arme|hände)(?: hoch| in die luft| nach oben)?|(?:die |deine )?(?:arme|hände) (?:hoch|heben|hochheben|nach oben)|(?:deine |beide )(?:arme|hände)",
        "arm" to "(?:heb|hebe|streck|nimm)(?:e|st|en)? (?:die |deine |den |deinen |eine |einen )?(?:linke |rechte |linken |rechten )?(?:arm|hand)(?: hoch| in die luft| nach oben)?|(?:die |den )?(?:arm|hand) (?:hoch|heben)|meld(?:e)? dich",
        "klatsch" to "klatsch(?:e|en|st)?(?: in die hände)?|applaus|applaudier(?:e|en)?",
        "zwinker" to "zwinker(?:e|n|st)?(?: zu)?",
        "lauf" to "(?:lauf|geh|renn|jogg|marschier)(?:e|en|st)?(?: ein stück| auf der stelle| los| umher| herum| rum)?",
        "streck" to "streck(?:e|st)? dich|dich strecken",
        "traurig" to "(?:guck|schau|sei)(?:e|st)? (?:ganz )?traurig|traurig (?:gucken|schauen|sein)|wein(?:e|en|st)?",
        "kratzarm" to "kratz(?:e|st|en)? (?:dich |dir )?(?:mal )?(?:am|den|deinen) arm",
        "kratz" to "kratz(?:e|st|en)?(?: dich| dir)?(?: am kopf| den kopf| hinterm ohr)?|dich kratzen",
        "gaehn" to "gähn(?:e|en|st)?|bist du müde",
        "schlaf" to "(?:schlaf|penn)(?:e|en|st)?(?: ein| kurz)?|leg(?:e)? dich (?:hin|schlafen)|dich hinlegen",
        "hoodie" to "(?:zieh(?:e|st)? )?(?:dir )?(?:mal )?(?:den |deinen |einen )?(?:hoodie|hoody|kapuzenpulli|kapuzenpullover|pulli|pullover)(?: an| anziehen)?",
        "collegejacke" to "(?:zieh(?:e|st)? )?(?:dir )?(?:mal )?(?:die |deine |eine )?college ?-?jacke(?: an| anziehen)?",
        "neonjacke" to "(?:zieh(?:e|st)? )?(?:dir )?(?:mal )?(?:die |deine |eine )?(?:neon|schwarze) ?-?jacke(?: an| anziehen)?",
        "schlafanzug" to "(?:zieh(?:e|st)? )?(?:dir )?(?:den |deinen |einen )?(?:schlafanzug|pyjama)(?: wieder)?(?: an| anziehen)?",
        "regenjacke" to "(?:zieh|nimm|hol)(?:e|st)? (?:dir )?(?:die |deine |eine |den |deinen |einen )?(?:regenjacke|regenmantel|regenschirm|schirm|gummistiefel)(?: an| mit| raus)?",
        "wintersachen" to "zieh(?:e|st)? dich (?:mal )?warm an|zieh(?:e|st)? (?:dir )?(?:die |deine |eine |den |deinen |einen )?(?:wintersachen|mütze|schal|mütze (?:und )?schal|schal (?:und )?mütze) an",
        "sonnenbrille" to "(?:zieh|setz)(?:e|st)? (?:dir )?(?:die |deine |eine )?sonnenbrille (?:an|auf)",
        "badesachen" to "(?:zieh(?:e|st)? )?(?:dir )?(?:mal )?(?:die |deine |den |deinen |das |dein )?(?:badesachen|bade ?-?outfit|badeanzug|bade ?-?shorts|schwimmsachen)(?: an| anziehen)?",
        "normale_kleidung" to "zieh(?:e|st)? dich (?:wieder )?normal an|(?:zieh(?:e|st)? )?(?:wieder )?(?:die |deine )?normalen? (?:klamotten|sachen|kleidung|kleider)(?: wieder)?(?: an| anziehen)?",
        "umziehen" to "zieh(?:e|st)? dich (?:um|an)|dich (?:um|an)ziehen|umziehen|zieh(?:e|st)? (?:dir )?(?:et)?was ander(?:e|es|s)(?: an)?|(?:et)?was anderes anziehen|(?:wechsel|wechsle|wechselst) (?:dein |deine |die |das )?(?:outfit|klamotten|kleidung|sachen)|(?:ein )?ander(?:e|es) (?:outfit|klamotten|kleidung|sachen)(?: an| anziehen)?",
        "garderobe" to "(?:(?:mach|öffne)(?:e|st)? )?(?:die |deine |den |deinen )?(?:garderobe|kleiderschrank)(?: auf| öffnen)?",
        "zentrum" to "(?:(?:zeig|mach|öffne)(?:e|st)? )?(?:das |mein |dein )?(?:kontroll|konsolen|steuer) ?zentrum(?: auf| öffnen)?",
        "album" to "(?:(?:zeig|mach|öffne)(?:e|st)? )?(?:das |mein |dein |unser )?(?:sticker ?album|sticker)(?: auf| öffnen)?",
        "buch" to "(?:(?:zeig|mach|öffne)(?:e|st)? )?(?:das |mein |dein |unser )?freundschafts ?buch(?: auf| öffnen)?|(?:stell|frag)(?:e|st)? (?:mir |mich )?(?:mal )?(?:eine frage|was) (?:fürs|für das) freundschaftsbuch",
        "wink" to "wink(?:e|en|st)?|sag hallo|winke winke",
        "tanz" to "tanz(?:e|en|t)?(?: was| etwas| eine runde)?|(?:mach )?einen tanz",
        "verbeug" to "verbeug(?:e|st)? dich|dich verbeugen|(?:mach )?eine verbeugung",
        "freu" to "freu(?:e)? dich|dich freuen",
        "spring" to "(?:spring|hüpf)(?:e|en|st)?(?: hoch| in die luft| rum)?|(?:mach )?einen (?:luft)?sprung",
        "nick" to "nick(?:e|en|st)?(?: mit dem kopf)?",
        "schuettel" to "schüttel(?:e|n|st)? (?:den|deinen) kopf|(?:den|deinen) kopf schütteln",
        "trick" to "(?:mach )?(?:einen |ein )?(?:trick|kunststück)",
        "ganz" to "dich ganz|dich(?: komplett| von oben bis unten)|ganz zeigen|dich ganz zeigen",
        "jahr" to "(?:(?:mein|meinen|der|den) )?jahres ?rück ?blick(?: starten| öffnen| an)?|(?:wie war )?mein jahr(?: war)?",
        "da" to "dich|komm (?:her|raus|zu|zurück|vor)|lass dich (?:sehen|blicken)|wo bist|dich zeigen",
        "weg" to "geh (?:weg|rein)|versteck(?:e)? dich|dich verstecken|geh in die kugel",
        "bleib" to "bleib(?: hier| da| immer da| stehen| bei)",
        "kugel" to "nur (?:die|deine) kugel|nur (?:der|den) globus"
    ).map { it.first to Regex(it.second) }
    private val ANTWORT = mapOf(
        "avatar" to listOf("Hier bin ich.", "Dann nur wir zwei."),
        "avatar_aus" to listOf("Alles klar."),
        "dreh" to listOf("Bitte sehr.", "Einmal rundherum.", "Na, wie sehe ich aus?"),
        "handstand" to listOf("Achtung, Kopf nach unten!", "Festhalten!"),
        "rad" to listOf("Und hopp!"),
        "salto" to listOf("Und Salto!"),
        "bein" to listOf("Schau, ganz ohne umzufallen.", "So?"),
        "hocke" to listOf("Na gut, kurz ausruhen.", "So bequem?"),
        "arme" to listOf("Hurra!"),
        "arm" to listOf("Hier!"),
        "klatsch" to listOf("Bravo!"),
        "zwinker" to listOf("Ich doch nicht."),
        "lauf" to listOf("Ein bisschen Bewegung schadet nie."),
        "streck" to listOf("Ahh, das tut gut."),
        "traurig" to listOf("Hm."),
        "kratzarm" to listOf("Da juckt es."),
        "kratz" to listOf("Schon besser."),
        "gaehn" to listOf("Verzeihung. Langer Tag."),
        "schlaf" to listOf("Nur fünf Minuten …"),
        "umziehen" to listOf("Moment, nicht gucken!", "Bin gleich wieder da."),
        "hoodie" to listOf("Gute Wahl, der ist so schön weich.", "Hoodie-Zeit."),
        "collegejacke" to listOf("Steht mir, oder?"),
        "neonjacke" to listOf("Jetzt leuchte ich."),
        "schlafanzug" to listOf("Ja, der ist gemütlich.", "Pyjamaparty!"),
        "regenjacke" to listOf("Dann kann es ja regnen."),
        "wintersachen" to listOf("Brr, gute Idee."),
        "sonnenbrille" to listOf("Eis habe ich auch schon."),
        "badesachen" to listOf("Wer zuletzt im Wasser ist!"),
        "normale_kleidung" to listOf("Alles klar, Moment."),
        "garderobe" to listOf("Was soll ich anziehen?"),
        "zentrum" to listOf("Hier ist alles auf einen Blick."),
        "album" to listOf("Hier ist unser Album."),
        "buch" to listOf("Hier ist unser Buch."),
        "wink" to listOf("Hallo!", "Huhu!"),
        "tanz" to listOf("Na gut, aber nur kurz.", "Musik wäre noch besser."),
        "verbeug" to listOf("Stets zu Diensten."),
        "freu" to listOf("Juhu!"),
        "spring" to listOf("Hopp!"),
        "nick" to listOf("Jawohl."),
        "schuettel" to listOf("Nein, nein, nein."),
        "trick" to listOf("Pass auf."),
        "ganz" to listOf("Hier bin ich."),
        "jahr" to listOf("Klar, hier kommt dein Jahr."),
        "da" to listOf("Hier bin ich."),
        "weg" to listOf("Bin dann mal weg. Ruf mich einfach."),
        "bleib" to listOf("Dann bleibe ich hier."),
        "kugel" to listOf("Gut, dann siehst du nur noch meine Kugel.")
    )

    /** Name der Geste oder null. Nur, wenn der ganze Satz darauf passt – „dreh die Musik auf“ ist keine. */
    fun erkenne(text: String): String? {
        val w = text.lowercase().replace(Regex("[^\\p{L} ]"), " ").split(" ").filter { it.isNotBlank() }
        if (w.isEmpty() || w.size > 9) return null
        val roh = w.joinToString(" ")
        val kern = w.filter { it !in FUELL }.joinToString(" ")
        if (Regex("wo bist du|nur du|zeig (mir )?nur dich|lass dich (mal )?(sehen|blicken)").matches(roh)) return if (roh.contains("nur")) "avatar" else "da"
        if (kern == "dich" && !Regex("\\bzeige?\\b").containsMatchIn(roh)) return null
        return MUSTER.firstOrNull { it.second.matches(kern) }?.first
    }

    /** Von der KI ausgesucht (Aktion "geste"), wenn der Satz frei formuliert war. */
    fun mach(name: String): Boolean { if (name !in ANTWORT) return false; Bus.emit("geste", JSONObject().put("name", name)); return true }
    val LISTE get() = ANTWORT.keys.joinToString(", ")

    /** Namen der eigenen Looks aus der Garderobe */
    @Volatile private var looks: List<String> = emptyList()
    fun looksSetzen(json: String) { looks = try { val a = org.json.JSONArray(json); (0 until a.length()).map { a.getString(it) }.filter { it.isNotBlank() } } catch (_: Exception) { emptyList() } }
    /** „Zieh Nacht an“, „zieh den roten an“ */
    fun lookName(text: String): String? {
        fun glatt(t: String) = t.lowercase().replace(Regex("[^\\p{L}\\p{N} ]"), " ").trim().replace(Regex(" +"), " ")
        val w = glatt(text); if (looks.isEmpty() || w.length > 70 || Regex("\\b(ich|wir|er|sie)\\b").containsMatchIn(w) || !Regex("\\bzieh(e|st)?\\b.*\\ban$|\\banziehen$").containsMatchIn(w)) return null
        return looks.sortedByDescending { it.length }.firstOrNull { val n = glatt(it); n.isNotEmpty() && Regex("(^| )${Regex.escape(n)}(e|en|es|er)?( |$)").containsMatchIn(w) }
    }

    private val NAME = Regex("(?i)(?:wof(?:ü|ue)r steht|was (?:bedeutet|heißt|heisst)|bedeutung von) (?:denn |eigentlich |der name )*(?:dein(?:em)? name(?:n)?|lumi|l\\.? ?u\\.? ?m\\.? ?i\\.?)(?: eigentlich| denn)?[?.! ]*$")
    fun handle(text: String): String? {
        if (NAME.containsMatchIn(text.trim())) return "Listens, Understands, Manages, Inspires. Also zuhören, verstehen, regeln, inspirieren. Und mein Spruch: Light Up My Imagination."
        lookName(text)?.let { Bus.emit("geste", JSONObject().put("name", "look:$it")); return listOf("Gute Wahl.", "Moment, nicht gucken!").random() }
        val g = erkenne(text) ?: return null
        Bus.emit("geste", JSONObject().put("name", g))
        return ANTWORT[g]!!.random()
    }
}

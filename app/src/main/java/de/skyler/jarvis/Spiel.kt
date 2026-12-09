package de.skyler.jarvis

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/**
 * Lernen als Spiel (Wunsch 09.12., wie Duolingo, ohne Rangliste):
 *  - XP für jede Aufgabe (schwer gibt mehr), Combo-Bonus für Serien
 *  - Tagesziel (Standard 50 XP) – wer es heute geschafft hat, verlängert seinen Streak 🔥
 *  - Streak-Eis ❄️: friert einen verpassten Tag ein. Eins gibt's für jede volle Woche Streak, höchstens 2 auf Vorrat.
 *  - Level aus den gesamten XP, Abzeichen für Meilensteine
 */
object Spiel {
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    private fun tag(t: Long = System.currentTimeMillis()) = SimpleDateFormat("yyyy-MM-dd", Locale.GERMANY).format(Date(t))
    private fun tageZwischen(a: String, b: String): Int = try {
        val f = SimpleDateFormat("yyyy-MM-dd", Locale.GERMANY)
        ((f.parse(b)!!.time - f.parse(a)!!.time + 43_200_000L) / 86_400_000L).toInt()
    } catch (_: Exception) { 0 }

    val ABZ = linkedMapOf(
        "start" to "Erste Aufgabe", "ziel1" to "Tagesziel geschafft", "streak3" to "3 Tage am Stück", "streak7" to "Eine Woche am Stück",
        "streak30" to "30 Tage am Stück", "combo10" to "10 richtig hintereinander", "perfekt" to "Training ohne Fehler",
        "a100" to "100 Aufgaben", "a500" to "500 Aufgaben", "lvl5" to "Level 5", "lvl10" to "Level 10", "eis" to "Streak gerettet")

    @Synchronized
    private fun laden(ctx: Context): JSONObject = try { JSONObject(prefs(ctx).getString("lern_spiel", "{}")) } catch (_: Exception) { JSONObject() }
    @Synchronized
    private fun speichern(ctx: Context, o: JSONObject) = prefs(ctx).edit().putString("lern_spiel", o.toString()).apply()

    fun level(xp: Int): Int { var l = 1; while (xp >= schwelle(l + 1)) l++; return l }
    fun schwelle(l: Int): Int = if (l <= 1) 0 else 60 * (l - 1) * l / 2 + 40 * (l - 1)   // 100, 260, 480, 760 …

    /** Verpasste Tage verrechnen: Eis einsetzen oder Streak auf 0. */
    @Synchronized
    private fun nachziehen(ctx: Context, o: JSONObject): JSONObject {
        val heute = tag(); val letzt = o.optString("letzt")
        if (letzt.isBlank() || o.optInt("streak") == 0) return o
        val luecke = tageZwischen(letzt, heute) - 1   // verpasste Tage zwischen dem letzten Lerntag und heute
        if (luecke <= 0) return o
        val eis = o.optInt("eis")
        if (luecke <= eis) {
            o.put("eis", eis - luecke).put("letzt", tag(System.currentTimeMillis() - 86_400_000L))
            o.put("eis_genutzt", o.optInt("eis_genutzt") + luecke).put("eis_meldung", luecke)
            abz(o, "eis")
        } else { o.put("streak", 0).put("eis_meldung", -1) }
        speichern(ctx, o)
        return o
    }

    private fun abz(o: JSONObject, k: String): Boolean {
        val a = o.optJSONArray("abz") ?: JSONArray().also { o.put("abz", it) }
        for (i in 0 until a.length()) if (a.optString(i) == k) return false
        a.put(k); val n = o.optJSONArray("neu_abz") ?: JSONArray().also { o.put("neu_abz", it) }; n.put(k); return true
    }

    /** Stand für Oberfläche und Widget. */
    @Synchronized
    fun stand(ctx: Context): JSONObject {
        val o = nachziehen(ctx, laden(ctx))
        val heute = tag(); val xp = o.optInt("xp"); val l = level(xp)
        val heuteXp = o.optJSONObject("tage")?.optInt(heute) ?: 0
        val ziel = o.optInt("ziel", 50)
        return JSONObject().put("xp", xp).put("level", l).put("lvl_von", schwelle(l)).put("lvl_bis", schwelle(l + 1))
            .put("streak", o.optInt("streak")).put("best", o.optInt("best")).put("eis", o.optInt("eis"))
            .put("heute", heuteXp).put("ziel", ziel).put("heute_fertig", o.optString("letzt") == heute)
            .put("aufgaben", o.optInt("aufgaben")).put("abz", o.optJSONArray("abz") ?: JSONArray())
            .put("woche", woche(o)).put("eis_meldung", o.optInt("eis_meldung"))
    }

    fun meldungWeg(ctx: Context) { val o = laden(ctx); o.remove("eis_meldung"); speichern(ctx, o) }

    private fun woche(o: JSONObject): JSONArray {
        val t = o.optJSONObject("tage") ?: JSONObject(); val a = JSONArray()
        for (d in 6 downTo 0) { val k = tag(System.currentTimeMillis() - d * 86_400_000L); a.put(JSONObject().put("tag", k).put("xp", t.optInt(k))) }
        return a
    }

    /**
     * XP gutschreiben. [richtig] zählt für Aufgaben-Zähler und Combo, [combo] = aktuelle Serie (von der Seite).
     * Zurück: neuer Stand + was gerade passiert ist (levelUp, streakNeu, neue Abzeichen, neues Eis).
     */
    @Synchronized
    fun xp(ctx: Context, punkte: Int, richtig: Boolean, combo: Int, perfekt: Boolean = false): JSONObject {
        val o = nachziehen(ctx, laden(ctx))
        val heute = tag(); val vorher = level(o.optInt("xp"))
        o.put("xp", o.optInt("xp") + punkte.coerceAtLeast(0))
        if (richtig) o.put("aufgaben", o.optInt("aufgaben") + 1)
        val tage = o.optJSONObject("tage") ?: JSONObject().also { o.put("tage", it) }
        tage.put(heute, tage.optInt(heute) + punkte.coerceAtLeast(0))
        // alte Tage wegräumen (60 Tage reichen)
        val grenze = tag(System.currentTimeMillis() - 60 * 86_400_000L)
        tage.keys().asSequence().toList().filter { it < grenze }.forEach { tage.remove(it) }
        var streakNeu = false; var eisNeu = false
        val ziel = o.optInt("ziel", 50)
        if (tage.optInt(heute) >= ziel && o.optString("letzt") != heute) {   // Tagesziel heute zum ersten Mal geschafft
            val letzt = o.optString("letzt")
            val s = if (letzt.isNotBlank() && tageZwischen(letzt, heute) == 1) o.optInt("streak") + 1 else 1
            o.put("streak", s).put("letzt", heute).put("best", maxOf(o.optInt("best"), s)); streakNeu = true
            abz(o, "ziel1")
            if (s >= 3) abz(o, "streak3"); if (s >= 7) abz(o, "streak7"); if (s >= 30) abz(o, "streak30")
            if (s % 7 == 0 && o.optInt("eis") < 2) { o.put("eis", o.optInt("eis") + 1); eisNeu = true }
        }
        abz(o, "start")
        if (combo >= 10) abz(o, "combo10")
        if (perfekt) abz(o, "perfekt")
        if (o.optInt("aufgaben") >= 100) abz(o, "a100"); if (o.optInt("aufgaben") >= 500) abz(o, "a500")
        val nach = level(o.optInt("xp"))
        if (nach >= 5) abz(o, "lvl5"); if (nach >= 10) abz(o, "lvl10")
        val neuAbz = o.optJSONArray("neu_abz") ?: JSONArray(); o.remove("neu_abz")
        speichern(ctx, o)
        try { LernWidget.refresh(ctx) } catch (_: Exception) {}
        return stand(ctx).put("levelUp", nach > vorher).put("streakNeu", streakNeu).put("eisNeu", eisNeu)
            .put("neuAbz", JSONArray((0 until neuAbz.length()).map { k -> JSONObject().put("id", neuAbz.optString(k)).put("n", ABZ[neuAbz.optString(k)] ?: neuAbz.optString(k)) }))
    }

    fun setZiel(ctx: Context, ziel: Int) { val o = laden(ctx); o.put("ziel", ziel.coerceIn(20, 300)); speichern(ctx, o); try { LernWidget.refresh(ctx) } catch (_: Exception) {} }

    /** Abends: Streak in Gefahr -> einmal erinnern (läuft im Minutentakt aus Schule.tick). */
    fun abendCheck(ctx: Context, stunde: Int) {
        if (stunde !in 19..20) return
        val p = prefs(ctx); val heute = tag()
        if (p.getString("spiel_erinnert", "") == heute) return
        val s = stand(ctx)
        if (s.optInt("streak") < 1 || s.optBoolean("heute_fertig")) return
        p.edit().putString("spiel_erinnert", heute).apply()
        val n = s.optInt("streak")
        val text = "Dein 🔥 $n-Tage-Streak läuft heute ab" + (if (s.optInt("eis") > 0) " (❄️ Eis würde ihn retten)." else ".") +
            " Noch ${maxOf(0, s.optInt("ziel") - s.optInt("heute"))} XP – ein kurzes Training reicht."
        Ueben.melden(ctx, "Streak in Gefahr", text, JSONObject().put("schnelltraining", true))
    }
}

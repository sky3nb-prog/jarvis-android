package de.skyler.jarvis

import android.content.Context

/** Wie laut sie spricht und was die Musik dabei macht. */
object Lautstaerke {
    private fun p(ctx: Context) = ctx.getSharedPreferences("jarvis", Context.MODE_PRIVATE)
    /** true = genau so laut wie die Musik gerade steht (Standard), false = eigene feste Lautstärke. */
    fun wieMusik(ctx: Context) = p(ctx).getString("stimme_laut", "musik") != "eigene"
    /** "leiser" (Standard: mit Kopfhörern leiser, sonst Pause), "immer" (immer nur leiser), "pause" oder "aus" (nur während sie spricht leiser). Wer früher "weiterlaufen" gewählt hatte, behält es. */
    fun musik(ctx: Context): String = p(ctx).getString("musik_art", null) ?: if (p(ctx).getBoolean("musik_pause", true)) "leiser" else "aus"
    /** Steht die Musik auf (fast) null, wäre sie nicht zu hören – dann spricht sie leise statt gar nicht. */
    fun ziel(ctx: Context, jetzt: Int, max: Int): Int =
        if (wieMusik(ctx)) maxOf(jetzt, Math.round(max * .15f).coerceAtLeast(1))
        else Math.round(max * p(ctx).getInt("jarvis_volume", 70) / 100f).coerceIn(1, max)
}

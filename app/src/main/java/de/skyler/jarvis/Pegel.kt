package de.skyler.jarvis

import kotlin.math.abs
import kotlin.math.pow
import kotlin.math.sqrt
import kotlin.math.tanh

/** Sprache so laut machen wie Musik. Die Stimmen liefern etwa -21 dB, Musik liegt bei -9 bis -12 dB. Spitzen werden weich gerundet statt abgeschnitten. */
object Pegel {
    private val ZIEL = 10.0.pow(-11.5 / 20)
    fun laut(x: FloatArray): FloatArray {
        var s = 0.0; var n = 0
        for (v in x) if (abs(v) > .01f) { s += v * v; n++ }       // nur gesprochene Stellen zählen, Pausen nicht
        if (n < 400) return x
        val g = (ZIEL / sqrt(s / n)).coerceIn(1.0, 4.5)
        return FloatArray(x.size) { val y = x[it] * g; val a = abs(y); if (a <= .55) y.toFloat() else ((if (y < 0) -1 else 1) * (.55 + .42 * tanh((a - .55) / .42))).toFloat() }
    }
}

package de.skyler.jarvis

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.ImageDecoder
import android.net.Uri
import android.os.Build
import android.util.Base64
import java.io.ByteArrayOutputStream

/**
 * Ein Foto aus der Galerie so aufbereiten, dass es überall durchgeht:
 * Samsung speichert gern riesig (50 MP) oder als HEIC – beides schluckt die Web-Ansicht still,
 * und das Bildmodell bekommt sowieso JPEG angesagt. Hier wird jedes Bild dekodiert (HEIC inklusive,
 * Drehung aus den EXIF-Daten inklusive), auf [max] Pixel Kantenlänge verkleinert und als JPEG zurückgegeben.
 */
object Bild {
    fun jpegDataUrl(ctx: Context, uri: Uri, max: Int = 1600, qualitaet: Int = 85): String? {
        val bmp = dekodieren(ctx, uri, max) ?: return null
        val out = ByteArrayOutputStream()
        bmp.compress(Bitmap.CompressFormat.JPEG, qualitaet, out)
        bmp.recycle()
        return "data:image/jpeg;base64," + Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP)
    }

    private fun dekodieren(ctx: Context, uri: Uri, max: Int): Bitmap? {
        if (Build.VERSION.SDK_INT >= 28) {
            return ImageDecoder.decodeBitmap(ImageDecoder.createSource(ctx.contentResolver, uri)) { dec, info, _ ->
                val w = info.size.width; val h = info.size.height
                val f = minOf(1.0, max.toDouble() / maxOf(w, h, 1))
                if (f < 1.0) dec.setTargetSize((w * f).toInt().coerceAtLeast(1), (h * f).toInt().coerceAtLeast(1))
                dec.allocator = ImageDecoder.ALLOCATOR_SOFTWARE   // sonst Hardware-Bitmap, die sich nicht komprimieren lässt
            }
        }
        val grenzen = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        ctx.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, grenzen) }
        var s = 1
        while (maxOf(grenzen.outWidth, grenzen.outHeight) / (s * 2) >= max) s *= 2
        val roh = ctx.contentResolver.openInputStream(uri)?.use {
            BitmapFactory.decodeStream(it, null, BitmapFactory.Options().apply { inSampleSize = s })
        } ?: return null
        val f = minOf(1.0, max.toDouble() / maxOf(roh.width, roh.height, 1))
        return if (f < 1.0) Bitmap.createScaledBitmap(roh, (roh.width * f).toInt().coerceAtLeast(1), (roh.height * f).toInt().coerceAtLeast(1), true)
               else roh
    }
}

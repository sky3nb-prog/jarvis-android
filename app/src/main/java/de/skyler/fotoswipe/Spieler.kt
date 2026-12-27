package de.skyler.fotoswipe

import android.annotation.SuppressLint
import android.content.Context
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.view.GestureDetector
import android.view.Gravity
import android.view.LayoutInflater
import android.view.MotionEvent
import android.view.ScaleGestureDetector
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import androidx.media3.common.MediaItem
import androidx.media3.common.PlaybackParameters
import androidx.media3.common.Player
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.ui.PlayerView
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min

/**
 * Vollbild-Videoplayer über der Swipe-Oberfläche.
 * - Leiste unten: Play/Pause, Zeitleiste zum Spulen, ±Sprünge
 * - Doppeltipp links/rechts: 10 s zurück/vor (mehrfach tippen = weiter springen)
 * - Gedrückt halten: 2× schnell vorspulen, solange der Finger drauf ist
 * - Zwei Finger: ranzoomen und verschieben, Doppeltipp in der Mitte = Zoom zurück
 * - Oben: Schließen, Tempo (0,5× … 2×), In Galerie öffnen, Album
 */
@SuppressLint("ViewConstructor", "ClickableViewAccessibility")
class Spieler(
    ctx: Context,
    private val beiGalerie: (String) -> Unit,
    private val beiAlbum: (String) -> Unit,
    private val beiZu: () -> Unit,
) : FrameLayout(ctx) {

    private val player: ExoPlayer = ExoPlayer.Builder(ctx).setSeekBackIncrementMs(10_000).setSeekForwardIncrementMs(10_000).build()
    private val ansicht: PlayerView = LayoutInflater.from(ctx).inflate(R.layout.spieler, this, false) as PlayerView
    private val hinweis = TextView(ctx)
    private val tempoKnopf: TextView
    private var key = ""
    private var zoom = 1f
    private var dx = 0f
    private var dy = 0f
    private var tempo = 1f
    private var langGedrueckt = false
    private var sprungSumme = 0
    private var letzterSprung = 0L

    private val dp = ctx.resources.displayMetrics.density

    init {
        setBackgroundColor(Color.BLACK)
        ansicht.player = player
        ansicht.controllerShowTimeoutMs = 2500
        addView(ansicht, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))

        // Hinweis in der Mitte ("+10 s", "2×", "200 %")
        hinweis.setTextColor(0xFF17302C.toInt())
        hinweis.textSize = 20f
        hinweis.typeface = Typeface.DEFAULT_BOLD
        hinweis.setPadding((18 * dp).toInt(), (10 * dp).toInt(), (18 * dp).toInt(), (10 * dp).toInt())
        hinweis.background = GradientDrawable().apply { cornerRadius = 40 * dp; setColor(0xFFF4FAF6.toInt()) }
        hinweis.alpha = 0f
        addView(hinweis, LayoutParams(LayoutParams.WRAP_CONTENT, LayoutParams.WRAP_CONTENT, Gravity.CENTER))

        // Oben: Knöpfe
        val leiste = LinearLayout(ctx).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding((10 * dp).toInt(), (10 * dp).toInt(), (10 * dp).toInt(), (10 * dp).toInt())
            background = GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, intArrayOf(0xCC000000.toInt(), 0x00000000))
        }
        leiste.addView(knopf("Zu") { zu() })
        leiste.addView(View(ctx), LinearLayout.LayoutParams(0, 1, 1f))
        tempoKnopf = knopf("1×") { tempoWechseln() }
        leiste.addView(tempoKnopf)
        leiste.addView(knopf("Album") { val k = key; zu(); beiAlbum(k) })
        leiste.addView(knopf("Galerie") { beiGalerie(key) })
        addView(leiste, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.WRAP_CONTENT, Gravity.TOP))

        player.addListener(object : Player.Listener {
            override fun onPlaybackStateChanged(state: Int) {
                if (state == Player.STATE_ENDED) ansicht.showController()
            }
        })
    }

    private fun knopf(text: String, klick: () -> Unit) = TextView(context).apply {
        this.text = text
        setTextColor(Color.WHITE)
        textSize = 14f
        typeface = Typeface.DEFAULT_BOLD
        setPadding((14 * dp).toInt(), (9 * dp).toInt(), (14 * dp).toInt(), (9 * dp).toInt())
        background = GradientDrawable().apply { cornerRadius = 20 * dp; setColor(0xE6142C2F.toInt()) }
        setOnClickListener { klick() }
        layoutParams = LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply {
            marginStart = (6 * dp).toInt()
        }
    }

    fun abspielen(key: String, uri: Uri) {
        this.key = key
        zoom = 1f; dx = 0f; dy = 0f; zoomAnwenden()
        tempo = 1f; tempoKnopf.text = "1×"
        player.setPlaybackParameters(PlaybackParameters(1f))
        player.setMediaItem(MediaItem.fromUri(uri))
        player.prepare()
        player.playWhenReady = true
        visibility = VISIBLE
    }

    fun zu() {
        player.stop()
        player.clearMediaItems()
        visibility = GONE
        beiZu()
    }

    fun freigeben() = player.release()

    private fun tempoWechseln() {
        val stufen = floatArrayOf(0.5f, 1f, 1.5f, 2f)
        val i = stufen.indexOfFirst { abs(it - tempo) < 0.01f }
        tempo = stufen[(i + 1) % stufen.size]
        player.setPlaybackParameters(PlaybackParameters(tempo))
        tempoKnopf.text = (if (tempo == 0.5f) "0,5" else if (tempo == 1.5f) "1,5" else tempo.toInt().toString()) + "×"
        zeige(tempoKnopf.text.toString())
    }

    private fun zeige(t: String) {
        hinweis.text = t
        hinweis.animate().cancel()
        // hüpft kurz rein
        hinweis.alpha = 1f
        hinweis.scaleX = 0.6f; hinweis.scaleY = 0.6f
        hinweis.animate().scaleX(1f).scaleY(1f).setStartDelay(0).setDuration(260)
            .setInterpolator(android.view.animation.OvershootInterpolator(3f))
            .withEndAction { hinweis.animate().alpha(0f).setStartDelay(420).setDuration(300).start() }.start()
    }

    // ---------------------------------------------------------------- Zoom
    private fun zoomAnwenden() {
        val v = ansicht.videoSurfaceView ?: return
        val maxX = (v.width * (zoom - 1f)) / 2f
        val maxY = (v.height * (zoom - 1f)) / 2f
        dx = dx.coerceIn(-maxX, maxX)
        dy = dy.coerceIn(-maxY, maxY)
        v.scaleX = zoom; v.scaleY = zoom
        v.translationX = dx; v.translationY = dy
    }

    private val skal = ScaleGestureDetector(ctx, object : ScaleGestureDetector.SimpleOnScaleGestureListener() {
        override fun onScale(d: ScaleGestureDetector): Boolean {
            zoom = (zoom * d.scaleFactor).coerceIn(1f, 6f)
            zoomAnwenden()
            hinweis.text = "${(zoom * 100).toInt()} %"; hinweis.animate().cancel(); hinweis.scaleX = 1f; hinweis.scaleY = 1f; hinweis.alpha = 1f
            return true
        }
        override fun onScaleEnd(d: ScaleGestureDetector) { zeige("${(zoom * 100).toInt()} %") }
    })

    private val gesten = GestureDetector(ctx, object : GestureDetector.SimpleOnGestureListener() {
        override fun onDoubleTap(e: MotionEvent): Boolean {
            val drittel = width / 3f
            when {
                e.x < drittel -> springen(-10)
                e.x > width - drittel -> springen(10)
                else -> { zoom = if (zoom > 1.05f) 1f else 2.5f; dx = 0f; dy = 0f; zoomAnwenden(); zeige("${(zoom * 100).toInt()} %") }
            }
            return true
        }
        override fun onLongPress(e: MotionEvent) {
            if (zoom > 1.05f) return
            langGedrueckt = true
            player.setPlaybackParameters(PlaybackParameters(2f))
            hinweis.text = "2×  ▶▶"; hinweis.animate().cancel(); hinweis.scaleX = 1f; hinweis.scaleY = 1f; hinweis.alpha = 1f
        }
        override fun onScroll(e1: MotionEvent?, e2: MotionEvent, distanceX: Float, distanceY: Float): Boolean {
            if (zoom > 1.05f && e2.pointerCount == 1) { dx -= distanceX; dy -= distanceY; zoomAnwenden(); return true }
            return false
        }
    })

    private fun springen(sek: Int) {
        val jetzt = System.currentTimeMillis()
        sprungSumme = if (jetzt - letzterSprung < 900 && (sprungSumme > 0) == (sek > 0)) sprungSumme + sek else sek
        letzterSprung = jetzt
        val ziel = max(0L, min(player.duration.takeIf { it > 0 } ?: Long.MAX_VALUE, player.currentPosition + sek * 1000L))
        player.seekTo(ziel)
        zeige(if (sprungSumme > 0) "▶▶  +$sprungSumme s" else "◀◀  ${sprungSumme} s")
    }

    override fun dispatchTouchEvent(ev: MotionEvent): Boolean {
        // Knöpfe oben normal bedienen
        val obenLeiste = getChildAt(2)
        if (ev.y < (obenLeiste?.height ?: 0) && ev.pointerCount == 1 && !skal.isInProgress) return super.dispatchTouchEvent(ev)
        skal.onTouchEvent(ev)
        val genommen = gesten.onTouchEvent(ev)
        if (ev.actionMasked == MotionEvent.ACTION_UP || ev.actionMasked == MotionEvent.ACTION_CANCEL) {
            if (langGedrueckt) {
                langGedrueckt = false
                player.setPlaybackParameters(PlaybackParameters(tempo))
                zeige(tempoKnopf.text.toString())
                return true
            }
        }
        if (skal.isInProgress || ev.pointerCount > 1 || langGedrueckt) return true
        if (genommen && zoom > 1.05f) return true
        return super.dispatchTouchEvent(ev)
    }
}

package de.skyler.jarvis

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews
import org.json.JSONObject

/** Lern-Widget wie bei Duolingo: 🔥 Streak, Tagesziel als Balken, antippen = sofort lernen. */
class LernWidget : AppWidgetProvider() {
    override fun onUpdate(ctx: Context, mgr: AppWidgetManager, ids: IntArray) { ids.forEach { draw(ctx, mgr, it) } }

    companion object {
        fun refresh(ctx: Context) {
            try {
                val mgr = AppWidgetManager.getInstance(ctx)
                mgr.getAppWidgetIds(ComponentName(ctx, LernWidget::class.java)).forEach { draw(ctx, mgr, it) }
            } catch (_: Exception) {}
        }

        private fun draw(ctx: Context, mgr: AppWidgetManager, id: Int) {
            val s = try { Spiel.stand(ctx) } catch (_: Exception) { JSONObject() }
            val v = RemoteViews(ctx.packageName, R.layout.widget_lernen)
            val streak = s.optInt("streak"); val heute = s.optInt("heute"); val ziel = s.optInt("ziel", 50)
            val fertig = s.optBoolean("heute_fertig")
            v.setTextViewText(R.id.l_streak, streak.toString())
            v.setTextViewText(R.id.l_flamme, if (fertig || streak == 0) "🔥" else "⏳")
            // Was als Nächstes dran ist: eine Arbeit, die bald kommt, sonst das Tagesziel
            val arbeit = try {
                val a = Lernen.offeneArbeiten(ctx); if (a.length() > 0) a.optJSONObject(0) else null
            } catch (_: Exception) { null }
            val titel = when {
                fertig -> "Tagesziel geschafft ✓"
                streak > 0 -> "Streak retten: noch ${maxOf(0, ziel - heute)} XP"
                else -> "Lernen – Level ${s.optInt("level", 1)}"
            }
            val text = arbeit?.let { a ->
                val n = try { ((java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.GERMANY).parse(a.optString("datum"))!!.time - System.currentTimeMillis()) / 86_400_000L + 1).toInt() } catch (_: Exception) { -1 }
                (if (a.optString("art") == "test") "Test" else "Arbeit") + " " + a.optString("fach") + (if (n >= 0) " in $n ${if (n == 1) "Tag" else "Tagen"}" else "")
            } ?: "${s.optInt("eis")} × ❄️ Streak-Eis · $heute/$ziel XP heute"
            v.setTextViewText(R.id.l_titel, titel)
            v.setTextViewText(R.id.l_text, text)
            v.setProgressBar(R.id.l_bar, 100, (heute * 100 / maxOf(1, ziel)).coerceAtMost(100), false)
            val auf = JSONObject().put("schnelltraining", true)
            val pi = PendingIntent.getActivity(ctx, 4600, Intent(ctx, MainActivity::class.java)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP).putExtra("lern_auftrag", auf.toString()),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
            v.setOnClickPendingIntent(R.id.l_root, pi); v.setOnClickPendingIntent(R.id.l_los, pi)
            mgr.updateAppWidget(id, v)
        }
    }
}

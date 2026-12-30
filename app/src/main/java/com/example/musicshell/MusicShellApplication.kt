package com.example.musicshell

import android.app.Application
import android.content.ComponentName
import android.os.Build
import androidx.window.embedding.EmbeddingAspectRatio
import androidx.window.embedding.RuleController
import androidx.window.embedding.SplitAttributes
import androidx.window.embedding.SplitPairFilter
import androidx.window.embedding.SplitPairRule
import androidx.window.embedding.SplitRule

class MusicShellApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return

        runCatching {
            val filter = SplitPairFilter(
                ComponentName(this, MainActivity::class.java),
                ComponentName(FLUFFYCHAT_PACKAGE, FLUFFYCHAT_MAIN_ACTIVITY),
                null
            )
            val attributes = SplitAttributes.Builder()
                .setSplitType(SplitAttributes.SplitType.expandContainers())
                .setLayoutDirection(SplitAttributes.LayoutDirection.LOCALE)
                .build()

            val rule = SplitPairRule.Builder(setOf(filter))
                .setDefaultSplitAttributes(attributes)
                .setMinWidthDp(1)
                .setMinSmallestWidthDp(1)
                .setMaxAspectRatioInPortrait(EmbeddingAspectRatio.ratio(2.0f))
                .setFinishPrimaryWithSecondary(SplitRule.FinishBehavior.NEVER)
                .setFinishSecondaryWithPrimary(SplitRule.FinishBehavior.ALWAYS)
                .setClearTop(true)
                .build()

            RuleController.getInstance(this).addRule(rule)
        }.onFailure {
            android.util.Log.e("MusicShell", "Could not register embedding rule", it)
        }
    }

    companion object {
        const val FLUFFYCHAT_PACKAGE = "com.example.musicshell.fluffychat"
        const val FLUFFYCHAT_MAIN_ACTIVITY = "chat.fluffy.fluffychat.MainActivity"
    }
}

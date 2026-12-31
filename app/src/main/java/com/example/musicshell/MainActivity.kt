package com.example.musicshell

import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient

class MainActivity : Activity() {
    private lateinit var webView: WebView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        webView = WebView(this)
        webView.settings.javaScriptEnabled = true
        webView.settings.domStorageEnabled = true
        webView.settings.allowFileAccess = true
        webView.settings.allowContentAccess = true
        webView.webViewClient = WebViewClient()
        webView.webChromeClient = WebChromeClient()
        webView.addJavascriptInterface(MusicShellBridge(), "MusicShellBridge")
        setContentView(webView)
        if (savedInstanceState == null) {
            webView.loadUrl("file:///android_asset/www/index.html")
        } else {
            webView.restoreState(savedInstanceState)
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        webView.saveState(outState)
        super.onSaveInstanceState(outState)
    }

    @Suppress("DEPRECATION")
    override fun onBackPressed() {
        webView.evaluateJavascript(
            "(function(){return window.MusicShellNativeBack ? window.MusicShellNativeBack() : false;})()"
        ) { handled ->
            if (handled != "true") {
                if (webView.canGoBack()) webView.goBack() else super.onBackPressed()
            }
        }
    }

    private inner class MusicShellBridge {
        @JavascriptInterface
        fun openSocialApp(appName: String) {
            val packageName = when (appName) {
                "instagram" -> "com.instagram.android"
                "snapchat" -> "com.snapchat.android"
                else -> return
            }
            runOnUiThread {
                val launchIntent = packageManager.getLaunchIntentForPackage(packageName)
                if (launchIntent != null) {
                    try {
                        startActivity(launchIntent)
                    } catch (_: ActivityNotFoundException) {
                        openStoreListing(packageName)
                    }
                } else {
                    openStoreListing(packageName)
                }
            }
        }

        @JavascriptInterface
        fun openWhatsAppWeb() {
            runOnUiThread {
                startActivity(Intent(this@MainActivity, WhatsAppWebActivity::class.java))
            }
        }

        private fun openStoreListing(packageName: String) {
            val market = Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=$packageName"))
            try {
                startActivity(market)
            } catch (_: ActivityNotFoundException) {
                startActivity(
                    Intent(
                        Intent.ACTION_VIEW,
                        Uri.parse("https://play.google.com/store/apps/details?id=$packageName")
                    )
                )
            }
        }
    }
}
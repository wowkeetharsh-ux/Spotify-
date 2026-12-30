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
        if (savedInstanceState == null) webView.loadUrl("file:///android_asset/www/index.html")
        else webView.restoreState(savedInstanceState)
    }
    override fun onSaveInstanceState(outState: Bundle) { webView.saveState(outState); super.onSaveInstanceState(outState) }
    @Suppress("DEPRECATION")
    override fun onBackPressed() {
        webView.evaluateJavascript("(function(){return window.MusicShellNativeBack ? window.MusicShellNativeBack() : false;})()") { handled ->
            if (handled != "true") { if (webView.canGoBack()) webView.goBack() else super.onBackPressed() }
        }
    }
    private inner class MusicShellBridge {
        @JavascriptInterface fun openWhatsApp() {
            runOnUiThread {
                val launchIntent = packageManager.getLaunchIntentForPackage("com.whatsapp")
                if (launchIntent != null) try { startActivity(launchIntent) } catch (_: ActivityNotFoundException) { openWhatsAppStoreListing() }
                else openWhatsAppStoreListing()
            }
        }
        private fun openWhatsAppStoreListing() {
            val market = Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=com.whatsapp"))
            try { startActivity(market) } catch (_: ActivityNotFoundException) {
                startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=com.whatsapp")))
            }
        }
    }
}
package com.example.musicshell

import android.annotation.SuppressLint
import android.graphics.Color
import android.os.Bundle
import android.view.ViewGroup
import android.webkit.CookieManager
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback

class MainActivity : ComponentActivity() {
    private lateinit var webView: WebView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = Color.BLACK
        window.navigationBarColor = Color.BLACK

        webView = WebView(this).apply {
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
            setBackgroundColor(Color.rgb(16, 16, 16))
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.databaseEnabled = true
            settings.allowFileAccess = true
            settings.allowContentAccess = false
            settings.javaScriptCanOpenWindowsAutomatically = false
            settings.setSupportMultipleWindows(false)
            settings.mediaPlaybackRequiresUserGesture = false
            settings.mixedContentMode = android.webkit.WebSettings.MIXED_CONTENT_NEVER_ALLOW
            settings.userAgentString = DESKTOP_TOUCH_UA
            isVerticalScrollBarEnabled = false
            isHorizontalScrollBarEnabled = false
            addJavascriptInterface(NativeBridge(), "MusicShellBridge")
            webChromeClient = WebChromeClient()
            webViewClient = object : WebViewClient() {
                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                    return when (request.url.scheme?.lowercase()) {
                        "file" -> {
                            view.addJavascriptInterface(NativeBridge(), "MusicShellBridge")
                            false
                        }
                        "http", "https" -> {
                            view.removeJavascriptInterface("MusicShellBridge")
                            false
                        }
                        else -> true
                    }
                }

                override fun onPageStarted(view: WebView, url: String?, favicon: android.graphics.Bitmap?) {
                    if (url?.startsWith(ASSET_BASE) == true) {
                        view.addJavascriptInterface(NativeBridge(), "MusicShellBridge")
                    } else {
                        view.removeJavascriptInterface("MusicShellBridge")
                    }
                    super.onPageStarted(view, url, favicon)
                }
            }
        }

        CookieManager.getInstance().setAcceptCookie(true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true)
        setContentView(webView)
        webView.loadUrl(HOME_URL)

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() = handleBackFromMusicShell()
        })
    }

    private fun handleBackFromMusicShell() {
        if (!::webView.isInitialized) {
            finish()
            return
        }

        if (!webView.url.orEmpty().startsWith(ASSET_BASE)) {
            if (webView.canGoBack()) {
                webView.goBack()
            } else {
                resetWebViewToMusicHome()
            }
            return
        }

        webView.evaluateJavascript(
            "(function(){return typeof window.MusicShellNativeBack === 'function' ? window.MusicShellNativeBack() : false;})()"
        ) { result ->
            if (result == "true") return@evaluateJavascript
            if (webView.url.orEmpty().startsWith(ASSET_BASE)) finish() else resetWebViewToMusicHome()
        }
    }

    private fun resetWebViewToMusicHome() {
        webView.stopLoading()
        webView.removeJavascriptInterface("MusicShellBridge")
        webView.clearHistory()
        webView.addJavascriptInterface(NativeBridge(), "MusicShellBridge")
        webView.loadUrl(HOME_URL)
    }

    private fun openFluffyChatWeb() {
        webView.stopLoading()
        webView.loadUrl(FLUFFYCHAT_WEB_URL)
    }

    private inner class NativeBridge {
        @JavascriptInterface
        fun openFluffyChat() {
            runOnUiThread { openFluffyChatWeb() }
        }
    }

    companion object {
        private const val HOME_URL = "file:///android_asset/www/index.html"
        private const val ASSET_BASE = "file:///android_asset/www/"
        private const val FLUFFYCHAT_WEB_URL = "https://fluffychat.im/web/"
        private const val DESKTOP_TOUCH_UA =
            "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
    }
}

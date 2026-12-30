# MusicShell Android app

This repository builds **one Android APK**. The app contains the native Kotlin host and the local MusicShell WebView interface.

## Private Apps

- Instagram opens its web inbox.
- Snapchat opens Snapchat for Web.
- FluffyChat opens the official hosted FluffyChat Web client at https://fluffychat.im/web/ inside the same app.

FluffyChat is a Matrix messenger, **not WhatsApp**. The FluffyChat web client is loaded online, so an internet connection is required for chat. No second APK needs to be installed. Chat functionality, media and calls depend on the hosted web client and Android WebView support.

## Build

Run `gradle :app:assembleRelease` or use the GitHub Actions workflow. CI uploads one optimized APK as the `MusicShell-single-release-apk` artifact.

The CI release APK is signed with the automatically generated Android debug key for sideload testing. It is not a production signing key; use a private release key before public distribution.

# MusicShell Native Android project

Spotify-inspired MusicShell Android host project. This repository is public as requested.

## Project state

- Native Android host (Kotlin) with a local WebView music interface.
- Player + button: 10 taps opens PIN gate; PIN is 1014.
- Private Apps page with Instagram, Snapchat and a WhatsApp-labelled tile.
- The WhatsApp-labelled tile is intended to host a separately built, patched FluffyChat Matrix messenger Activity. It is **not WhatsApp** and does not access WhatsApp accounts or message history.
- Instagram and Snapchat use their official web endpoints in the app WebView, subject to their login/device restrictions.

## Build status

The source is an integration kit, not a verified APK. Build both host and FluffyChat companion APKs with Android Studio / Flutter toolchains or GitHub Actions. Install both APKs signed with the same certificate. Cross-app Activity Embedding requires Android 13+ and target-side opt-in; device Window Extensions/OEM support also affects behavior.

## FluffyChat licensing

FluffyChat is licensed under AGPL-3.0-or-later. Its source is fetched from the upstream repository during CI and patched for the host certificate allow-list. If you distribute the modified companion APK, provide recipients the corresponding modified source and comply with AGPL-3.0-or-later. Upstream: https://github.com/krille-chan/fluffychat

## Important limitations

- FluffyChat is a Matrix messenger, not WhatsApp.
- The FluffyChat app must be built separately and installed alongside MusicShell.
- Native Activity Embedding is not guaranteed on every Android device/OEM.
- This repository does not contain signing keys or release credentials.
- A successful CI build and real-device test are still required before the APK can be called ready.

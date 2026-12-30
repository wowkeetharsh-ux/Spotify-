#!/usr/bin/env python3
"""Patch a FluffyChat checkout to trust exactly one MusicShell signing certificate."""
from pathlib import Path
import re
import sys

if len(sys.argv) != 3:
    raise SystemExit("Usage: patch_fluffychat_embedding.py /path/to/fluffychat SHA256_DIGEST")
repo = Path(sys.argv[1]).expanduser().resolve()
digest = re.sub(r"[^0-9a-fA-F]", "", sys.argv[2]).lower()
if not re.fullmatch(r"[0-9a-f]{64}", digest):
    raise SystemExit("Certificate digest must be exactly 64 hexadecimal characters.")

manifest = repo / "android/app/src/main/AndroidManifest.xml"
if not manifest.is_file():
    raise SystemExit(f"FluffyChat manifest not found: {manifest}")
text = manifest.read_text(encoding="utf-8")
pattern = re.compile(r'<activity\b(?=[^>]*\bandroid:name=["\']\.MainActivity["\'])[^>]*>', re.S)
match = pattern.search(text)
if not match:
    raise SystemExit("Could not locate FluffyChat .MainActivity manifest tag.")
tag = match.group(0)
tag = re.sub(r'\s+android:launchMode=["\'][^"\']+["\']', "", tag)
tag = re.sub(r'\s+android:knownActivityEmbeddingCerts=["\'][^"\']+["\']', "", tag)
tag = tag[:-1].rstrip() + (
    '\n            android:launchMode="standard"'
    '\n            android:knownActivityEmbeddingCerts="@string/musicshell_embedding_host_cert">'
)
text = text[:match.start()] + tag + text[match.end():]
launcher = re.compile(
    r'\s*<intent-filter>\s*'
    r'<action\s+android:name="android.intent.action.MAIN"\s*/>\s*'
    r'<category\s+android:name="android.intent.category.LAUNCHER"\s*/>\s*'
    r'</intent-filter>', re.S)
text, removed = launcher.subn("", text, count=1)
if removed != 1:
    raise SystemExit("Expected one MAIN/LAUNCHER filter; refusing unsafe patch.")
manifest.write_text(text, encoding="utf-8")

gradle = repo / "android/app/build.gradle.kts"
if not gradle.is_file():
    gradle = repo / "android/app/build.gradle"
if not gradle.is_file():
    raise SystemExit("FluffyChat android/app Gradle file not found.")
gtext = gradle.read_text(encoding="utf-8")
pattern = re.compile(r'(applicationId\s*=\s*["\'])chat\.fluffy\.fluffychat(["\'])')
gtext, changed = pattern.subn(r'\g<1>com.example.musicshell.fluffychat\g<2>', gtext, count=1)
if changed != 1:
    raise SystemExit("Could not safely set FluffyChat companion package ID.")

# The current FluffyChat Android plugins require API 37. Use minorApiLevel=0
# because the SDK manager publishes this platform under the android-37.0 name.
compile_sdk_block = """compileSdk {
        version = release(37) {
            minorApiLevel = 0
        }
    }"""
gtext, sdk_changed = re.subn(
    r'compileSdk\s*=\s*37\b',
    lambda _: compile_sdk_block,
    gtext,
    count=1,
)
if sdk_changed != 1 and "minorApiLevel = 0" not in gtext:
    raise SystemExit("Could not configure FluffyChat compileSdk for Android API 37.0.")
gradle.write_text(gtext, encoding="utf-8")

values = repo / "android/app/src/main/res/values"
values.mkdir(parents=True, exist_ok=True)
(values / "musicshell_embedding.xml").write_text(
    '<?xml version="1.0" encoding="utf-8"?>\n'
    '<resources>\n'
    f'    <string name="musicshell_embedding_host_cert">{digest}</string>\n'
    '</resources>\n', encoding="utf-8")
print("FluffyChat patched for the MusicShell host certificate.")
print("Companion package: com.example.musicshell.fluffychat")
print("Compile SDK: Android API 37.0 (minorApiLevel=0)")
print("FluffyChat remains a Matrix messenger, not a WhatsApp client.")

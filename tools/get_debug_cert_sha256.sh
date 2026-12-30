#!/usr/bin/env bash
set -euo pipefail

KEYSTORE="$HOME/.android/debug.keystore"
mkdir -p "$(dirname "$KEYSTORE")"

# Generate a standard Android debug key when the runner has no existing one.
if [[ ! -f "$KEYSTORE" ]]; then
  keytool -genkeypair -noprompt \
    -keystore "$KEYSTORE" \
    -storepass android \
    -alias androiddebugkey \
    -keypass android \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -dname "CN=Android Debug,O=Android,C=US" >/dev/null 2>&1
fi

RAW="$(keytool -list -v -keystore "$KEYSTORE" -alias androiddebugkey -storepass android -keypass android 2>&1)"
DIGEST="$(printf '%s\n' "$RAW" | sed -n '/SHA256:/p' | sed 's/.*SHA256:[[:space:]]*//' | tr -d ':' | tr '[:upper:]' '[:lower:]')"

if [[ ! "$DIGEST" =~ ^[0-9a-f]{64}$ ]]; then
  echo "Could not extract a valid SHA-256 fingerprint from the Android debug certificate." >&2
  echo "$RAW" >&2
  exit 1
fi

printf '%s\n' "$DIGEST"

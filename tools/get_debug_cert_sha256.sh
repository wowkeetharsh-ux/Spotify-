#!/usr/bin/env bash
set -euo pipefail
KEYSTORE="$HOME/.android/debug.keystore"
if [[ ! -f "$KEYSTORE" ]]; then
  echo "Android debug keystore not found: $KEYSTORE" >&2
  exit 1
fi
keytool -list -v -keystore "$KEYSTORE" -alias androiddebugkey -storepass android -keypass android \
  | awk '/SHA256:/{gsub(":", "", $2); print tolower($2); exit}'

#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SDK="${ANDROID_HOME:-/opt/android-sdk}"
PLATFORM_JAR="$SDK/platforms/android-35/android.jar"
BUILD_TOOLS="$SDK/build-tools/35.0.0"

BUILD_DIR="$ROOT/build/android"
WWW_DIR="$ROOT/android/assets/www"
KEYSTORE="$ROOT/android/souqmix.jks"
OUT_APK="$ROOT/public/downloads/souqmix-android.apk"

echo "[1/6] Staging offline web bundle into android/assets/www..."
rm -rf "$BUILD_DIR" "$WWW_DIR"
mkdir -p "$BUILD_DIR/gen" "$BUILD_DIR/classes" "$BUILD_DIR/dex" "$WWW_DIR" "$ROOT/public/downloads"

cp -r "$ROOT/public/"* "$WWW_DIR/"
# Prevent recursive self-bundling of APK inside itself
rm -rf "$WWW_DIR/downloads"

echo "[2/6] Compiling Android resources with aapt2..."
"$BUILD_TOOLS/aapt2" compile --dir "$ROOT/android/res" -o "$BUILD_DIR/res.zip"

echo "[3/6] Linking resources and manifest..."
"$BUILD_TOOLS/aapt2" link \
  -I "$PLATFORM_JAR" \
  --manifest "$ROOT/android/AndroidManifest.xml" \
  -A "$ROOT/android/assets" \
  -o "$BUILD_DIR/unaligned.apk" \
  --java "$BUILD_DIR/gen" \
  --min-sdk-version 24 \
  --target-sdk-version 35 \
  "$BUILD_DIR/res.zip"

echo "[4/6] Compiling Java sources and converting to DEX..."
javac --release 11 \
  -cp "$PLATFORM_JAR" \
  -d "$BUILD_DIR/classes" \
  "$BUILD_DIR/gen/com/souqmix/app/R.java" \
  "$ROOT/android/src/com/souqmix/app/MainActivity.java"

CLASS_FILES=("$BUILD_DIR/classes/com/souqmix/app/"*.class)
"$BUILD_TOOLS/d8" \
  --lib "$PLATFORM_JAR" \
  --min-api 24 \
  --output "$BUILD_DIR/dex" \
  "${CLASS_FILES[@]}"

(cd "$BUILD_DIR/dex" && zip -q "$BUILD_DIR/unaligned.apk" classes.dex)

echo "[5/6] Aligning APK..."
"$BUILD_TOOLS/zipalign" -f -p 4 "$BUILD_DIR/unaligned.apk" "$BUILD_DIR/aligned.apk"

if [ ! -f "$KEYSTORE" ]; then
  echo "Generating signing keystore..."
  keytool -genkeypair -v \
    -keystore "$KEYSTORE" \
    -alias souqmix \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -storepass souqmix2026 \
    -keypass souqmix2026 \
    -dname "CN=Souq Mix, O=SouqMix, C=SA" >/dev/null 2>&1
fi

echo "[6/6] Signing APK with apksigner..."
"$BUILD_TOOLS/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-pass pass:souqmix2026 \
  --key-pass pass:souqmix2026 \
  --out "$OUT_APK" \
  "$BUILD_DIR/aligned.apk"

cp "$OUT_APK" /home/antigravity/souqmix-android.apk
node "$ROOT/scripts/build-static.js"

ls -lh "$OUT_APK" /home/antigravity/souqmix-android.apk
echo "Android APK built and signed successfully!"

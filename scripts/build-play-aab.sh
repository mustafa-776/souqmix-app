#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SDK="${ANDROID_HOME:-/opt/android-sdk}"
PLATFORM_JAR="$SDK/platforms/android-35/android.jar"
BUILD_TOOLS="$SDK/build-tools/35.0.0"
BUNDLETOOL="$ROOT/build/tools/bundletool.jar"

AAB_BUILD="$ROOT/build/aab"
WWW_DIR="$ROOT/android/assets/www"
KEYSTORE="$ROOT/android/souqmix.jks"
OUT_AAB="$ROOT/public/downloads/souqmix-playstore-release.aab"

echo "[1/7] Removing old release binaries from public/downloads to prevent recursive bundling..."
rm -f "$ROOT/public/downloads/souqmix-playstore-release.aab" \
      "$ROOT/public/downloads/souqmix-google-play-kit.zip" \
      "$ROOT/public/downloads/"*.idsig

echo "[2/7] Rebuilding signed Android APK (v1.0.1 / versionCode 2)..."
bash "$ROOT/scripts/build-android-apk.sh"
rm -f "$ROOT/public/downloads/"*.idsig

echo "[3/7] Staging clean offline web assets into android/assets/www..."
rm -rf "$AAB_BUILD" "$WWW_DIR"
mkdir -p "$AAB_BUILD/gen" "$AAB_BUILD/classes" "$AAB_BUILD/dex" "$AAB_BUILD/module" "$WWW_DIR" "$ROOT/public/downloads"
cp -a "$ROOT/public/." "$WWW_DIR/"
rm -rf "$WWW_DIR/downloads"

echo "[4/7] Compiling Android resources & linking protobuf APK with aapt2..."
"$BUILD_TOOLS/aapt2" compile --dir "$ROOT/android/res" -o "$AAB_BUILD/res.zip"
"$BUILD_TOOLS/aapt2" link --proto-format \
  -I "$PLATFORM_JAR" \
  --manifest "$ROOT/android/AndroidManifest.xml" \
  -A "$ROOT/android/assets" \
  -o "$AAB_BUILD/proto.apk" \
  --java "$AAB_BUILD/gen" \
  --min-sdk-version 24 \
  --target-sdk-version 35 \
  --auto-add-overlay \
  "$AAB_BUILD/res.zip"

echo "[5/7] Compiling Java sources & generating DEX..."
javac --release 11 \
  -cp "$PLATFORM_JAR" \
  -d "$AAB_BUILD/classes" \
  "$AAB_BUILD/gen/com/souqmix/app/R.java" \
  "$ROOT/android/src/com/souqmix/app/MainActivity.java"

CLASS_FILES=("$AAB_BUILD/classes/com/souqmix/app/"*.class)
"$BUILD_TOOLS/d8" \
  --lib "$PLATFORM_JAR" \
  --min-api 24 \
  --output "$AAB_BUILD/dex" \
  "${CLASS_FILES[@]}"

echo "[6/7] Assembling base.zip module and building AAB via bundletool..."
unzip -q "$AAB_BUILD/proto.apk" -d "$AAB_BUILD/module"
mkdir -p "$AAB_BUILD/module/manifest" "$AAB_BUILD/module/dex"
mv "$AAB_BUILD/module/AndroidManifest.xml" "$AAB_BUILD/module/manifest/AndroidManifest.xml"
cp "$AAB_BUILD/dex/classes.dex" "$AAB_BUILD/module/dex/classes.dex"
(cd "$AAB_BUILD/module" && zip -r -q "$AAB_BUILD/base.zip" manifest dex res assets resources.pb)

java -jar "$BUNDLETOOL" build-bundle \
  --modules="$AAB_BUILD/base.zip" \
  --output="$AAB_BUILD/souqmix-release.aab"

echo "[7/7] Signing & validating AAB for Google Play Console..."
jarsigner -sigalg SHA256withRSA -digestalg SHA-256 \
  -keystore "$KEYSTORE" \
  -storepass souqmix2026 \
  -keypass souqmix2026 \
  "$AAB_BUILD/souqmix-release.aab" \
  souqmix

cp "$AAB_BUILD/souqmix-release.aab" "$OUT_AAB"
cp "$AAB_BUILD/souqmix-release.aab" /home/antigravity/souqmix-playstore-release.aab

# Private local backup of upload keystore (NEVER commit or copy to public/dist/zip)
cp "$KEYSTORE" /home/antigravity/souqmix-upload-keystore-PRIVATE.jks
chmod 600 /home/antigravity/souqmix-upload-keystore-PRIVATE.jks

java -jar "$BUNDLETOOL" validate --bundle=/home/antigravity/souqmix-playstore-release.aab
jarsigner -verify -certs /home/antigravity/souqmix-playstore-release.aab | grep -E "jar verified"
java -jar "$BUNDLETOOL" build-apks \
  --bundle=/home/antigravity/souqmix-playstore-release.aab \
  --output="$AAB_BUILD/verify.apks" \
  --mode=universal \
  --ks="$KEYSTORE" \
  --ks-pass=pass:souqmix2026 \
  --ks-key-alias=souqmix \
  --key-pass=pass:souqmix2026

ls -lh /home/antigravity/souqmix-playstore-release.aab /home/antigravity/souqmix-android.apk
echo "Google Play AAB built, signed, and validated successfully!"

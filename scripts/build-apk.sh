#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="/Users/rithi/Desktop/Vivin"
SCRATCH_DIR="/Users/rithi/.gemini/antigravity/brain/04a44406-2390-43d8-9873-8dee87a9a707/scratch"
JAVA_HOME="$SCRATCH_DIR/jdk/Contents/Home"
SDK_DIR="$HOME/Library/Android/sdk"
BUILD_TOOLS="$SDK_DIR/build-tools/35.0.1"
ANDROID_JAR="$SDK_DIR/platforms/android-34/android.jar"

SRC_DIR="$PROJECT_ROOT/android/app/src/main"
WORK_DIR="$SCRATCH_DIR/apk-build"
OUT_APK="$PROJECT_ROOT/officely.apk"

export JAVA_HOME
export PATH="$JAVA_HOME/bin:$BUILD_TOOLS:$PATH"

rm -rf "$WORK_DIR"
mkdir -p "$WORK_DIR/res_compiled" "$WORK_DIR/gen" "$WORK_DIR/classes" "$WORK_DIR/dex" "$WORK_DIR/assets_root/assets/www"

echo "1) Copying web assets (all 25 modules) into assets/www/..."
cp "$PROJECT_ROOT/index.html" "$WORK_DIR/assets_root/assets/www/"
cp -R "$PROJECT_ROOT/css" "$WORK_DIR/assets_root/assets/www/"
cp -R "$PROJECT_ROOT/js" "$WORK_DIR/assets_root/assets/www/"

echo "2) Compiling Android resources with aapt2..."
"$BUILD_TOOLS/aapt2" compile --dir "$SRC_DIR/res" -o "$WORK_DIR/res_compiled/resources.zip"

echo "3) Linking resources & manifest with aapt2..."
"$BUILD_TOOLS/aapt2" link \
  -I "$ANDROID_JAR" \
  --manifest "$SRC_DIR/AndroidManifest.xml" \
  -A "$WORK_DIR/assets_root/assets" \
  --java "$WORK_DIR/gen" \
  --min-sdk-version 24 \
  --target-sdk-version 34 \
  -o "$WORK_DIR/base.apk" \
  "$WORK_DIR/res_compiled/resources.zip"

echo "4) Compiling Java sources with javac 17..."
"$JAVA_HOME/bin/javac" \
  --release 11 \
  -cp "$ANDROID_JAR" \
  -d "$WORK_DIR/classes" \
  "$WORK_DIR/gen/com/officely/egov/R.java" \
  "$SRC_DIR/java/com/officely/egov/MainActivity.java"

echo "5) Converting bytecode to DEX with d8..."
find "$WORK_DIR/classes" -name "*.class" > "$WORK_DIR/class_list.txt"
"$BUILD_TOOLS/d8" --lib "$ANDROID_JAR" --min-api 24 --output "$WORK_DIR/dex" @"$WORK_DIR/class_list.txt"

echo "6) Adding classes.dex to APK..."
cp "$WORK_DIR/base.apk" "$WORK_DIR/unsigned.apk"
(cd "$WORK_DIR/dex" && zip -u "$WORK_DIR/unsigned.apk" classes.dex)

echo "7) Zip-aligning APK..."
"$BUILD_TOOLS/zipalign" -f -p 4 "$WORK_DIR/unsigned.apk" "$WORK_DIR/aligned.apk"

echo "8) Signing APK with v1+v2+v3 signatures..."
KEYSTORE="$SCRATCH_DIR/officely-release.jks"
if [ ! -f "$KEYSTORE" ]; then
  "$JAVA_HOME/bin/keytool" -genkeypair -v \
    -keystore "$KEYSTORE" \
    -alias officely \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass officely123 -keypass officely123 \
    -dname "CN=Officely, OU=E-Governance, O=Officely Portal, L=Coimbatore, ST=TN, C=IN"
fi

"$BUILD_TOOLS/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-key-alias officely \
  --ks-pass pass:officely123 \
  --key-pass pass:officely123 \
  --v1-signing-enabled true \
  --v2-signing-enabled true \
  --v3-signing-enabled true \
  --out "$OUT_APK" \
  "$WORK_DIR/aligned.apk"

echo "9) Verifying signed APK..."
"$BUILD_TOOLS/apksigner" verify --verbose "$OUT_APK"
ls -lh "$OUT_APK"

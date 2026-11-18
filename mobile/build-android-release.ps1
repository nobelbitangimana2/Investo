# Builds a signed release APK + AAB of the Investo mobile app on Windows.
# Requirements: Node 20, JDK 17, Android SDK (ANDROID_HOME set), and the
# signing files in mobile\credentials\ (investo-release.jks + keystore.properties).
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Test-Path "credentials\keystore.properties")) {
    throw "credentials\keystore.properties introuvable : copiez le keystore Investo avant de compiler."
}

npm install
npx expo prebuild --platform android --no-install --clean

Set-Location android
.\gradlew.bat assembleRelease bundleRelease
Set-Location ..

Write-Host ""
Write-Host "APK : mobile\android\app\build\outputs\apk\release\app-release.apk"
Write-Host "AAB : mobile\android\app\build\outputs\bundle\release\app-release.aab"

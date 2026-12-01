# Builds a release APK locally (no EAS) and copies it to builds/
# Uses Expo prebuild + Gradle. Default Expo template signs release with the debug keystore (OK for sideload).
$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

$PackageJson = Get-Content "$Root\package.json" -Raw | ConvertFrom-Json
$AppVersion = $PackageJson.version
$Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$OutName = "app-$AppVersion-$Stamp.apk"
$BuildsDir = Join-Path $Root "builds"

if (-not (Get-Command java -ErrorAction SilentlyContinue)) {
  throw "JDK nie znaleziony. Zainstaluj JDK 17 i upewnij sie, ze 'java' jest w PATH."
}

Write-Host "Instalacja zaleznosci..."
npm install
if ($LASTEXITCODE -ne 0) { throw "npm install nie powiodl sie." }

Write-Host "expo prebuild (android)..."
npx expo prebuild --platform android --non-interactive
if ($LASTEXITCODE -ne 0) { throw "expo prebuild nie powiodl sie." }

$Gradlew = Join-Path $Root "android\gradlew.bat"
if (-not (Test-Path $Gradlew)) {
  throw "Brak android/gradlew.bat po prebuild."
}

Write-Host "Budowanie assembleRelease..."
Push-Location (Join-Path $Root "android")
try {
  & .\gradlew.bat assembleRelease --no-daemon
  if ($LASTEXITCODE -ne 0) {
    throw "Gradle assembleRelease nie powiodl sie (kod $LASTEXITCODE)."
  }
}
finally {
  Pop-Location
}

$ApkSource = Get-ChildItem -Path (Join-Path $Root "android\app\build\outputs\apk\release") -Filter "*.apk" -ErrorAction SilentlyContinue |
  Sort-Object LastWriteTime -Descending |
  Select-Object -First 1

if (-not $ApkSource) {
  throw "Nie znaleziono APK w android/app/build/outputs/apk/release/"
}

New-Item -ItemType Directory -Force -Path $BuildsDir | Out-Null
$ApkDest = Join-Path $BuildsDir $OutName
Copy-Item -Force $ApkSource.FullName $ApkDest

Write-Host ""
Write-Host "APK gotowe: $ApkDest"

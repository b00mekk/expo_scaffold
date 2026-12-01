# Downloads the latest ios-ipa artifact from GitHub Actions into builds/
$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  throw "Brak GitHub CLI (gh). Zainstaluj: https://cli.github.com/ i zaloguj sie: gh auth login"
}

$PackageJson = Get-Content "$Root\package.json" -Raw | ConvertFrom-Json
$AppVersion = $PackageJson.version
$Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$BuildsDir = Join-Path $Root "builds"
$TmpDir = Join-Path $Root "builds\.ipa-tmp"

New-Item -ItemType Directory -Force -Path $BuildsDir | Out-Null
if (Test-Path $TmpDir) { Remove-Item -Recurse -Force $TmpDir }
New-Item -ItemType Directory -Force -Path $TmpDir | Out-Null

Write-Host "Pobieram artifact ios-ipa z najnowszego udanego workflow build-ipa..."
gh run download --name "ios-ipa" --dir $TmpDir
if ($LASTEXITCODE -ne 0) {
  throw "gh run download nie powiodl sie. Uruchom najpierw workflow: gh workflow run build-ipa.yml"
}

$IpaSource = Get-ChildItem -Path $TmpDir -Filter "*.ipa" -Recurse | Select-Object -First 1
if (-not $IpaSource) {
  throw "W artifakcie nie ma pliku .ipa"
}

$IpaDest = Join-Path $BuildsDir "app-$AppVersion-$Stamp.ipa"
Copy-Item -Force $IpaSource.FullName $IpaDest
Remove-Item -Recurse -Force $TmpDir

Write-Host ""
Write-Host "IPA gotowe: $IpaDest"
Write-Host "Sideload: Sideloadly lub AltStore + darmowe Apple ID (certyfikat wygasa po ~7 dniach)."

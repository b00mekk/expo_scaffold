$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root
$env:EXPO_EXAMPLE = "1"
npx expo start @args

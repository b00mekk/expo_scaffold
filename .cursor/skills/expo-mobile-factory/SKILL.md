---
name: expo-mobile-factory
description: >-
  Buduje i utrzymuje szablon Expo z Expo Go oraz lokalnymi/CI buildami APK i
  sideloadowalnego IPA (bez EAS). Uzywaj przy tworzeniu appki mobilnej, starcie
  Expo Go, kompilacji APK/IPA, sideloadzie albo gdy uzytkownik wspomina builds/,
  Sideloadly, AltStore lub GitHub Actions iOS.
---

# Expo Mobile Factory

## Stack
- Expo (SDK z `package.json`) + Expo Router + TypeScript
- Dev: `npx expo start` + **Expo Go**
- Release: natywne buildy (**nie EAS Build**)

## Dev
```bash
npm install
npx expo start
```
Preferuj pakiety z Expo Go. Przy module natywnym poza Expo Go ostrzez, ze trzeba development build / wlasny APK/IPA.

## Android APK → `builds/`
Wymaga JDK 17 + Android SDK.
```powershell
npm run build:android
```
Skrypt: `scripts/build-android.ps1` (`expo prebuild` → Gradle `assembleRelease` → kopia do `builds/`).

## iOS IPA (sideload, bez Apple Developer)
1. Push repo na GitHub.
2. Odpal workflow:
```powershell
gh workflow run build-ipa.yml
gh run watch
```
3. Pobierz do `builds/`:
```powershell
npm run fetch:ipa
```
Unsigned IPA → Sideloadly lub AltStore + darmowe Apple ID. Certyfikat ~7 dni, potem re-sideload.

Szczegoly: [reference-builds.md](reference-builds.md)

## UX
Przy UI zawsze laduj tez `ux-dna`, `apple-hig`, `laws-of-ux`, `product-ux-patterns` (regula `ux-dna-mandatory`).

## Zasady
- Nie uzywaj `eas build` / EAS cloud.
- Artefakty tylko w `builds/` (gitignored).
- Po buildzie podaj sciezke pliku i kroki sideloadu IPA.

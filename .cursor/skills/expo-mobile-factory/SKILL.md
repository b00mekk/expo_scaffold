---
name: expo-mobile-factory
description: >-
  Scaffold Expo: Expo Go, lokalne APK, sideload IPA bez EAS. Używaj przy starcie
  appki, buildach, builds/, Sideloadly/AltStore, GHA iOS.
---

# Expo mobile factory

## Stack

- Expo z `package.json` + Router + TS
- UI: `NativeTabs` + `@expo/ui` (bez custom kitu na start)
- Dev: Expo Go
- Release: prebuild + Gradle / GHA (nie EAS cloud)

## Dev

```bash
npm start
npm run dev:example   # example/app
```

Jak leci native module poza Expo Go — powiedz wprost, że trzeba własnego APK/IPA.

## APK

```powershell
npm run build:android
```

JDK 17 + Android SDK. Plik ląduje w `builds/`.

## IPA (sideload)

```powershell
gh workflow run build-ipa.yml
gh run watch
npm run fetch:ipa
```

Unsigned → Sideloadly/AltStore, darmowe Apple ID, ~7 dni.

Więcej: [reference-builds.md](reference-builds.md)

## UX

Przy UI ładuj też ux-dna / apple-hig / laws-of-ux / product-ux-patterns.

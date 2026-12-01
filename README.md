# mobile_app

Szablon Expo (TypeScript + Expo Router) z lokalnym APK i sideloadowalnym IPA przez GitHub Actions — **bez EAS Build** i **bez płatnego Apple Developer**.

## Szybki start (Expo Go)

1. Zainstaluj [Expo Go](https://expo.dev/go) na telefonie.
2. W katalogu projektu:

```powershell
npm install
npm start
```

3. Zeskanuj QR kod w Expo Go.

## Build Android (APK)

Wymagania: **JDK 17**, Android SDK (`ANDROID_HOME`).

```powershell
npm run build:android
```

Gotowy plik ląduje w `builds/app-<wersja>-<data>.apk`. Skopiuj na telefon i zainstaluj (źródła nieznane).

## Build iOS (IPA pod sideload)

Na Windows nie da się lokalnie zbudować IPA. Używamy GitHub Actions (`macos-latest`) → **unsigned IPA**.

### 1. Repo na GitHubie + `gh`

```powershell
gh auth login
```

### 2. Odpal build

```powershell
gh workflow run build-ipa.yml
gh run watch
```

### 3. Pobierz do `builds/`

```powershell
npm run fetch:ipa
```

### 4. Sideload na iPhone

1. [Sideloadly](https://sideloadly.io/) lub AltStore.
2. Darmowe Apple ID + plik `builds/*.ipa`.
3. Ustawienia → Ogólne → VPN i zarządzanie urządzeniem → zaufaj certyfikatowi.

**Limit:** darmowy certyfikat wygasa po ok. **7 dniach** — trzeba ponowić sideload. Bez konta Apple Developer nie ma TestFlight / App Store.

## Skrypty npm

| Komenda | Opis |
|---------|------|
| `npm start` | Dev server + Expo Go |
| `npm run android` / `ios` / `web` | Start z platformą |
| `npm run build:android` | APK → `builds/` |
| `npm run fetch:ipa` | Pobierz IPA z Actions → `builds/` |

## UX DNA (obowiązkowe dla agentów)

Każdy agent na tym repo **musi** stosować skille:

| Skill | Rola |
|-------|------|
| `.cursor/skills/ux-dna/` | Orkiestrator + checklista jakości |
| `.cursor/skills/apple-hig/` | [Apple HIG](https://developer.apple.com/design/human-interface-guidelines) |
| `.cursor/skills/laws-of-ux/` | [Laws of UX](https://lawsofux.com/) |
| `.cursor/skills/product-ux-patterns/` | Wzorce Apple / Airbnb / Uber |
| `.cursor/skills/expo-mobile-factory/` | Expo Go + APK/IPA |

Wymuszenie: `.cursor/rules/ux-dna-mandatory.mdc` (`alwaysApply: true`) + `AGENTS.md`.

## Uwagi

- Foldery `android/` i `ios/` powstają przy prebuild (są w `.gitignore`).
- Zmień `ios.bundleIdentifier` / `android.package` w `app.json` przed pierwszym release.

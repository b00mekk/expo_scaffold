# Build reference

## Wymagania
| Cel | Wymagania |
|-----|-----------|
| Expo Go | Node, telefon z Expo Go, ta sama siec / tunnel |
| APK | Windows/macOS/Linux, JDK 17, Android SDK, `ANDROID_HOME` |
| IPA | Repo na GitHubie, `gh` CLI, workflow `build-ipa` |

## Komendy
```powershell
npm start                 # Expo Go
npm run build:android     # APK → builds/
gh workflow run build-ipa.yml
gh run watch
npm run fetch:ipa         # IPA → builds/
```

## Sideload IPA
1. Zainstaluj [Sideloadly](https://sideloadly.io/) lub AltStore.
2. Podlacz iPhone, zaloguj darmowe Apple ID w narzędziu.
3. Wskaz plik z `builds/*.ipa`.
4. Na iPhonie zaufaj deweloperowi: Ustawienia → Ogolne → VPN i zarzadzanie urzadzeniem.
5. Po ~7 dniach aplikacja wygasa — powtorz sideload.

## Troubleshooting
- **Gradle / SDK**: sprawdz `ANDROID_HOME`, zaakceptuj licencje `sdkmanager --licenses`.
- **expo prebuild**: bundle id w `app.json` (`ios.bundleIdentifier`, `android.package`).
- **Brak artifactu IPA**: `gh run list --workflow=build-ipa.yml`, potem logi failed run.
- **IPA nie instaluje sie**: unsigned IPA wymaga Sideloadly/AltStore (nie Xcode Devices bez certu).

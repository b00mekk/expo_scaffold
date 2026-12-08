# Buildy

| Cel | Potrzebujesz |
|-----|--------------|
| Expo Go | Node, telefon, sieć/tunnel |
| APK | JDK 17, Android SDK, `ANDROID_HOME` |
| IPA | GitHub repo, `gh`, workflow `build-ipa` |

```powershell
npm start
npm run dev:example
npm run build:android
gh workflow run build-ipa.yml
npm run fetch:ipa
```

Sideload IPA: Sideloadly/AltStore → Apple ID → zaufaj cert w Ustawieniach. Po ~7 dniach powtórz.

Jak Gradle krzyczy o SDK — sprawdź `ANDROID_HOME` i licencje. Jak nie ma artifactu IPA — `gh run list --workflow=build-ipa.yml`.

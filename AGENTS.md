# mobile_app — agent notes

Expo / React Native. Priorytet: **topowy UX** + Expo Go w dewelopmencie + natywne APK/IPA bez EAS.

## OBOWIĄZKOWE: UX DNA

Przy **każdej** pracy nad UI / flow / copy / navigation przeczytaj i stosuj (bez wyjątków):

1. `.cursor/skills/ux-dna/SKILL.md`
2. `.cursor/skills/apple-hig/SKILL.md`
3. `.cursor/skills/laws-of-ux/SKILL.md`
4. `.cursor/skills/product-ux-patterns/SKILL.md`

Reguła Cursor `alwaysApply`: `.cursor/rules/ux-dna-mandatory.mdc`

Źródła: [Apple HIG](https://developer.apple.com/design/human-interface-guidelines), [Laws of UX](https://lawsofux.com/)

Po zmianie UI: wymień 2–3 zastosowane zasady.

## Expo docs (nie ufaj pamięci)

1. Major `expo` z `package.json`.
2. Docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. Indeks: https://docs.expo.dev/llms.txt

## Commands

```bash
npx expo install <package>   # zawsze zamiast npm add
npx expo start               # Expo Go
npx tsc --noEmit
npm run build:android        # APK → builds/
gh workflow run build-ipa.yml
npm run fetch:ipa            # IPA → builds/
```

Skill buildów: `.cursor/skills/expo-mobile-factory/SKILL.md`

## Navigation

Expo Router — trasy w `app/` (nie `src/app/`). Import `Link`, `router`, `useLocalSearchParams` z `expo-router`.

## Building (bez EAS)

- **Nie używaj** `eas build` / EAS cloud.
- Android: `scripts/build-android.ps1` → `builds/*.apk`
- iOS sideload: `.github/workflows/build-ipa.yml` (unsigned IPA) → `npm run fetch:ipa` → Sideloadly/AltStore
- Bez płatnego Apple Developer; darmowy cert ~7 dni

## Rules

- `ios/` i `android/` generowane przez prebuild (gitignore) — konfiguruj przez `app.json` / config plugins.
- Expo Go tylko z bundlowanymi modułami; native poza Go = własny APK/IPA.
- Preferuj oficjalne moduły Expo.

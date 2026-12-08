# Notatki dla agenta

Expo Router + TypeScript. Dev w Expo Go. Buildy: lokalne APK / GHA IPA (bez EAS).

## UI

- Taby: `expo-router/native-tabs`
- Sekcje w tabie (UI, UX i kolejne): **Stack** z natywnym headerem — bez własnego „Wstecz”
- Kontrolki: `@expo/ui` (universal), potem `@expo/ui/community/*`, dopiero w razie potrzeby `@expo/ui/swift-ui` / `@expo/ui/jetpack-compose`
- Nie zakładaj `components/` ani „design systemu”, dopóki user tego nie chce
- Example: `example/app/` → `npm run dev:example` (taby UI / UX / Settings)

## UX

Zanim ruszysz UI, zajrzyj do:

1. `.cursor/skills/ux-dna/SKILL.md`
2. `.cursor/skills/apple-hig/SKILL.md`
3. `.cursor/skills/laws-of-ux/SKILL.md`
4. `.cursor/skills/product-ux-patterns/SKILL.md`

Na koniec napisz 2–3 konkretne decyzje UX, które świadomie wziąłeś.

## Komendy

```bash
npx expo install <pkg>
npm start
npm run dev:example
npx tsc --noEmit
npm run build:android
gh workflow run build-ipa.yml
npm run fetch:ipa
```

Build skill: `.cursor/skills/expo-mobile-factory/SKILL.md`

## Git

Contributor = tylko właściciel konta GitHub. Zero `Co-authored-by: Cursor` i podobnych. Bez rozdmuchanych opisów commitów, jeśli nikt o nie nie prosił.

## Reszta

- Docs Expo czytaj pod aktualny major z `package.json`, nie z pamięci
- `android/` / `ios/` powstają z prebuild — konfiguracja przez `app.config.js` / pluginy

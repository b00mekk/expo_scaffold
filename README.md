# expo_scaffold

Szablon Expo (SDK 58) pod Expo Go, lokalne APK i sideload IPA. UI bazuje na `NativeTabs` i `@expo/ui` — bez własnej paczki komponentów na start.

## Start

```powershell
npm install
npm start
```

Goły stub w `app/`. Żeby zobaczyć pełny przykład:

```powershell
npm run dev:example
```

Example (`npm run dev:example`):
- **UI** — stack z demami `@expo/ui`
- **UX** — Stack ze Studiem wzorców (`@expo/ui` + community) + haptyka
- **Settings** — motyw jasny / ciemny / system

## Build

```powershell
npm run build:android   # APK → builds/
gh workflow run build-ipa.yml
npm run fetch:ipa       # IPA → builds/
```

IPA jest unsigned pod Sideloadly/AltStore (darmowe Apple ID, ~7 dni). Bez EAS.

## Dla agentów

Zasady siedzą w `AGENTS.md` i `.cursor/`. Krótko: używaj native UI Expo, nie dokładaj custom komponentów dopóki ktoś o to nie poprosi

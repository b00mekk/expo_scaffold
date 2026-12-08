# example

```powershell
npm run dev:example
```

- **UI** — Stack z demami `@expo/ui`
- **UX** — Stack ze Studiem wzorców (`@expo/ui` + community gdy trzeba)
- **Settings** — motyw jasny / ciemny / system

## Importy

1. `@expo/ui` — domyślnie
2. `@expo/ui/community/*` — segmented-control, menu, pager-view, …
3. `@expo/ui/swift-ui` / `@expo/ui/jetpack-compose` — tylko gdy potrzeba kontrolki/modyfikatora jednej platformy

Paczkę pod UX (jeśli stawiasz od zera):

```powershell
npx expo install expo-haptics expo-blur react-native-gesture-handler react-native-reanimated
```

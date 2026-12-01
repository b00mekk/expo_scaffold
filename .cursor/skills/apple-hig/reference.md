# Apple HIG — reference (Expo / RN)

## Mapowanie na komponenty
| HIG | W praktyce (Expo Router / RN) |
|-----|-------------------------------|
| Tab bar | `app/(tabs)/_layout.tsx` + `@react-navigation/bottom-tabs` via Expo Router |
| Stack push | file-based routes, `Stack.Screen` options (title, headerBackTitle) |
| Modal / sheet | `presentation: 'modal'` / formSheet gdzie dostępne |
| Large title | `headerLargeTitle: true` (iOS) |
| Safe area | `SafeAreaView` / `useSafeAreaInsets` |
| SF-like icons | `@expo/vector-icons` / SF Symbols via `expo-symbols` gdzie możliwe |

## Spacing scale (8-pt)
`4, 8, 12, 16, 20, 24, 32, 40, 48`

## Typografia (orientacyjna)
- Large Title ~34
- Title 1–3 ~28 / 22 / 20
- Headline ~17 semibold
- Body ~17
- Callout / Subhead ~16 / 15
- Footnote / Caption ~13 / 12

## Stany systemowe
- Disabled: obniżona opacity + brak hit (nie tylko szary tekst)
- Selected: wyraźny, spójny w całej app
- Focus (TV/a11y): widoczny outline

## Czego unikać
- Custom gesture sprzeczny z systemowym (np. swipe-back zablokowany bez powodu)
- Pełnoekranowe reklamy wzorców webowych
- Fałszywe „native” kontrole wyglądające jak iOS 7 mieszane z Material bez konsekwencji

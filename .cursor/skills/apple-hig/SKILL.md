---
name: apple-hig
description: >-
  Apple Human Interface Guidelines dla mobilnego UI w Expo/RN. Stosuj przy
  layoutach iOS-first, nawigacji, typografii, touch, sheets, alertach, listach,
  navigation bars, accessibility i systemowych wzorcach. Uzywaj razem z ux-dna.
---

# Apple HIG (mobile)

Pełne HIG: https://developer.apple.com/design/human-interface-guidelines  
Szczegóły implementacyjne: [reference.md](reference.md)

## Zasady nadrzędne
1. **Clarity** — czytelna hierarchia, legible text, precyzyjne ikony, bez ozdobników bez funkcji.
2. **Deference** — UI ustępuje treści; chrome nie konkuruje z contentem.
3. **Depth** — warstwy i motion wyjaśniają hierarchię (sheet nad listą, push z kontekstem).

## Nawigacja
- Tab bar: 3–5 głównych miejsc, etykiety rzeczownikowe, ikony rozpoznawalne.
- Large titles / jasny tytuł ekranu; back zawsze czytelny.
- Modals/sheets do zadań skupionych; dismiss oczywisty.
- Unikaj nested hamburgerów; preferuj platformowe wzorce.

## Layout i touch
- Minimalny touch target **44×44 pt**.
- Marginesy treści ~16–20 pt; rytm 8-pt grid.
- Safe areas (notch, home indicator, Dynamic Island) zawsze respektowane.
- Kciuk: primary CTA w zasięgu (dół / wygodny bottom).

## Typografia i kolor
- Hierarchia: Title → Headline → Body → Footnote/Caption.
- Dynamic Type: unikaj sztywnych wysokości tekstu; `numberOfLines` + shrink ostrożnie.
- Kolor semantyczny: primary / secondary label, separator, system fill — nie losowa paleta per ekran.
- Kontrast WCAG-ish; nie polegaj tylko na kolorze (ikona + tekst).

## Feedback i dialogi
- Alerty tylko dla decyzji krytycznych; preferuj inline error.
- Destructive actions: wyraźne, z potwierdzeniem gdy nieodwracalne.
- Haptics oszczędnie, przy realnych momentach (sukces, ostrzeżenie).

## Listy i content
- Listy skanowane: wiodąca treść lewo, meta prawo, chevron tylko gdy push.
- Swipe actions sparingly; najważniejsze nie tylko w swipe.
- Pull-to-refresh gdy lista jest źródłem prawdy online.

## Accessibility (non-negotiable)
- `accessibilityLabel` / role dla kontrolek ikonicznych.
- HitSlop gdy wizualnie małe, ale target ≥ 44.
- Nie blokuj zoomu systemowego; testuj duży tekst.

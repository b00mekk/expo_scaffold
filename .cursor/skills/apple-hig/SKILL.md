---
name: apple-hig
description: >-
  Apple HIG pod mobilne Expo/RN. Layout, nav, touch, listy, sheet/alert,
  typografia, a11y. Razem z ux-dna.
---

# Apple HIG (w skrócie)

Pełne HIG: https://developer.apple.com/design/human-interface-guidelines  
Więcej mapowań: [reference.md](reference.md)

## Trzy rzeczy, które się liczą

1. **Clarity** — da się szybko zrozumieć, co jest ważne
2. **Deference** — chrome nie zagłusza treści
3. **Depth** — warstwy (push, sheet) tłumaczą hierarchię

## Praktycznie

- Tab bar: 3–5 pozycji, normalne etykiety, systemowe ikony (`NativeTabs`)
- Target min. 44×44, marginesy ~16–20, safe area
- Typografia z hierarchią; nie walcz z Dynamic Type
- Alert tylko przy serio decyzji; błędy raczej przy polu
- Listy skanowane: treść lewo, meta prawo

## A11y

Label na ikonach, sensowny kontrast, nie chowaj hit area w 20px ikonce.

---
name: ux-dna
description: >-
  Bazowe UX tego scaffoldu. Bierz przy ekranach, flow, copy, empty/error/loading
  i nawigacji. Ciągnie apple-hig, laws-of-ux i product-ux-patterns.
---

# UX DNA

Zanim kodujesz UI, przeczytaj też:

- [apple-hig](../apple-hig/SKILL.md)
- [laws-of-ux](../laws-of-ux/SKILL.md)
- [product-ux-patterns](../product-ux-patterns/SKILL.md)

Źródła: [Apple HIG](https://developer.apple.com/design/human-interface-guidelines), [Laws of UX](https://lawsofux.com/).

## Po co to

Chcemy spokojne, znajome ekrany — bliżej Apple / Airbnb / Uber niż „dashboard z 12 kaflami”. Jedna jasna akcja, szybki feedback, ogarnięte stany brzegowe.

## Szybki przegląd przed merge’em mentalnym

- Co ten ekran ma zrobić? (1 zdanie)
- Jedna primary action
- Tytuł → treść → reszta
- Target ≥ 44pt
- Feedback od razu albo skeleton
- Empty / loading / error istnieją
- Copy konkretne, bez korpo-bełkotu
- Zero zbędnego motion
- Native UI (`NativeTabs`, `@expo/ui`), nie własny kit bez prośby

## Raczej nie

- Pierwszy ekran jak panel admina
- Pięć równorzędnych CTA
- Formularz-ściana
- Fioletowe gradienty, glow, pill overload
- Onboarding-slajdy zanim app coś zrobi

Na koniec: wymień 2–3 zasady, które faktycznie użyłeś.

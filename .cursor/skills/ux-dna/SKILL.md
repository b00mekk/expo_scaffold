---
name: ux-dna
description: >-
  Obowiazkowe DNA UX tego scaffoldu. Stosuj przy kazdej zmianie UI, ekranu,
  nawigacji, flow, copy, motion, stanu pustego/bledu/ladowania, onboarding,
  formularzy lub review UX. Orkiestruje apple-hig, laws-of-ux i
  product-ux-patterns. Inspiracja: Apple, Airbnb, Uber.
---

# UX DNA (obowiązkowe)

Przed implementacją lub zmianą UI **zawsze**:
1. Przeczytaj ten skill.
2. Przeczytaj [apple-hig](../apple-hig/SKILL.md), [laws-of-ux](../laws-of-ux/SKILL.md), [product-ux-patterns](../product-ux-patterns/SKILL.md).
3. Zastosuj checklistę poniżej. Bez wyjątków „na szybko”.

Źródła: [Apple HIG](https://developer.apple.com/design/human-interface-guidelines), [Laws of UX](https://lawsofux.com/).

## Cel jakości
UX ma czuć się jak topowe appki (Apple / Airbnb / Uber): spokojna hierarchia, jasny primary action, natychmiastowy feedback, zero zbędnego tarcia, znajome wzorce, dopracowane stany brzegowe.

## Workflow każdej zmiany UI

```
UX Progress:
- [ ] Cel ekranu / flow w 1 zdaniu
- [ ] Jedna primary action (Von Restorff / Selective Attention)
- [ ] Hierarchia: tytuł → treść → secondary
- [ ] Touch targets ≥ 44pt, bezpieczne marginesy (HIG + Fitts)
- [ ] Feedback < 400ms lub skeleton/progress (Doherty)
- [ ] Empty / loading / error / success zaprojektowane
- [ ] Copy: konkretny, ludzki, bez żargonu
- [ ] Motion: celowy, krótki, nie dekoracyjny szum
- [ ] Accessibility: kontrast, Dynamic Type-friendly, labels
- [ ] Porównanie z wzorcem z product-ux-patterns
```

## Zakazy (czerwone flagi)
- Dashboard-like clutter na pierwszym ekranie bez potrzeby
- Wiele równorzędnych CTA
- Formularz ściany pól bez progressive disclosure
- Generic „AI look”: fioletowe gradienty, pill overload, glow, puste ilustracje
- Ukrywanie krytycznej akcji w overflow bez powodu
- Brak stanu błędu / pustego
- Onboarding-manual zamiast learn-by-doing (Paradox of the Active User)

## Po implementacji
Krótko nazwij 2–3 zasady UX, które świadomie zastosowałeś (np. „Hick: 3 opcje zamiast 8”, „Jakob: tab bar jak systemowy”).

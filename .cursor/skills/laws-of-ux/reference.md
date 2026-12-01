# Laws of UX — decision cheatsheet

Pełna lista: https://lawsofux.com/

## Scenariusz → prawo
| Problem | Prawo | Ruch |
|---------|-------|------|
| User nie wie co kliknąć | Hick, Von Restorff | Jedno primary CTA |
| Za dużo ustawień | Choice Overload, Pareto | Defaults + „Advanced” |
| App „wolna” | Doherty | Skeleton, cache, optimistic |
| Małe przyciski | Fitts | ≥44pt, bliżej kciuka |
| Chaos wizualny | Proximity, Common Region | Sekcje, spacing, karty tylko gdy interakcja |
| Nieczytelna lista | Chunking, Serial Position | Nagłówki, limity, pin ważne |
| Onboarding pomijany | Paradox of Active User | Empty state z pierwszą akcją |
| Form frustrates | Postel, Cognitive Load | Autofill, soft validation |
| Flow porzucony | Goal-Gradient, Zeigarnik | Progress + resume |
| Feature creep | Occam, Tesler, Parkinson | Wyrzuć, nie dodawaj „na wszelki wypadek” |
| Niezrozumiały model | Jakob, Mental Model | Kopiuj konwencje kategorii app |

## Anti-patterns mapowane
- 8 równorzędnych przycisków na home → łamie Hick + Selective Attention
- Custom gesty bez affordance → łamie Jakob + Mental Model
- Spinner 3s bez skeleton → łamie Doherty
- Error tylko „Something went wrong” → łamie Postel + Peak-End

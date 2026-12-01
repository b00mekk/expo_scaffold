---
name: laws-of-ux
description: >-
  Laws of UX (Jon Yablonski) przełożone na decyzje mobilnego UI. Stosuj przy
  redukcji choice overload, cognitive load, feedback timing, grupowaniu,
  CTA, onboarding, defaults i uzasadnianiu decyzji UX. Uzywaj z ux-dna.
  Zrodlo: https://lawsofux.com/
---

# Laws of UX → mobile

Źródło: [Laws of UX](https://lawsofux.com/) · [llms.txt](https://lawsofux.com/llms.txt)  
Cheat-sheet decyzji: [reference.md](reference.md)

## Zawsze ważniejsze prawa (używaj świadomie)

| Prawo | Decyzja w UI |
|-------|-------------|
| **Hick’s Law** / Choice Overload | Mniej opcji naraz; progressive disclosure |
| **Jakob’s Law** | Znajome wzorce (tab bar, search, karty list) |
| **Fitts’s Law** | Duże, bliskie CTA; unikaj małych rogów |
| **Doherty Threshold** | Feedback < 400ms; skeleton zamiast pustki |
| **Cognitive Load** | Jedno zadanie na ekran; czyść meta |
| **Miller / Chunking** | Grupuj 3–5 pozycji; sekcje z nagłówkami |
| **Aesthetic-Usability** | Dopracowany look = postrzegana użyteczność |
| **Occam’s Razor** | Najprostszy flow, który działa |
| **Peak-End Rule** | Dopnij sukces i zakończenie flow |
| **Von Restorff** | Jedna wyróżniająca się primary action |
| **Postel’s Law** | Toleruj input usera; waliduj łagodnie |
| **Paradox of Active User** | Zero manuali — działający happy path od razu |
| **Tesler’s Law** | Złożoność zdejmij z usera (smart defaults) |
| **Goal-Gradient** | Pokaż postęp w multi-step |
| **Zeigarnik** | Niedokończone zadania wznawiaj wyraźnie |
| **Serial Position** | Najważniejsze na początku i końcu list/flow |
| **Pareto** | Najpierw 20% funkcji dających 80% wartości |
| **Prägnanz / Similarity / Proximity / Common Region / Connectedness** | Wizualne grupowanie i prostota formy |

## Szybkie reguły implementacji
1. Ekran = 1 job.
2. Primary CTA jeden; secondary wyciszony.
3. Długie formy → kroki z progress.
4. Błędy przy polu, nie tylko toast.
5. Optimistic UI tylko gdy rollback jest jasny.
6. Animacje ≤ ~300ms, easing naturalny; nie blokuj inputu.

## Cytowanie
Przy review / wyjaśnieniu decyzji podaj nazwę prawa (np. „Hick’s Law”).

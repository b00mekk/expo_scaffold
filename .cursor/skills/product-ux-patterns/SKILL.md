---
name: product-ux-patterns
description: >-
  Wzorce UX topowych aplikacji mobilnych (Apple, Airbnb, Uber i podobne).
  Stosuj przy projektowaniu home, search, booking/order flows, map, profilu,
  empty states, trust i microcopy. Uzywaj razem z ux-dna i apple-hig.
---

# Product UX patterns (Apple / Airbnb / Uber)

Cel: zachowanie **poziomu** tych produktów — nie kopiowanie brandu 1:1.

## DNA wspólne
- **Calm confidence** — dużo powietrza, mało ram, treść prowadzi.
- **Task-first** — home odpowiada na „co chcę zrobić teraz?”.
- **Trust** — ceny, statusy, ETA, polityki jasne zanim user się zobowiąże.
- **Recovery** — błąd i empty state uczą następnego kroku, nie zawieszają.
- **Polish** — spójne radiusy, ikony, spacing; zero „placeholder look”.

## Apple (system apps)
- Nawigacja przewidywalna; edycja inline; selekcja z jasnym Done/Cancel.
- Settings: grupowane listy, krótkie labele, disclosure na prawo.
- Zero dekoracyjnego szumu; SF-like ikony, semantyczny kolor.
- Privacy-first copy gdy prosisz o uprawnienia (po co, nie „Allow”).

## Airbnb
- Search → wyniki → detal → rezerwacja: każdy krok mniej decyzji.
- Duże zdjęcie / hero treści; meta skondensowana (ocena, lokalizacja, cena/noc).
- Filtry jako secondary; domyślnie sensowne wyniki bez konfiguracji.
- Social proof blisko decyzji (ratings), nie jako osobny „marketing block”.
- Kalendarz / goście: fokus na zadaniu, reszta schowana.

## Uber
- Jedna dominant action na mapie/home („Where to?”).
- Status live: zawsze wiesz, co się dzieje (szuka → jedzie → na miejscu).
- ETA i cena przed commit; zmiana planu tanim gestem.
- Minimalny chrome nad mapą/treścią; sheet nad kontekstem.
- Po zakończeniu: czytelne podsumowanie (Peak-End).

## Wzorce ekranów (checklist)

### Home
- 1 primary intent + opcjonalnie kontynuacja niedokończonego (Zeigarnik)
- Bez siatki 9 skrótów „bo mamy features”

### Search / browse
- Instant field focus lub oczywity entry
- Wyniki skanowane w 1–2 sekundy (tytuł, 1 meta, 1 value)

### Detail
- Content first; CTA sticky tylko gdy commit jest celem ekranu
- Parametry decyzji widoczne bez scroll-trap

### Checkout / order / book
- Progress; edycja poprzednich kroków
- Brak niespodzianek na ostatnim ekranie (cena, czas, warunki)

### Profile / settings
- Tożsamość + support + legal; nie packing wszystkich feature flags

### Empty / error
- Ilustracja opcjonalna; **akcja** obowiązkowa („Dodaj”, „Spróbuj”, „Zmień filtry”)

## Microcopy
- Czasowniki: „Zamów”, „Zarezerwuj”, „Kontynuuj” — nie „OK” / „Submit”
- Błędy: co się stało + jak naprawić
- Uprawnienia: korzyść usera w 1 linii

## Anti-patterns „wygląda drogo, jest tanio”
- Gradient hero bez treści produktu
- Stat chips i badge clutter
- Karty w kartach w kartach
- Onboarding 5 slajdów zanim app coś zrobi

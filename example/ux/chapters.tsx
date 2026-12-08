import type { ChapterMeta } from './types';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'layers',
    title: 'Warstwy',
    blurb: 'Sheet, segmenty i wyszukiwanie, które nie rozjeżdża ekranu',
    href: '/(tabs)/(ux)/layers',
  },
  {
    id: 'touch',
    title: 'Dotyk',
    blurb: 'Menu, długie przytrzymanie i suwak z jasnym feedbackiem',
    href: '/(tabs)/(ux)/touch',
  },
  {
    id: 'response',
    title: 'Odpowiedź',
    blurb: 'Ładowanie, natychmiastowa reakcja i krótkie potwierdzenia',
    href: '/(tabs)/(ux)/response',
  },
  {
    id: 'input',
    title: 'Wprowadzanie',
    blurb: 'Krok po kroku, walidacja na żywo, przewijanie treści',
    href: '/(tabs)/(ux)/input',
  },
];

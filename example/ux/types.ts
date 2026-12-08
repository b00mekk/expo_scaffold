import type { Href } from 'expo-router';

export type ChapterId = 'layers' | 'touch' | 'response' | 'input';

export type ChapterMeta = {
  id: ChapterId;
  title: string;
  blurb: string;
  href: Href;
};

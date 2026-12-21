export type Lang = 'fr' | 'en';
export const LANGS: Lang[] = ['fr', 'en'];
export const DEFAULT_LANG: Lang = 'en';

// A text in both languages.
export type L<T = string> = Record<Lang, T>;

export const tr = <T>(text: L<T>, lang: Lang): T => text[lang];

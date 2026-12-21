// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';

const loadStore = async () => {
  vi.resetModules();
  return import('./useLang');
};

beforeEach(() => localStorage.clear());

describe('the language', () => {
  it('starts in English, so the server render and hydration agree', async () => {
    const { default: useLang } = await loadStore();
    expect(useLang.getState().lang).toBe('en');
  });

  it('is switched and saved', async () => {
    const { default: useLang, LANG_KEY } = await loadStore();
    useLang.getState().setLang('fr');
    expect(useLang.getState().lang).toBe('fr');
    expect((JSON.parse(localStorage.getItem(LANG_KEY)!) as { state: object }).state).toEqual({ lang: 'fr' });
  });

  it('restores the saved language', async () => {
    localStorage.setItem('cv-lang', JSON.stringify({ state: { lang: 'fr' }, version: 0 }));
    const { default: useLang, restoreLang } = await loadStore();
    await restoreLang();
    expect(useLang.getState().lang).toBe('fr');
  });

  it('ignores a corrupted save', async () => {
    localStorage.setItem('cv-lang', JSON.stringify({ state: { lang: 'klingon' }, version: 0 }));
    const { default: useLang, restoreLang } = await loadStore();
    await restoreLang();
    expect(useLang.getState().lang).toBe('en');
  });
});

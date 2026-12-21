import { DEFAULT_LANG, type Lang } from '~/data';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface LangState {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export const LANG_KEY = 'cv-lang';

// Persisted per visitor; rehydrated after mount (StageLayout) like the loadout, so the server render and hydration
// both use the default language.
const useLang = create<LangState>()(
  persist((set) => ({ lang: DEFAULT_LANG, setLang: (lang) => set({ lang }) }), {
    name: LANG_KEY,
    storage: createJSONStorage(() => localStorage),
    skipHydration: true,
    partialize: ({ lang }) => ({ lang }),
    merge: (saved, current) => {
      const lang = (saved as Partial<LangState> | undefined)?.lang;
      return lang === 'fr' || lang === 'en' ? { ...current, lang } : current;
    }
  })
);

// Restores the saved language; a first-time visitor gets the default one.
export const restoreLang = () => useLang.persist.rehydrate();

export default useLang;

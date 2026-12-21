import { useCallback } from 'react';

import type { L } from '~/data';

import useLang from './store/useLang';

// Picks the current language out of a text that has both.
const useT = () => {
  const lang = useLang((s) => s.lang);
  return useCallback(<T = string>(text: L<T>) => text[lang], [lang]);
};

export default useT;

import { useHotkeys } from '@tanstack/react-hotkeys';
import { useMemo, useState } from 'react';

import type { L, Lang } from '~/data';

import useLang from '../store/useLang';
import useT from '../useT';

export interface SortOption<T> {
  label: L;
  // Ascending order; R reverses it. Names compare in the current language.
  compare: (a: T, b: T, lang: Lang) => number;
  descending: boolean;
}

// The game's list sorting: X cycles the sort key, R flips the direction. Each key starts in its own direction.
const useSort = <T>(items: T[], options: SortOption<T>[]) => {
  const lang = useLang((s) => s.lang);
  const t = useT();
  const [index, setIndex] = useState(0);
  const [descending, setDescending] = useState(options[0].descending);
  const option = options[index];

  const next = () => {
    const i = (index + 1) % options.length;
    setIndex(i);
    setDescending(options[i].descending);
  };
  const flip = () => setDescending((d) => !d);

  useHotkeys([
    { hotkey: 'X', callback: next },
    { hotkey: 'R', callback: flip }
  ]);

  const sorted = useMemo(
    () => [...items].sort((a, b) => (descending ? -1 : 1) * option.compare(a, b, lang)),
    [items, option, descending, lang]
  );
  return { sorted, label: t(option.label), descending, next, flip };
};

export default useSort;

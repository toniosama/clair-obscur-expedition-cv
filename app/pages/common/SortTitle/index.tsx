import KeyHint from '~/components/ui-kit/KeyHint';
import TextureTitleSort from '~/components/ui-kit/TextureTitleSort';
import { UI, sortLabel } from '~/data';

import useT from '../useT';

interface SortTitleProps {
  title: string;
  sort: { label: string; descending: boolean; next: () => void; flip: () => void };
}

const SortTitle = ({ title, sort }: SortTitleProps) => {
  const t = useT();
  return (
    <TextureTitleSort
      title={title}
      className="absolute left-[4px] top-[193px]"
      sortKey={
        <button
          type="button"
          className="contents cursor-pointer"
          onClick={sort.next}
          aria-label={t(sortLabel(sort.label))}
        >
          <KeyHint
            keyLabel="X"
            tone="x"
            className="[&_.KeyHint-key]:size-[40px] [&_.KeyHint-key]:text-[20px]"
          />
        </button>
      }
      sort={sort.label}
      aside={
        <button type="button" className="contents cursor-pointer" onClick={sort.flip}>
          <KeyHint
            keyLabel="R"
            label={t(sort.descending ? UI.descending : UI.ascending)}
            className="[&_.KeyHint-label]:text-[30px]"
          />
        </button>
      }
    />
  );
};

export default SortTitle;

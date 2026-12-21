import KeyHint from '~/components/ui-kit/KeyHint';
import TextureButton from '~/components/ui-kit/TextureButton';
import { type L, type LuminaCategory, UI } from '~/data';

import useT from '../../common/useT';

interface LuminaTabsProps<T extends 'All' | LuminaCategory> {
  tabs: T[];
  current: T;
  onChange: (tab: T) => void;
}

// Measured on the game screenshot (design/luminas-screen.webp): four chevron tabs between the Q and E hints; the
// current one is lit, its label gold. Labels are re-centred on the plate: the button's own label leaves room for
// an icon the tabs do not have.
const TAB_LABELS: Record<'All' | LuminaCategory, L> = {
  All: UI.all,
  Offensive: UI.offensive,
  Defensive: UI.defensive,
  Support: UI.support
};

const LuminaTabs = <T extends 'All' | LuminaCategory>({ tabs, current, onChange }: LuminaTabsProps<T>) => {
  const t = useT();
  return (
    <div
      role="tablist"
      aria-label={t(UI.luminaCategories)}
      className="absolute left-[130px] top-[300px] flex items-center gap-[4px]"
    >
      <KeyHint keyLabel="Q" className="[&_.KeyHint-key]:size-[36px] [&_.KeyHint-key]:text-[18px]" />
      {tabs.map((tab) => (
        <TextureButton
          key={tab}
          width={260}
          className={`[&_.TextureButton-label]:left-[60px] [&_.TextureButton-label]:text-[30px] ${tab === current ? '[&_.TextureButton-label]:text-[var(--ui-gold-name)]' : 'opacity-55'}`}
          onClick={() => onChange(tab)}
          buttonProps={{ role: 'tab', 'aria-selected': tab === current }}
        >
          {t(TAB_LABELS[tab])}
        </TextureButton>
      ))}
      <KeyHint keyLabel="E" className="[&_.KeyHint-key]:size-[36px] [&_.KeyHint-key]:text-[18px]" />
    </div>
  );
};

export default LuminaTabs;

import DiamondCardDivider from '~/components/ui-kit/TextureDiamondCard/DiamondCardDivider';
import { type Picto, UI } from '~/data';

import CardTitle from '../../common/CardTitle';
import Label from '../../common/Label';
import Num from '../../common/Num';
import useT from '../../common/useT';

// Same layout as the game's picto cards: two stats, level on the right, then the effect under a divider.
const PictoDetails = ({ picto }: { picto: Picto }) => {
  const t = useT();
  return (
    <>
      <div className="absolute left-[2px] top-0">
        <CardTitle size={36} style={{ letterSpacing: '0.03em' }}>
          {t(picto.name)}
        </CardTitle>
      </div>
      {picto.stats.map((s, i) => (
        <span
          key={s.label.en}
          className="absolute top-[43px] flex w-[100px] flex-col items-center gap-[10px]"
          style={{ left: 18 + i * 99 }}
        >
          <Label size={i ? 15 : 22}>{t(s.label)}</Label>
          <Num size={30}>{s.value}</Num>
        </span>
      ))}
      <span className="absolute left-[337px] top-[43px] flex w-[100px] flex-col items-center">
        <Label size={22}>{t(UI.level)}</Label>
        <Num size={40}>{picto.level}</Num>
      </span>
      <DiamondCardDivider className="absolute left-[16px] top-[107px] w-[250px]" />
      <Label as="p" size={22} className="ml-[27px] w-[380px] pt-[114px]" style={{ lineHeight: 1.08 }}>
        {t(picto.description)}
      </Label>
    </>
  );
};

export default PictoDetails;

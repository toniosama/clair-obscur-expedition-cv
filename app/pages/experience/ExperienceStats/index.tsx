import { type Experience, UI } from '~/data';

import Label from '../../common/Label';
import Num from '../../common/Num';
import useT from '../../common/useT';

const ExperienceStats = ({ experience }: { experience: Experience }) => {
  const t = useT();
  // The duration sits in the card's corner (MonthsBlock), so the stats hold what it doesn't say.
  const stats = [
    ...(experience.figure ? [{ value: experience.figure.value, label: t(experience.figure.label) }] : []),
    { value: String(experience.stack.length), label: t(UI.stack) }
  ];
  return (
    <>
      {stats.map((s) => (
        <span key={s.label} className="flex flex-col items-center gap-1">
          <Label size={27}>{s.label}</Label>
          <Num size={s.value.length > 4 ? 48 : 62}>{s.value}</Num>
        </span>
      ))}
    </>
  );
};

export default ExperienceStats;

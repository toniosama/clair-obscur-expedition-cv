import { UI, skillPointsLabel } from '~/data';

import Label from '../../common/Label';
import Num from '../../common/Num';
import useT from '../../common/useT';
import './style.scss';

// The game's "Skill Points Available" panel (texture from scripts/ui-kit/extract/skill-points.py). Every point is
// spent, so it reads 0; the Recoat line becomes the years of experience.
const SkillPoints = ({ years }: { years: number }) => {
  const t = useT();
  return (
    <div className="SkillPoints" role="status" aria-label={t(skillPointsLabel(years))}>
      <div className="SkillPoints-title">{t(UI.skillPointsAvailable)}</div>
      <Num size={74} className="SkillPoints-value">
        0
      </Num>
      <div className="SkillPoints-line">
        <Label size={36} style={{ color: '#f4f1e8' }}>
          {t(UI.years)}
        </Label>
        <Num size={44} style={{ color: 'var(--ui-gold)' }}>
          {years}
        </Num>
      </div>
    </div>
  );
};

export default SkillPoints;

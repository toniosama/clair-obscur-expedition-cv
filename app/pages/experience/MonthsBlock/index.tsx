import { UI } from '~/data';

import Label from '../../common/Label';
import Num from '../../common/Num';
import useT from '../../common/useT';

const MonthsBlock = ({ months }: { months: number }) => {
  const t = useT();
  return (
    <span className="flex flex-col items-center">
      <Label size={26}>{t(UI.months)}</Label>
      <Num size={56}>{months}</Num>
    </span>
  );
};

export default MonthsBlock;

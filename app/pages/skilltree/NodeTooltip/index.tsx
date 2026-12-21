import { TECH, type Tech, type TreeNode, UI, nodeInToolbox, nodePositions, nodeYears, usedAt } from '~/data';

import CardTitle from '../../common/CardTitle';
import Label from '../../common/Label';
import Num from '../../common/Num';
import Tooltip from '../../common/Tooltip';
import useT from '../../common/useT';
import NodeIcon from '../NodeIcon';

// Under the stats column, as in the game: icon and name, the years badge, then where the skill was used.
const NodeTooltip = ({ node }: { node: TreeNode }) => {
  const t = useT();
  const positions = nodePositions(node).map((e) => e.company);
  const tech: Tech = TECH[node.techs[0]];
  const text = node.locked
    ? t(UI.lockedNote)
    : [tech.desc && t(tech.desc), t(nodeInToolbox(node) ? UI.toolbox : usedAt(positions))]
        .filter(Boolean)
        .join(' ');
  return (
    <Tooltip left={1840} top={850} width={560}>
      <div className="relative left-[-14px] top-[1px] w-[470px]">
        <span className="absolute left-[2px] top-[-4px] grid size-[48px] place-items-center">
          <NodeIcon icon={node.icon} />
        </span>
        <CardTitle
          size={34}
          className="absolute left-[56px] top-[2px] whitespace-nowrap"
          style={{ letterSpacing: '0.03em' }}
        >
          {node.name}
        </CardTitle>
        {!node.locked && !nodeInToolbox(node) && (
          <span className="absolute left-[420px] top-0 flex w-[60px] flex-col items-center">
            <Label size={20}>{t(UI.years)}</Label>
            <Num size={36}>{nodeYears(node)}</Num>
          </span>
        )}
        <Label as="p" size={24} className="ml-[27px] w-[435px] pt-[60px]" style={{ lineHeight: 1.2 }}>
          {text}
        </Label>
      </div>
    </Tooltip>
  );
};

export default NodeTooltip;

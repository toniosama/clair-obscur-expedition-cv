import { EXPERIENCES, monthsAcross, yearsOf } from './experiences';
import type { TechId } from './tech';

export type NodeIcon = TechId | 'lead' | 'cto';

export interface TreeNode {
  id: string;
  name: string;
  // Grid cell, as in the game's tree: 6 columns, 5 rows, links between orthogonal neighbours.
  col: number;
  row: number;
  // Technologies the node covers, for its years and positions; the first one gives the logo.
  techs: TechId[];
  icon: NodeIcon;
  // Not used in a position yet.
  locked?: boolean;
  note?: string;
}

// Learning path from the CV: cloud platforms and orchestration on top, automation and CI/CD below, then monitoring,
// virtualization and security, then data. Locked nodes are technologies not used professionally yet.
const node = (
  id: TechId,
  name: string,
  col: number,
  row: number,
  extra: Partial<TreeNode> = {}
): TreeNode => ({ id, name, col, row, techs: [id], icon: id, ...extra });

export const TREE: TreeNode[] = [
  node('gcp', 'GCP', 0, 0),
  node('azure', 'Azure', 1, 0),
  node('aws', 'AWS', 2, 0),
  node('kubernetes', 'Kubernetes', 3, 0),
  node('aks', 'AKS', 4, 0),
  node('cosmosdb', 'Cosmos DB', 5, 0, { locked: true }),

  node('terraform', 'Terraform', 0, 1),
  node('ansible', 'Ansible', 1, 1),
  node('puppet', 'Puppet', 2, 1),
  node('docker', 'Docker', 3, 1),
  node('jenkins', 'Jenkins', 4, 1),
  node('gitlab', 'GitLab', 5, 1),

  node('elk', 'ELK', 0, 2),
  node('portainer', 'Portainer', 1, 2),
  node('vmware', 'VMware', 2, 2),
  node('vsphere', 'vSphere', 3, 2),
  node('crowdstrike', 'CrowdStrike', 4, 2),
  node('redhat', 'Red Hat', 5, 2),

  node('postgres', 'PostgreSQL', 0, 3),
  node('sqlserver', 'SQL Server', 1, 3),
  node('oracle', 'Oracle', 2, 3),
  node('unix', 'Unix', 3, 3),
  node('zendesk', 'Zendesk', 4, 3),
  node('python', 'Python', 5, 3, { locked: true })
];

export const nodePositions = (n: TreeNode) =>
  EXPERIENCES.filter((e) => e.stack.some((t) => n.techs.includes(t)));

export const nodeYears = (n: TreeNode) => (n.locked ? 0 : yearsOf(monthsAcross(nodePositions(n))));

export const treeLinks = () =>
  TREE.flatMap((a) =>
    TREE.filter(
      (b) => (b.col === a.col + 1 && b.row === a.row) || (b.row === a.row + 1 && b.col === a.col)
    ).map((b) => [a, b] as const)
  );

export const careerYears = () => yearsOf(monthsAcross(EXPERIENCES));

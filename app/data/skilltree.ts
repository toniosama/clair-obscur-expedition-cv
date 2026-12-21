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
  // Not used in a position yet, not even in the toolbox.
  locked?: boolean;
}

// Learning path from the CV, one row per layer of a platform: clouds and orchestration, then infrastructure as code
// and GitOps, delivery, observability and security, then systems. Techs no position lists show without years: they
// sit in the toolbox, outside the listed positions (add them to a position's stack to count their years).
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
  node('helm', 'Helm', 5, 0),

  node('terraform', 'Terraform', 0, 1),
  node('ansible', 'Ansible', 1, 1),
  node('puppet', 'Puppet', 2, 1),
  node('docker', 'Docker', 3, 1),
  node('argocd', 'Argo CD', 4, 1),
  node('istio', 'Istio', 5, 1),

  node('jenkins', 'Jenkins', 0, 2),
  node('gitlab', 'GitLab CI', 1, 2),
  node('azuredevops', 'Azure DevOps', 2, 2),
  node('githubactions', 'GitHub Actions', 3, 2),
  node('vault', 'Vault', 4, 2),
  node('bash', 'Bash', 5, 2),

  node('prometheus', 'Prometheus', 0, 3),
  node('grafana', 'Grafana', 1, 3),
  node('elk', 'ELK', 2, 3),
  node('opentelemetry', 'OpenTelemetry', 3, 3),
  node('centreon', 'Centreon', 4, 3),
  node('crowdstrike', 'CrowdStrike', 5, 3),

  node('proxmox', 'Proxmox', 0, 4),
  node('vmware', 'VMware', 1, 4),
  node('vsphere', 'vSphere', 2, 4),
  node('linux', 'Linux', 3, 4),
  node('postgres', 'PostgreSQL', 4, 4),
  node('python', 'Python', 5, 4)
];

export const nodePositions = (n: TreeNode) =>
  EXPERIENCES.filter((e) => e.stack.some((t) => n.techs.includes(t)));

// In the toolbox: learned, but used in none of the listed positions.
export const nodeInToolbox = (n: TreeNode) => !n.locked && nodePositions(n).length === 0;

export const nodeYears = (n: TreeNode) =>
  n.locked || nodeInToolbox(n) ? 0 : yearsOf(monthsAcross(nodePositions(n)));

export const treeLinks = () =>
  TREE.flatMap((a) =>
    TREE.filter(
      (b) => (b.col === a.col + 1 && b.row === a.row) || (b.row === a.row + 1 && b.col === a.col)
    ).map((b) => [a, b] as const)
  );

export const careerYears = () => yearsOf(monthsAcross(EXPERIENCES));

import { EXPERIENCES, monthsAcross, yearsOf } from './experiences';
import type { L } from './i18n';
import { TECH, type Tech, type TechId } from './tech';
import { UI, usedAt } from './ui';

export type SkillCategory =
  'cloud' | 'containers' | 'cicd' | 'observability' | 'systems' | 'languages' | 'databases';

export const SKILL_CATEGORIES: Record<SkillCategory, L> = {
  cloud: { fr: 'Cloud & Infrastructure as Code', en: 'Cloud & Infrastructure as Code' },
  containers: { fr: 'Conteneurs, GitOps & Service Mesh', en: 'Containers, GitOps & Service Mesh' },
  cicd: { fr: 'CI/CD', en: 'CI/CD' },
  observability: { fr: 'Observabilité & SRE', en: 'Observability & SRE' },
  systems: { fr: 'Systèmes, virtualisation & sécurité', en: 'Systems, virtualisation & security' },
  languages: { fr: 'Langages & scripting', en: 'Languages & scripting' },
  databases: { fr: 'Bases de données', en: 'Databases' }
};

export interface Skill {
  id: TechId;
  name: string;
  category: SkillCategory;
  // Years of professional use across the positions that list it; 1 for techs no position lists.
  level: number;
  usedAt: string[];
}

// The CV's skills section, in its order: platform and cloud first, then containers and GitOps, delivery, SRE
// tooling, systems, languages and data.
const CV: [TechId, SkillCategory][] = [
  ['azure', 'cloud'],
  ['aws', 'cloud'],
  ['gcp', 'cloud'],
  ['terraform', 'cloud'],
  ['ansible', 'cloud'],
  ['puppet', 'cloud'],
  ['kubernetes', 'containers'],
  ['docker', 'containers'],
  ['portainer', 'containers'],
  ['helm', 'containers'],
  ['istio', 'containers'],
  ['argocd', 'containers'],
  ['jenkins', 'cicd'],
  ['gitlab', 'cicd'],
  ['azuredevops', 'cicd'],
  ['githubactions', 'cicd'],
  ['prometheus', 'observability'],
  ['grafana', 'observability'],
  ['elk', 'observability'],
  ['opentelemetry', 'observability'],
  ['centreon', 'observability'],
  ['proxmox', 'systems'],
  ['vmware', 'systems'],
  ['linux', 'systems'],
  ['vault', 'systems'],
  ['crowdstrike', 'systems'],
  ['redhat', 'systems'],
  ['unix', 'systems'],
  ['zendesk', 'systems'],
  ['python', 'languages'],
  ['bash', 'languages'],
  ['typescript', 'languages'],
  ['rust', 'languages'],
  ['graphql', 'languages'],
  ['postgres', 'databases'],
  ['mysql', 'databases'],
  ['sql', 'databases'],
  ['oracle', 'databases'],
  ['sqlserver', 'databases'],
  ['mongodb', 'databases'],
  ['cosmosdb', 'databases']
];
// Plain SQL comes with every relational database a position used.
const IMPLIES: Partial<Record<TechId, TechId[]>> = { sql: ['postgres', 'mysql'] };

export const SKILLS: Skill[] = CV.map(([id, category]) => {
  const ids = [id, ...(IMPLIES[id] ?? [])];
  const positions = EXPERIENCES.filter((e) => e.stack.some((t) => ids.includes(t)));
  return {
    id,
    name: TECH[id].name,
    category,
    level: yearsOf(monthsAcross(positions)),
    usedAt: positions.map((e) => e.company)
  };
});

export const SKILL_SLOTS = 6;
// Default loadout: the platform core of the CV.
export const DEFAULT_SKILLS: TechId[] = ['kubernetes', 'terraform', 'ansible', 'docker', 'azure', 'jenkins'];

export const skillById = (id: TechId) => SKILLS.find((s) => s.id === id)!;

const join = (a: L | undefined, b: L): L => ({
  fr: [a?.fr, b.fr].filter(Boolean).join(' '),
  en: [a?.en, b.en].filter(Boolean).join(' ')
});

// What it is used for, then where it was used (or that it sits in the toolbox, outside the listed positions).
export const skillSummary = (s: Skill): L => {
  const tech: Tech = TECH[s.id];
  return join(tech.desc, s.usedAt.length ? usedAt(s.usedAt) : UI.toolbox);
};

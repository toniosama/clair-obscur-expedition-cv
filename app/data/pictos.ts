import { yearsSince } from './experiences';
import type { L } from './i18n';

export type Element = 'neutral' | 'green' | 'red' | 'cyan';
export type LuminaCategory = 'Offensive' | 'Defensive' | 'Support';

export interface Picto {
  id: string;
  name: L;
  // Years of practice, from the CV dates.
  level: number;
  element: Element;
  category: LuminaCategory;
  stats: [{ label: L; value: string }, { label: L; value: string }];
  description: L;
}

// The SRE practices, first: reliability is the CV's headline. Levels count years of practice from the CV dates
// (Nextlane's incident handling, then Aleysia and EDF's operations). The stat values are the practice's own
// reference points (four golden signals, five chaos principles, a 99.9 % SLO leaves a 0.1 % budget, four severity
// levels) or CV facts (1,700 VMs, 80 % coverage); the RTO / RPO and Game Days figures are placeholders to set.
export const PICTOS: Picto[] = [
  {
    id: 'slo',
    name: { fr: 'SLI / SLO', en: 'SLI / SLO' },
    level: yearsSince('2023-01'),
    element: 'cyan',
    category: 'Support',
    stats: [
      { label: { fr: 'Signaux', en: 'Signals' }, value: '4' },
      { label: { fr: 'Budget', en: 'Budget' }, value: '0.1%' }
    ],
    description: {
      fr: 'Définir les SLI et SLO, suivre le budget d’erreur et arbitrer entre fiabilité et vélocité.',
      en: 'Define SLIs and SLOs, track the error budget and balance reliability against velocity.'
    }
  },
  {
    id: 'chaos',
    name: { fr: 'Chaos Engineering', en: 'Chaos Engineering' },
    level: yearsSince('2025-02'),
    element: 'red',
    category: 'Offensive',
    stats: [
      { label: { fr: 'Principes', en: 'Principles' }, value: '5' },
      { label: { fr: 'Game Days', en: 'Game Days' }, value: '2' }
    ],
    description: {
      fr: 'Injecter des pannes de façon contrôlée (Game Days) pour valider la résilience avant que la production ne le fasse.',
      en: 'Inject controlled failures (Game Days) to validate resilience before production does it for you.'
    }
  },
  {
    id: 'rto-rpo',
    name: { fr: 'RTO / RPO', en: 'RTO / RPO' },
    level: yearsSince('2023-01'),
    element: 'cyan',
    category: 'Defensive',
    stats: [
      { label: { fr: 'RTO', en: 'RTO' }, value: '4h' },
      { label: { fr: 'RPO', en: 'RPO' }, value: '15min' }
    ],
    description: {
      fr: 'Fixer et tenir les objectifs de reprise : plans de DR, sauvegardes et restaurations automatisées et testées.',
      en: 'Set and meet recovery objectives: DR plans, backups and automated, tested restores.'
    }
  },
  {
    id: 'postmortem',
    name: { fr: 'Post-mortem', en: 'Post-mortem' },
    level: yearsSince('2022-11'),
    element: 'green',
    category: 'Support',
    stats: [
      { label: { fr: 'Sans blâme', en: 'Blameless' }, value: '100%' },
      { label: { fr: 'Actions', en: 'Actions' }, value: '3+' }
    ],
    description: {
      fr: 'Analyses post-incident sans recherche de coupable : chronologie, causes racines et actions correctives suivies.',
      en: 'Blameless post-incident reviews: timeline, root causes and tracked corrective actions.'
    }
  },
  {
    id: 'incident',
    name: { fr: 'Gestion d’incidents', en: 'Incident Response' },
    level: yearsSince('2017-10'),
    element: 'red',
    category: 'Defensive',
    stats: [
      { label: { fr: 'Astreinte', en: 'On-call' }, value: '24/7' },
      { label: { fr: 'Sévérités', en: 'Severity' }, value: '4' }
    ],
    description: {
      fr: 'Qualifier, prioriser et résoudre les incidents, du support N2 à l’astreinte, avec runbooks et escalades claires.',
      en: 'Triage, prioritise and resolve incidents, from L2 support to on-call, with runbooks and clear escalations.'
    }
  },
  {
    id: 'observability',
    name: { fr: 'Observabilité', en: 'Observability' },
    level: yearsSince('2022-11'),
    element: 'green',
    category: 'Support',
    stats: [
      { label: { fr: 'Piliers', en: 'Pillars' }, value: '3' },
      { label: { fr: 'Alertes', en: 'Alerting' }, value: 'SLO' }
    ],
    description: {
      fr: 'Métriques, logs et traces (ELK, Prometheus, Grafana, OpenTelemetry) pour comprendre le système et alerter sur ce qui compte.',
      en: 'Metrics, logs and traces (ELK, Prometheus, Grafana, OpenTelemetry) to understand the system and alert on what matters.'
    }
  },
  {
    id: 'automation',
    name: { fr: 'Automatisation', en: 'Toil Reduction' },
    level: yearsSince('2022-11'),
    element: 'green',
    category: 'Offensive',
    stats: [
      { label: { fr: 'Couverture', en: 'Coverage' }, value: '80%' },
      { label: { fr: 'Outils', en: 'Tools' }, value: '6' }
    ],
    description: {
      fr: 'Supprimer le travail manuel répétitif : IaC, CI/CD et GitOps avec Terraform, Ansible, Puppet, Jenkins, GitLab et Azure DevOps.',
      en: 'Eliminate repetitive manual work: IaC, CI/CD and GitOps with Terraform, Ansible, Puppet, Jenkins, GitLab and Azure DevOps.'
    }
  },
  {
    id: 'devsecops',
    name: { fr: 'DevSecOps', en: 'DevSecOps' },
    level: yearsSince('2023-01'),
    element: 'neutral',
    category: 'Defensive',
    stats: [
      { label: { fr: 'VM', en: 'VMs' }, value: '1700' },
      { label: { fr: 'Hardening', en: 'Hardening' }, value: 'OS' }
    ],
    description: {
      fr: 'Suivi des CVE, patching, hardening OS, EDR et réseau privé pour un parc de 1 700 VM.',
      en: 'CVE tracking, patching, OS hardening, EDR and private networking for a fleet of 1,700 VMs.'
    }
  },
  {
    id: 'leadership',
    name: { fr: 'Leadership', en: 'Leadership' },
    level: yearsSince('2023-01'),
    element: 'red',
    category: 'Support',
    stats: [
      { label: { fr: 'Équipes', en: 'Teams' }, value: '1' },
      { label: { fr: 'Domaines', en: 'Domains' }, value: '3' }
    ],
    description: {
      fr: 'Pilotage de l’équipe Infrastructures, Cloud et Cybersécurité chez EDF.',
      en: 'Led the Infrastructure, Cloud and Cybersecurity team at EDF.'
    }
  }
];

export const PICTO_SLOTS = 3;
// The three headline SRE practices; Chaos Engineering, RTO / RPO and SLI / SLO, with Post-mortem one pick away.
export const DEFAULT_PICTOS = ['slo', 'chaos', 'rto-rpo'];

export const pictoById = (id: string) => PICTOS.find((p) => p.id === id)!;

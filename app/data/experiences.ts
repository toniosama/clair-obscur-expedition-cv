import { publicUrl } from '~/publicUrl';

import { siSap } from 'simple-icons';

import type { L, Lang } from './i18n';
import type { TechId } from './tech';

export type CompanyLogo = { src: string } | { icon: typeof siSap };

export interface Experience {
  id: string;
  title: L;
  company: string;
  logo: CompanyLogo;
  start: string;
  end?: string;
  highlights: L<string[]>;
  stack: TechId[];
  figure?: { value: string; label: L };
  freelance?: boolean;
}

const POSITIONS: Experience[] = [
  {
    id: 'capgemini',
    title: { fr: 'Ingénieur Plateforme Senior', en: 'Senior Platform Engineer' },
    company: 'Capgemini',
    logo: { src: publicUrl('ui/logos/capgemini.svg') },
    start: '2026-05',
    highlights: {
      fr: [
        'Gestion de repositories et pipelines Azure DevOps pour les intégrations et déploiements continus',
        'Gestion de modules Terraform pour provisionner et maintenir les ressources Azure',
        'Exploitation d’AKS, diagnostic des pods, services, ingress et communications réseau',
        'Administration de PostgreSQL et MySQL Flexible Server et automatisation des opérations de reprise',
        'Mise en œuvre de Private Endpoints, Private DNS Zones, VNets et règles de sécurité'
      ],
      en: [
        'Managing Azure DevOps repositories and pipelines for continuous integration and deployment',
        'Managing Terraform modules to provision and maintain Azure resources',
        'Operating AKS: diagnosing pods, services, ingress and network communications',
        'Administering PostgreSQL and MySQL Flexible Server and automating recovery operations',
        'Implementing Private Endpoints, Private DNS Zones, VNets and security rules'
      ]
    },
    stack: [
      'kubernetes',
      'azure',
      'terraform',
      'postgres',
      'aws',
      'elk',
      'aks',
      'ansible',
      'jenkins',
      'azuredevops'
    ]
  },
  {
    id: 'aleysia',
    title: { fr: 'Ingénieur SysOps', en: 'SysOps Engineer' },
    company: 'Aleysia',
    logo: { src: publicUrl('ui/logos/aleysia.svg') },
    start: '2022-11',
    end: '2023-01',
    figure: { value: '200', label: { fr: 'Clients', en: 'Customers' } },
    highlights: {
      fr: [
        'Apporter une expertise sur la philosophie DevOps à mettre en œuvre',
        'Participer à l’automatisation, au déploiement et à l’intégration des applications (CI/CD)',
        'Participer à l’optimisation continue de l’infrastructure : sécurité, performance',
        'Participer au monitoring de l’infrastructure'
      ],
      en: [
        'Providing expertise on the DevOps philosophy to put in place',
        'Contributing to application automation, deployment and integration (CI/CD)',
        'Contributing to continuous infrastructure optimisation: security, performance',
        'Contributing to infrastructure monitoring'
      ]
    },
    stack: ['jenkins', 'gitlab', 'ansible', 'postgres', 'vsphere', 'elk', 'portainer', 'vmware']
  },
  {
    id: 'veolia',
    title: { fr: 'Ingénieur SysOps', en: 'SysOps Engineer' },
    company: 'Veolia',
    logo: { src: publicUrl('ui/logos/veolia.svg') },
    start: '2025-02',
    end: '2026-05',
    figure: { value: '80%', label: { fr: 'Couverture', en: 'Coverage' } },
    highlights: {
      fr: [
        'Migration des applications et services On-prem vers le Cloud GCP',
        'Reconstruction des VM Bastion',
        'Création et gestion des templates + blueprints VMware',
        'Hardening OS : firewall, sécurisation SSH, fail2ban, sécurisation FS, VG',
        'Déploiement automatisé avec Puppet + Terraform',
        'Gestion des VM et BDD sur GCP',
        'Déploiement de l’EDR CrowdStrike sur Linux + Windows',
        'Supervision Centreon via Nagios',
        'Gestion du VPN nomade et site2site'
      ],
      en: [
        'Migrating on-prem applications and services to Google Cloud',
        'Rebuilding the bastion VMs',
        'Creating and managing VMware templates and blueprints',
        'OS hardening: firewall, SSH, fail2ban, file system and volume group security',
        'Automated deployment with Puppet and Terraform',
        'Managing VMs and databases on GCP',
        'Rolling out the CrowdStrike EDR on Linux and Windows',
        'Monitoring with Centreon through Nagios',
        'Managing remote-access and site-to-site VPNs'
      ]
    },
    stack: [
      'kubernetes',
      'terraform',
      'docker',
      'gcp',
      'crowdstrike',
      'puppet',
      'vmware',
      'linux',
      'centreon'
    ]
  },
  {
    id: 'edf-infra',
    title: { fr: 'Ingénieur SysOps', en: 'SysOps Engineer' },
    company: 'EDF',
    logo: { src: publicUrl('ui/logos/edf.svg') },
    start: '2023-01',
    end: '2025-02',
    freelance: true,
    highlights: {
      fr: [
        'Pilotage de l’équipe Infrastructures, Cloud et Cybersécurité',
        'Infogérance du parc informatique de 1700 VM Linux + Windows',
        'Approvisionnement, installation et configuration des serveurs',
        'Virtualisation et conteneurisation',
        'Participation à l’automatisation et au déploiement CI/CD',
        'Gestion du firewall et des VLAN',
        'Gestion des playbooks Ansible et des jobs Jenkins',
        'Suivi des CVE, patch de sécurité OS + middlewares',
        'Déploiement et maintenance de l’EDR',
        'Supervision et monitoring des performances',
        'Optimisation de l’infrastructure : consommation + performance'
      ],
      en: [
        'Leading the Infrastructure, Cloud and Cybersecurity team',
        'Managed services for a fleet of 1,700 Linux and Windows VMs',
        'Provisioning, installing and configuring servers',
        'Virtualisation and containerisation',
        'Contributing to automation and CI/CD deployment',
        'Managing the firewall and VLANs',
        'Managing Ansible playbooks and Jenkins jobs',
        'CVE tracking, OS and middleware security patching',
        'Deploying and maintaining the EDR',
        'Performance monitoring and supervision',
        'Infrastructure optimisation: consumption and performance'
      ]
    },
    stack: [
      'ansible',
      'jenkins',
      'docker',
      'gitlab',
      'postgres',
      'vsphere',
      'elk',
      'portainer',
      'vmware',
      'linux'
    ]
  },
  /*{
    id: 'edf-app',
    title: 'Ingénieur applicatif',
    company: 'EDF',
    logo: { src: publicUrl('ui/logos/edf.svg') },
    start: '2020-05',
    end: '2023-01',
    figure: { value: '16', label: 'React' },
    highlights: [
      'Analyse des besoins métier et planification des étapes de BUILD',
      'Suivi, réception et validation des livraisons TMA',
      'Déploiement automatisé et ordonnancement des tâches',
      'Qualification et validation des pipelines CI/CD',
      'Gestion des playbooks Ansible et orchestrer des jobs Jenkins',
      'Rédaction des scénarios de tests',
      'Participation aux recettes et accompagnement du métier',
      'Support N3 auprès des utilisateurs',
      'Accompagnement lors du déploiement de l’application',
      'Maintenance applicative et évolutive'
    ],
    stack: ['ansible', 'jenkins', 'docker', 'gitlab', 'postgres', 'vsphere', 'elk', 'portainer', 'vmware']
  },*/
  {
    id: 'nextlane',
    title: { fr: 'Backoffice N2', en: 'Level 2 Back Office Support' },
    company: 'Nextlane',
    logo: { src: publicUrl('ui/logos/nextlane.svg') },
    start: '2017-10',
    end: '2020-05',
    highlights: {
      fr: [
        'Prise en charge des demandes clients escaladées par les conseillers support front office et des demandes remontées par les partenaires internationaux',
        'Analyse et résolution des demandes, diagnostic en cas de bug',
        'Qualification des bugs, détection des urgences et des risques',
        'Rédaction de documentations, FAQ, newsletters client',
        'Alimentation de la base de connaissance de la hotline'
      ],
      en: [
        'Handling customer requests escalated by front-office support advisers and requests raised by international partners',
        'Analysing and resolving requests, diagnosing bugs',
        'Qualifying bugs, spotting urgencies and risks',
        'Writing documentation, FAQs and customer newsletters',
        'Feeding the hotline knowledge base'
      ]
    },
    stack: ['sqlserver', 'redhat', 'unix', 'oracle', 'zendesk']
  }
];

const MONTHS: L<string[]> = {
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
};
const parse = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return { y, m };
};
const label = (ym: string, lang: Lang) => `${MONTHS[lang][parse(ym).m - 1]} ${parse(ym).y}`;
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

const index = (ym: string) => parse(ym).y * 12 + parse(ym).m - 1;

export const monthsOf = (e: Experience) => Math.max(1, index(e.end ?? today) - index(e.start));

export const monthsAcross = (positions: Experience[]) => {
  const months = new Set<number>();
  for (const e of positions) {
    const start = index(e.start);
    const end = Math.max(start + 1, index(e.end ?? today));
    for (let m = start; m < end; m++) months.add(m);
  }
  return months.size;
};

export const yearsOf = (months: number) => Math.max(1, Math.round(months / 12));

const TODAY: L = { fr: 'aujourd’hui', en: 'today' };

export const periodOf = (e: Experience, lang: Lang = 'en') =>
  `${label(e.start, lang)} – ${e.end ? label(e.end, lang) : TODAY[lang]}`;

export const yearsSince = (start: string) => yearsOf(index(today) - index(start));

export const EXPERIENCES = POSITIONS;

import { publicUrl } from '~/publicUrl';

import {
  type SimpleIcon,
  siAnsible,
  siArgo,
  siDjango,
  siDocker,
  siElastic,
  siGithubactions,
  siGnubash,
  siGo,
  siGooglecloud,
  siGooglegemini,
  siGrafana,
  siGraphql,
  siHelm,
  siIstio,
  siJavascript,
  siJenkins,
  siJest,
  siKubernetes,
  siLinux,
  siMeteor,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpentelemetry,
  siPortainer,
  siPostgresql,
  siPrometheus,
  siProxmox,
  siPuppet,
  siPython,
  siReact,
  siRedhat,
  siRedux,
  siRemix,
  siRuby,
  siRust,
  siSass,
  siShopify,
  siSpring,
  siSvelte,
  siTauri,
  siTerraform,
  siTestinglibrary,
  siTrpc,
  siTypescript,
  siVault,
  siVmware,
  siZendesk
} from 'simple-icons';

import type { L } from './i18n';

export interface Tech {
  name: string;
  // Brand mark from Simple Icons (CC0), or a file for marks Simple Icons dropped (Iconify `logos`, CC0, lightened for
  // the dark slots); techs with neither show their initials.
  icon?: SimpleIcon;
  src?: string;
  // What it is used for, in a line; shown in the skill tooltips.
  desc?: L;
}

export const TECH = {
  react: { name: 'React', icon: siReact },
  typescript: { name: 'TypeScript', icon: siTypescript },
  javascript: { name: 'JavaScript', icon: siJavascript },
  graphql: { name: 'GraphQL', icon: siGraphql },
  reactnative: { name: 'React Native', icon: siReact },
  remix: { name: 'Remix', icon: siRemix },
  svelte: { name: 'Svelte', icon: siSvelte },
  nextjs: { name: 'Next.js', icon: siNextdotjs },
  node: { name: 'Node.js', icon: siNodedotjs },
  python: {
    name: 'Python',
    icon: siPython,
    desc: { fr: 'Scripts, outillage et automatisation.', en: 'Scripts, tooling and automation.' }
  },
  django: { name: 'Django', icon: siDjango },
  rust: { name: 'Rust', icon: siRust },
  sql: { name: 'SQL' },
  mysql: {
    name: 'MySQL',
    icon: siMysql,
    desc: {
      fr: 'Administration, Flexible Server et opérations de reprise.',
      en: 'Administration, Flexible Server and recovery operations.'
    }
  },
  oracle: { name: 'Oracle' },
  mongodb: { name: 'MongoDB', icon: siMongodb },
  postgres: {
    name: 'PostgreSQL',
    icon: siPostgresql,
    desc: {
      fr: 'Administration, Flexible Server et opérations de reprise automatisées.',
      en: 'Administration, Flexible Server and automated recovery operations.'
    }
  },
  redux: { name: 'Redux', icon: siRedux },
  meteor: { name: 'Meteor', icon: siMeteor },
  scss: { name: 'SCSS', icon: siSass },
  cssinjs: { name: 'CSS-in-JS' },
  jest: { name: 'Jest', icon: siJest },
  testinglibrary: { name: 'Testing Library', icon: siTestinglibrary },
  rest: { name: 'REST API' },
  trpc: { name: 'tRPC', icon: siTrpc },
  tauri: { name: 'Tauri', icon: siTauri },
  shopify: { name: 'Shopify', icon: siShopify },
  openai: { name: 'OpenAI', src: publicUrl('ui/logos/openai.svg') },
  gemini: { name: 'Gemini', icon: siGooglegemini },
  groq: { name: 'Groq' },
  web3auth: { name: 'Web3Auth' },
  go: { name: 'Go', icon: siGo },
  spring: { name: 'Java Spring', icon: siSpring },
  ruby: { name: 'Ruby', icon: siRuby },

  // --- DevOps / Cloud / Infra ---
  kubernetes: {
    name: 'Kubernetes',
    icon: siKubernetes,
    desc: {
      fr: 'Orchestration de conteneurs : déploiements, ingress, réseau et diagnostic des pods.',
      en: 'Container orchestration: deployments, ingress, networking and pod troubleshooting.'
    }
  },
  azure: {
    name: 'Azure',
    src: publicUrl('ui/logos/azure.svg'),
    desc: {
      fr: 'Cloud Microsoft : VNets, Private Endpoints, bases managées, AKS.',
      en: 'Microsoft cloud: VNets, Private Endpoints, managed databases, AKS.'
    }
  },
  terraform: {
    name: 'Terraform',
    icon: siTerraform,
    desc: {
      fr: 'Infrastructure as Code : modules réutilisables pour provisionner le cloud.',
      en: 'Infrastructure as Code: reusable modules to provision the cloud.'
    }
  },
  docker: {
    name: 'Docker',
    icon: siDocker,
    desc: {
      fr: 'Conteneurisation des applications et des environnements.',
      en: 'Containerising applications and environments.'
    }
  },
  elk: {
    name: 'ELK Stack',
    icon: siElastic,
    desc: {
      fr: 'Logs centralisés, recherche et tableaux de bord (Elasticsearch, Logstash, Kibana).',
      en: 'Centralised logs, search and dashboards (Elasticsearch, Logstash, Kibana).'
    }
  },
  cybersecurity: { name: 'Cybersécurité' },
  devops: { name: 'DevOps' },
  aks: {
    name: 'AKS',
    icon: siKubernetes,
    desc: {
      fr: 'Kubernetes managé sur Azure : exploitation, ingress, réseau privé.',
      en: 'Managed Kubernetes on Azure: operations, ingress, private networking.'
    }
  },
  cosmosdb: { name: 'Cosmos DB', src: publicUrl('ui/logos/cosmosdb.svg') },
  ansible: {
    name: 'Ansible',
    icon: siAnsible,
    desc: {
      fr: 'Automatisation de configuration : playbooks, patching et déploiements.',
      en: 'Configuration automation: playbooks, patching and deployments.'
    }
  },
  jenkins: {
    name: 'Jenkins',
    icon: siJenkins,
    desc: {
      fr: 'Pipelines CI/CD et ordonnancement de jobs.',
      en: 'CI/CD pipelines and job scheduling.'
    }
  },
  gitlab: {
    name: 'GitLab',
    src: publicUrl('ui/logos/gitlab.svg'),
    desc: { fr: 'Dépôts Git et pipelines GitLab CI.', en: 'Git repositories and GitLab CI pipelines.' }
  },
  vsphere: {
    name: 'vSphere',
    icon: siVmware,
    desc: {
      fr: 'Virtualisation d’un parc de VM Linux et Windows.',
      en: 'Virtualisation of a fleet of Linux and Windows VMs.'
    }
  },
  portainer: { name: 'Portainer', icon: siPortainer },
  vmware: {
    name: 'VMware',
    icon: siVmware,
    desc: { fr: 'Templates et blueprints de VM.', en: 'VM templates and blueprints.' }
  },
  gcp: {
    name: 'Google Cloud',
    icon: siGooglecloud,
    desc: {
      fr: 'Cloud Google : migration d’applications on-prem, VM et bases de données.',
      en: 'Google cloud: on-prem application migration, VMs and databases.'
    }
  },
  crowdstrike: {
    name: 'CrowdStrike',
    src: publicUrl('ui/logos/crowdstrike.svg'),
    desc: {
      fr: 'EDR déployé et maintenu sur Linux et Windows.',
      en: 'EDR deployed and maintained on Linux and Windows.'
    }
  },
  puppet: {
    name: 'Puppet',
    icon: siPuppet,
    desc: {
      fr: 'Déploiement automatisé et conformité des serveurs.',
      en: 'Automated deployment and server compliance.'
    }
  },
  sqlserver: { name: 'SQL Server' },
  redhat: { name: 'Red Hat', icon: siRedhat },
  unix: { name: 'Unix' },
  zendesk: { name: 'Zendesk', icon: siZendesk },

  // --- Platform engineering / GitOps / SRE ---
  aws: {
    name: 'AWS',
    src: publicUrl('ui/logos/aws.svg'),
    desc: { fr: 'Cloud Amazon : services d’infrastructure.', en: 'Amazon cloud: infrastructure services.' }
  },
  helm: {
    name: 'Helm',
    icon: siHelm,
    desc: {
      fr: 'Packaging et versionnement des applications Kubernetes (charts, values).',
      en: 'Packaging and versioning Kubernetes applications (charts, values).'
    }
  },
  argocd: {
    name: 'Argo CD',
    icon: siArgo,
    desc: {
      fr: 'GitOps : l’état du cluster est piloté et réconcilié depuis Git.',
      en: 'GitOps: the cluster state is driven and reconciled from Git.'
    }
  },
  istio: {
    name: 'Istio',
    icon: siIstio,
    desc: {
      fr: 'Service mesh : mTLS, routage du trafic, résilience et observabilité réseau.',
      en: 'Service mesh: mTLS, traffic routing, resilience and network observability.'
    }
  },
  proxmox: {
    name: 'Proxmox',
    icon: siProxmox,
    desc: {
      fr: 'Virtualisation open source (KVM, LXC) pour monter des environnements de lab.',
      en: 'Open-source virtualisation (KVM, LXC) to build lab environments.'
    }
  },
  azuredevops: {
    name: 'Azure DevOps',
    src: publicUrl('ui/logos/azure.svg'),
    desc: {
      fr: 'Repos et pipelines pour l’intégration et le déploiement continus.',
      en: 'Repos and pipelines for continuous integration and deployment.'
    }
  },
  githubactions: {
    name: 'GitHub Actions',
    icon: siGithubactions,
    desc: { fr: 'Workflows CI/CD au plus près du code.', en: 'CI/CD workflows right next to the code.' }
  },
  vault: {
    name: 'Vault',
    icon: siVault,
    desc: {
      fr: 'Gestion des secrets, certificats et identités des workloads.',
      en: 'Secrets, certificates and workload identity management.'
    }
  },
  bash: {
    name: 'Bash',
    icon: siGnubash,
    desc: { fr: 'Scripts d’automatisation et d’exploitation.', en: 'Automation and operations scripts.' }
  },
  linux: {
    name: 'Linux',
    icon: siLinux,
    desc: {
      fr: 'Administration, hardening (SSH, pare-feu, fail2ban) et patching de serveurs.',
      en: 'Administration, hardening (SSH, firewall, fail2ban) and server patching.'
    }
  },
  prometheus: {
    name: 'Prometheus',
    icon: siPrometheus,
    desc: {
      fr: 'Métriques et alerting : la base des SLI et des alertes sur SLO.',
      en: 'Metrics and alerting: the basis of SLIs and SLO-based alerts.'
    }
  },
  grafana: {
    name: 'Grafana',
    icon: siGrafana,
    desc: {
      fr: 'Tableaux de bord pour suivre SLI, SLO et budget d’erreur.',
      en: 'Dashboards to follow SLIs, SLOs and the error budget.'
    }
  },
  opentelemetry: {
    name: 'OpenTelemetry',
    icon: siOpentelemetry,
    desc: {
      fr: 'Instrumentation standard des métriques, logs et traces.',
      en: 'Standard instrumentation for metrics, logs and traces.'
    }
  },
  centreon: {
    name: 'Centreon',
    desc: {
      fr: 'Supervision de l’infrastructure (via Nagios).',
      en: 'Infrastructure monitoring (via Nagios).'
    }
  }
} satisfies Record<string, Tech>;

export type TechId = keyof typeof TECH;

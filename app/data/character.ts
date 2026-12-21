import { EXPERIENCES, monthsAcross } from './experiences';

const companyCount = new Set(EXPERIENCES.map((experience) => experience.company)).size;

// The level is the owner's age; the XP bar fills over the year until the next birthday, as XP fills towards the next
// level. The red bar is Health, as in the game (its maximum is the Health combat stat).
const BIRTH = { year: 1991, month: 3, day: 4 };

const birthday = (year: number) => new Date(year, BIRTH.month - 1, BIRTH.day);
const DAY = 24 * 60 * 60 * 1000;

const age = (now: Date) => {
  const had = now >= birthday(now.getFullYear());
  const last = birthday(now.getFullYear() - (had ? 0 : 1));
  const next = birthday(last.getFullYear() + 1);
  return {
    level: last.getFullYear() - BIRTH.year,
    days: Math.floor((now.getTime() - last.getTime()) / DAY),
    year: Math.round((next.getTime() - last.getTime()) / DAY)
  };
};

// Combat stats: Health keeps the game's name; the others are what a platform engineer counts. `hint` is shown on hover.
const HEALTH = monthsAcross(EXPERIENCES);
const { level, days, year } = age(new Date());

export const CHARACTER = {
  name: 'Leon Nguyen',
  level,
  xp: { value: days, max: year },
  health: { value: HEALTH, max: HEALTH },
  combat: [
    {
      id: 'health',
      label: { fr: 'Santé', en: 'Health' },
      value: String(HEALTH),
      hint: { fr: 'Mois d’expérience professionnelle', en: 'Months of professional experience' }
    },
    {
      id: 'companies',
      label: { fr: 'Entreprises', en: 'Companies' },
      value: String(companyCount),
      hint: { fr: 'Entreprises pour lesquelles j’ai travaillé', en: 'Companies worked for' }
    },
    {
      id: 'vms',
      label: { fr: 'VM gérées', en: 'VMs managed' },
      value: '1700',
      hint: { fr: 'VM Linux + Windows infogérées chez EDF', en: 'Linux + Windows VMs managed at EDF' }
    },
    {
      id: 'customers',
      label: { fr: 'Clients', en: 'Customers' },
      value: '200',
      hint: { fr: 'Clients accompagnés chez Aleysia', en: 'Customers supported at Aleysia' }
    },
    {
      id: 'clouds',
      label: { fr: 'Clouds', en: 'Clouds' },
      value: '3',
      hint: { fr: 'Azure, Google Cloud et AWS', en: 'Azure, Google Cloud and AWS' }
    }
  ],
  // The radar's five attributes, in its vertex order: top, then clockwise. The SRE's five: reliability leads.
  attributes: [
    { label: { fr: 'Fiabilité', en: 'Reliability' }, value: 35 },
    { label: { fr: 'Automatisation', en: 'Automation' }, value: 32 },
    { label: { fr: 'Observabilité', en: 'Observability' }, value: 28 },
    { label: { fr: 'Sécurité', en: 'Security' }, value: 22 },
    { label: { fr: 'Résilience', en: 'Resilience' }, value: 30 }
  ]
};

export const LINKEDIN_URL = 'https://www.linkedin.com/in/khac-hien-nguyen/';
// The overview's GitHub button opens this CV's own repository: visitors land on how it was made.
export const GITHUB_URL = 'https://github.com/leonnguyenk/';

import { CHARACTER } from './character';
import { DEFAULT_LANG, type L, type Lang } from './i18n';
import { UI } from './ui';

// The start screen's number. Its digits are drawn by hand (StartScreen/ExpeditionLogo), so changing it means drawing
// the new digits there too.
export const EXPEDITION = 35;
// The game prints its build number in the bottom right corner of its title screen; this one is the CV's.
export const BUILD = '35.10';

export const SITE_TITLE = `${CHARACTER.name}: Expedition ${EXPEDITION}`;

// One title and description per route; `title` is prefixed to the site title, the start screen shows it alone.
const ROLE: L = { fr: 'Platform Engineer & SRE', en: 'Platform Engineer & SRE' };
const MENU: L = { fr: 'sous forme de menu Clair Obscur', en: 'as a Clair Obscur menu' };
const of = (what: L): L => ({
  fr: `${what.fr} de ${CHARACTER.name}, ${ROLE.fr}`,
  en: `${what.en} of ${CHARACTER.name}, ${ROLE.en}`
});
const PAGES = {
  start: {
    title: null,
    description: {
      fr: `Le CV de ${CHARACTER.name}, ${ROLE.fr}, ${MENU.fr}`,
      en: `The CV of ${CHARACTER.name}, ${ROLE.en}, ${MENU.en}`
    }
  },
  overview: {
    title: { fr: 'Aperçu', en: 'Overview' },
    description: {
      fr: `Le CV de ${CHARACTER.name}, ${ROLE.fr}, ${MENU.fr}`,
      en: `The CV of ${CHARACTER.name}, ${ROLE.en}, ${MENU.en}`
    }
  },
  experience: {
    title: UI.experience,
    description: of({ fr: 'Expérience professionnelle', en: 'Work experience' })
  },
  pictos: {
    title: UI.pictos,
    description: of({ fr: 'Pratiques SRE et qualités', en: 'SRE practices and qualities' })
  },
  luminas: {
    title: UI.luminas,
    description: of({ fr: 'Pratiques SRE et qualités', en: 'SRE practices and qualities' })
  },
  skills: { title: UI.skills, description: of({ fr: 'Compétences techniques', en: 'Technical skills' }) },
  skillTree: { title: UI.skillTree, description: of({ fr: 'Parcours d’apprentissage', en: 'Learning path' }) }
} satisfies Record<string, { title: L | null; description: L }>;

export const pageMeta = (page: keyof typeof PAGES, lang: Lang = DEFAULT_LANG) => {
  const { title, description } = PAGES[page];
  return [
    { title: title ? `${title[lang]} — ${SITE_TITLE}` : SITE_TITLE },
    { name: 'description', content: description[lang] }
  ];
};

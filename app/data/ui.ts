import type { L } from './i18n';

const l = (fr: string, en: string): L => ({ fr, en });

// The interface's own words. The game's names (Pictos, Luminas) stay as they are in both languages.
export const UI = {
  startScreen: l('Écran titre', 'Start screen'),
  loading: l('Chargement', 'Loading'),
  pressAnyButton: l('Appuyez sur une touche', 'Press Any Button'),
  rotateTitle: l('Tournez votre appareil', 'Rotate Your Device'),
  rotateHint: l(
    'Ce CV est conçu comme un menu de jeu : il se lit en mode paysage.',
    'This CV is laid out like a game menu: it reads in landscape.'
  ),

  back: l('Retour', 'Back'),
  select: l('Sélectionner', 'Select'),
  equip: l('Équiper', 'Equip'),
  reset: l('Réinitialiser', 'Reset'),
  level: l('Niveau', 'Level'),
  months: l('Mois', 'Months'),
  years: l('Années', 'Years'),
  stack: l('Stack', 'Stack'),
  highlights: l('Missions', 'Highlights'),
  empty: l('Vide', 'Empty'),
  equipped: l('équipé', 'equipped'),
  today: l('aujourd’hui', 'today'),
  freelance: l('freelance', 'freelance'),
  cost: l('Coût', 'Cost'),

  experience: l('Expérience', 'Experience'),
  pictos: l('Pictos', 'Pictos'),
  skills: l('Compétences', 'Skills'),
  skillTree: l('Arbre de compétences', 'Skill Tree'),
  luminas: l('Luminas', 'Luminas'),

  alphabetical: l('Alphabétique', 'Alphabetical'),
  chronological: l('Chronologique', 'Chronological'),
  duration: l('Durée', 'Duration'),
  ascending: l('Croissant', 'Ascending'),
  descending: l('Décroissant', 'Descending'),

  combatStats: l('Stats de Combat', 'Combat Stats'),
  attributes: l('Attributs', 'Attributes'),
  editPictos: l('Modifier les Pictos', 'Edit Pictos'),
  availableLuminaPoints: l('Points de Lumina disponibles', 'Available Lumina Points'),
  skillPointsAvailable: l('Points de compétence disponibles', 'Skill Points Available'),
  luminaCategories: l('Catégories de Luminas', 'Lumina categories'),
  all: l('Toutes', 'All'),
  offensive: l('Offensives', 'Offensive'),
  defensive: l('Défensives', 'Defensive'),
  support: l('Soutien', 'Support'),

  clearSkillSlot: l('Vider l’emplacement', 'Clear Skill Slot'),
  selectSkillSlot: l('Choisir l’emplacement', 'Select Skill Slot'),
  equipSkill: l('Équiper la compétence', 'Equip Skill'),
  unequipSkill: l('Retirer la compétence', 'Unequip Skill'),
  clearPictoSlot: l('Vider l’emplacement', 'Clear Pictos Slot'),
  selectPictoSlot: l('Choisir l’emplacement', 'Select Pictos Slot'),
  equipPicto: l('Équiper le Picto', 'Equip Pictos'),
  unequipPicto: l('Retirer le Picto', 'Unequip Pictos'),
  activateLumina: l('Activer la Lumina', 'Activate Lumina'),
  deactivateLumina: l('Désactiver la Lumina', 'Deactivate Lumina'),

  skill: l('Compétence', 'Skill'),
  picto: l('Picto', 'Picto'),
  skillSlot: l('Emplacement de compétence', 'Skill slot'),
  pictoSlot: l('Emplacement de Picto', 'Pictos slot'),
  equippedSkills: l('Compétences équipées', 'Equipped skills'),
  equippedPictos: l('Pictos équipés', 'Equipped pictos'),
  locked: l('verrouillé', 'locked'),
  lockedNote: l('Verrouillé : pas encore utilisé en poste.', 'Locked: not used in a position yet.'),
  toolbox: l(
    'Dans la boîte à outils, hors des postes listés ici.',
    'In the toolbox, outside the positions listed here.'
  ),
  languageSwitch: l('Langue', 'Language'),
  notFound: l('La page demandée est introuvable.', 'The requested page could not be found.')
};

type Fn<A extends unknown[]> = (...args: A) => L;

export const usedAt: Fn<[string[]]> = (companies) => ({
  fr: `Utilisé chez ${companies.join(', ')}.`,
  en: `Used at ${companies.join(', ')}.`
});

export const itemLabel: Fn<[string, number, 'equipped' | 'active' | 'free' | null]> = (
  name,
  level,
  state
) => ({
  fr: `${name}, niveau ${level}${state === 'equipped' ? ', équipé' : ''}`,
  en: `${name}, level ${level}${state === 'equipped' ? ', equipped' : ''}`
});

export const luminaLabel: Fn<[string, number, 'free' | 'active' | null]> = (name, cost, state) => ({
  fr: `${name}, coût ${cost}${state === 'free' ? ', via un Picto équipé' : state === 'active' ? ', actif' : ''}`,
  en: `${name}, cost ${cost}${state === 'free' ? ', from an equipped picto' : state === 'active' ? ', active' : ''}`
});

export const slotLabel = (kind: L, n: number, name: string | null): L => ({
  fr: `${kind.fr} ${n} : ${name ?? 'vide'}`,
  en: `${kind.en} ${n}: ${name ?? 'empty'}`
});

export const sortLabel: Fn<[string]> = (sort) => ({
  fr: `Trier par : ${sort}. Changer le tri`,
  en: `Sort by: ${sort}. Change sort`
});

export const luminaPointsLabel: Fn<[number]> = (n) => ({
  fr: `${n} points de Lumina disponibles`,
  en: `${n} Lumina points available`
});

export const skillPointsLabel: Fn<[number]> = (years) => ({
  fr: `0 point de compétence disponible, ${years} ans d’expérience`,
  en: `0 skill points available, ${years} years of experience`
});

export const experienceLabel: Fn<[string, string, boolean]> = (title, company, equipped) => ({
  fr: `${title}, ${company}${equipped ? ', équipé' : ''}`,
  en: `${title}, ${company}${equipped ? ', equipped' : ''}`
});

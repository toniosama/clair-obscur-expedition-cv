import { describe, expect, it } from 'vitest';

import { DEFAULT_PICTOS, PICTOS } from './pictos';
import { DEFAULT_SKILLS, SKILLS, SKILL_CATEGORIES, SKILL_SLOTS, skillById, skillSummary } from './skills';
import { TREE, nodeInToolbox, nodePositions, nodeYears, treeLinks } from './skilltree';
import { TECH } from './tech';

const COLS = 6;
const ROWS = 5;

describe('the skill tree', () => {
  it('places every node in its own cell of the 6 × 5 grid', () => {
    const cells = TREE.map((n) => `${n.col},${n.row}`);
    expect(new Set(cells).size).toBe(TREE.length);
    for (const n of TREE) {
      expect(n.col).toBeGreaterThanOrEqual(0);
      expect(n.col).toBeLessThan(COLS);
      expect(n.row).toBeGreaterThanOrEqual(0);
      expect(n.row).toBeLessThan(ROWS);
    }
  });

  it('names only known technologies', () => {
    for (const n of TREE) for (const t of n.techs) expect(TECH).toHaveProperty(t);
  });

  it('counts no years for a locked node or one in the toolbox, and some for every other one', () => {
    for (const n of TREE.filter((n) => n.locked)) expect(nodeYears(n)).toBe(0);
    for (const n of TREE.filter(nodeInToolbox)) {
      expect(nodePositions(n)).toHaveLength(0);
      expect(nodeYears(n)).toBe(0);
    }
    for (const n of TREE.filter((n) => !n.locked && !nodeInToolbox(n)))
      expect(nodeYears(n)).toBeGreaterThan(0);
  });

  it('keeps the techs of the positions on the tree', () => {
    const ids = TREE.flatMap((n) => n.techs);
    for (const t of [
      'kubernetes',
      'terraform',
      'ansible',
      'docker',
      'helm',
      'argocd',
      'istio',
      'proxmox'
    ] as const)
      expect(ids).toContain(t);
  });

  it('links orthogonal neighbours only, each pair once', () => {
    const links = treeLinks();
    for (const [a, b] of links) expect(Math.abs(a.col - b.col) + Math.abs(a.row - b.row)).toBe(1);
    expect(new Set(links.map(([a, b]) => `${a.id}-${b.id}`)).size).toBe(links.length);
  });
});

describe('the skills', () => {
  it('are at level 3 unless the CV rates them higher', () => {
    expect(skillById('grafana').level).toBe(3);
    expect(skillById('helm').level).toBe(4);
    expect(skillById('kubernetes').level).toBe(5);
    for (const s of SKILLS) expect([3, 4, 5]).toContain(s.level);
  });

  it('equip the platform core by default, each once', () => {
    expect(DEFAULT_SKILLS).toHaveLength(SKILL_SLOTS);
    expect(new Set(DEFAULT_SKILLS).size).toBe(SKILL_SLOTS);
    for (const id of DEFAULT_SKILLS) expect(SKILLS.map((s) => s.id)).toContain(id);
  });

  it('list each tech once, with a category and a description in both languages', () => {
    expect(new Set(SKILLS.map((s) => s.id)).size).toBe(SKILLS.length);
    for (const s of SKILLS) {
      expect(SKILL_CATEGORIES).toHaveProperty(s.category);
      const { fr, en } = skillSummary(s);
      expect(fr && en).toBeTruthy();
    }
  });

  it('cover the platform engineer’s toolbox', () => {
    const ids = SKILLS.map((s) => s.id);
    for (const t of [
      'ansible',
      'terraform',
      'kubernetes',
      'docker',
      'proxmox',
      'istio',
      'argocd',
      'helm'
    ] as const)
      expect(ids).toContain(t);
  });
});

describe('the default loadout', () => {
  it('equips Pictos that exist, each once', () => {
    const ids = PICTOS.map((p) => p.id);
    for (const id of DEFAULT_PICTOS) expect(ids).toContain(id);
    expect(new Set(DEFAULT_PICTOS).size).toBe(DEFAULT_PICTOS.length);
  });
});

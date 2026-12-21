import { describe, expect, it } from 'vitest';

import { LANGS } from './i18n';
import { DEFAULT_PICTOS, PICTOS, PICTO_SLOTS } from './pictos';

describe('the pictos', () => {
  it('lead with the SRE practices', () => {
    const ids = PICTOS.map((p) => p.id);
    for (const id of ['slo', 'chaos', 'rto-rpo', 'postmortem']) expect(ids).toContain(id);
    expect(DEFAULT_PICTOS).toHaveLength(PICTO_SLOTS);
  });

  it('have unique ids and every text in both languages', () => {
    expect(new Set(PICTOS.map((p) => p.id)).size).toBe(PICTOS.length);
    for (const p of PICTOS)
      for (const lang of LANGS) {
        expect(p.name[lang]).toBeTruthy();
        expect(p.description[lang]).toBeTruthy();
        for (const s of p.stats) expect(s.label[lang]).toBeTruthy();
      }
  });
});

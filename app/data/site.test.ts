import { describe, expect, it } from 'vitest';

import { SITE_TITLE, pageMeta } from './site';

describe('pageMeta', () => {
  it('prefixes the page to the site title', () => {
    expect(pageMeta('skills', 'en')[0]).toEqual({ title: `Skills — ${SITE_TITLE}` });
  });

  it('writes the title in French too', () => {
    expect(pageMeta('skills', 'fr')[0]).toEqual({ title: `Compétences — ${SITE_TITLE}` });
    expect(pageMeta('skills', 'en')[0]).toEqual({ title: `Skills — ${SITE_TITLE}` });
  });

  it('shows the site title alone on the start screen', () => {
    expect(pageMeta('start', 'en')[0]).toEqual({ title: SITE_TITLE });
  });

  it('describes every page', () => {
    for (const page of [
      'start',
      'overview',
      'experience',
      'pictos',
      'luminas',
      'skills',
      'skillTree'
    ] as const) {
      for (const lang of ['fr', 'en'] as const) {
        const [, description] = pageMeta(page, lang);
        expect(description.name).toBe('description');
        expect(description.content).toContain('Leon Nguyen');
      }
    }
  });
});

import { describe, expect, it } from 'vitest';
import en from '@/content/seo/en.json';
import fr from '@/content/seo/fr.json';
import { pageRoutes } from '@/config/routes.config';
import { createMetadata } from '@/lib/seo/metadata';
import { createMetadata as englishMetadata } from '@/en/lib/seo/metadata';
import { organization } from '@/lib/seo/organization';

const length = (text: unknown) => [...String(text)].length;

describe('texts for search results', () => {
  it.each([
    ['fr', fr],
    ['en', en],
  ])('are unique, concern existing pages and fit: %s', (_, texts) => {
    const paths = new Set<string>(pageRoutes.map(({ path }) => path));
    const descriptions = new Set<string>();
    for (const [path, text] of Object.entries(
      texts as Record<string, { title?: string; description?: string }>,
    )) {
      expect(paths.has(path), path).toBe(true);
      if (text.title) expect(length(text.title), path).toBeLessThanOrEqual(60);
      if (!text.description) continue;
      expect(length(text.description), path).toBeGreaterThanOrEqual(110);
      expect(length(text.description), path).toBeLessThanOrEqual(160);
      expect(descriptions.has(text.description), path).toBe(false);
      descriptions.add(text.description);
    }
  });
  it('replace the texts of the page, in its language', () => {
    const page = { title: 'Titre', description: 'Courte.' };
    expect(
      createMetadata({ ...page, path: '/certifications/iso-9001' }).description,
    ).toBe(fr['/certifications/iso-9001'].description);
    expect(
      englishMetadata({ ...page, path: '/en/certifications/iso-9001' })
        .description,
    ).toBe(en['/certifications/iso-9001'].description);
  });
  it('drop the site name when the title would be cut', () => {
    const title = 'Validation et vérification des méthodes au Maroc';
    expect(createMetadata({ title }).title).toBe(title);
  });
  it('describe the firm with its published address only', () => {
    expect(organization.address).toEqual({
      '@type': 'PostalAddress',
      streetAddress: '123 Mohamed Smiha',
      addressLocality: 'Casablanca',
      addressCountry: 'MA',
    });
  });
});

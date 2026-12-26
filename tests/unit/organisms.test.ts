import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { organismLogos } from '@/content/organism-logos';
import { organismFamilies, organisms } from '@/content/organisms';

describe('directory of control bodies', () => {
  it('only lists entries that have a logo file, except ISO', () => {
    for (const { id, name, acronym } of organisms) {
      // ISO does not let other companies use its logo: its name is shown.
      if (acronym === 'ISO') continue;
      const logo = organismLogos[id];
      expect(logo, name).toBeDefined();
      expect(existsSync(`public${logo!.src}`), name).toBe(true);
    }
  });
  it('has at least one entry in each family', () => {
    for (const { id } of organismFamilies)
      expect(
        organisms.some((item) => item.family === id),
        id,
      ).toBe(true);
  });
});

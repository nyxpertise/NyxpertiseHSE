import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('home partner band replaces ISO badges with accessible partner links', async ({
  page,
}, testInfo) => {
  await page.goto('/');
  const band = page.getByRole('region', {
    name: 'Nos partenariats internationaux',
    exact: true,
  });
  await band.scrollIntoViewIfNeeded();
  await expect(band.getByRole('link')).toHaveCount(3);
  await expect(
    band.getByRole('link', { name: 'Découvrir nos partenaires' }),
  ).toHaveAttribute('href', '/nos-partenaires');
  await expect(
    band.getByRole('link', { name: /LL-C Certification/ }),
  ).toHaveAttribute('href', '/certifications/ll-c-certification');
  await expect(band.getByRole('link', { name: /WORLDLEX/ })).toHaveAttribute(
    'href',
    '/solutions/worldlex',
  );
  await expect(page.locator('.standards-strip')).toHaveCount(0);
  for (const image of await band.getByRole('img').all()) {
    await expect
      .poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBeGreaterThan(0);
  }
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    for (const link of await band.getByRole('link').all()) {
      const box = await link.boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(width);
    }
  }
  expect(
    (
      await new AxeBuilder({ page })
        .include('section[aria-labelledby="home-partners-title"]')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
  await band.screenshot({ path: testInfo.outputPath('partners-strip.png') });
});

test('client logos move to the left', async ({ page }) => {
  await page.goto('/');
  const band = page.getByRole('region', {
    name: 'Ils nous ont fait confiance',
  });
  await band.scrollIntoViewIfNeeded();
  await expect(band.getByRole('img', { name: 'Renault Group' })).toHaveCount(1);
  const track = band.locator('[data-row="0"] > div');
  const x = () =>
    track.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
  const start = await x();
  await expect.poll(x).toBeLessThan(start);
  expect(
    (
      await new AxeBuilder({ page })
        .include('section[aria-label="Ils nous ont fait confiance"]')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
});

import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { certifications } from '@/content/certifications';

const regionName = 'Certifications ISO';

test('nine certification cards preserve their order, badges and published destinations', async ({
  page,
  request,
}, testInfo) => {
  test.setTimeout(120_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const section = page.getByRole('region', { name: regionName, exact: true });
  await section.scrollIntoViewIfNeeded();
  const cards = section.getByRole('list').getByRole('link');
  await expect(cards).toHaveCount(9);
  for (const [index, certification] of certifications.entries()) {
    const card = cards.nth(index);
    await expect(card).toHaveAccessibleName(
      `${certification.code} — ${certification.title}`,
    );
    await expect(card).toHaveAttribute(
      'href',
      `/certifications/${certification.slug}`,
    );
    const image = card.locator('img');
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBeGreaterThan(0);
    expect(await image.getAttribute('alt')).toBe('');
    expect(await image.getAttribute('src')).toContain(
      encodeURIComponent('/images/certifications/'),
    );
    if (testInfo.project.name === 'chromium') {
      expect(
        (await request.get(`/certifications/${certification.slug}`)).status(),
      ).toBe(200);
    }
  }
  await expect(section).toContainText(
    'NYXPERTISE HSE vous accompagne. La certification relève de LL-C Certification, organisme distinct.',
  );
  await expect(section.getByRole('button')).toHaveCount(0);
  await section.scrollIntoViewIfNeeded();
  expect(
    (
      await new AxeBuilder({ page })
        .include('section:has(h2[aria-label="Certifications ISO"])')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
});

test('orbit fits desktop, tablet and mobile without overlapping cards or clipping labels', async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== 'chromium',
    'Les largeurs sont testées explicitement.',
  );
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const section = page.getByRole('region', { name: regionName, exact: true });
  const cards = section.getByRole('list').getByRole('link');
  for (const width of [320, 375, 768, 1024, 1100, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `${width}px page overflow`,
    ).toBe(true);
    const geometry = await cards.evaluateAll((elements) =>
      elements.map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          x: rect.x,
          right: rect.right,
          y: rect.y,
          bottom: rect.bottom,
          overflow:
            el.scrollHeight > el.clientHeight + 1 ||
            el.scrollWidth > el.clientWidth + 1,
        };
      }),
    );
    for (const [index, box] of geometry.entries()) {
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(width);
      expect(box.overflow, `${width}px card ${index}`).toBe(false);
      for (const other of geometry.slice(index + 1)) {
        const overlapX =
          Math.min(box.right, other.right) - Math.max(box.x, other.x);
        const overlapY =
          Math.min(box.bottom, other.bottom) - Math.max(box.y, other.y);
        expect(
          overlapX > 1 && overlapY > 1,
          `${width}px overlapping cards`,
        ).toBe(false);
      }
    }
    if (width >= 1100) {
      // The first card is at twelve o'clock; the next four are clockwise to its right.
      const center = width / 2;
      const first = geometry[0];
      if (!first) throw new Error('Aucune carte de certification');
      expect(Math.abs((first.x + first.right) / 2 - center)).toBeLessThan(1);
      for (const box of geometry.slice(1, 5))
        expect(box.x).toBeGreaterThan(first.x);
      expect(first.y).toBeLessThan(
        Math.min(...geometry.slice(1).map((box) => box.y)),
      );
    }
  }
});

test('arcs animate independently and pause with focus and reduced motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const section = page.getByRole('region', { name: regionName, exact: true });
  await expect(section).toHaveAttribute('data-reveal', /ready|entered/);
  await page.evaluate(() => document.fonts.ready);
  await section.evaluate((el) =>
    el.scrollIntoView({ block: 'center', behavior: 'instant' }),
  );
  await expect(section).toHaveAttribute('data-reveal', 'entered');
  const arcs = section.locator('[class*="arcs"]');
  const transform = () => arcs.evaluate((el) => getComputedStyle(el).transform);
  const state = () =>
    arcs.evaluate((el) => getComputedStyle(el).animationPlayState);
  await page.evaluate(() => (document.activeElement as HTMLElement)?.blur());
  const start = await transform();
  await expect.poll(transform).not.toBe(start);
  const cards = section.getByRole('list').getByRole('link');
  await cards.first().focus();
  await expect.poll(state).toBe('paused');
  const stopped = await transform();
  await page.waitForTimeout(250);
  expect(await transform()).toBe(stopped);
  for (let index = 1; index < certifications.length; index++) {
    await page.keyboard.press('Tab');
    await expect(cards.nth(index)).toBeFocused();
  }
  await expect(section.getByRole('button')).toHaveCount(0);
  await page.evaluate(() => (document.activeElement as HTMLElement)?.blur());
  await expect.poll(state).toBe('running');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect
    .poll(() => arcs.evaluate((el) => getComputedStyle(el).animationName))
    .toBe('none');
  await expect(cards.first()).toBeVisible();
});

test('all nine links stay available without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  try {
    await page.goto('/');
    const section = page.getByRole('region', { name: regionName, exact: true });
    await expect(section.getByRole('list').getByRole('link')).toHaveCount(9);
    await expect(
      section.getByRole('list').getByRole('link').last(),
    ).toBeVisible();
    await expect(section).not.toHaveAttribute('data-reveal', 'ready');
  } finally {
    await context.close();
  }
});

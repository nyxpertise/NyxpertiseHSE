import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('renders an accessible static page and SEO metadata', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  expect(response?.headers()['x-content-type-options']).toBe('nosniff');
  expect(response?.headers()['x-frame-options']).toBe('DENY');
  expect(response?.headers()['content-security-policy']).toContain(
    "frame-ancestors 'none'",
  );
  expect(response?.headers()['x-powered-by']).toBeUndefined();
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Prêts pour vos certifications ISO.',
  );
  await expect(page).toHaveTitle(/NYXPERTISE HSE/);
  const canonical = await page
    .locator('link[rel="canonical"]')
    .getAttribute('href');
  expect(new URL(canonical ?? '').href).toBe(
    new URL(process.env.SITE_URL ?? 'http://localhost:3000').href,
  );
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
    'content',
    'website',
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    'content',
    'summary_large_image',
  );
  expect(
    await page
      .locator('script[type="application/ld+json"]')
      .first()
      .textContent(),
  ).toContain('https://schema.org');
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Aller au contenu principal' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  const accessibility = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(accessibility.violations).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test('serves metadata endpoints and a semantic 404', async ({
  request,
  page,
}) => {
  const robots = await request.get('/robots.txt');
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain('User-Agent: *');
  for (const path of ['/', '/en']) {
    const markdown = await request.get(path, {
      headers: { accept: 'text/markdown' },
    });
    expect(markdown.headers()['content-type']).toContain('text/markdown');
    expect(markdown.headers()['cache-control']).toContain('no-store');
    expect(await markdown.text()).toMatch(/^# NYXPERTISE HSE\n/);
    const html = await request.get(path, { headers: { accept: 'text/html' } });
    expect(html.headers()['content-type']).toContain('text/html');
  }
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain('<urlset');
  const response = await page.goto('/missing-page');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Un détour imprévu.',
  );
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
    'content',
    /noindex/,
  );
});

test('gives its tools to the assistant of the browser', async ({ page }) => {
  await page.addInitScript(() => {
    const names: string[] = [];
    Object.assign(window, { toolNames: names });
    Object.defineProperty(document, 'modelContext', {
      value: {
        registerTool: (tool: { name: string }) => void names.push(tool.name),
      },
    });
  });
  for (const path of ['/', '/en']) {
    await page.goto(path);
    await expect
      .poll(() =>
        page.evaluate(
          () => (window as unknown as { toolNames: string[] }).toolNames,
        ),
      )
      .toEqual(['search_pages', 'get_contact']);
  }
});

import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { pageRoutes } from '@/config/routes.config';
import { englishPath } from '@/i18n/paths';

test('switches language on the same page, both ways', async ({ page }) => {
  await page.goto('/secteurs/agroalimentaire');
  await page.getByRole('link', { name: 'EN — English' }).click();
  await expect(page).toHaveURL('/en/secteurs/agroalimentaire');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.getByRole('link', { name: 'FR — Français' }).click();
  await expect(page).toHaveURL('/secteurs/agroalimentaire');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
});

test('the English home page fits every width with an accessible switch', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Ready for your ISO certifications.',
  );
  for (const width of [320, 390, 820, 1024, 1200, 1366]) {
    await page.setViewportSize({ width, height: 850 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      ),
    ).toBeLessThanOrEqual(0);
  }
  const { violations } = await new AxeBuilder({ page })
    .include('[aria-label="Choose the language"]')
    .analyze();
  expect(violations.map(({ id }) => id)).toEqual([]);
});

test('every page exists in English and links only to English pages', async ({
  request,
}) => {
  test.setTimeout(240_000);
  const known = new Set<string>(
    pageRoutes.map(({ path }) => englishPath(path)),
  );
  const titles = new Set<string>();
  for (const { path } of pageRoutes) {
    const address = englishPath(path);
    const response = await request.get(address);
    expect(response.status(), address).toBe(200);
    const html = await response.text();
    expect(html, address).toContain('<html lang="en"');
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
    expect(new URL(canonical!).pathname, address).toBe(address);
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1] ?? '';
    expect(titles.has(title), `Duplicate title: ${address}`).toBe(false);
    titles.add(title);
    for (const match of html.matchAll(/<a\s[^>]*href="(\/[^"?#]*)[^"]*"/g))
      if (match[1] !== path)
        expect(known.has(match[1]!), `${address} → ${match[1]}`).toBe(true);
  }
});

test('unknown addresses answer 404 in their language', async ({ page }) => {
  for (const [path, title] of [
    ['/en/unknown', 'An unexpected detour.'],
    ['/en/services/unknown', 'An unexpected detour.'],
    ['/inconnu', 'Un détour imprévu.'],
    ['/services/inconnu', 'Un détour imprévu.'],
  ] as const) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
  }
});

test('the English contact form sends and confirms in English', async ({
  page,
}) => {
  let sent: Record<string, unknown> = {};
  await page.route('**/api/contact', async (route) => {
    if (route.request().method() === 'POST')
      sent = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto('/en/contact');
  await page.getByLabel(/Full name/).fill('Jane Smith');
  await page.getByLabel(/^Company/).fill('Example Ltd');
  await page.getByLabel(/Work e-mail/).fill('jane@example.com');
  await page.getByLabel(/Your project/).fill('Training for our quality team.');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Send my message' }).click();
  await expect(page.getByText('Thank you for your message.')).toBeVisible();
  expect(sent.page).toBe('/en/contact');
});

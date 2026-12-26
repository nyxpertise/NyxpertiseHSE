import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { publicRoutes } from '@/config/seo.config';

test('content page layouts stay accessible and fit the viewport', async ({
  page,
}) => {
  test.setTimeout(90_000);
  for (const path of [
    '/a-propos',
    '/services/formation-professionnelle',
    '/certifications/iso-9001',
    '/solutions/leganyx',
    '/ressources',
  ]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations, path).toEqual([]);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      path,
    ).toBe(true);
  }
});

test('all registered public routes are available', async ({ request }) => {
  test.setTimeout(90_000);
  for (const path of publicRoutes) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
  }
});
test('opens service and certification pages with their own metadata', async ({
  page,
}) => {
  await page.goto('/services/conseil-accompagnement-iso');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Conseil & accompagnement ISO',
  );
  await page
    .getByRole('link', { name: /Diagnostic initial & analyse des écarts/ })
    .click();
  await expect(page).toHaveURL(/diagnostic-initial$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Diagnostic initial & analyse des écarts au Maroc',
  );
  await page.goto('/certifications/iso-9001');
  await expect(page).toHaveTitle(/ISO 9001/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /\/certifications\/iso-9001$/,
  );
});
test('filters sectors and opens a sector', async ({ page }) => {
  await page.goto('/secteurs');
  await page.getByRole('button', { name: 'Construction', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('1 secteur d’intervention');
  await page.getByRole('link', { name: /BTP & construction/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'BTP & construction',
  );
});
test('contact form handles delivery errors without a false success', async ({
  page,
}) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: '{"ok":false}',
    }),
  );
  await page.goto('/contact');
  await page.getByLabel('Nom et prénom').fill('Test Person');
  await page.getByLabel('Entreprise', { exact: false }).fill('Test Company');
  await page.getByLabel('E-mail professionnel').fill('test@example.com');
  await page
    .getByLabel('Votre projet', { exact: false })
    .fill('Nous souhaitons préparer un audit interne de notre organisation.');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Envoyer mon message' }).click();
  const form = page.getByRole('form', { name: 'Formulaire de contact' });
  await expect(form.getByRole('alert')).toContainText(
    'momentanément indisponible',
  );
  await expect(
    page.getByRole('button', { name: 'Envoyer mon message' }),
  ).toBeEnabled();
  await page.unroute('**/api/contact');
  await page.route('**/api/contact', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: '{"ok":true}',
    }),
  );
  await form.getByRole('button', { name: 'Envoyer mon message' }).click();
  await expect(form.getByRole('status')).toContainText('bien été transmise');
  await expect(form.getByLabel('Nom et prénom')).toHaveValue('');
  // Normalize the viewport after submitting: the sticky header can otherwise
  // partially cover links during axe's touch-target geometry checks.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
});
test('mobile menu, FAQ and contact links work', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) {
    await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
    await expect(
      page.getByRole('navigation', { name: 'Navigation mobile' }),
    ).toBeVisible();
    await page
      .getByRole('navigation', { name: 'Navigation mobile' })
      .locator('summary')
      .filter({ hasText: /^Le cabinet/ })
      .click();
    await page
      .getByRole('navigation', { name: 'Navigation mobile' })
      .getByRole('link', { name: 'Voir le cabinet' })
      .click();
    await expect(page).toHaveURL(/\/a-propos$/);
    await expect(
      page.getByRole('button', { name: 'Ouvrir le menu' }),
    ).toHaveAttribute('aria-expanded', 'false');
    await page.goto('/');
  }
  await page
    .getByText('Proposez-vous des formations sur mesure ?', { exact: true })
    .click();
  await expect(
    page.getByText('Oui. Les formations peuvent', { exact: false }),
  ).toBeVisible();
  await expect(
    page
      .locator('footer')
      .getByRole('link', { name: 'M.hassani@nyxpertise.com' }),
  ).toHaveAttribute('href', 'mailto:M.hassani@nyxpertise.com');
});

import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { services } from '@/content/services';

const journeys = [
  {
    parent: 'conseil-accompagnement-iso',
    offering: 'iso-9001',
    cta: 'Demander un devis',
  },
  {
    parent: 'expertise-laboratoires',
    offering: 'accreditation-semac',
    cta: 'Demander un devis',
  },
  {
    parent: 'formation-professionnelle',
    offering: 'risques-professionnels',
    cta: 'Demander le programme',
  },
];
for (const journey of journeys)
  test(`find and request ${journey.parent}/${journey.offering}`, async ({
    page,
    isMobile,
  }) => {
    let payload: Record<string, unknown> = {};
    let attempts = 0;
    await page.route('**/api/devis', async (route) => {
      if (route.request().method() !== 'POST') return route.fallback();
      payload = route.request().postDataJSON();
      attempts++;
      await route.fulfill({
        status: attempts === 1 ? 503 : 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: attempts > 1 }),
      });
    });
    await page.goto('/');
    if (isMobile)
      await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
    const nav = page.getByRole('navigation', {
      name: isMobile ? 'Navigation mobile' : 'Navigation principale',
      exact: true,
    });
    await nav
      .locator('summary')
      .filter({ hasText: /^Nos expertises/ })
      .click();
    if (isMobile)
      await nav
        .locator('summary')
        .filter({
          hasText: new RegExp(
            `^${services.find((service) => service.slug === journey.parent)!.shortTitle}$`,
          ),
        })
        .click();
    await nav.locator(`a[href="/services/${journey.parent}"]`).click();
    await expect(page).toHaveURL(new RegExp(`/services/${journey.parent}$`));
    await page
      .locator(`main a[href="/services/${journey.parent}/${journey.offering}"]`)
      .first()
      .click();
    await expect(page).toHaveURL(
      new RegExp(`/services/${journey.parent}/${journey.offering}$`),
    );
    await page
      .getByRole('link', { name: journey.cta, exact: true })
      .first()
      .click();
    const form = page.getByRole('form', {
      name: 'Demande de devis',
      exact: true,
    });
    await form.getByLabel('Nom et prénom').fill('Responsable Test');
    await form
      .getByLabel('Entreprise', { exact: false })
      .fill('Entreprise Test Maroc');
    await form.getByLabel('E-mail professionnel').fill('test@example.com');
    await form
      .getByLabel('Votre projet', { exact: false })
      .fill(
        'Nous souhaitons préciser le périmètre, les modalités et le programme de votre accompagnement.',
      );
    await form.getByRole('checkbox').check();
    const submit = form.getByRole('button', {
      name: 'Envoyer ma demande de devis',
    });
    await submit.click();
    await expect(form.getByRole('alert')).toContainText(
      'momentanément indisponible',
    );
    await expect(form.getByLabel('Nom et prénom')).toHaveValue(
      'Responsable Test',
    );
    expect(payload.source).toBe(
      `/services/${journey.parent}/${journey.offering}`,
    );
    expect(payload.requestType).toBe(
      journey.parent === 'formation-professionnelle'
        ? 'programme-formation'
        : 'devis',
    );
    await submit.click();
    await expect(form.getByRole('status')).toContainText('bien été transmise');
    await expect(form.getByRole('status')).toBeFocused();
  });

test('discover LEGANYX and request a demonstration', async ({
  page,
  isMobile,
}) => {
  let payload: Record<string, unknown> = {};
  await page.route('**/api/demande-demo', async (route) => {
    if (route.request().method() !== 'POST') return route.fallback();
    payload = route.request().postDataJSON();
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: '{"ok":true}',
    });
  });
  await page.goto('/');
  if (isMobile)
    await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
  const nav = page.getByRole('navigation', {
    name: isMobile ? 'Navigation mobile' : 'Navigation principale',
    exact: true,
  });
  await nav
    .locator('summary')
    .filter({ hasText: /^Solutions/ })
    .click();
  await nav.getByRole('link', { name: 'LEGANYX', exact: true }).click();
  await page
    .locator('main a[href="/solutions/leganyx/demande-demo"]')
    .first()
    .click();
  const form = page.getByRole('form', {
    name: 'Demande de démonstration',
    exact: true,
  });
  await form.getByLabel('Nom et prénom').fill('Responsable Test');
  await form.getByLabel('Entreprise', { exact: false }).fill('Entreprise Test');
  await form.getByLabel('E-mail professionnel').fill('test@example.com');
  await form
    .getByLabel('Besoin principal')
    .selectOption({ label: 'Suivi des obligations' });
  await form
    .getByLabel('Votre projet', { exact: false })
    .fill(
      'Nous souhaitons organiser une démonstration du suivi des obligations de nos sites.',
    );
  await form.getByRole('checkbox').check();
  await form
    .getByRole('button', { name: 'Envoyer ma demande de démonstration' })
    .click();
  await expect(form.getByRole('status')).toContainText('bien été transmise');
  expect(payload.need).toBe('Suivi des obligations');
  expect(payload.service).toBe('LEGANYX');
});

test('inline errors guide focus and remain accessible with reduced motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/contact');
  const form = page.getByRole('form', { name: 'Formulaire de contact' });
  await form.getByRole('button', { name: 'Envoyer mon message' }).click();
  const name = form.getByLabel('Nom et prénom');
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(form.locator('.form-error')).toHaveCount(5);
  await name.fill('Responsable Test');
  await expect(name).not.toHaveAttribute('aria-invalid', 'true');
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
});

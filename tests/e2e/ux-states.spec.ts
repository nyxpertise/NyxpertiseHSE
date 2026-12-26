import { test, expect } from '@playwright/test';

test('phone errors, loading, delivery feedback and footer keyboard navigation', async ({
  page,
}, testInfo) => {
  let release: () => void = () => {};
  let attempts = 0;
  await page.route('**/api/contact', async (route) => {
    if (route.request().method() !== 'POST') return route.fallback();
    attempts++;
    if (attempts === 1)
      await new Promise<void>((resolve) => (release = resolve));
    await route.fulfill({
      status: attempts === 1 ? 503 : 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: attempts > 1 }),
    });
  });
  await page.goto('/contact');
  const form = page.getByRole('form', { name: 'Formulaire de contact' });
  await form.getByLabel('Nom et prénom').fill('Responsable Test');
  await form.getByLabel('Entreprise', { exact: false }).fill('Entreprise Test');
  await form.getByLabel('E-mail professionnel').fill('test@example.com');
  await form
    .getByLabel('Votre projet', { exact: false })
    .fill(
      'Nous souhaitons examiner les besoins de notre entreprise et préparer une démarche adaptée.',
    );
  await form.getByRole('checkbox').check();
  const phone = form.getByLabel('Téléphone');
  await phone.fill('123');
  await form.getByRole('button', { name: 'Envoyer mon message' }).click();
  await expect(phone).toBeFocused();
  await expect(phone).toHaveAttribute('aria-invalid', 'true');
  await expect(
    form.getByText('Indiquez un numéro comportant 7 à 15 chiffres.'),
  ).toBeVisible();
  await phone.fill('+212600000000');
  await form.getByRole('button', { name: 'Envoyer mon message' }).click();
  await expect(
    form.getByRole('button', { name: 'Envoi en cours…' }),
  ).toBeDisabled();
  await expect(form).toHaveAttribute('aria-busy', 'true');
  await form.screenshot({ path: testInfo.outputPath('form-loading.png') });
  release();
  await expect(form.getByRole('alert')).toContainText(
    'momentanément indisponible',
  );
  await expect(form.getByRole('alert')).toBeFocused();
  await form.getByRole('button', { name: 'Envoyer mon message' }).click();
  await expect(form.getByRole('status')).toBeFocused();
  const footerLink = page
    .locator('footer')
    .getByRole('link', { name: 'Guides pratiques', exact: true });
  await footerLink.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/ressources\/guides$/);
});

test('image-free templates, uncropped archive photograph and zoom reflow', async ({
  page,
  browser,
}, testInfo) => {
  await page.goto('/services/expertise-laboratoires');
  await expect(page.locator('.page-hero-visual')).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'laboratoires',
  );
  await page.goto('/secteurs/activites-portuaires');
  const photo = page.locator('.training-photo img');
  await photo.scrollIntoViewIfNeeded();
  await expect
    .poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  const bounds = await photo.boundingBox();
  expect(bounds!.width / bounds!.height).toBeCloseTo(1400 / 933, 1);
  await page
    .locator('.training-photo')
    .screenshot({ path: testInfo.outputPath('archive-photo.png') });
  const context = await browser.newContext({
    viewport: { width: 720, height: 800 },
    deviceScaleFactor: 2,
  });
  const zoomed = await context.newPage();
  await zoomed.goto('http://127.0.0.1:3100/certifications/iso-13485');
  expect(
    await zoomed.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await expect(zoomed.getByRole('heading', { level: 1 })).toBeVisible();
  await context.close();
  await page.goto('/absente');
  await page.getByRole('link', { name: 'Explorer les services' }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/services$/);
});

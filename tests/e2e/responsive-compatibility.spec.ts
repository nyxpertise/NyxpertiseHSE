import { test, expect } from '@playwright/test';

const templates = [
  '/',
  '/a-propos',
  '/services',
  '/services/expertise-laboratoires',
  '/services/conseil-accompagnement-iso/diagnostic-initial',
  '/certifications',
  '/certifications/iso-9001',
  '/certifications/ll-c-certification',
  '/secteurs',
  '/secteurs/activites-portuaires',
  '/solutions/leganyx',
  '/solutions/worldlex',
  '/solutions/worldlexnet',
  '/ressources/faq',
  '/contact',
  '/demande-devis',
  '/plan-du-site',
];

for (const path of templates) {
  test(`template ${path} reflows without overflow or clipped headings`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'The width matrix runs once per rendering engine.');
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        `${path} at ${width}px`,
      ).toBe(true);
      const clipped = await page
        .locator('main h1, main h2, main h3')
        .evaluateAll((elements) =>
          elements
            .filter((el) => {
              const box = el.getBoundingClientRect();
              const style = getComputedStyle(el);
              return (
                box.width > 0 &&
                box.height > 0 &&
                style.visibility !== 'hidden' &&
                +style.opacity > 0 &&
                !el.closest('[aria-hidden="true"]') &&
                el.scrollWidth > el.clientWidth + 2
              );
            })
            .map((el) => el.textContent),
        );
      expect(clipped, `${path} at ${width}px`).toEqual([]);
    }
  });
}

test('mobile menus fit short and landscape screens and open a certification', async ({
  page,
  isMobile,
}) => {
  await page.goto('/');
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 390, height: 844 },
    { width: 844, height: 390 },
  ]) {
    await page.setViewportSize(viewport);
    const toggle = page.getByRole('button', {
      name: 'Ouvrir le menu',
      exact: true,
    });
    if (isMobile) await toggle.tap();
    else await toggle.click();
    const nav = page.getByRole('navigation', {
      name: 'Navigation mobile',
      exact: true,
    });
    await expect(nav).toBeVisible();
    const box = await nav.boundingBox();
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height + 1);
    // Safari does not focus buttons on pointer activation. Start the keyboard
    // dismissal check from an actual navigation link in every engine.
    await nav.getByRole('link', { name: 'Accueil', exact: true }).focus();
    await page.keyboard.press('Escape');
    await expect(toggle).toBeFocused();
    await expect(nav).toBeHidden();
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const toggle = page.getByRole('button', {
    name: 'Ouvrir le menu',
    exact: true,
  });
  if (isMobile) await toggle.tap();
  else await toggle.click();
  const nav = page.getByRole('navigation', {
    name: 'Navigation mobile',
    exact: true,
  });
  await nav
    .locator('summary')
    .filter({ hasText: /^Certifications/ })
    .click();
  await nav.getByRole('link', { name: /^ISO 9001/ }).click();
  await expect(page).toHaveURL(/\/certifications\/iso-9001$/);
  await expect(
    page.getByRole('button', { name: 'Ouvrir le menu', exact: true }),
  ).toHaveAttribute('aria-expanded', 'false');
});

test('hero form preserves page position, validation and delivery across engines', async ({
  page,
}) => {
  await page.setViewportSize({
    width: page.viewportSize()!.width,
    height: 1100,
  });
  await page.route('**/api/devis', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: '{"ok":true}',
    }),
  );
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const card = page.locator('#demande-express');
  const form = card.getByRole('form');
  await card.evaluate((el) =>
    window.scrollTo({
      top: Math.max(0, el.getBoundingClientRect().top + scrollY - 120),
      behavior: 'instant',
    }),
  );
  const initial = await page.evaluate(() => scrollY);
  const samePosition = async () => {
    await page.waitForTimeout(120);
    expect(
      Math.abs((await page.evaluate(() => scrollY)) - initial),
    ).toBeLessThanOrEqual(1);
  };
  await form
    .getByRole('button', { name: 'Lean Management', exact: true })
    .click();
  await expect(
    form.getByRole('heading', {
      name: 'Quels sont vos besoins en Lean Management ?',
    }),
  ).toBeFocused();
  await samePosition();
  await form.getByRole('button', { name: 'Continuer' }).click();
  await expect(form.getByLabel('Prestation recherchée')).toBeFocused();
  await samePosition();
  await form.getByLabel('Prestation recherchée').selectOption({ index: 1 });
  await form.getByLabel('Votre secteur d’activité').selectOption({ index: 1 });
  await form
    .getByLabel('Vos enjeux d’organisation et de performance')
    .fill(
      'Améliorer les processus de notre organisation et accompagner nos équipes.',
    );
  await form.getByRole('button', { name: 'Continuer' }).click();
  await expect(form.getByLabel('Nom et prénom')).toBeVisible();
  await samePosition();
  await form.getByLabel('Nom et prénom').fill('Test Person');
  await form.getByLabel('Entreprise', { exact: false }).fill('Test Company');
  await form.getByLabel('E-mail professionnel').fill('test@example.com');
  await form.getByRole('checkbox').check();
  await form.getByRole('button', { name: 'Envoyer ma demande' }).click();
  await expect(card.getByRole('status')).toContainText('bien été transmise');
  await expect(
    card.getByRole('heading', { name: 'Votre demande est transmise.' }),
  ).toBeFocused();
  await samePosition();
});

test('certification cards keep accessible image links and long reviews remain closable', async ({
  page,
  isMobile,
}) => {
  await page.goto('/certifications');
  const cards = page
    .locator('#standards-title')
    .locator('xpath=ancestor::section')
    .locator('li a');
  await expect(cards).toHaveCount(9);
  await expect(cards.locator('strong, svg')).toHaveCount(0);
  await expect(cards.first()).toHaveAccessibleName(
    'ISO 9001 Management de la qualité',
  );
  await expect(cards.first().getByRole('img')).toHaveAttribute(
    'alt',
    'ISO 9001',
  );
  await page.setViewportSize({ width: 390, height: 500 });
  await page.goto('/');
  const read = page
    .locator('#avis')
    .getByRole('button', { name: 'Lire l’avis de Hanan', exact: true });
  await read.click();
  const dialog = page.getByRole('dialog', { name: 'Hanan', exact: true });
  await expect(dialog).toBeVisible();
  await dialog.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  const box = await dialog.boundingBox();
  const close = dialog.getByRole('button', { name: 'Fermer l’avis' });
  const buttonBox = await close.boundingBox();
  expect(buttonBox!.y).toBeGreaterThanOrEqual(box!.y);
  expect(buttonBox!.y + buttonBox!.height).toBeLessThanOrEqual(
    box!.y + box!.height,
  );
  if (isMobile) await close.tap();
  else await close.click();
  await expect(dialog).toBeHidden();
  await expect(read).toBeFocused();
});

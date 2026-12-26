import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('new laboratory, product and solution templates keep the existing responsive design', async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== 'chromium',
    'Les largeurs mobile et desktop sont testées explicitement.',
  );
  test.setTimeout(180_000);
  for (const path of [
    '/services/expertise-laboratoires',
    '/services/expertise-laboratoires/incertitudes-mesure',
    '/services/marquage-ce',
    '/services/formation-professionnelle/iso-17025',
    '/secteurs/laboratoires-environnementaux',
    '/solutions/worldlexnet',
  ]) {
    await page.goto(path);
    for (const width of [320, 390, 768, 1280, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${path} ${width}px`,
      ).toBe(true);
    }
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze()
      ).violations,
      path,
    ).toEqual([]);
    if (path === '/services/expertise-laboratoires') {
      await expect(page.locator('#methode li')).toHaveCount(6);
      await page.screenshot({
        path: testInfo.outputPath('laboratory-desktop.png'),
        fullPage: true,
      });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({
        path: testInfo.outputPath('laboratory-mobile.png'),
        fullPage: true,
      });
    }
  }
});

test('hero sends laboratory subservices and keeps LEGANYX under compliance', async ({
  page,
}) => {
  let payload: Record<string, unknown> = {};
  await page.route('**/api/devis', async (route) => {
    if (route.request().method() !== 'POST') return route.fallback();
    payload = route.request().postDataJSON();
    await route.fulfill({ status: 200, json: { ok: true } });
  });
  await page.goto('/');
  const form = page.getByRole('form', { name: 'Devis express dans la Hero' });
  await expect(form.getByRole('button')).toHaveCount(10);
  await expect(
    form.getByRole('button', { name: 'Solution LEGANYX' }),
  ).toHaveCount(0);
  await expect(page.getByText('19 ans', { exact: true })).toHaveCount(0);
  await form
    .getByRole('button', { name: 'Veille & conformité', exact: true })
    .click();
  await form
    .getByLabel('Besoin réglementaire prioritaire')
    .selectOption('LEGANYX');
  await expect(form.getByLabel('Besoin réglementaire prioritaire')).toHaveValue(
    'LEGANYX',
  );
  await form.getByRole('button', { name: 'Retour', exact: true }).click();
  await form
    .getByRole('button', { name: 'Expertise laboratoires', exact: true })
    .click();
  await form
    .getByLabel('Accompagnement du laboratoire')
    .selectOption('Préparation à l’accréditation SEMAC');
  await form
    .getByLabel('Votre secteur d’activité')
    .selectOption('Laboratoires d’essais et d’étalonnage');
  await form
    .getByLabel('Vos activités et besoins de laboratoire')
    .fill(
      'Nous souhaitons préparer notre laboratoire d’essais à une évaluation externe.',
    );
  await form.getByRole('button', { name: 'Continuer' }).click();
  await form.getByLabel('Nom et prénom').fill('Test Person');
  await form.getByLabel('Entreprise', { exact: false }).fill('Test Laboratory');
  await form.getByLabel('E-mail professionnel').fill('test@example.com');
  await form.getByRole('checkbox').check();
  await form.getByRole('button', { name: 'Envoyer ma demande' }).click();
  await expect(page.getByRole('status')).toContainText('bien été transmise');
  expect(payload).toMatchObject({
    service: 'Expertise des laboratoires',
    subservice: 'Préparation à l’accréditation SEMAC',
    source: '/',
    sector: 'Laboratoires d’essais et d’étalonnage',
  });
  expect(payload.details).toContainEqual({
    label: 'Accompagnement du laboratoire',
    value: 'Préparation à l’accréditation SEMAC',
  });
});

test('SMETA and unconfirmed certification remain outside the published offer', async ({
  request,
}) => {
  expect(
    (await request.get('/services/audit-certification/audit-smeta')).status(),
  ).toBe(404);
  expect((await request.get('/certifications/iso-37301')).status()).toBe(404);
  const html = await (await request.get('/plan-du-site')).text();
  expect(html).toContain('/solutions/worldlexnet');
  expect(html).toContain('/services/expertise-laboratoires/iso-17025');
  expect(html).not.toContain('/services/audit-certification/audit-smeta');
});

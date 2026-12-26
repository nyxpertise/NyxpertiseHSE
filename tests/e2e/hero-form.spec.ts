import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('hero asks service-specific questions and switches certification branches', async ({
  page,
}, testInfo) => {
  test.setTimeout(120_000);
  await page.goto('/');
  const form = page.getByRole('form', { name: 'Devis express dans la Hero' });
  const card = page.locator('#demande-express');
  const height = await card.evaluate((el) => el.getBoundingClientRect().height);
  const cases = [
    {
      service: 'Conseil & accompagnement',
      heading: 'Quel accompagnement ISO recherchez-vous ?',
      label: 'Norme ou référentiel visé',
    },
    {
      service: 'Audit & certification',
      heading: 'Quel audit ou quelle certification recherchez-vous ?',
      label: 'Type d’intervention',
    },
    {
      service: 'Formation professionnelle',
      heading: 'Quels sont vos besoins de formation ?',
      label: 'Domaine de formation',
    },
    {
      service: 'Inspection & contrôle',
      heading: 'Quels équipements souhaitez-vous faire contrôler ?',
      label: 'Domaine de contrôle envisagé',
    },
    {
      service: 'Veille & conformité',
      heading: 'Quels sont vos besoins de conformité réglementaire ?',
      label: 'Besoin réglementaire prioritaire',
    },
    {
      service: 'Expertise laboratoires',
      heading: 'Quels sont les besoins de votre laboratoire ?',
      label: 'Accompagnement du laboratoire',
    },
    {
      service: 'Lean Management',
      heading: 'Quels sont vos besoins en Lean Management ?',
      label: 'Prestation recherchée',
    },
    {
      service: 'Environnement & QHSE',
      heading: 'Quels sont vos enjeux environnementaux et QHSE ?',
      label: 'Prestation recherchée',
    },
    {
      service: 'Marquage CE',
      heading: 'Quel produit souhaitez-vous préparer au marquage CE ?',
      label: 'Prestation recherchée',
    },
    {
      service: 'Certification de produits',
      heading: 'Quels sont vos besoins en certification de produits ?',
      label: 'Prestation recherchée',
    },
  ];
  for (const item of cases) {
    await form.getByRole('button', { name: item.service, exact: true }).click();
    await expect(
      form.getByRole('heading', { name: item.heading }),
    ).toBeFocused();
    await expect(
      form.getByRole('heading', { name: item.heading }),
    ).toBeInViewport({ ratio: 1 });
    await expect
      .poll(() =>
        page.locator('.home-hero').evaluate((element) => element.scrollTop),
      )
      .toBe(0);
    await expect(form.getByLabel(item.label)).toBeVisible();
    await expect(form.locator('[class*="notice"]')).toHaveCount(0);
    expect(await card.evaluate((el) => el.getBoundingClientRect().height)).toBe(
      height,
    );
    await form.getByRole('button', { name: 'Retour' }).click();
  }
  await form
    .getByRole('button', { name: 'Audit & certification', exact: true })
    .click();
  await form
    .getByLabel('Type d’intervention')
    .selectOption({ label: 'Solutions de certification — LL-C Certification' });
  await expect(form.getByLabel('Certification souhaitée')).toBeVisible();
  await form
    .getByLabel('Certification souhaitée')
    .selectOption({ label: 'ISO 45001 — Santé & sécurité au travail' });
  await form
    .getByLabel('Type d’intervention')
    .selectOption({ label: 'Audit interne des systèmes de management' });
  await expect(form.getByLabel('Certification souhaitée')).toHaveCount(0);
  await form.getByRole('button', { name: 'Retour' }).click();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await form
    .getByRole('button', { name: 'Formation professionnelle', exact: true })
    .click();
  await expect(
    form.getByRole('heading', {
      name: 'Quels sont vos besoins de formation ?',
    }),
  ).toBeFocused();
  await form.screenshot({
    path: testInfo.outputPath('personalized-training.png'),
  });
});

test('hero preserves its content and offers an accessible three-step quote', async ({
  page,
}, testInfo) => {
  await page.goto('/');
  const hero = page.locator('.home-hero');
  const form = hero.getByRole('form', { name: 'Devis express dans la Hero' });
  const cardRegion = hero.getByRole('region', {
    name: 'Parlons de vos besoins.',
  });
  await expect(cardRegion).toContainText('VOTRE BESOIN, NOTRE EXPERTISE');
  await expect(cardRegion).toContainText(
    'Des solutions adaptées aux besoins de votre entreprise.',
  );
  await expect(
    form.getByRole('heading', { name: 'Quel service recherchez-vous ?' }),
  ).toBeVisible();
  await expect(
    cardRegion
      .getByRole('list', { name: 'Étapes de la demande de devis' })
      .locator('li'),
  ).toHaveText(['1Votre besoin', '2Précisions', '3Vos coordonnées']);
  await expect(cardRegion).not.toContainText(/projet/i);
  await expect(hero.getByRole('heading', { level: 1 })).toContainText(
    'Prêts pour vos certifications ISO.',
  );
  await expect(
    hero.getByRole('link', { name: 'Parlons de vos besoins' }),
  ).toHaveAttribute('href', '#demande-express');
  await expect(form.getByRole('button')).toHaveCount(10);
  expect(
    await cardRegion.evaluate((root) => {
      const nodes = [root, ...root.querySelectorAll('*')];
      return nodes.filter(
        (el) =>
          !el.matches('input,select,textarea') &&
          /auto|scroll/.test(getComputedStyle(el).overflowY) &&
          el.scrollHeight > el.clientHeight + 1,
      ).length;
    }),
  ).toBe(0);
  await hero.screenshot({ path: testInfo.outputPath('hero-initial.png') });
  const choice = form.getByRole('button', {
    name: 'Conseil & accompagnement',
    exact: true,
  });
  await choice.focus();
  await page.keyboard.press('Enter');
  await expect(
    form.getByRole('heading', {
      name: 'Quel accompagnement ISO recherchez-vous ?',
    }),
  ).toBeFocused();
  await form.getByRole('button', { name: 'Continuer' }).click();
  await expect(
    form.getByRole('heading', {
      name: 'Quel accompagnement ISO recherchez-vous ?',
    }),
  ).toBeVisible();
  await form
    .getByLabel('Accompagnement recherché')
    .selectOption({ label: 'Préparation à l’audit de certification' });
  await form
    .getByLabel('Norme ou référentiel visé')
    .selectOption({ label: 'ISO 9001 — Management de la qualité' });
  await form.getByRole('button', { name: 'Continuer' }).click();
  await form
    .getByLabel('Votre secteur d’activité')
    .selectOption({ label: 'Industrie & métallurgie' });
  await form
    .getByLabel('Votre contexte et vos objectifs ISO')
    .fill('Préparer un système de management ISO 9001 pour notre entreprise.');
  await form.getByRole('button', { name: 'Continuer' }).click();
  await expect(
    form.getByRole('heading', { name: 'Comment vous recontacter ?' }),
  ).toBeFocused();
  await expect(
    form.getByRole('heading', { name: 'Comment vous recontacter ?' }),
  ).toBeInViewport({ ratio: 1 });
  await page.keyboard.press('Tab');
  await expect(form.getByLabel('Nom et prénom')).toBeFocused();
  await form.getByRole('button', { name: 'Retour' }).click();
  await expect(
    form.getByLabel('Votre contexte et vos objectifs ISO'),
  ).toHaveValue(
    'Préparer un système de management ISO 9001 pour notre entreprise.',
  );
  await expect(form.getByLabel('Votre secteur d’activité')).toHaveValue(
    'Industrie & métallurgie',
  );
  await form.getByRole('button', { name: 'Retour' }).click();
  await expect(form.getByLabel('Norme ou référentiel visé')).toHaveValue(
    'ISO 9001 — Management de la qualité',
  );
  await form.getByRole('button', { name: 'Retour' }).click();
  await expect(choice).toHaveAttribute('aria-pressed', 'true');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
  const content = await hero.locator('.hero-content').boundingBox();
  const card = await hero
    .getByRole('region', { name: 'Parlons de vos besoins.' })
    .boundingBox();
  expect(content).not.toBeNull();
  expect(card).not.toBeNull();
  if (content && card)
    expect(
      card.x >= content.x + content.width ||
        card.y >= content.y + content.height,
    ).toBe(true);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test('hero form stays readable on tablet and narrow mobile screens', async ({
  page,
}, testInfo) => {
  for (const width of [820, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    const form = page.getByRole('form', { name: 'Devis express dans la Hero' });
    const choice = form.getByRole('button', {
      name: 'Conseil & accompagnement',
      exact: true,
    });
    await expect(choice).toBeVisible();
    const bounds = await choice.boundingBox();
    expect(bounds?.height).toBeGreaterThanOrEqual(44);
    const size = await choice.locator('svg').first().boundingBox();
    expect(size?.width).toBeGreaterThanOrEqual(21);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await choice.click();
    await expect(form.getByLabel('Norme ou référentiel visé')).toBeVisible();
    await form.getByRole('button', { name: 'Retour' }).click();
    await page
      .locator('.home-hero')
      .screenshot({ path: testInfo.outputPath(`hero-${width}.png`) });
  }
});

test('hero sends the complete quote, preserves input on failure and confirms delivery', async ({
  page,
}) => {
  test.setTimeout(120_000);
  let attempt = 0;
  let payload: Record<string, unknown> = {};
  await page.route('**/api/devis', async (route) => {
    if (route.request().method() !== 'POST') return route.fallback();
    payload = route.request().postDataJSON() as Record<string, unknown>;
    attempt += 1;
    await route.fulfill({
      status: attempt === 1 ? 503 : 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: attempt > 1 }),
    });
  });
  await page.goto('/');
  const form = page.getByRole('form', { name: 'Devis express dans la Hero' });
  const fixedCard = page.locator('#demande-express');
  const fixedHeight = await fixedCard.evaluate(
    (el) => el.getBoundingClientRect().height,
  );
  await form
    .getByRole('button', { name: 'Formation professionnelle', exact: true })
    .click();
  await form
    .getByLabel('Domaine de formation')
    .selectOption({ label: 'Auditeur interne' });
  await form
    .getByLabel('Format souhaité')
    .selectOption({ label: 'Intra-entreprise' });
  await form.getByRole('button', { name: 'Continuer' }).click();
  await form.getByLabel('Nombre de participants envisagé').fill('12');
  await form.getByRole('button', { name: 'Continuer' }).click();
  await form
    .getByLabel('Votre secteur d’activité')
    .selectOption({ label: 'Services & activités tertiaires' });
  await form
    .getByLabel('Vos objectifs de formation')
    .fill('Former notre équipe aux techniques de l’audit interne.');
  await form.getByRole('button', { name: 'Continuer' }).click();
  expect(
    await fixedCard.evaluate((el) => el.getBoundingClientRect().height),
  ).toBe(fixedHeight);
  await form.getByLabel('Nom et prénom').fill('Test Person');
  await form.getByLabel('Entreprise', { exact: false }).fill('Test Company');
  await form.getByLabel('E-mail professionnel').fill('test@example.com');
  await form.getByLabel('Téléphone').fill('+212600000000');
  await form.getByRole('checkbox').check();
  await form.getByRole('button', { name: 'Envoyer ma demande' }).click();
  await expect(form.getByRole('alert')).toContainText(
    'momentanément indisponible',
  );
  expect(
    await fixedCard.evaluate((el) => el.getBoundingClientRect().height),
  ).toBe(fixedHeight);
  await expect(form.getByLabel('Nom et prénom')).toHaveValue('Test Person');
  expect(payload).toMatchObject({
    service: 'Formation professionnelle',
    sector: 'Services & activités tertiaires',
    consent: true,
    company: 'Test Company',
    email: 'test@example.com',
  });
  expect(payload.message).toContain(
    'Former notre équipe aux techniques de l’audit interne.',
  );
  expect(payload.details).toEqual([
    { label: 'Domaine de formation', value: 'Auditeur interne' },
    { label: 'Format souhaité', value: 'Intra-entreprise' },
    { label: 'Nombre de participants envisagé', value: '12' },
  ]);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
  await form.getByRole('button', { name: 'Envoyer ma demande' }).click();
  const card = page.getByRole('region', { name: 'Parlons de vos besoins.' });
  await expect(card.getByRole('status')).toContainText('bien été transmise');
  expect(
    await fixedCard.evaluate((el) => el.getBoundingClientRect().height),
  ).toBe(fixedHeight);
  await expect(
    card.getByRole('heading', { name: 'Votre demande est transmise.' }),
  ).toBeFocused();
  await card.getByRole('button', { name: 'Exprimer un autre besoin' }).click();
  await expect(
    form.getByRole('button', {
      name: 'Formation professionnelle',
      exact: true,
    }),
  ).toHaveAttribute('aria-pressed', 'false');
});

test('single-question services use one full details panel without empty space or scrolling', async ({
  page,
}) => {
  await page.goto('/');
  const card = page.locator('#demande-express');
  const form = card.getByRole('form');
  const height = await card.evaluate((el) => el.getBoundingClientRect().height);
  await form
    .getByRole('button', { name: 'Lean Management', exact: true })
    .click();
  await expect(form.getByLabel('Prestation recherchée')).toBeVisible();
  await expect(form.getByLabel('Votre secteur d’activité')).toBeVisible();
  const message = form.getByLabel(
    'Vos enjeux d’organisation et de performance',
  );
  await expect(message).toBeVisible();
  expect((await message.boundingBox())?.height).toBeGreaterThan(44);
  await form.getByRole('button', { name: 'Continuer' }).click();
  await expect(form.locator('[aria-invalid="true"]')).toHaveCount(3);
  expect(
    await form
      .locator('[data-direction]')
      .evaluate((el) => el.scrollHeight <= el.clientHeight + 1),
  ).toBe(true);
  await form.getByLabel('Prestation recherchée').selectOption({ index: 1 });
  await form.getByLabel('Votre secteur d’activité').selectOption({ index: 1 });
  const text = 'Améliorer nos flux de travail et réduire les gaspillages.';
  await message.fill(text);
  await form.getByRole('button', { name: 'Continuer' }).click();
  await expect(form.getByLabel('Nom et prénom')).toBeVisible();
  expect(await card.evaluate((el) => el.getBoundingClientRect().height)).toBe(
    height,
  );
  await form.getByRole('button', { name: 'Retour' }).click();
  await expect(message).toHaveValue(text);
});

test('hero keeps the page position through steps, validation, submission and reset', async ({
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
  const card = page.locator('#demande-express');
  const form = card.getByRole('form');
  await page.evaluate(() => document.fonts.ready);
  await expect(
    page
      .getByRole('list', { name: 'NYXPERTISE HSE en chiffres' })
      .getByText('+450', { exact: true }),
  ).toBeVisible();
  await card.evaluate((el) =>
    window.scrollTo({
      top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 120),
      behavior: 'instant',
    }),
  );
  const position = await page.evaluate(() => window.scrollY);
  const expectPosition = async () => {
    await page.waitForTimeout(180);
    expect(
      Math.abs((await page.evaluate(() => window.scrollY)) - position),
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
  await expectPosition();
  await form.getByRole('button', { name: 'Continuer' }).click();
  await expect(form.getByLabel('Prestation recherchée')).toBeFocused();
  await expectPosition();
  await form.getByLabel('Prestation recherchée').selectOption({ index: 1 });
  await form.getByLabel('Votre secteur d’activité').selectOption({ index: 1 });
  await form
    .getByLabel('Vos enjeux d’organisation et de performance')
    .fill('Améliorer notre organisation et les processus de notre entreprise.');
  await expectPosition();
  await form.getByRole('button', { name: 'Continuer' }).click();
  await expect(
    form.getByRole('heading', { name: 'Comment vous recontacter ?' }),
  ).toBeFocused();
  await expectPosition();
  await form.getByRole('button', { name: 'Retour' }).click();
  await expectPosition();
  await form.getByRole('button', { name: 'Continuer' }).click();
  await form.getByRole('button', { name: 'Envoyer ma demande' }).click();
  await expect(form.getByLabel('Nom et prénom')).toBeFocused();
  await expectPosition();
  await form.getByLabel('Nom et prénom').fill('Test Person');
  await form.getByLabel('Entreprise', { exact: false }).fill('Test Company');
  await form.getByLabel('E-mail professionnel').fill('test@example.com');
  await form.getByRole('checkbox').check();
  await expectPosition();
  await form.getByRole('button', { name: 'Envoyer ma demande' }).click();
  await expect(
    card.getByRole('heading', { name: 'Votre demande est transmise.' }),
  ).toBeFocused();
  await expectPosition();
  await card.getByRole('button', { name: 'Exprimer un autre besoin' }).click();
  await expect(
    form.getByRole('heading', { name: 'Quel service recherchez-vous ?' }),
  ).toBeFocused();
  await expectPosition();
});

test('a correctly filled form is sent on the first click', async ({ page }) => {
  let requests = 0;
  await page.route('**/api/devis', async (route) => {
    if (route.request().method() !== 'POST') return route.fallback();
    requests += 1;
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto('/');
  const card = page.locator('#demande-express');
  await card.getByRole('button', { name: 'Lean Management' }).click();
  await card.getByLabel('Prestation recherchée').selectOption({ index: 1 });
  await card
    .getByLabel('Votre secteur d’activité')
    .selectOption('Autre secteur');
  await card
    .locator('textarea[name="message"]')
    .fill('Améliorer nos processus de production.');
  await card.getByRole('button', { name: 'Continuer' }).click();
  await card.locator('input[name="name"]').fill('Test Person');
  await card.locator('input[name="company"]').fill('Test Company');
  await card.locator('input[name="email"]').fill('test@example.com');
  await card.locator('input[name="consent"]').check();
  await expect(card.locator('[name="website"]')).toHaveCount(0);
  await card.getByRole('button', { name: 'Envoyer ma demande' }).click();
  await expect(card.getByText('Votre demande est transmise.')).toBeVisible();
  expect(requests).toBe(1);
});

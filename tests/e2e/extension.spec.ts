import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { pageRoutes, technicalRoutes, apiRoutes } from '@/config/routes.config';
import { englishPath } from '@/i18n/paths';
import { navigation as menuNavigation } from '@/config/navigation.config';

test('all published routes, metadata, internal links, structured data and true 404s', async ({
  request,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== 'chromium',
    'Le crawl HTTP est indépendant du viewport.',
  );
  test.setTimeout(240_000);
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const incoming = new Set<string>();
  const known = new Set(pageRoutes.map((page) => page.path as string));
  const observed: {
    path: string;
    title: string;
    description: string;
    h1: string;
    canonical: string;
    links: string[];
    noindex: boolean;
  }[] = [];
  for (const route of pageRoutes) {
    const response = await request.get(route.path);
    expect(response.status(), route.path).toBe(200);
    const html = await response.text();
    expect(html.match(/<h1(?:\s[^>]*)?>/g)?.length, route.path).toBe(1);
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1] ?? '';
    const description =
      html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
    const canonical =
      html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? '';
    expect(title.length, route.path).toBeGreaterThan(10);
    expect(description.length, route.path).toBeGreaterThan(30);
    expect(titles.has(title), `Titre dupliqué : ${route.path}`).toBe(false);
    expect(
      descriptions.has(description),
      `Description dupliquée : ${route.path}`,
    ).toBe(false);
    titles.add(title);
    descriptions.add(description);
    expect(new URL(canonical).pathname, route.path).toBe(route.path);
    expect(html, route.path).toContain('property="og:title"');
    expect(html, route.path).toContain('name="twitter:card"');
    if (!route.indexable)
      expect(html, route.path).toMatch(/name="robots" content="[^"]*noindex/);
    for (const match of html.matchAll(
      /<script type="application\/ld\+json">(.*?)<\/script>/gs,
    ))
      expect(JSON.parse(match[1]!)['@context']).toBe('https://schema.org');
    const links: string[] = [];
    for (const match of html.matchAll(
      /<a\s[^>]*href="(\/[^"?#]*)(?:[^\"]*)"/g,
    )) {
      const linked = match[1]!;
      // The language switch; english.spec.ts checks the English pages.
      if (linked === englishPath(route.path)) continue;
      expect(known.has(linked), `${route.path} → ${linked}`).toBe(true);
      if (route.path !== linked && route.path !== '/plan-du-site')
        incoming.add(linked);
      links.push(linked);
    }
    observed.push({
      path: route.path,
      title,
      description,
      h1:
        html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1]?.replace(/<[^>]*>/g, '') ?? '',
      canonical,
      links: [...new Set(links)],
      noindex: /name="robots" content="[^"]*noindex/.test(html),
    });
  }
  for (const route of pageRoutes)
    expect(
      incoming.has(route.path),
      `Page orpheline hors plan : ${route.path}`,
    ).toBe(true);
  for (const route of technicalRoutes)
    expect((await request.get(route)).status(), route).toBe(200);
  for (const route of apiRoutes) {
    expect((await request.post(route, { data: {} })).status(), route).toBe(400);
    expect((await request.get(route)).status(), route).toBe(405);
  }
  for (const route of [
    '/absente',
    '/services/inconnu',
    '/services/conseil-accompagnement-iso/absent',
    '/certifications/absente',
    '/secteurs/absent',
    '/actualites/absent',
    '/zones-intervention/absente',
  ])
    expect((await request.get(route)).status(), route).toBe(404);
  await testInfo.attach('route-audit', {
    body: JSON.stringify(observed, null, 2),
    contentType: 'application/json',
  });
});

test('new templates fit all requested widths and pass axe checks', async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== 'chromium',
    'Les viewports sont tous exercés explicitement.',
  );
  test.setTimeout(240_000);
  const paths = [
    '/notre-equipe',
    '/services/conseil-accompagnement-iso/iso-45001',
    '/services/formation-professionnelle/brcgs',
    '/services/inspection-controle-reglementaire/appareils-levage',
    '/solutions/leganyx/demande-demo',
    '/zones-intervention/tanger',
    '/ressources/faq',
    '/plan-du-site',
  ];
  for (const path of paths) {
    await page.goto(path);
    for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 1000 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${path} ${width}px`,
      ).toBe(true);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    if (path.includes('iso-45001'))
      await page.screenshot({
        path: testInfo.outputPath('service-mobile.png'),
        fullPage: true,
      });
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze()
      ).violations,
      path,
    ).toEqual([]);
    await page.setViewportSize({ width: 1440, height: 1000 });
    if (path.includes('iso-45001'))
      await page.screenshot({
        path: testInfo.outputPath('service-desktop.png'),
        fullPage: true,
      });
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze()
      ).violations,
      path,
    ).toEqual([]);
  }
});

test('services mega menu opens with keyboard, fits and returns focus on Escape', async ({
  page,
  isMobile,
}, testInfo) => {
  await page.goto('/');
  if (isMobile)
    await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
  const navigation = page.getByRole('navigation', {
    name: isMobile ? 'Navigation mobile' : 'Navigation principale',
    exact: true,
  });
  const toggle = navigation
    .locator('summary')
    .filter({ hasText: /^Nos expertises/ });
  await toggle.focus();
  await page.keyboard.press('Enter');
  const overview = navigation.getByRole('link', {
    name: 'Voir nos expertises',
  });
  await expect(overview).toBeVisible();
  if (isMobile) {
    await navigation
      .locator('summary')
      .filter({ hasText: /^Conseil & accompagnement$/ })
      .click();
  }
  await expect(
    navigation.getByRole('link', { name: 'Voir toutes les prestations' }),
  ).toHaveCount(
    isMobile
      ? 1
      : menuNavigation.find((item) => item.href === '/services')!.groups!
          .length,
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(
    (
      await new AxeBuilder({ page })
        .include('header')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.screenshot({ path: testInfo.outputPath('mega-menu.png') });
  await toggle.focus();
  await page.keyboard.press('Escape');
  await expect(overview).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('FAQ search and contextual demo preserve input after failure and reset after success', async ({
  page,
}) => {
  await page.goto('/ressources/faq');
  await page.getByLabel('Rechercher une question').fill('délivre');
  await expect(page.locator('.extension-faq details')).toHaveCount(1);
  await page.getByLabel('Rechercher une question').fill('aucunresultat');
  await expect(
    page.getByText('Aucune question ne correspond.', { exact: false }),
  ).toBeVisible();
  await page.goto(
    '/solutions/leganyx/demande-demo?ville=tanger&secteur=automobile',
  );
  const form = page.getByRole('form', { name: 'Demande de démonstration' });
  await expect(form.getByLabel('Ville', { exact: true })).toHaveValue('Tanger');
  await expect(form.getByLabel('Secteur d’activité')).toHaveValue('automobile');
  await form.getByLabel('Nom et prénom').fill('Test Person');
  await form.getByLabel('Entreprise', { exact: false }).fill('Test Company');
  await form.getByLabel('E-mail professionnel').fill('test@example.com');
  await form
    .getByLabel('Besoin principal')
    .selectOption('Registres de conformité');
  await form
    .getByLabel('Votre projet')
    .fill('Nous souhaitons découvrir le suivi de nos registres.');
  await form.locator('[name=consent]').check();
  let calls = 0;
  await page.route('**/api/demande-demo', async (route) => {
    if (route.request().method() !== 'POST') return route.fallback();
    calls++;
    const data = route.request().postDataJSON();
    expect(data.city).toBe('Tanger');
    expect(data.source).toBe('/solutions/leganyx/demande-demo');
    await route.fulfill({ status: 503, json: { ok: false } });
  });
  await form
    .getByRole('button', { name: 'Envoyer ma demande de démonstration' })
    .click();
  await expect(form.getByRole('alert')).toContainText(
    'momentanément indisponible',
  );
  await expect(form.getByLabel('Nom et prénom')).toHaveValue('Test Person');
  expect(calls).toBe(1);
  await page.unroute('**/api/demande-demo');
  await page.route('**/api/demande-demo', (route) =>
    route.fulfill({ status: 200, json: { ok: true } }),
  );
  await form
    .getByRole('button', { name: 'Envoyer ma demande de démonstration' })
    .click();
  await expect(form.getByRole('status')).toContainText('bien été transmise');
  await expect(form.getByLabel('Nom et prénom')).toHaveValue('');
});

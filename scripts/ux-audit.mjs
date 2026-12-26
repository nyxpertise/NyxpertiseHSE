import fs from 'node:fs';
import crypto from 'node:crypto';
import { chromium } from '@playwright/test';
import { loadTs } from './extension-tools.mjs';
const phase = process.argv[2] ?? 'before';
const folder = `.playwright/ux-${phase}`;
fs.mkdirSync(folder, { recursive: true });
const { pageRoutes } = loadTs('src/config/routes.config.ts');
if (phase === 'before' && !fs.existsSync(`${folder}/src`))
  fs.cpSync('src', `${folder}/src`, { recursive: true });
const routes = [
  '/',
  '/a-propos',
  '/notre-equipe',
  '/nos-partenaires',
  '/services',
  '/services/conseil-accompagnement-iso',
  '/services/conseil-accompagnement-iso/iso-9001',
  '/services/expertise-laboratoires',
  '/services/expertise-laboratoires/accreditation-semac',
  '/services/formation-professionnelle/risques-professionnels',
  '/services/inspection-controle-reglementaire/equipements-travail',
  '/services/lean-management',
  '/services/environnement-qhse',
  '/services/marquage-ce',
  '/services/certification-produits',
  '/certifications/iso-13485',
  '/secteurs',
  '/secteurs/laboratoires-environnementaux',
  '/zones-intervention/rabat',
  '/solutions/leganyx',
  '/solutions/worldlexnet',
  '/solutions/leganyx/demande-demo',
  '/actualites',
  '/actualites/audit-interne-outil-progres',
  '/ressources/guides',
  '/ressources/documents',
  '/ressources/faq',
  '/contact',
  '/demande-devis',
  '/politique-confidentialite',
  '/absente',
];
const browser = await chromium.launch();
const page = await browser.newPage();
const measurements = process.argv.includes('--perf-only')
  ? JSON.parse(fs.readFileSync(`${folder}/audit.json`)).measurements
  : [];
await page.addInitScript(() => {
  window.__ux = { lcp: 0, cls: 0 };
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) window.__ux.lcp = e.startTime;
  }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((list) => {
    for (const e of list.getEntries())
      if (!e.hadRecentInput) window.__ux.cls += e.value;
  }).observe({ type: 'layout-shift', buffered: true });
});
for (const [index, route] of (process.argv.includes('--perf-only')
  ? []
  : routes
).entries()) {
  await page.setViewportSize({ width: 1440, height: 1000 });
  const response = await page.goto('http://127.0.0.1:3100' + route, {
    waitUntil: 'networkidle',
  });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 800) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise(requestAnimationFrame);
    }
    scrollTo({ top: 0, behavior: 'instant' });
  });
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    const result = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      h1: document.querySelector('h1')?.textContent,
      brokenImages: [...document.images]
        .filter((i) => i.complete && !i.naturalWidth)
        .map((i) => i.getAttribute('src')),
    }));
    measurements.push({ route, width, status: response.status(), ...result });
    if ([390, 1440].includes(width))
      await page.screenshot({
        path: `${folder}/${index}-${width}.png`,
        fullPage: true,
      });
  }
}
const performance = [];
for (const route of [
  '/',
  '/services/conseil-accompagnement-iso/iso-9001',
  '/services/expertise-laboratoires',
  '/contact',
]) {
  for (let run = 0; run < 3; run++) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
    });
    const tab = await context.newPage();
    await tab.addInitScript(() => {
      window.__ux = { lcp: 0, cls: 0 };
      new PerformanceObserver((l) =>
        l.getEntries().forEach((e) => (window.__ux.lcp = e.startTime)),
      ).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((l) =>
        l.getEntries().forEach((e) => {
          if (!e.hadRecentInput) window.__ux.cls += e.value;
        }),
      ).observe({ type: 'layout-shift', buffered: true });
    });
    await tab.goto('http://127.0.0.1:3100' + route);
    await tab.evaluate(() => document.fonts.ready);
    await tab.waitForTimeout(350);
    performance.push({
      route,
      run,
      ...(await tab.evaluate(() => {
        const n = performance.getEntriesByType('navigation')[0];
        const r = performance.getEntriesByType('resource');
        return {
          ...window.__ux,
          domReady: n.domContentLoadedEventEnd,
          transferBytes: r.reduce((sum, x) => sum + x.transferSize, 0),
          imageBytes: r
            .filter(
              (x) =>
                x.initiatorType === 'img' || x.name.includes('/_next/image'),
            )
            .reduce((sum, x) => sum + x.transferSize, 0),
        };
      })),
    });
    await context.close();
  }
}
await browser.close();
fs.writeFileSync(
  `${folder}/audit.json`,
  JSON.stringify(
    {
      phase,
      routes: pageRoutes.map((r) => ({
        path: r.path,
        template: r.template,
        indexable: r.indexable,
      })),
      samples: routes,
      measurements,
      performance,
    },
    null,
    2,
  ),
);
const sha = (path) =>
  crypto.createHash('sha256').update(fs.readFileSync(path)).digest('hex');
fs.writeFileSync(
  `${folder}/contracts.json`,
  JSON.stringify(
    Object.fromEntries(
      [
        'src/lib/validations/inquiry.ts',
        'src/app/api/contact/route.ts',
        'src/app/api/devis/route.ts',
        'src/app/api/demande-demo/route.ts',
        'src/content/company.ts',
        'src/content/articles.ts',
        'src/content/certifications.ts',
      ].map((p) => [p, sha(p)]),
    ),
    null,
    2,
  ),
);
console.log(
  JSON.stringify({
    phase,
    samples: routes.length,
    views: measurements.length,
    overflows: measurements.filter((m) => m.overflow),
    performance,
  }),
);

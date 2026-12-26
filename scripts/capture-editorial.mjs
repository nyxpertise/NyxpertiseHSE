import fs from 'node:fs';
import { chromium } from '@playwright/test';
const phase = process.argv[2] ?? 'before';
const base = process.env.EDITORIAL_BASE_URL ?? 'http://localhost:3000';
const folder = `.playwright/editorial-${phase}`;
fs.mkdirSync(folder, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
const findings = [];
for (const [name, route] of [['home', '/'], ['offering', '/services/conseil-accompagnement-iso/iso-9001'], ['laboratory', '/services/expertise-laboratoires'], ['certification', '/certifications/iso-9001'], ['sector', '/secteurs/agroalimentaire'], ['solution', '/solutions/worldlexnet'], ['resources', '/ressources/guides']]) {
  await page.goto(base + route);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.screenshot({ path: `${folder}/${name}-${width}.png`, fullPage: true });
    findings.push({ route, width, overflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), h1: await page.locator('h1').allTextContents() });
  }
}
fs.writeFileSync(`${folder}/visual-check.json`, JSON.stringify(findings, null, 2));
await browser.close();
console.log(JSON.stringify({ phase, screenshots: findings.length, overflows: findings.filter((entry) => entry.overflow) }));

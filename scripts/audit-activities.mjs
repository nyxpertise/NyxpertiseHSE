import fs from 'node:fs';
import path from 'node:path';
import { loadTs } from './extension-tools.mjs';
const { pageRoutes, draftRoutes } = loadTs('src/config/routes.config.ts');
const requestPath = process.argv.find((arg) => arg.endsWith('.txt'));
const inventoryPath = 'docs/new-activity-routes.json';
const requested = requestPath
  ? [
      ...new Set(
        [
          ...fs
            .readFileSync(requestPath, 'utf8')
            .split('Créer des liens internes pertinents')[0]
            .matchAll(/^(\/[a-z0-9/-]+)\s*$/gm),
        ].map((match) => match[1]),
      ),
    ]
  : JSON.parse(fs.readFileSync(inventoryPath, 'utf8')).requested;
const published = requested.filter((route) =>
  pageRoutes.some((page) => page.path === route),
);
const drafts = requested.filter((route) => draftRoutes.includes(route));
const missing = requested.filter(
  (route) => !published.includes(route) && !drafts.includes(route),
);
const previousRoutes = JSON.parse(
  fs.readFileSync('docs/requested-routes.json', 'utf8'),
).requested;
const alreadyPresent = requested.filter((route) =>
  previousRoutes.includes(route),
);
const inventory = { requested, published, drafts, missing, alreadyPresent };
if (
  requested.length !== 33 ||
  published.length !== 32 ||
  drafts.length !== 1 ||
  missing.length
)
  throw new Error(JSON.stringify(inventory));
fs.writeFileSync(inventoryPath, JSON.stringify(inventory, null, 2));
if (process.argv.includes('--seo')) {
  const clean = (value = '') =>
    value
      .replace(/<[^>]*>/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&#x27;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/\|/g, '\\|');
  const rows = published.map((route) => {
    const html = fs.readFileSync(
      path.join('.next/server/app', `${route.slice(1)}.html`),
      'utf8',
    );
    return `| ${route} | ${clean(html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1])} | ${clean(html.match(/<title>(.*?)<\/title>/s)?.[1])} | ${clean(html.match(/<meta name="description" content="([^"]*)"/)?.[1])} | ${clean(html.match(/<link rel="canonical" href="([^"]*)"/)?.[1])} |`;
  });
  fs.writeFileSync(
    'docs/NEW-ACTIVITIES-SEO.md',
    `# SEO des nouvelles activités\n\nExtraction du build de production. Les canonical utilisent l’origine configurée au build ; définir SITE_URL en production. SMETA est conservé en brouillon et exclu du registre public.\n\n| URL | H1 | Title | Description | Canonical |\n|---|---|---|---|---|\n${rows.join('\n')}\n`,
  );
}
console.log(
  JSON.stringify({
    proposed: requested.length,
    published: published.length,
    drafts,
    missing,
    alreadyPresent,
    totalPublishedPages: pageRoutes.length,
  }),
);

import fs from 'node:fs';
import crypto from 'node:crypto';
import ts from 'typescript';
import { loadTs } from './extension-tools.mjs';
const { pageRoutes } = loadTs('src/config/routes.config.ts');
const { services } = loadTs('src/content/services.ts');
const { siteConfig } = loadTs('src/config/site.config.ts');
const { serviceDetails } = loadTs('src/content/service-details.ts');
const routes = new Set(pageRoutes.map((p) => p.path));
const htmlFor = (route) =>
  fs.readFileSync(
    `.next/server/app/${route === '/' ? 'index' : route.slice(1)}.html`,
    'utf8',
  );
const clean = (s) =>
  (s ?? '')
    .replace(/<[^>]*>/g, '')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"');
const records = [];
let links = 0,
  anchors = 0;
for (const route of pageRoutes) {
  const html = htmlFor(route.path);
  const h1s = [...html.matchAll(/<h1(?:\s[^>]*)?>(.*?)<\/h1>/gs)];
  if (h1s.length !== 1) throw new Error('H1 ' + route.path);
  for (const match of html.matchAll(/<a\s[^>]*href="([^"\s]+)"/g)) {
    const href = clean(match[1]);
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const url = new URL(href, 'http://localhost' + route.path);
    links++;
    if (!routes.has(url.pathname))
      throw new Error('Lien inconnu ' + route.path + ' → ' + href);
    if (url.hash) {
      anchors++;
      const target = htmlFor(url.pathname);
      if (!target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`))
        throw new Error('Ancre absente ' + route.path + ' → ' + href);
    }
  }
  records.push({
    path: route.path,
    h1: clean(h1s[0][1]),
    title: clean(html.match(/<title>(.*?)<\/title>/s)?.[1]),
    description: clean(
      html.match(/<meta name="description" content="([^"]*)"/)?.[1],
    ),
    canonical: clean(html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]),
    indexable: route.indexable,
    internalLinks: [...html.matchAll(/<a\s[^>]*href="(\/[^"?#]*)/g)]
      .map((m) => m[1])
      .filter((v, i, a) => a.indexOf(v) === i),
  });
}
for (const field of ['title', 'description'])
  if (new Set(records.map((r) => r[field])).size !== records.length)
    throw new Error('Métadonnée dupliquée : ' + field);
for (const service of services)
  for (const offering of service.offerings) {
    const details = serviceDetails(service, offering);
    if (
      !details.context ||
      !details.introduction ||
      !details.benefit ||
      details.steps.some((step) => !step[0] || !step[1])
    )
      throw new Error('Texte incomplet ' + offering.slug);
    if (details.training && !details.trainingContent?.practice)
      throw new Error('Exercice absent ' + offering.slug);
  }
const sha = (p) =>
  crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const summary = JSON.parse(
  fs.readFileSync('docs/editorial/audit-summary.json'),
);
for (const file of summary.protectedFiles)
  if (
    sha(file) !== sha(file.replace('src/', '.playwright/editorial-before/src/'))
  )
    throw new Error('Fichier protégé modifié ' + file);
function jsxShape(filename) {
  const source = ts.createSourceFile(
      filename,
      fs.readFileSync(filename, 'utf8'),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    ),
    shape = [];
  function visit(node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node))
      shape.push([
        node.tagName.getText(source),
        node.attributes.properties
          .filter(
            (p) =>
              ts.isJsxAttribute(p) && p.name.getText(source) === 'className',
          )
          .map((p) => p.initializer?.getText(source)),
      ]);
    ts.forEachChild(node, visit);
  }
  visit(source);
  return JSON.stringify(shape);
}
for (const file of summary.changed.filter((f) => f.endsWith('.tsx')))
  if (
    jsxShape(file) !==
    jsxShape(file.replace('src/', '.playwright/editorial-before/src/'))
  )
    throw new Error('Structure JSX modifiée ' + file);
const response = await fetch('http://127.0.0.1:3100/sitemap.xml');
const sitemap = await response.text();
const sitemapPaths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(clean(m[1])).pathname,
);
for (const route of pageRoutes)
  if (
    sitemapPaths.includes(route.path) !==
    (siteConfig.indexable && route.indexable)
  )
    throw new Error('Indexation sitemap ' + route.path);
for (let n = 1; n <= 5; n++)
  if (
    fs
      .readFileSync(`.playwright/editorial-sources/legacy-document-${n}.pdf`)
      .subarray(0, 4)
      .toString() !== '%PDF'
  )
    throw new Error('Document non PDF ' + n);
const result = {
  pages: records.length,
  internalLinkOccurrences: links,
  anchors,
  sitemapEntries: sitemapPaths.length,
  indexingEnabled: siteConfig.indexable,
  productionEligiblePages: pageRoutes.filter((p) => p.indexable).length,
  brokenLinks: 0,
  missingAnchors: 0,
  duplicateTitles: 0,
  duplicateDescriptions: 0,
  offeringPages: services.reduce((n, s) => n + s.offerings.length, 0),
  protectedFilesUnchanged: summary.protectedFiles.length,
  jsxStructuresUnchanged: summary.changed.filter((f) => f.endsWith('.tsx'))
    .length,
  pdfDownloadsVerified: 5,
};
fs.writeFileSync(
  'docs/editorial/seo-metadata.json',
  JSON.stringify(records, null, 2),
);
fs.writeFileSync(
  'docs/editorial/verification.json',
  JSON.stringify(result, null, 2),
);
const escape = (s) => s.replaceAll('|', ' / ').replaceAll('\n', ' ');
fs.writeFileSync(
  'docs/editorial/SEO-METADATA.md',
  '# Métadonnées réellement générées\n\nExtraction du build de production, 14 décembre 2026. Les pages locales et autres pages noindex restent exclues du sitemap.\n\n| URL | H1 | Titre SEO | Métadescription | Canonical | Indexable |\n| --- | --- | --- | --- | --- | --- |\n' +
    records
      .map(
        (r) =>
          '| ' +
          [
            r.path,
            r.h1,
            r.title,
            r.description,
            r.canonical,
            String(r.indexable),
          ]
            .map(escape)
            .join(' | ') +
          ' |',
      )
      .join('\n') +
    '\n',
);
console.log(JSON.stringify(result, null, 2));

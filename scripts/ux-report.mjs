import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { loadTs } from './extension-tools.mjs';
const folder = 'docs/ux';
fs.mkdirSync(folder, { recursive: true });
const before = JSON.parse(fs.readFileSync('.playwright/ux-before/audit.json'));
const after = JSON.parse(fs.readFileSync('.playwright/ux-after/audit.json'));
const photoData = JSON.parse(fs.readFileSync(`${folder}/photos.json`));
for (const image of photoData.reused) {
  const original = photoData.inventory.find((p) => p.url === image.url);
  image.originalWidth ??= original.width;
  image.originalHeight ??= original.height;
}
fs.writeFileSync(`${folder}/photos.json`, JSON.stringify(photoData, null, 2));
const { pageRoutes } = loadTs('src/config/routes.config.ts');
const previousSEO = JSON.parse(
  fs.readFileSync('docs/editorial/seo-metadata.json'),
);
const oldEndpoints = JSON.parse(
  fs.readFileSync('docs/editorial/endpoints.json'),
);
const clean = (s) =>
  (s ?? '')
    .replace(/<[^>]*>/g, '')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
const metadata = [];
const links = [];
const anchors = [];
const htmlFor = (route) =>
  fs.readFileSync(
    `.next/server/app/${route === '/' ? 'index' : route.slice(1)}.html`,
    'utf8',
  );
for (const image of photoData.reused) {
  const src = '/' + image.output.replace(/^public\//, '');
  image.publishedDestinations = pageRoutes
    .filter((route) => htmlFor(route.path).includes(encodeURIComponent(src)))
    .map((route) => route.path);
}
fs.writeFileSync(`${folder}/photos.json`, JSON.stringify(photoData, null, 2));
for (const route of pageRoutes) {
  const html = htmlFor(route.path);
  const old = previousSEO.find((p) => p.path === route.path);
  const current = {
    path: route.path,
    h1: clean(html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1]),
    title: clean(html.match(/<title>(.*?)<\/title>/s)?.[1]),
    description: clean(
      html.match(/<meta name="description" content="([^"]*)"/)?.[1],
    ),
    canonical: clean(html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]),
  };
  for (const key of ['h1', 'title', 'description', 'canonical'])
    if (clean(old[key]) !== current[key])
      throw new Error(`Métadonnée changée ${route.path}: ${key}`);
  metadata.push(current);
  for (const match of html.matchAll(/<a\s[^>]*href="([^"\s]+)"/g)) {
    const href = clean(match[1]);
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const url = new URL(href, 'http://localhost' + route.path);
    if (!pageRoutes.some((p) => p.path === url.pathname))
      throw new Error(`Lien absent : ${route.path} → ${href}`);
    links.push(href);
    if (url.hash) {
      anchors.push(href);
      if (
        !htmlFor(url.pathname).includes(
          `id="${decodeURIComponent(url.hash.slice(1))}"`,
        )
      )
        throw new Error(`Ancre absente : ${route.path} → ${href}`);
    }
  }
}
const hash = (file) =>
  crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const protectedFiles = JSON.parse(
  fs.readFileSync('.playwright/ux-before/contracts.json'),
);
for (const [file, digest] of Object.entries(protectedFiles))
  if (hash(file) !== digest)
    throw new Error('Contrat/donnée modifié : ' + file);
const changed = [];
function walk(dir) {
  for (const file of fs.readdirSync(dir, { withFileTypes: true })) {
    const target = path.join(dir, file.name);
    if (file.isDirectory()) walk(target);
    else {
      const relative = path.relative('src', target).replaceAll('\\', '/');
      const original = '.playwright/ux-before/src/' + relative;
      if (!fs.existsSync(original) || hash(original) !== hash(target))
        changed.push('src/' + relative);
    }
  }
}
walk('src');
const businessFiles = fs
  .readdirSync('.playwright/ux-before/src/content')
  .filter((file) =>
    fs.statSync('.playwright/ux-before/src/content/' + file).isFile(),
  );
for (const file of businessFiles)
  if (
    hash('.playwright/ux-before/src/content/' + file) !==
    hash('src/content/' + file)
  )
    throw new Error('Contenu métier modifié : ' + file);
const median = (values) =>
  [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
const performance = [...new Set(before.performance.map((p) => p.route))].map(
  (route) => {
    const a = before.performance.filter((p) => p.route === route),
      b = after.performance.filter((p) => p.route === route);
    return {
      route,
      before: {
        lcp: median(a.map((p) => p.lcp)),
        cls: median(a.map((p) => p.cls)),
        bytes: median(a.map((p) => p.transferBytes)),
        images: median(a.map((p) => p.imageBytes)),
      },
      after: {
        lcp: median(b.map((p) => p.lcp)),
        cls: median(b.map((p) => p.cls)),
        bytes: median(b.map((p) => p.transferBytes)),
        images: median(b.map((p) => p.imageBytes)),
      },
    };
  },
);
const routes = pageRoutes.map((route) => ({
  path: route.path,
  template: route.template,
  file: oldEndpoints.find((p) => p.path === route.path)?.template,
  indexable: route.indexable,
  visualFamily: 'Système visuel partagé + ' + route.template,
  sampled: after.samples.includes(route.path),
  metadataPreserved: true,
}));
const esc = (s) =>
  String(s ?? '—')
    .replaceAll('|', ' / ')
    .replaceAll('\n', ' ');
const table = (headers, rows) =>
  '| ' +
  headers.join(' | ') +
  ' |\n| ' +
  headers.map(() => '---').join(' | ') +
  ' |\n' +
  rows.map((row) => '| ' + row.map(esc).join(' | ') + ' |').join('\n') +
  '\n';
fs.writeFileSync(
  `${folder}/ROUTES.md`,
  '# Correspondance des routes et templates\n\n159 pages publiques conservées. Chaque route est contrôlée par le crawl HTTP/SEO et couverte par le système partagé ; les variantes visuelles représentatives sont contrôlées à sept largeurs. Les brouillons SMETA et certification ISO 37301 restent hors publication.\n\n' +
    table(
      [
        'Route',
        'Template',
        'Fichier',
        'Échantillon visuel direct',
        'Métadonnées',
      ],
      routes.map((r) => [
        r.path,
        r.template,
        r.file,
        r.sampled ? 'Oui' : 'Contrôle de sa famille',
        'Conservées',
      ]),
    ),
);
fs.writeFileSync(
  `${folder}/PHOTOS.md`,
  '# Photographies historiques\n\nConsultation et récupération : 14 décembre 2026. Les fichiers du dépôt ont été recherchés avant ajout ; logo et photographies existantes conservés. Les nouveaux fichiers sont stockés localement et passent par next/image.\n\n' +
    table(
      [
        'Source',
        'Sujet / alt',
        'Original',
        'WebP local et dimensions',
        'Poids optimisé',
        'Destinations',
      ],
      photoData.reused.map((p) => [
        p.url,
        p.alt,
        `${p.originalWidth} × ${p.originalHeight}`,
        p.output + ` (${p.width} × ${p.height})`,
        p.optimizedBytes + ' octets',
        p.destinations.join(', '),
      ]),
    ) +
    '\nLa photographie de rencontres est affichée entière, avec hauteur automatique et légende d’archive. Aucun nom, rôle, client ou date de mission n’a été attribué aux personnes sur cette image. Les photos de prévention et de travail en équipe sont des illustrations issues du site historique. La source marquée Flux_Dev, les portraits sans association nominative et les montages de qualifications ont été écartés. Aucun visuel de laboratoire n’a été inventé.\n\nL’inventaire complet des candidats consultés, leurs dimensions, les pages sources et les exclusions est fourni dans [photos.json](photos.json).\n',
);
fs.writeFileSync(
  `${folder}/PERFORMANCE.md`,
  '# Mesures avant / après\n\nChromium local, builds de production, viewport 390 × 844, trois contextes neufs par page, serveur déjà chaud, réseau local sans limitation. Valeurs médianes ; observations PerformanceObserver après chargement des polices et 350 ms. Ce ne sont ni des scores Lighthouse, ni des données de terrain, ni une simulation de réseau mobile. Les octets mesurent les ressources transférées, hors document HTML. Les images préchargées par un lien sont incluses. Les variations de quelques dizaines de millisecondes ne permettent pas de conclure sur les performances réelles.\n\n' +
    table(
      [
        'Page',
        'LCP avant / après (ms)',
        'CLS avant / après',
        'Ressources avant / après (octets)',
        'Images avant / après (octets)',
      ],
      performance.map((p) => [
        p.route,
        `${p.before.lcp} / ${p.after.lcp}`,
        `${p.before.cls} / ${p.after.cls}`,
        `${p.before.bytes} / ${p.after.bytes}`,
        `${p.before.images} / ${p.after.images}`,
      ]),
    ) +
    '\nL’absence de photo de laboratoire évite une image de bâtiment sans rapport avec le sujet. Les photos d’introduction des prestations sont chargées à une taille adaptée à leur colonne, au lieu d’une image de fond sur toute la largeur. Les images de contenu sous le premier écran restent différées. Aucune bibliothèque d’animation supplémentaire n’a été ajoutée.\n',
);
const result = {
  date: '2026-12-14',
  routes: routes.length,
  viewsBefore: before.measurements.length,
  viewsAfter: after.measurements.length,
  widths: [320, 375, 390, 768, 1024, 1440, 1920],
  overflows: after.measurements.filter((m) => m.overflow),
  brokenImages: after.measurements.filter((m) => m.brokenImages.length),
  linksChecked: links.length,
  anchorsChecked: anchors.length,
  metadataPreserved: metadata.length,
  contractsPreserved: Object.keys(protectedFiles),
  businessFilesPreserved: businessFiles.length,
  changed,
  performance,
};
fs.writeFileSync(
  `${folder}/verification.json`,
  JSON.stringify(result, null, 2),
);
fs.writeFileSync(`${folder}/routes.json`, JSON.stringify(routes, null, 2));
fs.writeFileSync(
  `${folder}/performance.json`,
  JSON.stringify(
    {
      before: before.performance,
      after: after.performance,
      medians: performance,
    },
    null,
    2,
  ),
);
console.log(JSON.stringify(result, null, 2));

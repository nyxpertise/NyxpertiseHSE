// Reads a running site like a search engine and stops on any SEO regression.
//   npm run seo:check                          the site online
//   npm run seo:check -- http://localhost:3100 a local production build
//   -- --json file.json                        also saves the full inventory
import fs from 'node:fs';

const args = process.argv.slice(2);
const jsonAt = args.indexOf('--json');
const jsonFile = jsonAt >= 0 ? args.splice(jsonAt, 2)[1] : undefined;
const site = 'https://nyxpertisehse.com';
const base = (args[0] ?? site).replace(/\/$/, '');
const errors = [];
const warnings = [];
const fail = (text) => errors.push(text);
const warn = (text) => warnings.push(text);

const get = (path, headers) =>
  fetch(base + path, {
    headers,
    redirect: 'manual',
    signal: AbortSignal.timeout(30_000),
  });
const decode = (text = '') =>
  text
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
const attribute = (tag, name) =>
  decode(new RegExp(`\\s${name}="([^"]*)"`, 'i').exec(tag)?.[1]);
/** The path of an address of the site, without a trailing slash. */
const pathOf = (url) => {
  const { origin, pathname, search } = new URL(url, site);
  return origin === site ? (pathname.replace(/\/$/, '') || '/') + search : url;
};
async function pool(items, work) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let item = queue.shift(); item !== undefined; item = queue.shift())
        await work(item);
    }),
  );
}

function read(path, response, html) {
  const head = html.split('</head>')[0];
  const metas = [...head.matchAll(/<meta [^>]*>/g)].map(([tag]) => tag);
  const meta = (name) =>
    metas
      .filter(
        (tag) =>
          (attribute(tag, 'name') || attribute(tag, 'property')) === name,
      )
      .map((tag) => attribute(tag, 'content'));
  const links = [...head.matchAll(/<link [^>]*>/g)].map(([tag]) => tag);
  const body = html
    .slice(head.length)
    .replace(/<script[\s\S]*?<\/script>/g, '');
  const main = /<main[\s\S]*<\/main>/.exec(body)?.[0] ?? body;
  return {
    path,
    status: response.status,
    robotsHeader: response.headers.get('x-robots-tag'),
    lang: /<html[^>]*lang="([^"]+)"/.exec(html)?.[1],
    titles: [...head.matchAll(/<title>([^<]*)/g)].map((m) => decode(m[1])),
    descriptions: meta('description'),
    robots: meta('robots'),
    og: ['og:title', 'og:description', 'og:url', 'og:image'].map(
      (n) => meta(n)[0],
    ),
    twitter: meta('twitter:card')[0],
    canonicals: links
      .filter((tag) => attribute(tag, 'rel') === 'canonical')
      .map((tag) => attribute(tag, 'href')),
    alternates: Object.fromEntries(
      links
        .filter((tag) => attribute(tag, 'hrefLang'))
        .map((tag) => [attribute(tag, 'hrefLang'), attribute(tag, 'href')]),
    ),
    headings: [...main.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1])),
    withoutAlt: [...body.matchAll(/<img [^>]*>/g)].filter(
      ([tag]) => !/\salt="/.test(tag),
    ).length,
    // Every size offered, plus the image shown when a page is shared.
    images: [
      ...[...html.matchAll(/<(?:img|link) [^>]*>/g)].flatMap(([tag]) => [
        tag.startsWith('<img') ? attribute(tag, 'src') : undefined,
        ...(attribute(tag, 'srcSet') || attribute(tag, 'imageSrcSet') || '')
          .split(/,\s+/)
          .map((item) => item.split(' ')[0]),
      ]),
      ...meta('og:image'),
    ].filter((url) => url && !url.startsWith('data:')),
    hrefs: [...body.matchAll(/<a [^>]*>/g)].map(([tag]) => ({
      href: attribute(tag, 'href'),
      nofollow: /nofollow/.test(attribute(tag, 'rel')),
    })),
    mainHrefs: [...main.matchAll(/<a [^>]*>/g)].map(([tag]) =>
      attribute(tag, 'href'),
    ),
    schemas: [
      ...html.matchAll(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
      ),
    ].map((m) => m[1]),
    words: main
      .replace(/<[^>]+>/g, ' ')
      .split(/\s+/)
      .filter(Boolean).length,
  };
}

// 1. Robots and sitemap.
const robotsText = await (await get('/robots.txt')).text();
if (!robotsText.includes(`Sitemap: ${site}/sitemap.xml`))
  fail('robots.txt does not name the sitemap');
if (/^Disallow: \/\s*$/m.test(robotsText)) fail('robots.txt blocks the site');
if (/Disallow: \/(shop|list|contents|index|_next)/.test(robotsText))
  fail('robots.txt hides removed addresses or resources from search engines');
const listed = [
  ...(await (await get('/sitemap.xml')).text()).matchAll(/<loc>([^<]+)/g),
].map((m) => m[1]);
if (!listed.length) fail('the sitemap is empty');
if (new Set(listed).size !== listed.length)
  fail('the sitemap repeats addresses');
for (const url of listed)
  if (!url.startsWith(`${site}/`) || /[?#]|\/api\//.test(url))
    fail(`unexpected address in the sitemap: ${url}`);
const sitemap = new Set(listed.map(pathOf));

// 2. Every page of the sitemap, then every page linked from them.
const pages = new Map();
const others = new Map();
let round = [...new Set(['/', '/en', ...sitemap])];
while (round.length) {
  const found = new Set();
  await pool(round, async (path) => {
    const response = await get(path);
    const type = response.headers.get('content-type') ?? '';
    if (response.status !== 200 || !type.includes('text/html')) {
      others.set(path, response.status);
      if (response.status !== 200) fail(`${path} answers ${response.status}`);
      await response.arrayBuffer();
      return;
    }
    const page = read(path, response, await response.text());
    pages.set(path, page);
    for (const { href } of page.hrefs) {
      if (!href || /^(#|mailto:|tel:)/.test(href)) continue;
      const target = pathOf(href).split('#')[0];
      if (target.startsWith('/')) found.add(target || '/');
    }
  });
  round = [...found].filter((path) => !pages.has(path) && !others.has(path));
}

// 3. Each page alone.
const seen = { title: new Map(), description: new Map() };
const incoming = new Map([...pages.keys()].map((path) => [path, new Set()]));
const editorial = new Map([...pages.keys()].map((path) => [path, new Set()]));
for (const page of pages.values()) {
  const { path } = page;
  const noindex = /noindex/.test(page.robots.join());
  page.indexable = !noindex;
  if (page.robotsHeader) fail(`${path}: X-Robots-Tag ${page.robotsHeader}`);
  if (page.robots.length !== 1)
    fail(`${path}: ${page.robots.length} robots tags`);
  if (/nofollow/.test(page.robots.join())) fail(`${path}: nofollow page`);
  if (noindex === sitemap.has(path))
    fail(
      `${path}: ${noindex ? 'noindex page in' : 'indexable page missing from'} the sitemap`,
    );
  if (page.canonicals.length !== 1 || !page.canonicals[0]?.startsWith(site))
    fail(`${path}: canonical ${page.canonicals.join() || 'missing'}`);
  else if (pathOf(page.canonicals[0]) !== path)
    fail(`${path}: canonical points to ${page.canonicals[0]}`);
  const language = /^\/en(\/|$)/.test(path) ? 'en' : 'fr';
  if (page.lang !== language) fail(`${path}: lang="${page.lang}"`);
  if (page.titles.length !== 1 || !page.titles[0]) fail(`${path}: title`);
  if (page.descriptions.length !== 1 || !page.descriptions[0])
    fail(`${path}: description`);
  if (page.og.some((value) => !value) || !page.twitter)
    fail(`${path}: social tags`);
  if (page.headings.filter((level) => level === 1).length !== 1)
    fail(`${path}: ${page.headings.filter((level) => level === 1).length} H1`);
  if (page.headings.some((level, i) => i && level > page.headings[i - 1] + 1))
    warn(`${path}: heading level skipped (${page.headings.join('')})`);
  if (page.withoutAlt) fail(`${path}: ${page.withoutAlt} images without alt`);
  if (!noindex) {
    if (page.titles[0]?.length > 65)
      warn(`${path}: title of ${page.titles[0].length} characters`);
    const size = page.descriptions[0]?.length ?? 0;
    if (size < 110 || size > 165)
      warn(`${path}: description of ${size} characters`);
    if (page.words < 200) warn(`${path}: ${page.words} words`);
    for (const [kind, text] of [
      ['title', page.titles[0]],
      ['description', page.descriptions[0]],
    ]) {
      if (seen[kind].has(text))
        fail(`${path}: same ${kind} as ${seen[kind].get(text)}`);
      seen[kind].set(text, path);
    }
  }
  page.types = [];
  for (const text of page.schemas) {
    try {
      const data = JSON.parse(text);
      page.types.push(...[data['@type']].flat());
      if (
        data['@type'] === 'Article' &&
        !(data.datePublished <= data.dateModified)
      )
        fail(`${path}: article without valid dates`);
      if (/"(aggregateRating|review)"/.test(text))
        fail(`${path}: ratings in structured data`);
    } catch {
      fail(`${path}: invalid JSON-LD`);
    }
  }
  if (!page.types.includes('Organization'))
    fail(`${path}: no Organization data`);
  if (path !== '/' && path !== '/en' && !page.types.includes('BreadcrumbList'))
    warn(`${path}: no BreadcrumbList`);
  for (const { href, nofollow } of page.hrefs) {
    if (!href || /^(#|mailto:|tel:)/.test(href)) continue;
    const target = pathOf(href).split('#')[0];
    if (!target.startsWith('/')) continue;
    if (nofollow) fail(`${path}: nofollow link to ${href}`);
    if (target.includes('?')) fail(`${path}: link with parameters ${href}`);
    if (target !== path) incoming.get(target)?.add(path);
  }
  for (const href of page.mainHrefs) {
    const target = href && pathOf(href).split('#')[0];
    if (target !== path) editorial.get(target)?.add(path);
  }
}

// 4. Languages: both versions exist, answer each other and share one status.
for (const page of pages.values()) {
  const { fr, en, 'x-default': fallback } = page.alternates;
  if (!fr || !en || fallback !== fr) {
    fail(`${page.path}: hreflang ${JSON.stringify(page.alternates)}`);
    continue;
  }
  if (![fr, en].map(pathOf).includes(page.path))
    fail(`${page.path}: hreflang without itself`);
  for (const url of [fr, en]) {
    const other = pages.get(pathOf(url));
    if (!other) fail(`${page.path}: hreflang to a missing page ${url}`);
    else if (
      JSON.stringify(other.alternates) !== JSON.stringify(page.alternates)
    )
      fail(`${page.path}: hreflang not returned by ${url}`);
    else if (other.indexable !== page.indexable)
      fail(`${page.path}: indexing differs from ${url}`);
  }
}

// 5. Links received.
for (const [path, from] of incoming) {
  pages.get(path).incoming = from.size;
  pages.get(path).editorial = editorial.get(path).size;
  if (!from.size && path !== '/') fail(`${path}: orphan page`);
  else if (pages.get(path).indexable && editorial.get(path).size < 2)
    warn(`${path}: ${editorial.get(path).size} link(s) from page contents`);
}

// 6. Addresses left by the former site: gone, without redirect or empty page.
for (const path of [
  '/shop/gruffly/predictional011444142052',
  '/list/012008932542',
  '/contents/reform',
  '/index.php?shop/gyall/bulldozed133229441399',
  '/index.php???list/041007308228',
  '/index.php?contents/reform/',
  '/?shop/gyall/bulldozed133229441399',
]) {
  const response = await get(path);
  if (![404, 410].includes(response.status))
    fail(`${path} answers ${response.status}`);
}
for (const path of ['/n-existe-pas', '/en/does-not-exist']) {
  const { status } = await get(path);
  if (status !== 404) fail(`${path} answers ${status}`);
}
for (const [path, target] of [
  ['/solutions/legalnyx', '/solutions/leganyx'],
  ['/solutions/legalnyx/demande-demo', '/solutions/leganyx/demande-demo'],
]) {
  const response = await get(path);
  const to = new URL(response.headers.get('location') ?? '/', base).pathname;
  if (response.status !== 308 || to !== target)
    fail(`${path}: ${response.status} to ${to}`);
}
// 7. Images, in the formats asked for by crawlers and by browsers. On the site
// online, this also prepares them on the server before the next visitor.
const images = new Map();
for (const page of pages.values())
  for (const url of page.images) images.set(pathOf(url), page.path);
await pool(images.keys(), async (path) => {
  if (!path.startsWith('/'))
    return fail(`${images.get(path)}: outside image ${path}`);
  for (const accept of ['*/*', 'image/avif,image/webp,*/*']) {
    const response = await get(path, { accept });
    await response.arrayBuffer();
    const type = response.headers.get('content-type') ?? '';
    if (response.status !== 200 || !type.startsWith('image/'))
      fail(`${images.get(path)}: image ${path} answers ${response.status}`);
  }
});

// 8. Files that must never be readable.
for (const path of [
  '/.env',
  '/.env.local',
  '/.git/config',
  '/package.json',
  '/.next/BUILD_ID',
]) {
  const { status } = await get(path);
  if (status === 200) fail(`${path} is public`);
}

const list = [...pages.values()];
console.log(
  `${base}: ${list.length} pages, ${list.filter((p) => p.indexable).length} indexable, ${sitemap.size} in the sitemap, ${images.size} image addresses.`,
);
for (const text of warnings) console.log(`- to review: ${text}`);
for (const text of errors) console.log(`- ERROR ${text}`);
console.log(`${errors.length} errors, ${warnings.length} points to review.`);
if (jsonFile)
  fs.writeFileSync(
    jsonFile,
    JSON.stringify(
      list
        .map(
          ({
            path,
            status,
            indexable,
            titles,
            descriptions,
            words,
            incoming,
            editorial,
            types,
          }) => ({
            path,
            status,
            indexable,
            title: titles[0],
            description: descriptions[0],
            words,
            incoming,
            editorial,
            types,
          }),
        )
        .sort((a, b) => a.path.localeCompare(b.path)),
      null,
      1,
    ),
  );
process.exitCode = errors.length ? 1 : 0;

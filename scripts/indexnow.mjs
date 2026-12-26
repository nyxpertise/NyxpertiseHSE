// Tells Bing, Yandex and the other IndexNow engines which pages changed.
// Run it once the new version is online: npm run indexnow
//   -- --dry-run   shows the pages without sending anything
// The key is public by design: the same value is served at /<key>.txt.
import { createHash } from 'node:crypto';
import fs from 'node:fs';

const site = 'https://nyxpertisehse.com';
const key = 'd47ded1c0e18c154f1d20d948277ae9b';
const keyLocation = `${site}/${key}.txt`;
// What was sent last time. Local file, ignored by Git.
const memory = new URL('../.indexnow.json', import.meta.url);
const dryRun = process.argv.includes('--dry-run');

async function read(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.text();
}
/** Title, description and visible text: a new build alone changes nothing. */
function fingerprint(html) {
  const title = /<title>([^<]*)/.exec(html)?.[1] ?? '';
  const description = /<meta name="description"[^>]*>/.exec(html)?.[0] ?? '';
  const main = (/<main[\s\S]*<\/main>/.exec(html)?.[0] ?? html)
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
  return createHash('sha256')
    .update([title, description, main].join('|'))
    .digest('hex')
    .slice(0, 16);
}

if ((await read(keyLocation)).trim() !== key)
  throw new Error(`The key file is not online yet: ${keyLocation}`);
const urls = [
  ...(await read(`${site}/sitemap.xml`)).matchAll(/<loc>([^<]+)/g),
].map((match) => match[1]);
if (!urls.length) throw new Error('The sitemap is empty.');

const before = fs.existsSync(memory)
  ? JSON.parse(fs.readFileSync(memory, 'utf8'))
  : {};
const now = {};
const queue = [...urls];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let url = queue.shift(); url; url = queue.shift())
      now[url] = fingerprint(await read(url));
  }),
);
const changed = [
  ...urls.filter((url) => now[url] !== before[url]),
  // Pages that left the sitemap are announced too.
  ...Object.keys(before).filter((url) => !now[url]),
];
console.log(`${urls.length} pages read, ${changed.length} to announce.`);
for (const url of changed) console.log(`- ${url}`);
if (changed.length && !dryRun) {
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: new URL(site).host,
      key,
      keyLocation,
      urlList: changed,
    }),
  });
  // 200: accepted. 202: accepted, the key is still being checked.
  if (response.status !== 200 && response.status !== 202)
    throw new Error(`IndexNow answered ${response.status}: nothing recorded.`);
  fs.writeFileSync(memory, JSON.stringify(now, null, 2));
  console.log(`Sent (${response.status}).`);
}

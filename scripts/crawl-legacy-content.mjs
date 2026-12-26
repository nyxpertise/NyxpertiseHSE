import fs from 'node:fs';
const origin = 'https://nyxpertisehse.com';
const folder = '.playwright/editorial-sources';
fs.mkdirSync(folder, { recursive: true });
const records = [];
const decode = (text = '') => text.replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code))).replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16))).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const plain = (html = '') => decode(html.replace(/<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, '').replace(/<\/(?:p|div|h[1-6]|li|section|article|tr)>/gi, '\n').replace(/<[^>]*>/g, ' ')).split('\n').map((line) => line.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n');
async function read(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { 'User-Agent': 'NYXPERTISE-content-audit/1.0 (public read-only inventory)' } });
    const body = await response.text();
    const record = { url, finalUrl: response.url, status: response.status, type: response.headers.get('content-type'), body };
    records.push(record);
    return record;
  } catch (error) { const record = { url, status: null, error: error.message }; records.push(record); return record; }
}
if (process.argv.includes('--resources')) {
  const legacy = JSON.parse(fs.readFileSync(`${folder}/legacy.json`, 'utf8'));
  for (const url of [`${origin}/index.php/sitemap.xml`, `${origin}/index.php/wp-sitemap.xml`, `${origin}/index.php/feed/`, `${origin}/index.php/wp-json/wp/v2/posts?per_page=100`]) await read(url);
  legacy.records.push(...records);
  for (const [index, document] of legacy.documents.entries()) {
    try {
      const response = await fetch(document.url, { signal: AbortSignal.timeout(30000) });
      const file = `${folder}/legacy-document-${index + 1}.pdf`;
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (response.ok && response.headers.get('content-type')?.includes('pdf')) { fs.writeFileSync(file, bytes); document.localFile = file; document.bytes = bytes.length; }
    } catch (error) { document.downloadError = error.message; }
  }
  fs.writeFileSync(`${folder}/legacy.json`, JSON.stringify(legacy, null, 2));
  console.log(JSON.stringify({ documents: legacy.documents, additional: records.map(({url,status,type,body})=>({url,status,type,head:body?.slice(0,100)})) }, null, 2));
  process.exit(0);
}
for (const url of ['https://expertisehse.com/', 'http://expertisehse.com/', 'http://nyxpertisehse.com/', `${origin}/`, `${origin}/robots.txt`, `${origin}/wp-sitemap.xml`, `${origin}/sitemap_index.xml`]) await read(url);
const entities = [];
for (const type of ['pages', 'posts']) {
  for (let page = 1; page <= 20; page++) {
    const response = await read(`${origin}/wp-json/wp/v2/${type}?per_page=100&page=${page}&_fields=id,link,slug,title,content,excerpt,date,modified,author`);
    if (response.status !== 200) break;
    let data; try { data = JSON.parse(response.body); } catch { break; }
    if (!Array.isArray(data)) break;
    for (const entry of data) entities.push({ ...entry, type, text: plain(entry.content?.rendered), headings: [...(entry.content?.rendered ?? '').matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((match) => ({ level: Number(match[1]), text: plain(match[2]) })) });
    if (data.length < 100) break;
  }
}
const seen = new Set();
const queue = new Set([`${origin}/`, ...entities.map((entry) => entry.link)]);
for (const response of records.filter((entry) => entry.body && /xml|sitemap/.test(entry.type ?? entry.url))) for (const match of response.body.matchAll(/<loc>(.*?)<\/loc>/g)) queue.add(decode(match[1]));
const resources = new Set();
while (queue.size && seen.size < 300) {
  const batch = [...queue].slice(0, 4); batch.forEach((url) => queue.delete(url));
  await Promise.all(batch.map(async (url) => {
    let normalized; try { normalized = new URL(url, origin); } catch { return; }
    if (normalized.hostname !== 'nyxpertisehse.com' || /\/(wp-admin|wp-login\.php)|replytocom=/.test(normalized.href)) return;
    normalized.hash = '';
    if (/\.(?:pdf|docx?|pptx?|xlsx?)$/i.test(normalized.pathname)) { resources.add(normalized.href); return; }
    if (/\.(?:png|jpe?g|svg|webp|gif|css|js|woff2?|xmlrpc\.php)$/i.test(normalized.pathname)) return;
    if (seen.has(normalized.href)) return;
    seen.add(normalized.href);
    const response = records.find((entry) => entry.url === normalized.href) ?? await read(normalized.href);
    if (!response.body || response.status !== 200) return;
    if ((response.type ?? '').includes('xml')) for (const match of response.body.matchAll(/<loc>(.*?)<\/loc>/g)) queue.add(decode(match[1]));
    if (!(response.type ?? '').includes('html')) return;
    response.title = plain(response.body.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '');
    response.text = plain(response.body);
    response.headings = [...response.body.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((match) => ({ level: Number(match[1]), text: plain(match[2]) }));
    response.links = [...new Set([...response.body.matchAll(/href=["']([^"']+)["']/gi)].map((match) => decode(match[1])))];
    for (const link of response.links) {
      let next; try { next = new URL(link, response.finalUrl); } catch { continue; }
      if (next.hostname === 'nyxpertisehse.com' && /^https?:/.test(next.protocol)) queue.add(next.href);
    }
  }));
}
const documents = [];
for (const url of resources) {
  try { const response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(15000) }); documents.push({ url, status: response.status, finalUrl: response.url, type: response.headers.get('content-type') }); }
  catch (error) { documents.push({ url, error: error.message }); }
}
const result = { fetchedAt: new Date().toISOString(), records, entities, documents, truncated: queue.size > 0, remaining: [...queue] };
fs.writeFileSync(`${folder}/legacy.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify({ responses: records.length, wordpressEntities: entities.length, documents: documents.length, remaining: queue.size, pages: records.filter((record) => record.text).map(({ url, finalUrl, title, status }) => ({ url, finalUrl, title, status })), errors: records.filter((record) => !record.status || record.status >= 400).map(({ url, status, error }) => ({ url, status, error })) }, null, 2));

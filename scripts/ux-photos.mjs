import fs from 'node:fs';
import sharp from 'sharp';
const folder = '.playwright/ux-photos';
fs.mkdirSync(folder, { recursive: true });
const sources = [
  'https://nyxpertisehse.com/',
  'https://nyxpertisehse.com/?page_id=4226',
  'https://nyxpertisehse.com/?p=5693',
  'https://nyxpertisehse.com/?page_id=5080',
];
const candidates = new Map();
for (const url of sources) {
  const html = await (await fetch(url)).text();
  fs.writeFileSync(`${folder}/${sources.indexOf(url)}.html`, html);
  for (const m of html.matchAll(
    /https?:[^\s"'<>]+\/wp-content\/uploads\/[^\s"'<>]+?\.(?:jpe?g|png|webp)/gi,
  )) {
    const source = m[0].replace(/-\d+x\d+(?=\.(?:jpe?g|png|webp)$)/i, '');
    if (!candidates.has(source))
      candidates.set(source, { url: source, sourcePages: [url] });
    else candidates.get(source).sourcePages.push(url);
  }
}
const images = [];
for (const [index, candidate] of [...candidates.values()].entries()) {
  try {
    const response = await fetch(candidate.url, {
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) continue;
    const bytes = Buffer.from(await response.arrayBuffer());
    const meta = await sharp(bytes).metadata();
    const file = `${folder}/${index}.jpg`;
    if (meta.width < 500 || meta.height < 280) continue;
    await sharp(bytes)
      .rotate()
      .resize({ width: 1400, withoutEnlargement: true })
      .jpeg({ quality: 88 })
      .toFile(file);
    images.push({
      ...candidate,
      index,
      file,
      width: meta.width,
      height: meta.height,
      originalBytes: bytes.length,
    });
  } catch {}
}
const thumbs = [];
for (const img of images) {
  const thumb = await sharp(img.file)
    .resize(280, 180, { fit: 'contain', background: '#f4f8fc' })
    .toBuffer();
  const caption = Buffer.from(
    `<svg width="280" height="30"><rect width="280" height="30" fill="white"/><text x="5" y="20" font-size="15">${img.index} — ${img.width} × ${img.height}</text></svg>`,
  );
  thumbs.push({
    input: thumb,
    left: (images.indexOf(img) % 4) * 280,
    top: Math.floor(images.indexOf(img) / 4) * 210,
  });
  thumbs.push({
    input: caption,
    left: (images.indexOf(img) % 4) * 280,
    top: Math.floor(images.indexOf(img) / 4) * 210 + 180,
  });
}
await sharp({
  create: {
    width: 1120,
    height: Math.max(210, Math.ceil(images.length / 4) * 210),
    channels: 3,
    background: 'white',
  },
})
  .composite(thumbs)
  .png()
  .toFile(`${folder}/sheet.png`);
fs.writeFileSync(`${folder}/inventory.json`, JSON.stringify(images, null, 2));
console.log(
  JSON.stringify(
    images.map(({ index, url, width, height }) => ({
      index,
      url,
      width,
      height,
    })),
  ),
);

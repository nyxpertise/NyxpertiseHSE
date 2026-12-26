import fs from 'node:fs';
import sharp from 'sharp';
const audit = JSON.parse(fs.readFileSync('.playwright/ux-after/audit.json'));
const items = [];
for (let i = 0; i < audit.samples.length; i++) {
  const input = await sharp(`.playwright/ux-after/${i}-1440.png`)
    .extract({ left: 0, top: 0, width: 1440, height: 900 })
    .resize(360, 225)
    .toBuffer();
  items.push({ input, left: (i % 4) * 360, top: Math.floor(i / 4) * 250 });
  const caption = Buffer.from(
    `<svg width="360" height="25"><rect width="360" height="25" fill="white"/><text x="4" y="17" font-size="11">${i} ${audit.samples[i]}</text></svg>`,
  );
  items.push({
    input: caption,
    left: (i % 4) * 360,
    top: Math.floor(i / 4) * 250 + 225,
  });
}
await sharp({
  create: {
    width: 1440,
    height: Math.ceil(audit.samples.length / 4) * 250,
    channels: 3,
    background: 'white',
  },
})
  .composite(items)
  .png()
  .toFile('.playwright/ux-after/overview.png');
for (const [name, index] of [
  ['home', 0],
  ['offering', 6],
  ['laboratory', 7],
  ['contact', 27],
  ['faq', 26],
]) {
  const composites = [];
  for (const [i, phase] of ['before', 'after'].entries()) {
    const image = await sharp(`.playwright/ux-${phase}/${index}-390.png`)
      .extract({ left: 0, top: 0, width: 390, height: 1400 })
      .toBuffer();
    composites.push({ input: image, left: i * 390, top: 0 });
  }
  await sharp({
    create: { width: 780, height: 1400, channels: 3, background: 'white' },
  })
    .composite(composites)
    .png()
    .toFile(`.playwright/ux-after/compare-${name}.png`);
}
console.log('Planche des 31 variantes et comparaisons mobile générées.');
fs.mkdirSync('docs/ux/screenshots', { recursive: true });
for (const name of [
  'overview',
  'compare-home',
  'compare-offering',
  'compare-laboratory',
  'compare-contact',
  'compare-faq',
])
  await sharp(`.playwright/ux-after/${name}.png`)
    .webp({ quality: 85 })
    .toFile(`docs/ux/screenshots/${name}.webp`);

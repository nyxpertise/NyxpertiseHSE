import fs from 'node:fs';
import sharp from 'sharp';
const inventory = JSON.parse(
  fs.readFileSync('.playwright/ux-photos/inventory.json'),
);
fs.mkdirSync('public/images/historical', { recursive: true });
fs.mkdirSync('docs/ux', { recursive: true });
const choices = [
  [
    29,
    'prevention-industrielle',
    'Casques de protection — illustration de la prévention industrielle',
    [
      '/services/audit-certification',
      '/services/formation-professionnelle',
      '/services/inspection-controle-reglementaire',
      '/services/environnement-qhse',
    ],
  ],
  [
    37,
    'travail-equipe',
    'Échange de travail autour d’une table — photographie d’illustration',
    [
      '/services/conseil-accompagnement-iso',
      '/services/lean-management',
      '/services/veille-reglementaire-conformite',
    ],
  ],
  [
    34,
    'rencontres-terrain',
    'Rencontres et activités de terrain — archives du site NYXPERTISE HSE',
    ['/secteurs/activites-portuaires'],
  ],
];
const reused = [];
for (const [index, name, alt, destinations] of choices) {
  const original = inventory.find((i) => i.index === index);
  const bytes = Buffer.from(await (await fetch(original.url)).arrayBuffer());
  const output = `public/images/historical/${name}.webp`;
  await sharp(bytes)
    .rotate()
    .resize({ width: index === 34 ? 1400 : 1280, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(output);
  const meta = await sharp(output).metadata();
  reused.push({
    ...original,
    output,
    alt,
    destinations,
    width: meta.width,
    height: meta.height,
    originalWidth: original.width,
    originalHeight: original.height,
    optimizedBytes: fs.statSync(output).size,
  });
}
fs.writeFileSync(
  'docs/ux/photos.json',
  JSON.stringify(
    {
      date: '2026-12-14',
      inventory: inventory.map((item) => {
        const entry = { ...item };
        delete entry.file;
        return entry;
      }),
      reused,
      excluded: [
        'Flux_Dev : image générée, non traitée comme photo authentique',
        'Portrait sans association nominative établie : non réattribué',
        'Montages de normes et qualifications : non utilisés comme preuves',
        'Aucune photographie de laboratoire attestée disponible : composition sans nouvelle photo pour ce domaine',
      ],
    },
    null,
    2,
  ),
);
console.log(reused.map((i) => ({ file: i.output, bytes: i.optimizedBytes })));

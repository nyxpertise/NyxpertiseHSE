type Photo = { src: string; alt: string };
const file = (name: string) => `/images/photos/${name}.webp`;
const photo = (name: string, alt: string): Photo => ({
  src: file(name),
  alt: `${alt} — image d’illustration`,
});

/** One photo per service, showing its activity. Sources: docs/PHOTOS.md. */
export const serviceVisuals: Record<string, Photo> = {
  'conseil-accompagnement-iso': photo(
    'service-conseil-v2',
    'Trois professionnels échangent autour d’une table',
  ),
  'audit-certification': photo(
    'service-audit-v2',
    'Deux professionnels casqués consultent un document dans un entrepôt',
  ),
  'formation-professionnelle': photo(
    'service-formation-v2',
    'Une session de formation dans une salle équipée d’un écran',
  ),
  'inspection-controle-reglementaire': photo(
    'service-inspection-v2',
    'Une personne casquée examine de grands tuyaux métalliques',
  ),
  'veille-reglementaire-conformite': photo(
    'service-veille-v2',
    'Une pile de documents repérés par des languettes de couleur',
  ),
  'expertise-laboratoires': photo(
    'service-laboratoires-v2',
    'Une scientifique observe un échantillon au microscope',
  ),
  'lean-management': photo(
    'service-lean-v2',
    'Une équipe organise des notes de couleur sur une vitre',
  ),
  'environnement-qhse': photo(
    'centrale-solaire-ouarzazate',
    'La centrale solaire Noor, à Ouarzazate',
  ),
  'marquage-ce': photo(
    'service-marquage-ce',
    'Un technicien assemble des équipements électriques',
  ),
  'certification-produits': photo(
    'service-certification-produits',
    'Un technicien mesure une pièce mécanique',
  ),
};
/** Two more photos on the same subject for the wall of each service. */
const related: Record<string, string[]> = {
  'conseil-accompagnement-iso': ['cabinet-terrain-v2', 'ressources-guides-v2'],
  'audit-certification': ['article-audit-interne-v2', 'terrain-echange-v2'],
  'formation-professionnelle': ['cabinet-reunion-v2', 'cabinet-terrain-v2'],
  'inspection-controle-reglementaire': [
    'cabinet-terrain-v2',
    'chantier-pont-settat',
  ],
  'veille-reglementaire-conformite': [
    'article-veille-reglementaire-v2',
    'ressources-documents',
  ],
  'expertise-laboratoires': [
    'service-certification-produits',
    'article-certification-iso-v2',
  ],
  'lean-management': ['ressources-eclairages', 'service-marquage-ce'],
  'environnement-qhse': ['terrain-echange-v2', 'service-laboratoires-v2'],
  'marquage-ce': ['service-certification-produits', 'ressources-documents'],
  'certification-produits': ['service-marquage-ce', 'service-laboratoires-v2'],
};
/** Photos for the wall of a service, its own first. */
export const wallPhotos = (slug: string) => {
  const own = serviceVisuals[slug];
  return own ? [own.src, ...(related[slug] ?? []).map(file)] : [];
};
export const servicesVisual = {
  front: serviceVisuals['audit-certification']!,
  back: serviceVisuals['conseil-accompagnement-iso']!,
};
/** Photo tiles of the services index; the other services get a plain colour. */
export const mosaicPhotos: Record<string, string> = Object.fromEntries(
  [
    'conseil-accompagnement-iso',
    'formation-professionnelle',
    'lean-management',
    'environnement-qhse',
  ].map((slug) => [slug, serviceVisuals[slug]!.src]),
);

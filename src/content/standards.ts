import { certifications } from './certifications';
export const standards = [
  ...certifications.map(({ slug, code, title }) => ({ slug, code, title })),
  {
    slug: 'iso-37301',
    code: 'ISO 37301',
    title: 'Management de la conformité',
  },
  {
    slug: 'iso-17025',
    code: 'ISO/IEC 17025',
    title: 'Compétence des laboratoires',
  },
  {
    slug: 'iso-17020',
    code: 'ISO/IEC 17020',
    title: 'Fonctionnement des organismes d’inspection',
  },
  { slug: 'iso-31000', code: 'ISO 31000', title: 'Management du risque' },
  { slug: 'iso-39001', code: 'ISO 39001', title: 'Sécurité routière' },
  { slug: 'iso-26001', code: 'ISO 26001', title: 'Responsabilité sociétale' },
];
export const standardLabel = (slug: string) =>
  standards.find((standard) => standard.slug === slug)?.code ?? slug;
/** "ISO 9001 — Management de la qualité" */
export const standardName = (slug: string) => {
  const standard = standards.find((item) => item.slug === slug);
  return standard ? `${standard.code} — ${standard.title}` : slug;
};
export const standardServicePath = (slug: string) =>
  slug === 'iso-17025'
    ? '/services/expertise-laboratoires/iso-17025'
    : `/services/conseil-accompagnement-iso/${slug}`;

import { certifications } from '@/content/certifications';
import { standards, standardServicePath } from '@/content/standards';
import { pageRoutes } from '@/config/routes.config';

import { standardImages, type StandardImage } from '@/content/standard-images';
export type StripStandard = {
  code: string;
  href: string;
  image?: StandardImage;
};
const published = new Set<string>(pageRoutes.map((page) => page.path));
const candidates: StripStandard[] = standards.map(({ slug, code }) => ({
  code,
  image: standardImages[slug],
  href: certifications.some((item) => item.slug === slug)
    ? '/certifications/' + slug
    : slug === 'iso-17020'
      ? '/services/inspection-controle-reglementaire/iso-17020'
      : standardServicePath(slug),
}));
export const stripStandards: StripStandard[] = [
  ...new Map(
    candidates
      .filter((item) => item.code.startsWith('ISO') && published.has(item.href))
      .map((item) => [
        item.code.toUpperCase().replace(/\s+/g, '').replace('ISO/IEC', 'ISO'),
        item,
      ]),
  ).values(),
];

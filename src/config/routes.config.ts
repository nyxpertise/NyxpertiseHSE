import { services } from '@/content/services';
import { extraOfferings } from '@/content/service-extensions';
import { certifications } from '@/content/certifications';
import { sectors } from '@/content/sectors';
import { articles } from '@/content/articles';
import { editorialPages } from '@/content/extended-pages';
import { locations } from '@/content/locations';
import { newActivities, draftActivities } from '@/content/new-activities';
export type RouteEntry = {
  path: `/${string}`;
  title: string;
  description: string;
  category: string;
  template: string;
  existing: boolean;
  indexable: boolean;
};
const main = [
  ['/', 'NYXPERTISE HSE — Conseil, audit et formation au Maroc'],
  ['/a-propos', 'Le cabinet — Une expertise ancrée dans le terrain'],
  ['/services', 'Nos expertises — Conseil, audit, formation et conformité'],
  ['/certifications', 'Certifications ISO au Maroc'],
  ['/secteurs', 'Nos secteurs d’intervention'],
  ['/solutions', 'Solutions de conformité réglementaire'],
  ['/solutions/leganyx', 'LEGANYX — Pilotage digital de votre conformité'],
  ['/solutions/veille-reglementaire', 'Solutions de veille réglementaire'],
  ['/zones-intervention', 'Zones d’intervention — Un accompagnement au Maroc'],
  ['/actualites', 'Actualités et éclairages'],
  ['/ressources', 'Ressources — Guides pratiques ISO, audit et conformité'],
  ['/contact', 'Contact — Échangeons sur votre projet'],
  ['/demande-devis', 'Demander un devis — Votre projet QHSE au Maroc'],
  ['/mentions-legales', 'Mentions légales'],
  ['/politique-confidentialite', 'Politique de confidentialité'],
] as const;
export const pageRoutes: RouteEntry[] = [
  ...main.map(([path, title]) => ({
    path,
    title,
    description: `Découvrez ${title.toLowerCase()} avec NYXPERTISE HSE et préparez une démarche adaptée à vos activités et à vos équipes.`,
    category: 'Pages principales',
    template: 'Page dédiée',
    existing: true,
    indexable: !['/mentions-legales', '/politique-confidentialite'].includes(
      path,
    ),
  })),
  ...services.flatMap((service): RouteEntry[] => [
    {
      path: `/services/${service.slug}`,
      title: `${service.title} au Maroc`,
      description: service.description,
      category: service.title,
      template: 'ServiceDetail',
      existing: !newActivities.some((item) => item.slug === service.slug),
      indexable: true,
    },
    ...service.offerings.map((offering): RouteEntry => ({
      path: `/services/${service.slug}/${offering.slug}`,
      title: `${offering.title} au Maroc`,
      description: offering.description,
      category: service.title,
      template:
        service.number === '03'
          ? 'OfferingDetail / formation'
          : service.number === '04'
            ? 'OfferingDetail / inspection en développement'
            : 'OfferingDetail',
      existing: !extraOfferings[service.slug]?.some(
        (item) => item.slug === offering.slug,
      ),
      indexable: true,
    })),
  ]),
  ...certifications.map((item): RouteEntry => ({
    path: `/certifications/${item.slug}`,
    title: `Certification ${item.code} au Maroc — ${item.title}`,
    description: item.description,
    category: 'Certifications',
    template: 'CertificationPage',
    existing: item.slug !== 'iso-22301',
    indexable: true,
  })),
  ...sectors.map((item): RouteEntry => ({
    path: `/secteurs/${item.slug}`,
    title: `${item.title} — Accompagnement QHSE au Maroc`,
    description: item.description,
    category: 'Secteurs',
    template: 'SectorPage',
    existing: ![
      'laboratoires-essais-etalonnage',
      'laboratoires-environnementaux',
      'organismes-techniques',
      'institutions-publiques',
    ].includes(item.slug),
    indexable: true,
  })),
  ...articles.map((item): RouteEntry => ({
    path: `/actualites/${item.slug}`,
    title: item.title,
    description: item.description,
    category: 'Articles',
    template: 'ArticlePage',
    existing: true,
    indexable: true,
  })),
  ...editorialPages.map((item): RouteEntry => ({
    path: item.path,
    title: item.title,
    description: item.description,
    category: item.category,
    template: 'EditorialPage',
    existing: false,
    indexable: !item.noIndex,
  })),
  ...locations.map((item): RouteEntry => ({
    path: `/zones-intervention/${item.slug}`,
    title: item.title,
    description: item.intro,
    category: 'Zones d’intervention',
    template: 'LocationPage',
    existing: false,
    indexable: item.validated,
  })),
  {
    path: '/ressources/faq',
    title: 'FAQ — Conseil ISO, audit, formation et conformité',
    description:
      'Recherchez les réponses à vos questions sur le conseil ISO, la certification, les audits, la formation, l’inspection et LEGANYX au Maroc.',
    category: 'Ressources',
    template: 'FaqDirectory',
    existing: false,
    indexable: true,
  },
  {
    path: '/ressources/organismes-controle',
    title: 'Organismes et autorités de contrôle au Maroc : le répertoire',
    description:
      'Autorités, agences, laboratoires, organismes d’inspection, fédérations et référentiels internationaux : un répertoire pour vous repérer dans la conformité au Maroc.',
    category: 'Ressources',
    template: 'OrganismsPage',
    existing: false,
    indexable: true,
  },
  {
    path: '/solutions/leganyx/demande-demo',
    title: 'Demander une démonstration LEGANYX',
    description:
      'Présentez votre organisation et vos besoins pour découvrir le périmètre disponible de LEGANYX et étudier le suivi digital de votre conformité.',
    category: 'Solutions',
    template: 'DemoPage',
    existing: false,
    indexable: false,
  },
  {
    path: '/plan-du-site',
    title: 'Plan du site NYXPERTISE HSE',
    description:
      'Retrouvez les pages du cabinet, les services, les certifications, les secteurs, les solutions et les ressources NYXPERTISE HSE.',
    category: 'Navigation',
    template: 'SiteMapPage',
    existing: false,
    indexable: true,
  },
];
export const technicalRoutes = ['/sitemap.xml', '/robots.txt'] as const;
export const draftRoutes = draftActivities.map((item) => item.path);
export const apiRoutes = [
  '/api/contact',
  '/api/devis',
  '/api/demande-demo',
] as const;

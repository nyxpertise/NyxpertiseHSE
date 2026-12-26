import { certifications } from '@/content/certifications';
import { services } from '@/content/services';
import { sectors } from '@/content/sectors';

export type NavigationItem = Readonly<{
  label: string;
  href: `/${string}`;
  children?: readonly Readonly<{ label: string; href: `/${string}` }>[];
  groups?: readonly Readonly<{
    label: string;
    href: `/${string}`;
    children: readonly Readonly<{ label: string; href: `/${string}` }>[];
  }>[];
}>;

const certificationNavigation: NavigationItem = {
  label: 'Certifications',
  href: '/certifications',
  children: [
    ...certifications.map((certification) => ({
      label: `${certification.code} — ${certification.title}`,
      href: `/certifications/${certification.slug}` as const,
    })),
    {
      label: 'LL-C Certification',
      href: '/certifications/ll-c-certification',
    },
    {
      label: 'Processus de certification',
      href: '/certifications/processus-certification',
    },
  ],
};

const sectionNavigation = [
  {
    label: 'Le cabinet',
    href: '/a-propos',
    children: [
      { label: 'Notre équipe', href: '/notre-equipe' },
      { label: 'Nos partenaires', href: '/nos-partenaires' },
    ],
  },
  {
    label: 'Nos expertises',
    href: '/services',
    groups: [
      ...services
        .filter((service) => Number(service.number) <= 6)
        .sort(
          (first, second) =>
            Number(second.slug === 'expertise-laboratoires') -
            Number(first.slug === 'expertise-laboratoires'),
        )
        .map((service) => ({
          label: service.shortTitle,
          href: `/services/${service.slug}` as const,
          children: service.offerings.slice(0, 5).map((item) => ({
            label: item.title,
            href: `/services/${service.slug}/${item.slug}` as const,
          })),
        })),
      {
        label: 'Performance, QHSE et produits',
        href: '/services',
        children: services
          .filter((service) => Number(service.number) > 6)
          .map((service) => ({
            label: service.title,
            href: `/services/${service.slug}` as const,
          })),
      },
    ],
  },
  {
    label: 'Secteurs',
    href: '/secteurs',
    children: sectors.map((item) => ({
      label: item.title,
      href: `/secteurs/${item.slug}` as const,
    })),
  },
  {
    label: 'Solutions',
    href: '/solutions',
    children: [
      { label: 'LEGANYX', href: '/solutions/leganyx' },
      {
        label: 'Demander une démonstration',
        href: '/solutions/leganyx/demande-demo',
      },
    ],
  },
  {
    label: 'Ressources',
    href: '/ressources',
    children: [
      { label: 'Actualités', href: '/actualites' },
      { label: 'Guides', href: '/ressources/guides' },
      { label: 'Documents', href: '/ressources/documents' },
      { label: 'FAQ', href: '/ressources/faq' },
      {
        label: 'Organismes et autorités',
        href: '/ressources/organismes-controle',
      },
    ],
  },
] as const satisfies readonly NavigationItem[];

export const navigation: readonly NavigationItem[] = [
  { label: 'Accueil', href: '/' },
  ...sectionNavigation.slice(0, 2),
  certificationNavigation,
  ...sectionNavigation.slice(2),
];

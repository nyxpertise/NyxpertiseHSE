import { siteConfig } from '@/config/site.config';
import { certifications } from '@/content/certifications';
import { company } from '@/content/company';
import { sectors } from '@/content/sectors';
import { services } from '@/content/services';
import { siteConfig as englishConfig } from '@/en/config/site.config';
import { certifications as englishCertifications } from '@/en/content/certifications';
import { sectors as englishSectors } from '@/en/content/sectors';
import { services as englishServices } from '@/en/content/services';
import { englishPath } from '@/i18n/paths';
import { absoluteUrl } from '@/lib/seo/metadata';

export const dynamicParams = false;
export const dynamic = 'force-static';
export function generateStaticParams() {
  return [{ lang: 'fr' }, { lang: 'en' }];
}

type Path = `/${string}`;
type Item = { title: string; description: string; slug: string };

const languages = {
  fr: {
    config: siteConfig,
    path: (path: Path) => path,
    services,
    certifications,
    sectors,
    labels: {
      address: 'Adresse',
      phone: 'Téléphone',
      email: 'E-mail',
      note: 'Les certificats ISO sont délivrés par des organismes distincts, pas par NYXPERTISE HSE.',
      services: 'Expertises',
      certifications: 'Certifications préparées',
      sectors: 'Secteurs',
      links: 'Liens utiles',
      contact: 'Contact',
      quote: 'Demander un devis',
      about: 'Le cabinet',
      legal: 'Mentions légales',
      privacy: 'Politique de confidentialité',
      all: 'Toutes les pages',
    },
  },
  en: {
    config: englishConfig,
    path: englishPath,
    services: englishServices,
    certifications: englishCertifications,
    sectors: englishSectors,
    labels: {
      address: 'Address',
      phone: 'Phone',
      email: 'E-mail',
      note: 'ISO certificates are issued by separate bodies, not by NYXPERTISE HSE.',
      services: 'Services',
      certifications: 'Certifications we prepare you for',
      sectors: 'Sectors',
      links: 'Useful links',
      contact: 'Contact',
      quote: 'Request a quote',
      about: 'About the firm',
      legal: 'Legal notice',
      privacy: 'Privacy policy',
      all: 'All pages',
    },
  },
};

/** The home page as Markdown. The proxy serves it at the address of the home
 * page to the assistants that ask for `text/markdown`. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lang: string }> },
) {
  const site = languages[(await params).lang === 'en' ? 'en' : 'fr'];
  const { labels } = site;
  const url = (path: Path) => absoluteUrl(site.path(path));
  const list = (folder: string, items: readonly Item[]) =>
    items
      .map(
        ({ title, description, slug }) =>
          `- [${title}](${url(`/${folder}/${slug}`)}): ${description}`,
      )
      .join('\n');
  const links = [
    [labels.contact, url('/contact')],
    [labels.quote, url('/demande-devis')],
    [labels.about, url('/a-propos')],
    [labels.legal, url('/mentions-legales')],
    [labels.privacy, url('/politique-confidentialite')],
    [labels.all, absoluteUrl('/llms.txt')],
  ];
  return new Response(
    `# ${company.name}

> ${site.config.description}

- ${labels.address}: ${company.address}, Maroc
- ${labels.phone}: [${company.phone}](tel:${company.phoneHref})
- ${labels.email}: [${company.email}](mailto:${company.email})

${labels.note}

## ${labels.services}

${list('services', site.services)}

## ${labels.certifications}

${list(
  'certifications',
  site.certifications.map((item) => ({
    ...item,
    title: `${item.code}, ${item.title}`,
  })),
)}

## ${labels.sectors}

${list('secteurs', site.sectors)}

## ${labels.links}

${links.map(([label, href]) => `- [${label}](${href})`).join('\n')}
`,
    {
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        // One home page for search engines, whatever its format.
        Link: `<${url('/')}>; rel="canonical"`,
        Vary: 'Accept',
        // Never kept by a shared cache, which could show it to a visitor.
        'Cache-Control': 'private, no-store',
      },
    },
  );
}

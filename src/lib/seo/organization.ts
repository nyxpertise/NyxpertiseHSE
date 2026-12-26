import { siteConfig } from '@/config/site.config';
import { certifications } from '@/content/certifications';
import { company } from '@/content/company';
import { services } from '@/content/services';
import { absoluteUrl } from './metadata';
import type { StructuredData } from './structured-data';

export const organizationId = `${absoluteUrl('/')}#organization`;
/** Points to the full description of the firm, present on every page. */
export const organizationReference = {
  '@type': 'Organization',
  '@id': organizationId,
  name: company.name,
  url: absoluteUrl('/'),
};
export const areaServed = { '@type': 'Country', name: 'Maroc' };

const [streetAddress = '', addressLocality = ''] = company.address.split(', ');

export const organization: StructuredData = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness'],
  '@id': organizationId,
  name: company.name,
  slogan: company.tagline,
  description: siteConfig.description,
  url: absoluteUrl('/'),
  logo: absoluteUrl('/images/brand/nyxpertise-logo.jpeg'),
  image: absoluteUrl('/images/brand/nyxpertise-logo.jpeg'),
  email: company.email,
  telephone: company.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress,
    addressLocality,
    addressCountry: 'MA',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: company.phone,
    email: company.email,
    url: absoluteUrl('/contact'),
    areaServed: 'MA',
  },
  areaServed,
  knowsAbout: [
    ...services.map((service) => service.title),
    ...certifications.map(({ code, title }) => `${code} — ${title}`),
  ],
};

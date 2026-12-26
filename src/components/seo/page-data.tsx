import type { Metadata } from 'next';
import { locale } from '@/i18n/locale';
import { absoluteUrl } from '@/lib/seo/metadata';
import { organizationId } from '@/lib/seo/organization';
import { JsonLd } from './json-ld';

/** Tells search engines and AI assistants what kind of page this is. */
export function PageData({
  type,
  metadata,
}: {
  type: 'AboutPage' | 'CollectionPage' | 'ContactPage' | 'WebPage';
  metadata: Metadata;
}) {
  const url = String(metadata.alternates?.canonical);
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': type,
        '@id': `${url}#webpage`,
        name: String(metadata.title),
        description: String(metadata.description),
        url,
        inLanguage: locale,
        isPartOf: { '@id': `${absoluteUrl('/')}#website` },
        publisher: { '@id': organizationId },
      }}
    />
  );
}

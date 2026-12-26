import { notFound } from 'next/navigation';
import { sectors } from '@/content/sectors';
import { SectorDetail } from '@/features/sectors/components/sector-detail';
import { JsonLd } from '@/components/seo/json-ld';
import { absoluteUrl, createMetadata } from '@/lib/seo/metadata';
import { areaServed, organizationReference } from '@/lib/seo/organization';

export const dynamicParams = false;
export function generateStaticParams() {
  return sectors.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function resolve({ params }: Props) {
  const { slug } = await params;
  const item = sectors.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return item;
}
export async function generateMetadata(props: Props) {
  const item = await resolve(props);
  return createMetadata({
    title: `${item.title} — Accompagnement QHSE au Maroc`,
    description: item.description,
    path: `/secteurs/${item.slug}`,
  });
}
export default async function SectorPage(props: Props) {
  const item = await resolve(props);
  return (
    <>
      <SectorDetail sector={item} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: `${item.title} — Accompagnement QHSE au Maroc`,
          description: item.description,
          url: absoluteUrl(`/secteurs/${item.slug}`),
          audience: { '@type': 'BusinessAudience', name: item.title },
          provider: organizationReference,
          areaServed,
        }}
      />
    </>
  );
}

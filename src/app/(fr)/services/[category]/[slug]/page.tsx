import { notFound } from 'next/navigation';
import { getService, services } from '@/content/services';
import { OfferingDetail } from '@/features/services/components/offering-detail';
import { createMetadata } from '@/lib/seo/metadata';
export const dynamicParams = false;
export function generateStaticParams() {
  return services.flatMap((service) =>
    service.offerings.map((offering) => ({
      category: service.slug,
      slug: offering.slug,
    })),
  );
}
type Props = { params: Promise<{ category: string; slug: string }> };
async function resolve({ params }: Props) {
  const { category, slug } = await params;
  const service = getService(category);
  const offering = service?.offerings.find((item) => item.slug === slug);
  if (!service || !offering) notFound();
  return { service, offering };
}
export async function generateMetadata(props: Props) {
  const { service, offering } = await resolve(props);
  return createMetadata({
    title: `${offering.title} au Maroc`,
    description: offering.description,
    path: `/services/${service.slug}/${offering.slug}`,
  });
}
export default async function OfferingPage(props: Props) {
  const { service, offering } = await resolve(props);
  return <OfferingDetail service={service} offering={offering} />;
}

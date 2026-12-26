import { notFound } from 'next/navigation';
import { getService, services } from '@/content/services';
import { ServiceDetail } from '@/features/services/components/service-detail';
import { createMetadata } from '@/lib/seo/metadata';
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((service) => ({ category: service.slug }));
}
type Props = { params: Promise<{ category: string }> };
export async function generateMetadata({ params }: Props) {
  const { category } = await params;
  const service = getService(category);
  if (!service) notFound();
  return createMetadata({
    title: `${service.title} au Maroc`,
    description: service.description,
    path: `/services/${service.slug}`,
    image: service.image as `/${string}`,
  });
}
export default async function ServicePage({ params }: Props) {
  const { category } = await params;
  const service = getService(category);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}

import { PageData } from '@/components/seo/page-data';
import { ServicesPage } from '@/features/services/components/services-page';
import { createMetadata } from '@/lib/seo/metadata';
export const metadata = createMetadata({
  title: 'Nos expertises : conseil, audit, formation et conformité',
  description:
    'Découvrez les quatre pôles NYXPERTISE HSE et notre offre de veille réglementaire au Maroc. Des démarches adaptées aux réalités de votre entreprise.',
  path: '/services',
  image: '/images/photos/service-audit-v2.webp',
});
export default function Page() {
  return (
    <>
      <ServicesPage />
      <PageData type="CollectionPage" metadata={metadata} />
    </>
  );
}

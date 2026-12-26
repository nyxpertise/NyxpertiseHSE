import { PageData } from '@/components/seo/page-data';
import { CertificationsPage } from '@/features/certifications/components/certifications-page';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({
  title: 'Accompagnement aux certifications ISO au Maroc',
  description:
    'ISO 9001, 14001, 45001, 27001, 22000, 50001, 37001 et 13485 : trouvez le référentiel adapté et préparez votre démarche avec NYXPERTISE HSE.',
  path: '/certifications',
});

export default function Page() {
  return (
    <>
      <CertificationsPage />
      <PageData type="CollectionPage" metadata={metadata} />
    </>
  );
}

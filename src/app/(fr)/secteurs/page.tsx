import { PageData } from '@/components/seo/page-data';
import { SectorsPage } from '@/features/sectors/components/sectors-page';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({
  title: 'Nos secteurs d’intervention au Maroc',
  description:
    'Industrie, agroalimentaire, BTP, énergie, logistique et services : un accompagnement QHSE adapté aux enjeux de votre secteur.',
  path: '/secteurs',
});

export default function Page() {
  return (
    <>
      <SectorsPage />
      <PageData type="CollectionPage" metadata={metadata} />
    </>
  );
}

import { PageData } from '@/components/seo/page-data';
import { createMetadata } from '@/lib/seo/metadata';
import { SolutionsPage } from '@/features/solutions/components/solutions-page';
export const metadata = createMetadata({
  title: 'Nos solutions — LEGANYX et démonstration',
  description:
    'Découvrez LEGANYX, la solution présentée par NYXPERTISE HSE pour piloter votre conformité réglementaire au Maroc, et demandez une démonstration.',
  path: '/solutions',
});
export default function Page() {
  return (
    <>
      <SolutionsPage />
      <PageData type="CollectionPage" metadata={metadata} />
    </>
  );
}

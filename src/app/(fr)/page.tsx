import { PageData } from '@/components/seo/page-data';
import { LegalnyxPreview } from '@/features/solutions/components/legalnyx-preview';
import { HomePageContent } from '@/features/home/components/home-page';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({
  title: 'Conseil, audit & conformité au Maroc',
  path: '/',
  image: '/images/photos/port-tanger-med.webp',
});

export default function HomePage() {
  return (
    <>
      <HomePageContent solutionPreview={<LegalnyxPreview />} />
      <PageData type="WebPage" metadata={metadata} />
    </>
  );
}

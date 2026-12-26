import { PageData } from '@/components/seo/page-data';
import { AboutPage } from '@/features/about/components/about-page';
import { createMetadata } from '@/lib/seo/metadata';
export const metadata = createMetadata({
  title: 'Le cabinet — Une expertise ancrée dans le terrain',
  description:
    'Découvrez NYXPERTISE HSE, cabinet de conseil, audit et formation au Maroc. Une approche technique, humaine et organisationnelle de la performance.',
  path: '/a-propos',
});
export default function Page() {
  return (
    <>
      <AboutPage />
      <PageData type="AboutPage" metadata={metadata} />
    </>
  );
}

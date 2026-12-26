import { PageData } from '@/components/seo/page-data';
import { NewsPage } from '@/features/resources/components/news-page';
import { createMetadata } from '@/lib/seo/metadata';
export const metadata = createMetadata({
  title: 'Regards & éclairages — Management, audit et conformité',
  description:
    'Des éclairages pratiques sur les démarches ISO, les audits internes et l’organisation de la conformité réglementaire.',
  path: '/actualites',
});
export default function Page() {
  return (
    <>
      <NewsPage />
      <PageData type="CollectionPage" metadata={metadata} />
    </>
  );
}

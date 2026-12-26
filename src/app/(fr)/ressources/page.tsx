import { PageData } from '@/components/seo/page-data';
import { createMetadata } from '@/lib/seo/metadata';
import { ResourcesPage } from '@/features/resources/components/resources-page';
export const metadata = createMetadata({
  title: 'Ressources — Guides pratiques ISO, audit et conformité',
  description:
    'Retrouvez les guides et les repères NYXPERTISE HSE pour préparer votre projet de management, d’audit ou de conformité.',
  path: '/ressources',
});
export default function Page() {
  return (
    <>
      <ResourcesPage />
      <PageData type="CollectionPage" metadata={metadata} />
    </>
  );
}

import { PageData } from '@/components/seo/page-data';
import { createMetadata } from '@/lib/seo/metadata';
import { LegalnyxPage } from '@/features/solutions/components/legalnyx-page';
export const metadata = createMetadata({
  title: 'LEGANYX — Pilotage digital de votre conformité',
  description:
    'Centralisez vos exigences réglementaires et structurez le suivi de vos obligations avec LEGANYX, la solution présentée par NYXPERTISE HSE.',
  path: '/solutions/leganyx',
});
export default function Page() {
  return (
    <>
      <LegalnyxPage />
      <PageData type="WebPage" metadata={metadata} />
    </>
  );
}

import { PageData } from '@/components/seo/page-data';
import { ContactPageContent } from '@/features/contact/components/contact-page';
import { createMetadata } from '@/lib/seo/metadata';
export const metadata = createMetadata({
  title: 'Demander un devis — Votre projet QHSE au Maroc',
  description:
    'Présentez votre besoin à NYXPERTISE HSE et construisons un accompagnement adapté en conseil ISO, audit, formation ou conformité réglementaire.',
  path: '/demande-devis',
});
export default function QuotePage() {
  return (
    <>
      <ContactPageContent quote />
      <PageData type="ContactPage" metadata={metadata} />
    </>
  );
}

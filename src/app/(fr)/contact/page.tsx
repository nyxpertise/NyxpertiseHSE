import { PageData } from '@/components/seo/page-data';
import { ContactPageContent } from '@/features/contact/components/contact-page';
import { createMetadata } from '@/lib/seo/metadata';
export const metadata = createMetadata({
  title: 'Contact — Échangeons sur votre projet',
  description:
    'Contactez Hassani Mohammed, directeur et auditeur chez NYXPERTISE HSE à Casablanca. Conseil ISO, audit, formation et conformité au Maroc.',
  path: '/contact',
});
export default function ContactPage() {
  return (
    <>
      <ContactPageContent />
      <PageData type="ContactPage" metadata={metadata} />
    </>
  );
}

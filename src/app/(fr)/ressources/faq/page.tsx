import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { FaqDirectory } from '@/features/resources/components/faq-directory';
import styles from '@/features/resources/components/faq-directory.module.css';
import { JsonLd } from '@/components/seo/json-ld';
import { faqItems } from '@/content/faq';
import { absoluteUrl, createMetadata } from '@/lib/seo/metadata';
export const metadata = createMetadata({
  title: 'FAQ — Conseil ISO, audit, formation et conformité',
  description:
    'Recherchez les réponses à vos questions sur le conseil ISO, la certification, les audits, la formation, l’inspection et LEGANYX au Maroc.',
  path: '/ressources/faq',
});
export default function FaqPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Ressources', href: '/ressources' },
              { label: 'Questions fréquentes' },
            ]}
          />
          <p className={styles.kicker}>
            {faqItems.length} questions, réponses claires
          </p>
          <h1>Les réponses à vos questions</h1>
          <p>
            Conseil, certification, formation ou conformité : retrouvez les
            repères pour préparer votre projet.
          </p>
        </div>
      </section>
      <FaqDirectory />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': `${absoluteUrl('/ressources/faq')}#faq`,
          url: absoluteUrl('/ressources/faq'),
          mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }}
      />
    </>
  );
}

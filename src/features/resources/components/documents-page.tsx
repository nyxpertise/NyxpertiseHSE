import Link from 'next/link';
import { Presentation, GraduationCap, BellRing } from 'lucide-react';
import { InquiryForm } from '@/components/forms/inquiry-form';
import { JsonLd } from '@/components/seo/json-ld';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import type { EditorialPage } from '@/content/extended-pages';
import { absoluteUrl } from '@/lib/seo/metadata';
import styles from './documents-page.module.css';

const topics = [
  {
    label: 'Un programme de formation',
    text: 'Public, objectifs et déroulé',
    icon: GraduationCap,
  },
  {
    label: 'La présentation d’une mission',
    text: 'Démarche, étapes et livrables',
    icon: Presentation,
  },
  {
    label: 'Des modalités de veille',
    text: 'Périmètre, registre et suivi',
    icon: BellRing,
  },
];
const links = [
  { label: 'Lire les guides pratiques', href: '/ressources/guides' },
  { label: 'Consulter les questions fréquentes', href: '/ressources/faq' },
  {
    label: 'Explorer les formations',
    href: '/services/formation-professionnelle',
  },
] as const;

export function DocumentsPage({ page }: { page: EditorialPage }) {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs
            items={[
              ...(page.parent ? [page.parent] : []),
              { label: 'Documentation' },
            ]}
          />
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.kicker}>Sur demande, gratuitement</p>
              <h1>{page.title}</h1>
              <p className={styles.lead}>
                Choisissez le document utile à votre projet : nous vous
                répondons avec les informations disponibles.
              </p>
            </div>
            <ul className={styles.sheets}>
              {topics.map(({ label, text, icon: Icon }) => (
                <li key={label}>
                  <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
                  <strong>{label}</strong>
                  <span>{text}</span>
                  <i aria-hidden="true" />
                  <i aria-hidden="true" />
                  <i aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className={`container ${styles.body}`}>
        <div className={styles.form}>
          <InquiryForm initialService="Documentation" source={page.path} />
        </div>
        <div className={styles.aside}>
          <h2>Une documentation adaptée à votre demande</h2>
          <p>
            Aucune brochure ni catalogue téléchargeable n’est actuellement
            publié sur cette page. Demandez ici les informations disponibles
            pour votre projet.
          </p>
          <p>
            Précisez le domaine, le référentiel éventuel, le public concerné et
            les informations recherchées.
          </p>
          <h2>Des repères consultables en ligne</h2>
          <p>
            Les fiches de services décrivent les objectifs, le déroulement
            proposé et les livrables à cadrer. Les guides et les questions
            fréquentes vous aident à préparer votre premier échange.
          </p>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${absoluteUrl(page.path)}#webpage`,
          name: page.title,
          description: page.description,
          url: absoluteUrl(page.path),
          isPartOf: { '@id': `${absoluteUrl('/')}#website` },
        }}
      />
    </>
  );
}

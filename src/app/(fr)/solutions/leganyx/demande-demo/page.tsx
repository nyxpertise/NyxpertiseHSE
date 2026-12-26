import { PageData } from '@/components/seo/page-data';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { InquiryForm } from '@/components/forms/inquiry-form';
import { LeganyxLogo } from '@/features/solutions/components/leganyx-logo';
import styles from '@/features/solutions/components/demo-page.module.css';
import { createMetadata } from '@/lib/seo/metadata';
export const metadata = createMetadata({
  title: 'Demander une démonstration LEGANYX',
  description:
    'Présentez votre organisation et vos besoins pour découvrir le périmètre disponible de LEGANYX et étudier le suivi digital de votre conformité.',
  path: '/solutions/leganyx/demande-demo',
  noIndex: true,
});
export default function DemoPage() {
  return (
    <section className={styles.page}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <Breadcrumbs
            items={[
              { label: 'Solutions', href: '/solutions' },
              { label: 'LEGANYX', href: '/solutions/leganyx' },
              { label: 'Démonstration' },
            ]}
          />
          <h1>Découvrons vos besoins de conformité</h1>
          <p>
            Décrivez vos activités, vos sites et votre manière actuelle de gérer
            les exigences réglementaires. Ces informations servent à orienter la
            démonstration.
          </p>
        </div>
        <div className={styles.form}>
          <InquiryForm
            mode="demande-demo"
            source="/solutions/leganyx/demande-demo"
          />
        </div>
        <div className={styles.aside}>
          <LeganyxLogo className={styles.logo} />
          <div>
            <h2>Les points à examiner ensemble</h2>
            <ul>
              <li>
                Les exigences et les registres que vous souhaitez organiser.
              </li>
              <li>Les responsables impliqués dans le suivi des obligations.</li>
              <li>
                Les fonctionnalités réellement disponibles et les conditions
                d’accès.
              </li>
            </ul>
            <p>
              L’envoi du formulaire constitue une demande de contact. Il ne crée
              ni compte ni abonnement et ne réserve pas automatiquement de
              créneau.
            </p>
          </div>
        </div>
      </div>
      <PageData type="WebPage" metadata={metadata} />
    </section>
  );
}

import { PageData } from '@/components/seo/page-data';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { ButtonLink } from '@/components/ui/button-link';
import { LeganyxLogo } from '@/features/solutions/components/leganyx-logo';
import styles from '@/features/solutions/components/watch-page.module.css';
import { createMetadata } from '@/lib/seo/metadata';
export const metadata = createMetadata({
  title: 'Solutions de veille réglementaire HSE',
  description:
    'NYXPERTISE HSE vous accompagne dans la veille réglementaire et la structuration de votre démarche de conformité.',
  path: '/solutions/veille-reglementaire',
});
export default function RegulatorySolutionPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <Breadcrumbs
              items={[
                { label: 'Solutions', href: '/solutions' },
                { label: 'Veille réglementaire' },
              ]}
            />
            <h1>
              Les bonnes exigences.
              <br />
              Au bon endroit.
              <br />
              Au bon moment.
            </h1>
            <p>
              Une veille pensée pour vos activités, reliée à une démarche
              concrète de conformité.
            </p>
          </div>
          <LeganyxLogo className={styles.logo} />
        </div>
      </section>
      <section className={`container ${styles.body}`}>
        <h2>Faire de l’information une action utile.</h2>
        <div>
          <p className={styles.lead}>
            NYXPERTISE HSE développe une offre dédiée à la veille réglementaire
            et à la conformité légale. Nous vous accompagnons dans
            l’identification des textes applicables et dans l’organisation de
            leur suivi.
          </p>
          <h3>Un périmètre lié à vos activités</h3>
          <p>
            Installations, équipements, risques et organisation : votre contexte
            constitue le point de départ de la démarche. Le registre des
            exigences doit être un outil de travail exploitable par vos équipes.
          </p>
          <h3>Une continuité entre veille et conformité</h3>
          <p>
            La veille est reliée à l’évaluation des écarts et au suivi des
            actions. Nos solutions digitales, dont LEGANYX, visent à faciliter
            cette organisation.
          </p>
          <ButtonLink href="/services/veille-reglementaire-conformite">
            Découvrir nos prestations
          </ButtonLink>
        </div>
      </section>
      <section className={styles.contact}>
        <div className={`container ${styles.contactGrid}`}>
          <div>
            <h2>Une veille adaptée à vos enjeux.</h2>
            <p>
              Définissons ensemble vos activités, votre périmètre réglementaire
              et vos besoins de suivi.
            </p>
          </div>
          <ButtonLink href="/contact">Échanger avec nous</ButtonLink>
        </div>
      </section>
      <PageData type="WebPage" metadata={metadata} />
    </>
  );
}

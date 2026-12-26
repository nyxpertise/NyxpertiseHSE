import Link from 'next/link';
import { CrossHero } from '@/components/shared/cross-hero';
import { ButtonLink } from '@/components/ui/button-link';
import { servicesVisual } from '@/content/visuals';
import showcase from '@/components/shared/showcase.module.css';
import { ServiceMosaic } from './service-mosaic';
import styles from './services.module.css';

export function ServicesPage() {
  return (
    <>
      <CrossHero
        breadcrumbs={[{ label: 'Nos expertises' }]}
        title="Des expertises qui se complètent. Une performance qui se construit."
        description="Conseil, audit, formation, inspection et veille réglementaire : une approche intégrée pour accompagner votre organisation."
        size="small"
        {...servicesVisual}
      >
        <ButtonLink href="/demande-devis">Demander un devis</ButtonLink>
      </CrossHero>

      <section
        className={`container ${styles.catalogue}`}
        aria-labelledby="catalogue-title"
      >
        <div className={styles.lead}>
          <h2 id="catalogue-title">
            Le bon accompagnement.
            <br />À chaque étape.
          </h2>
          <div>
            <p>
              Nos interventions relient les exigences des référentiels aux
              réalités techniques, humaines et organisationnelles de votre
              entreprise.
            </p>
            <p>
              Vous visez une certification ? Découvrez{' '}
              <Link href="/certifications/iso-9001">
                les étapes de la certification ISO 9001
              </Link>{' '}
              ou <Link href="/certifications">tous les référentiels</Link>.
            </p>
          </div>
        </div>
        <ServiceMosaic />
      </section>

      <section className={showcase.band} aria-labelledby="project-title">
        <div className={`container ${showcase.bandGrid}`}>
          <div>
            <h2 id="project-title">Un besoin spécifique ?</h2>
            <p>
              Définissons ensemble une démarche adaptée à votre organisation, à
              vos priorités et à vos équipes.
            </p>
          </div>
          <div className={showcase.actions}>
            <ButtonLink href="/demande-devis" variant="light">
              Demander un devis
            </ButtonLink>
            <Link href="/contact" className={showcase.bandLink}>
              Contacter le cabinet
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

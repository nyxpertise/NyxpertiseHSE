import Link from 'next/link';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import showcase from '@/components/shared/showcase.module.css';
import { ButtonLink } from '@/components/ui/button-link';
import { SectorDirectory } from './sector-directory';
import styles from './sectors.module.css';

export function SectorsPage() {
  return (
    <>
      <section className={styles.page}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Secteurs' }]} />
          <div className={styles.intro}>
            <h1>
              Comprendre votre métier.
              <br />
              Accompagner vos enjeux.
            </h1>
            <p>
              Les exigences varient. Notre engagement reste le même : une
              approche adaptée à votre activité et à votre réalité
              opérationnelle.
            </p>
          </div>
          <SectorDirectory />
        </div>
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

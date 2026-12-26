import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { ButtonLink } from '@/components/ui/button-link';
import { LeganyxLogo, LeganyxMark } from './leganyx-logo';
import styles from './solutions-page.module.css';

export function SolutionsPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Solutions' }]} />
          <div className={styles.intro}>
            <h1>
              Plus de visibilité.
              <br />
              Plus de maîtrise.
              <br />
              Moins de complexité.
            </h1>
            <div>
              <p>
                Relier l’expertise humaine et les outils digitaux pour vous
                aider à structurer votre démarche de conformité.
              </p>
              <ButtonLink href="/solutions/leganyx">
                Découvrir LEGANYX
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className={styles.stage}>
          <div className="container">
            <LeganyxLogo className={styles.logo} />
          </div>
        </div>
      </section>
      <section className={`container ${styles.paths}`}>
        <Link href="/solutions/leganyx" className={styles.product}>
          <div>
            <h2>LEGANYX</h2>
            <p>
              Une solution dédiée à la gestion des exigences réglementaires, au
              suivi des obligations et à la mise à jour des registres de
              conformité.
            </p>
            <span>
              Découvrir LEGANYX
              <ArrowUpRight size={20} aria-hidden="true" />
            </span>
          </div>
          <LeganyxMark />
        </Link>
        <Link href="/solutions/leganyx/demande-demo" className={styles.demo}>
          <div>
            <h2>Demander une démonstration</h2>
            <p>
              Une présentation pour examiner les usages pertinents, le périmètre
              disponible et les modalités adaptées à votre organisation.
            </p>
            <span>
              Préparer la démonstration
              <ArrowUpRight size={20} aria-hidden="true" />
            </span>
          </div>
        </Link>
      </section>
    </>
  );
}

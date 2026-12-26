import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import showcase from '@/components/shared/showcase.module.css';
import { ButtonLink } from '@/components/ui/button-link';
import { certifications } from '@/content/certifications';
import { standardImages } from '@/content/standard-images';
import { StandardLock } from './standard-lock';
import styles from './certifications-page.module.css';

export function CertificationsPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Certifications' }]} />
          <div className={styles.intro}>
            <h1>
              Des référentiels reconnus.
              <br />
              Un cap pour votre organisation.
            </h1>
            <p>
              Choisissez une démarche alignée avec votre activité, vos priorités
              et vos ambitions.
            </p>
          </div>
          <StandardLock />
        </div>
      </section>

      <section
        className={`container ${styles.standards}`}
        aria-labelledby="standards-title"
      >
        <div className={styles.lead}>
          <h2 id="standards-title">
            Chaque ambition a<br />
            son référentiel.
          </h2>
          <p>
            Nous accompagnons la mise en place, l’amélioration et la préparation
            à la certification de vos systèmes de management.
          </p>
        </div>
        <ul className={styles.board}>
          {certifications.map((item) => {
            const image = standardImages[item.slug];
            return (
              <li key={item.slug}>
                <Link href={`/certifications/${item.slug}`}>
                  {image ? (
                    <Image
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt={item.code}
                      sizes="170px"
                    />
                  ) : (
                    <span className={styles.code}>{item.code}</span>
                  )}
                  <h3>{item.title}</h3>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={styles.roles} aria-labelledby="roles-title">
        <div className="container">
          <h2 id="roles-title">Comprendre l’évaluation indépendante</h2>
          <div className={styles.relay}>
            <div className={styles.prepare}>
              <p className={styles.name}>NYXPERTISE HSE</p>
              <h3>L’accompagnement et les audits internes</h3>
              <p>NYXPERTISE HSE ne délivre pas lui-même ces certifications.</p>
              <Link href="/certifications/processus-certification">
                Processus de certification
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
            </div>
            <div className={styles.certify}>
              <Image
                src="/images/partners/ll-c-certification.svg"
                alt="LL-C Certification"
                width={280}
                height={120}
              />
              <h3>Les prestations et la décision de certification</h3>
              <p>LL-C Certification est un organisme distinct.</p>
              <Link href="/certifications/ll-c-certification">
                LL-C Certification
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`${showcase.band} ${styles.closing}`}
        aria-labelledby="project-title"
      >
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

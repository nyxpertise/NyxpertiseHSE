import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  ScrollText,
  ShieldCheck,
} from 'lucide-react';
import styles from './partners-strip.module.css';

const partners = [
  {
    name: 'LL-C Certification',
    role: 'Certification',
    icon: ShieldCheck,
    title: 'L’évaluation indépendante',
    text: 'Organisme partenaire de certification représenté au Maroc. Il réalise ses évaluations et garde la responsabilité de ses décisions.',
    href: '/certifications/ll-c-certification',
    image: '/images/partners/ll-c-certification.svg',
    width: 280,
    height: 120,
  },
  {
    name: 'WORLDLEX',
    role: 'Veille réglementaire',
    icon: ScrollText,
    title: 'La veille et la conformité',
    text: 'Une offre de veille réglementaire développée en représentation de WORLDLEX, pour suivre les textes qui concernent votre entreprise.',
    href: '/solutions/worldlex',
    image: '/images/partners/worldlex.webp',
    width: 1200,
    height: 828,
  },
] as const;

/** The firm's two international partners, shown before the client reviews. */
export function PartnersStrip() {
  return (
    <section className={styles.section} aria-labelledby="home-partners-title">
      <div className={`${styles.panel} container`}>
        <div className={styles.introduction}>
          <p className={styles.kicker}>Des expertises complémentaires</p>
          <h2 id="home-partners-title">Nos partenariats internationaux</h2>
          <p className={styles.lead}>
            Deux partenaires reconnus prolongent notre accompagnement : la
            certification indépendante et la veille réglementaire.
          </p>
          <Link href="/nos-partenaires" className={styles.all}>
            Découvrir nos partenaires
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ul className={styles.partners}>
          {partners.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <li key={partner.name}>
                <Link href={partner.href} className={styles.partner}>
                  <span className={styles.number} aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className={styles.logoBox}>
                    <Image
                      src={partner.image}
                      alt={partner.name}
                      width={partner.width}
                      height={partner.height}
                      sizes="200px"
                      className={styles.logo}
                    />
                  </span>
                  <span className={styles.role}>
                    <Icon size={14} aria-hidden="true" />
                    {partner.role}
                  </span>
                  <span className={styles.title}>{partner.title}</span>
                  <span className={styles.text}>{partner.text}</span>
                  <span className={styles.more}>
                    En savoir plus
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

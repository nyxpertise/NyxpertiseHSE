import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { ButtonLink } from '@/components/ui/button-link';
import { JsonLd } from '@/components/seo/json-ld';
import { absoluteUrl } from '@/lib/seo/metadata';
import type { EditorialPage } from '@/content/extended-pages';
import showcase from '@/components/shared/showcase.module.css';
import styles from './partners-page.module.css';

const partners = [
  {
    id: 'll-c-certification',
    name: 'LL-C Certification',
    role: 'Certification',
    title: 'L’évaluation indépendante',
    text: 'LL-C Certification est l’organisme partenaire de certification représenté au Maroc. Il garde la responsabilité de ses évaluations et de ses décisions.',
    image: {
      src: '/images/partners/ll-c-certification.svg',
      width: 280,
      height: 120,
    },
    duties: [
      'Réalise les prestations de certification de son périmètre',
      'Prend les décisions de certification',
      'Délivre les certifications',
    ],
    ours: [
      'Conseil et accompagnement',
      'Diagnostics',
      'Audits convenus avec vous',
    ],
    note: 'L’accompagnement ne garantit jamais l’obtention d’une certification.',
    href: '/certifications/ll-c-certification',
  },
  {
    id: 'worldlex',
    name: 'WORLDLEX',
    role: 'Veille réglementaire',
    title: 'La veille réglementaire',
    text: 'NYXPERTISE HSE développe une offre de veille et de conformité en représentation de WORLDLEX, pour les textes qui concernent votre entreprise.',
    image: {
      src: '/images/partners/worldlex.webp',
      width: 1200,
      height: 828,
    },
    duties: [
      'Identification des obligations',
      'Suivi des évolutions applicables à votre périmètre',
    ],
    ours: [
      'Choix des sources et du périmètre avec vos responsables',
      'Définition des modalités de suivi',
    ],
    href: '/solutions/worldlex',
  },
] as const;

function Duties({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <Check size={18} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PartnersPage({ page }: { page: EditorialPage }) {
  return (
    <>
      <section className={showcase.hero}>
        <div className="container">
          <Breadcrumbs
            items={[
              ...(page.parent ? [page.parent] : []),
              { label: page.title },
            ]}
          />
          <div className={showcase.heroGrid}>
            <div className={showcase.heroText}>
              <h1>{page.title}</h1>
              <p>{page.description}</p>
              <ButtonLink href="/contact">Parler de votre projet</ButtonLink>
            </div>
            <ul className={styles.tiles}>
              {partners.map(({ id, name, role, image }) => (
                <li key={id}>
                  <a href={`#${id}`} className={styles.tile}>
                    <Image
                      {...image}
                      alt={name}
                      sizes="(max-width: 700px) 40vw, 260px"
                      preload
                      fetchPriority="high"
                    />
                    <span>
                      {role}
                      <ArrowDown size={18} aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className={`container ${styles.partners}`}>
        {partners.map((partner) => (
          <section
            key={partner.id}
            id={partner.id}
            className={styles.partner}
            aria-labelledby={`${partner.id}-title`}
          >
            <div className={styles.logo}>
              <Image
                {...partner.image}
                alt=""
                sizes="(max-width: 1000px) 260px, 320px"
              />
            </div>
            <div className={styles.body}>
              <p className={styles.name}>{partner.name}</p>
              <h2 id={`${partner.id}-title`}>{partner.title}</h2>
              <p className={styles.text}>{partner.text}</p>
              <div className={styles.duties}>
                <Duties title={partner.name} items={partner.duties} />
                <Duties title="NYXPERTISE HSE" items={partner.ours} />
              </div>
              {'note' in partner && (
                <p className={styles.note}>{partner.note}</p>
              )}
              <Link href={partner.href} className={styles.more}>
                Découvrir {partner.name}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </section>
        ))}
      </div>

      <section className={showcase.band} aria-labelledby="legalnyx-title">
        <div className={`container ${showcase.bandGrid}`}>
          <div>
            <h2 id="legalnyx-title">LEGANYX, une solution digitale</h2>
            <p>
              LEGANYX est une solution de gestion de la conformité, distincte
              des partenaires externes. Son périmètre disponible et les
              modalités d’accès sont précisés lors d’une présentation.
            </p>
          </div>
          <div className={showcase.actions}>
            <ButtonLink href="/solutions/leganyx/demande-demo" variant="light">
              Demander une démonstration
            </ButtonLink>
            <Link href="/solutions/leganyx" className={showcase.bandLink}>
              Découvrir LEGANYX
            </Link>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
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

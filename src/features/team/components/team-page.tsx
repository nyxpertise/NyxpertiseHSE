import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import showcase from '@/components/shared/showcase.module.css';
import { ButtonLink } from '@/components/ui/button-link';
import { JsonLd } from '@/components/seo/json-ld';
import { company, companyStatistics } from '@/content/company';
import type { EditorialPage } from '@/content/extended-pages';
import { absoluteUrl } from '@/lib/seo/metadata';
import styles from './team-page.module.css';

/** The page shows the portrait as long as this file exists. */
const PORTRAIT = '/images/team/mohammed-hassani.webp';

const domains = [
  {
    label: 'Conseil & accompagnement ISO',
    href: '/services/conseil-accompagnement-iso',
  },
  { label: 'Audit & certification', href: '/services/audit-certification' },
  {
    label: 'Formation professionnelle',
    href: '/services/formation-professionnelle',
  },
  {
    label: 'Veille & conformité',
    href: '/services/veille-reglementaire-conformite',
  },
];

export function TeamPage({ page }: { page: EditorialPage }) {
  const hasPortrait = fs.existsSync(
    path.join(process.cwd(), 'public', PORTRAIT),
  );
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.intro}>
            <Breadcrumbs
              items={[
                ...(page.parent ? [page.parent] : []),
                { label: 'Notre équipe' },
              ]}
            />
            <p className={styles.eyebrow}>Notre équipe</p>
            <h1>
              <span>Mohammed</span>
              <span>Hassani</span>
            </h1>
            <p className={styles.role}>
              {company.role}, {company.name}
            </p>
            <p className={styles.lead}>
              Votre interlocuteur pour décrire le contexte de votre projet,
              préciser vos attentes et préparer les prochaines étapes.
            </p>
            <ul className={styles.channels}>
              <li>
                <a href={`mailto:${company.email}`}>
                  <Mail size={18} aria-hidden="true" />
                  {company.email}
                </a>
              </li>
              <li>
                <a href={`tel:${company.phoneHref}`}>
                  <Phone size={18} aria-hidden="true" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a href={`tel:${company.secondPhoneHref}`}>
                  <Phone size={18} aria-hidden="true" />
                  {company.secondPhone}
                </a>
              </li>
            </ul>
          </div>
          <figure className={styles.portrait}>
            {hasPortrait ? (
              <Image
                src={PORTRAIT}
                alt="Mohammed Hassani, directeur et auditeur de NYXPERTISE HSE"
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 900px) 90vw, 460px"
              />
            ) : (
              <span className={styles.initials} aria-hidden="true">
                MH
              </span>
            )}
            <figcaption>{company.address}</figcaption>
          </figure>
        </div>
      </section>

      {companyStatistics.enabled && (
        <section
          className={`container ${styles.figures}`}
          aria-labelledby="figures-title"
        >
          <h2 id="figures-title" className={styles.small}>
            Le cabinet en quelques repères
          </h2>
          <dl>
            {companyStatistics.items.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>{companyStatistics.attribution}.</p>
        </section>
      )}

      <section
        className={`container ${styles.domains}`}
        aria-labelledby="domains-title"
      >
        <h2 id="domains-title">Un seul interlocuteur pour vos projets.</h2>
        <ul>
          {domains.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                {item.label}
                <ArrowRight size={22} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={showcase.band} aria-labelledby="project-title">
        <div className={`container ${showcase.bandGrid}`}>
          <div>
            <h2 id="project-title">Parlons de votre projet</h2>
            <p>
              Qualité, prévention ou conformité : décrivez votre besoin, nous
              préparons la suite avec vous.
            </p>
          </div>
          <div className={showcase.actions}>
            <ButtonLink href="/demande-devis" variant="light">
              Demander un devis
            </ButtonLink>
            <Link href="/contact" className={showcase.bandLink}>
              Écrire à Mohammed Hassani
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
          mainEntity: {
            '@type': 'Person',
            name: 'Mohammed Hassani',
            jobTitle: company.role,
            email: company.email,
            telephone: company.phone,
            ...(hasPortrait ? { image: absoluteUrl(PORTRAIT) } : {}),
            worksFor: { '@id': `${absoluteUrl('/')}#organization` },
          },
        }}
      />
    </>
  );
}

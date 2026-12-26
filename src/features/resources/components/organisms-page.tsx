import Link from 'next/link';
import { ArrowDown } from 'lucide-react';
import { JsonLd } from '@/components/seo/json-ld';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import showcase from '@/components/shared/showcase.module.css';
import { ButtonLink } from '@/components/ui/button-link';
import { organismFamilies, organisms } from '@/content/organisms';
import { absoluteUrl } from '@/lib/seo/metadata';
import { OrganismBadge } from './organism-badge';
import { OrganismDirectory } from './organism-directory';
import styles from './organisms-page.module.css';

export const ORGANISMS_PATH = '/ressources/organismes-controle';
export const ORGANISMS_TITLE =
  'Organismes et autorités de contrôle au Maroc : le répertoire';
export const ORGANISMS_DESCRIPTION =
  'Autorités, agences, laboratoires, organismes d’inspection, fédérations et référentiels internationaux : un répertoire pour vous repérer dans la conformité au Maroc.';

const columns = [0, 1, 2].map((column) =>
  organisms.filter((_, index) => index % 3 === column),
);
const expertise = [
  { label: 'Conseil ISO', href: '/services/conseil-accompagnement-iso' },
  { label: 'Audit', href: '/services/audit-certification' },
  { label: 'Formation', href: '/services/formation-professionnelle' },
  { label: 'Veille réglementaire', href: '/solutions/veille-reglementaire' },
];
const categories = new Set(organisms.map((item) => item.category)).size;
const international = organisms.filter(
  (item) => item.family === 'international',
).length;

export function OrganismsPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <Breadcrumbs
              items={[
                { label: 'Ressources', href: '/ressources' },
                { label: 'Organismes et autorités' },
              ]}
            />
            <p className={styles.kicker}>
              NYXPERTISE HSE · Conseil, audit et formation au Maroc
            </p>
            <h1>
              Votre conformité, <span>avec les bons interlocuteurs.</span>
            </h1>
            <p className={styles.lead}>
              NYXPERTISE HSE accompagne les entreprises dans leurs démarches
              ISO, leurs audits, la formation de leurs équipes et leur veille
              réglementaire. Ce répertoire réunit les autorités, laboratoires,
              organismes d’inspection et fédérations à connaître pour votre
              activité.
            </p>
            <ul className={styles.expertise} aria-label="Nos expertises">
              {expertise.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
            <div className={styles.heroActions}>
              <a href="#repertoire" className={styles.jump}>
                Explorer le répertoire
                <ArrowDown size={18} aria-hidden="true" />
              </a>
              <ButtonLink href="/contact" variant="outline">
                Être accompagné
              </ButtonLink>
            </div>
          </div>
          <div className={styles.wall} aria-hidden="true">
            {columns.map((column, index) => (
              <div className={styles.wallColumn} key={index}>
                {[0, 1].map((copy) => (
                  <ul key={copy}>
                    {column.map((item) => (
                      <li key={item.id}>
                        <OrganismBadge organism={item} size="wall" />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="container">
          <dl className={styles.stats}>
            <div>
              <dt>Organismes et ressources</dt>
              <dd>{organisms.length}</dd>
            </div>
            <div>
              <dt>Familles d’acteurs</dt>
              <dd>{organismFamilies.length}</dd>
            </div>
            <div>
              <dt>Catégories</dt>
              <dd>{categories}</dd>
            </div>
            <div>
              <dt>Repères internationaux</dt>
              <dd>{international}</dd>
            </div>
          </dl>
        </div>
      </section>

      <OrganismDirectory />

      <section
        className={`${showcase.band} ${showcase.soft}`}
        aria-labelledby="organisms-cta"
      >
        <div className={`container ${showcase.bandGrid}`}>
          <div>
            <h2 id="organisms-cta">
              Quels textes et quels contrôles vous concernent ?
            </h2>
            <p>
              Nous vous aidons à identifier vos obligations et à organiser votre
              veille réglementaire.{' '}
              <Link href="/solutions/veille-reglementaire">
                Découvrir la veille réglementaire
              </Link>
              .
            </p>
          </div>
          <ButtonLink href="/contact">Échangeons sur votre projet</ButtonLink>
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': `${absoluteUrl(ORGANISMS_PATH)}#webpage`,
          name: ORGANISMS_TITLE,
          description: ORGANISMS_DESCRIPTION,
          url: absoluteUrl(ORGANISMS_PATH),
          isPartOf: { '@id': `${absoluteUrl('/')}#website` },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: organisms.length,
            itemListElement: organisms.map((item, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: item.name,
              url: item.url,
            })),
          },
        }}
      />
    </>
  );
}

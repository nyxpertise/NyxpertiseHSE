import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { FaqList } from '@/components/shared/faq-list';
import { ButtonLink } from '@/components/ui/button-link';
import { InquiryForm } from '@/components/forms/inquiry-form';
import { JsonLd } from '@/components/seo/json-ld';
import { absoluteUrl } from '@/lib/seo/metadata';
import { areaServed, organizationReference } from '@/lib/seo/organization';
import type { Offering, Service } from '@/content/services';
import { inspectionNotice, serviceDetails } from '@/content/service-details';
import { serviceMethods } from '@/content/editorial-offerings';
import { standards } from '@/content/standards';
import { wallPhotos } from '@/content/visuals';
import { MissionExplorer } from './mission-explorer';
import { ServiceClosing } from './service-closing';
import { ServiceWall } from './service-wall';
import styles from './service-detail.module.css';

const defaultSteps = [
  {
    title: 'Cadrer votre besoin',
    text: 'Un premier échange pour comprendre vos activités, votre contexte et vos objectifs.',
  },
  {
    title: 'Définir le périmètre',
    text: 'Une proposition adaptée précisant les étapes, les modalités et les livrables de la mission.',
  },
  {
    title: 'Avancer avec vos équipes',
    text: 'Une mise en œuvre structurée, des échanges réguliers et une attention aux réalités opérationnelles.',
  },
  {
    title: 'Consolider les résultats',
    text: 'Une restitution claire et des priorités pour prolonger la démarche dans votre organisation.',
  },
];

/** Pages about one standard get a compact list when there are several. */
function splitOfferings(offerings: Offering[]) {
  const standardOf = (item: Offering) =>
    standards.find((standard) => standard.slug === item.slug);
  const byStandard = offerings.flatMap((item) => {
    const standard = standardOf(item);
    return standard ? [{ item, standard }] : [];
  });
  return byStandard.length < 3
    ? { missions: offerings, byStandard: [] }
    : {
        missions: offerings.filter((item) => !standardOf(item)),
        byStandard,
      };
}

export function ServiceDetail({ service }: { service: Service }) {
  const training = service.number === '03';
  const inspection = service.number === '04';
  const { missions, byStandard } = splitOfferings(service.offerings);
  const { content } = service;
  const note = inspection ? inspectionNotice : service.note;
  const wallLabels =
    byStandard.length > 0
      ? byStandard.map(({ standard }) => standard.code)
      : service.offerings.length > 0
        ? service.offerings.map((item) => item.title)
        : (content?.objectives ?? [service.shortTitle]);
  const steps =
    content?.steps ??
    serviceMethods[service.slug]?.map(([title, text]) => ({ title, text })) ??
    defaultSteps;
  const action = inspection
    ? 'Demander des informations'
    : training
      ? 'Demander le programme'
      : 'Demander un devis';
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <Breadcrumbs
            items={[
              { label: 'Nos expertises', href: '/services' },
              { label: service.title },
            ]}
          />
          <h1>{service.title}</h1>
          <p>{service.description}</p>
          <ButtonLink href="#devis" variant="light">
            {action}
          </ButtonLink>
        </div>
        <ServiceWall labels={wallLabels} photos={wallPhotos(service.slug)} />
      </section>

      <section
        className={`container ${styles.intro}`}
        aria-labelledby="context-title"
      >
        <h2 id="context-title">
          Votre contexte.
          <br />
          Notre point de départ.
        </h2>
        <div>
          <p>{service.intro}</p>
          {note && <p className={styles.note}>{note}</p>}
          {['01', '02', '03'].includes(service.number) && (
            <p className={styles.guide}>
              <Link href="/certifications/iso-9001">
                Certification ISO 9001 au Maroc : étapes et documents
              </Link>
            </p>
          )}
        </div>
      </section>

      {service.offerings.length > 0 && (
        <section className={styles.offers} aria-labelledby="offers-title">
          <div className="container">
            <h2 id="offers-title">
              {training ? 'Nos formations' : 'Nos missions'}
            </h2>
            <MissionExplorer
              missions={missions.map((item) => {
                const { topics, deliverables } = serviceDetails(service, item);
                return {
                  href: `/services/${service.slug}/${item.slug}`,
                  title: item.title,
                  text: item.description,
                  topics,
                  deliverables,
                };
              })}
              labels={{
                topics: training
                  ? 'Au programme'
                  : inspection
                    ? 'Points à examiner'
                    : 'Points à travailler',
                deliverables: inspection
                  ? 'Informations à cadrer'
                  : 'Livrables proposés',
              }}
            />
          </div>
        </section>
      )}

      {byStandard.length > 0 && (
        <section className={styles.norms} aria-labelledby="norms-title">
          <div className="container">
            <h2 id="norms-title">
              {training ? 'Se former à une norme' : 'Avancer norme par norme'}
            </h2>
            <ul>
              {byStandard.map(({ item, standard }) => (
                <li key={item.slug}>
                  <Link href={`/services/${service.slug}/${item.slug}`}>
                    <strong>{standard.code}</strong> {standard.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {content && (
        <div className={`container ${styles.panels}`}>
          <section
            className={styles.objectives}
            aria-labelledby="objectives-title"
          >
            <h2 id="objectives-title">Objectifs et enjeux de la démarche</h2>
            <ul>
              {content.objectives.map((item) => (
                <li key={item}>
                  <Check size={18} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section
            className={styles.deliverables}
            aria-labelledby="deliverables-title"
          >
            <h2 id="deliverables-title">Livrables proposés</h2>
            <ul>
              {content.deliverables.map((item) => (
                <li key={item}>
                  <Check size={18} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p>
              Le périmètre et les livrables sont précisés dans la proposition de
              mission.
            </p>
          </section>
          <section aria-labelledby="audience-title">
            <h2 id="audience-title">Entreprises et équipes concernées</h2>
            <p>{content.audience}</p>
          </section>
          <section aria-labelledby="benefits-title">
            <h2 id="benefits-title">Bénéfices opérationnels</h2>
            <p>{content.benefits}</p>
          </section>
        </div>
      )}

      <section
        id="methode"
        className={styles.method}
        aria-labelledby="methode-title"
      >
        <div className="container">
          <h2 id="methode-title">
            {service.slug === 'expertise-laboratoires'
              ? 'Un accompagnement en six étapes.'
              : 'Une méthode adaptée à votre organisation.'}
          </h2>
          <ol
            className={styles.stairs}
            style={{ '--steps': steps.length } as CSSProperties}
          >
            {steps.map((step, index) => (
              <li
                key={step.title}
                style={
                  {
                    '--level': index / (steps.length - 1),
                  } as CSSProperties
                }
              >
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {content && (
        <div className={`container ${styles.help}`}>
          <section aria-labelledby="questions-title">
            <h2 id="questions-title">Questions fréquentes</h2>
            <FaqList items={content.faq} />
          </section>
          <section aria-labelledby="related-title">
            <h2 id="related-title">Pour poursuivre votre démarche</h2>
            <ul>
              {content.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      <ServiceClosing
        id="devis"
        title={
          inspection
            ? 'Échangeons sur votre besoin d’inspection.'
            : 'Parlons de vos besoins.'
        }
        text="Définissons ensemble une démarche adaptée à votre organisation, à vos priorités et à vos équipes."
        current={service.slug}
      >
        <InquiryForm
          mode={inspection ? 'contact' : 'devis'}
          initialService={service.title}
          requestType={
            inspection
              ? 'information-inspection'
              : training
                ? 'programme-formation'
                : 'devis'
          }
          source={`/services/${service.slug}`}
        />
      </ServiceClosing>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.description,
          serviceType: service.title,
          url: absoluteUrl(`/services/${service.slug}`),
          areaServed,
          provider: organizationReference,
        }}
      />
    </>
  );
}

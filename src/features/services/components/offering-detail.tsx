import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { ButtonLink } from '@/components/ui/button-link';
import { InquiryForm } from '@/components/forms/inquiry-form';
import { FaqList } from '@/components/shared/faq-list';
import { JsonLd } from '@/components/seo/json-ld';
import { absoluteUrl } from '@/lib/seo/metadata';
import { areaServed, organizationReference } from '@/lib/seo/organization';
import type { Offering, Service } from '@/content/services';
import { serviceDetails, inspectionNotice } from '@/content/service-details';
import { certifications } from '@/content/certifications';
import { standardLabel } from '@/content/standards';
import { serviceVisuals } from '@/content/visuals';
import styles from './offering-detail.module.css';
import { ScrollSpyNav } from '@/components/shared/scroll-spy-nav';

const trainingFormats = [
  { slug: 'interentreprises', label: 'Interentreprises' },
  { slug: 'intra-entreprise', label: 'Intra-entreprise' },
  { slug: 'sur-mesure', label: 'Sur mesure' },
];

/** Missions that prepare a certification. */
const qualityOfferings = [
  'diagnostic-initial',
  'systeme-management',
  'preparation-certification',
  'audit-interne',
  'audit-blanc',
];

export function OfferingDetail({
  service,
  offering,
}: {
  service: Service;
  offering: Offering;
}) {
  const detail = serviceDetails(service, offering);
  const path = `/services/${service.slug}/${offering.slug}` as const;
  const standard = offering.slug.startsWith('iso-') ? offering.slug : '';
  const title = detail.inspection
    ? 'Demander des informations'
    : detail.training
      ? 'Demander le programme'
      : 'Demander un devis';
  const position = service.offerings.indexOf(offering);
  const related = [
    // The next ones in turn, so that every page is linked from several others.
    ...[
      ...service.offerings.slice(position + 1),
      ...service.offerings.slice(0, position),
    ]
      .slice(0, 3)
      .map((item) => ({
        label: item.title,
        href: `/services/${service.slug}/${item.slug}`,
      })),
    ...(standard && certifications.some((item) => item.slug === standard)
      ? [
          {
            label: `Certification ${standardLabel(standard)}`,
            href: `/certifications/${standard}`,
          },
        ]
      : []),
    ...(standard && service.number === '03'
      ? [
          {
            label: 'Accompagnement du système',
            href:
              standard === 'iso-17025'
                ? '/services/expertise-laboratoires/iso-17025'
                : `/services/conseil-accompagnement-iso/${standard}`,
          },
        ]
      : []),
    ...(standard &&
    ['iso-9001', 'iso-14001', 'iso-45001', 'iso-22000', 'iso-27001'].includes(
      standard,
    ) &&
    service.number !== '03'
      ? [
          {
            label: 'Former vos équipes',
            href: `/services/formation-professionnelle/${standard}`,
          },
        ]
      : []),
    ...(service.number === '05'
      ? [
          { label: 'Le partenaire WORLDLEX', href: '/solutions/worldlex' },
          { label: 'La solution LEGANYX', href: '/solutions/leganyx' },
        ]
      : []),
  ];
  if (qualityOfferings.includes(offering.slug))
    related.push({
      label: 'Certification ISO 9001 : étapes et documents',
      href: '/certifications/iso-9001',
    });
  if (standard === 'iso-37301')
    related.push({
      label: 'Évaluer la conformité réglementaire',
      href: '/services/veille-reglementaire-conformite/evaluation-conformite',
    });
  if (service.slug === 'expertise-laboratoires')
    related.push(
      {
        label: 'Formation ISO/IEC 17025',
        href: '/services/formation-professionnelle/iso-17025',
      },
      {
        label: 'Formation métrologie',
        href: '/services/formation-professionnelle/metrologie',
      },
      {
        label: 'Laboratoires d’essais et d’étalonnage',
        href: '/secteurs/laboratoires-essais-etalonnage',
      },
    );
  const photo = serviceVisuals[service.slug];
  const notes = [
    detail.inspection ? inspectionNotice : service.note,
    standard === 'iso-17020' && service.number === '01'
      ? 'Cette mission concerne l’accompagnement d’un organisme d’inspection. Elle est distincte de l’activité d’inspection de NYXPERTISE HSE. ISO/IEC 17020 ne constitue pas une certification de système de management délivrée par LL-C Certification.'
      : undefined,
  ].filter((note) => note !== undefined);
  return (
    <>
      <header className={`container ${styles.header}`}>
        <div>
          <Breadcrumbs
            items={[
              { label: 'Services', href: '/services' },
              { label: service.shortTitle, href: `/services/${service.slug}` },
              { label: `${offering.title} au Maroc` },
            ]}
          />
          <h1>{offering.title} au Maroc</h1>
          <p>{offering.description}</p>
          <div className={styles.actions}>
            <ButtonLink href="#demande">{title}</ButtonLink>
            <ButtonLink
              href={`/contact#service=${encodeURIComponent(offering.title)}&source=${encodeURIComponent(path)}`}
              variant="outline"
            >
              Contacter un expert
            </ButtonLink>
          </div>
        </div>
        {photo && (
          <div className={styles.photo}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 1000px) 100vw, 420px"
              preload
              fetchPriority="high"
            />
          </div>
        )}
      </header>

      <div className={`container ${styles.sheet}`}>
        <ScrollSpyNav className={styles.toc} label="Sur cette page">
          <a href="#objectif">Objectif</a>
          <a href="#livrables">
            {detail.inspection ? 'Informations à cadrer' : 'Livrables'}
          </a>
          <a href="#methode">
            {detail.training ? 'Programme et méthodes' : 'Méthode'}
          </a>
          <a href="#public">Public</a>
          <a href="#questions">FAQ</a>
          <a href="#demande">{title}</a>
        </ScrollSpyNav>

        <div className={styles.body}>
          <section id="objectif" aria-labelledby="objective-title">
            <h2 id="objective-title">
              {detail.training
                ? 'Développer des compétences applicables'
                : detail.inspection
                  ? 'Qualifier votre besoin technique'
                  : 'Une mission construite à partir de vos pratiques'}
            </h2>
            <p>{detail.introduction}</p>
            <p>{detail.context}</p>
            {notes.map((note) => (
              <p className={styles.note} key={note}>
                {note}
              </p>
            ))}
          </section>

          <section id="livrables" aria-labelledby="deliverables-title">
            <h2 id="deliverables-title">
              {detail.training
                ? 'Programme et livrables proposés'
                : detail.inspection
                  ? 'Points à examiner et informations à cadrer'
                  : 'Points à travailler et livrables proposés'}
            </h2>
            <table>
              <thead>
                <tr>
                  <th scope="col">
                    {detail.training
                      ? 'Thème du programme'
                      : detail.inspection
                        ? 'Point à examiner'
                        : 'Point à travailler'}
                  </th>
                  <th scope="col">
                    {detail.inspection
                      ? 'Information à cadrer'
                      : 'Livrable proposé'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {detail.topics.map((topic, index) => (
                  <tr key={topic}>
                    <td>{topic}</td>
                    <td>{detail.deliverables[index]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              La nature et le contenu des documents sont précisés dans la
              proposition de mission. Ils ne valent ni attestation réglementaire
              ni garantie de certification.
            </p>
          </section>

          <section id="methode" aria-labelledby="methode-title">
            <h2 id="methode-title">
              {detail.training
                ? 'Méthodes pédagogiques et mise en pratique'
                : 'Les étapes proposées'}
            </h2>
            <ol className={styles.steps}>
              {detail.steps.map(([heading, text]) => (
                <li key={heading}>
                  <h3>{heading}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </section>

          {detail.trainingContent && (
            <section aria-labelledby="practice-title">
              <h2 id="practice-title">Cas pratiques et mises en situation</h2>
              <p>{detail.trainingContent.practice}</p>
              <h3>Choisir les modalités de formation</h3>
              <ul className={styles.formats}>
                {trainingFormats
                  .filter(({ slug }) => slug !== offering.slug)
                  .map(({ slug, label }) => (
                    <li key={slug}>
                      <Link
                        href={`/services/formation-professionnelle/${slug}`}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          )}

          <section id="public" aria-labelledby="audience-title">
            <h2 id="audience-title">
              {detail.training
                ? 'Public et prérequis'
                : 'Entreprises et responsables concernés'}
            </h2>
            <p>
              {detail.audience}. La taille de l’entreprise, le nombre de sites
              et la maturité des pratiques orientent le périmètre.
            </p>
            {detail.trainingContent && (
              <p>
                {detail.trainingContent.prerequisites} Les modalités sont
                adaptées aux besoins des participants. La durée, les dates, les
                modalités d’évaluation et les documents remis sont confirmés
                dans la proposition, selon les objectifs pédagogiques et le
                format retenu.
              </p>
            )}
          </section>

          <section className={styles.benefit} aria-labelledby="benefit-title">
            <h2 id="benefit-title">
              {detail.training
                ? 'Compétences à mobiliser au poste'
                : 'Des bénéfices opérationnels à construire'}
            </h2>
            <p>{detail.benefit}</p>
          </section>

          <section id="questions" aria-labelledby="questions-title">
            <h2 id="questions-title">Questions fréquentes</h2>
            <FaqList items={detail.faq} />
          </section>

          <section aria-labelledby="related-title">
            <h2 id="related-title">Prestations et repères complémentaires</h2>
            <ul className={styles.related}>
              {related.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </section>

          <section id="demande" aria-label={title}>
            <InquiryForm
              mode={detail.inspection ? 'contact' : 'devis'}
              initialService={offering.title}
              initialStandard={standard}
              source={path}
              requestType={
                detail.inspection
                  ? 'information-inspection'
                  : detail.training
                    ? 'programme-formation'
                    : 'devis'
              }
            />
          </section>
        </div>
      </div>

      <JsonLd
        data={
          detail.inspection
            ? {
                // This activity is still in development: not a Service yet.
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                '@id': `${absoluteUrl(path)}#webpage`,
                name: offering.title,
                description: offering.description,
                url: absoluteUrl(path),
                isPartOf: { '@id': `${absoluteUrl('/')}#website` },
              }
            : {
                '@context': 'https://schema.org',
                '@type': detail.training ? 'Course' : 'Service',
                '@id': `${absoluteUrl(path)}#${detail.training ? 'course' : 'service'}`,
                name: offering.title,
                description: offering.description,
                url: absoluteUrl(path),
                provider: organizationReference,
                ...(detail.training ? {} : { areaServed }),
              }
        }
      />
    </>
  );
}

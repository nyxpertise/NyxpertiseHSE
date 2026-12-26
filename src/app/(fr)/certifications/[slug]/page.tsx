import { notFound } from 'next/navigation';
import { Check, Info } from 'lucide-react';
import { certifications } from '@/content/certifications';
import { certificationCopy } from '@/content/editorial-certifications';
import { certificationGuides } from '@/content/certification-guides';
import { CertificationGuideView } from '@/features/certifications/components/certification-guide';
import { CertificationHero } from './certification-hero';
import { InquiryForm } from '@/components/forms/inquiry-form';
import { ButtonLink } from '@/components/ui/button-link';
import { JsonLd } from '@/components/seo/json-ld';
import { absoluteUrl, createMetadata } from '@/lib/seo/metadata';
import { areaServed, organizationReference } from '@/lib/seo/organization';
import { FaqList } from '@/components/shared/faq-list';
import { RelatedLinks } from '@/components/shared/related-links';
export const dynamicParams = false;
export function generateStaticParams() {
  return certifications.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function resolve({ params }: Props) {
  const { slug } = await params;
  const item = certifications.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return item;
}
export async function generateMetadata(props: Props) {
  const item = await resolve(props);
  return createMetadata({
    title: `Certification ${item.code} au Maroc — ${item.title}`,
    description: item.description,
    path: `/certifications/${item.slug}`,
  });
}
export default async function CertificationPage(props: Props) {
  const item = await resolve(props);
  const copy = certificationCopy[item.slug];
  const guide = certificationGuides[item.slug];
  if (!copy)
    throw new Error(`Contenu de certification manquant : ${item.slug}`);
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: `Accompagnement à la certification ${item.code}`,
          serviceType: item.title,
          description: item.description,
          url: absoluteUrl(`/certifications/${item.slug}`),
          provider: organizationReference,
          areaServed,
        }}
      />
      <CertificationHero
        slug={item.slug}
        code={item.code}
        title={item.title}
        description={item.description}
      />
      <section className="section">
        <div className="content-grid container">
          <div>
            <div className="notice">
              <Info size={18} aria-hidden="true" />
              <p>
                L’accompagnement est réalisé par NYXPERTISE HSE. Les prestations
                de certification et les décisions associées relèvent de LL-C
                Certification, organisme distinct.
              </p>
            </div>
            <div className="prose">
              <h2>{item.code} : une démarche adaptée à votre entreprise.</h2>
              <p>{copy.audience}</p>
              <h3>Les enjeux de votre démarche</h3>
            </div>
            <ul className="check-list">
              {item.focus.map((focus) => (
                <li key={focus}>
                  <Check size={17} aria-hidden="true" />
                  {focus}
                </li>
              ))}
            </ul>
            <div className="prose">
              <h3>De la demande à la décision indépendante</h3>
              <p>
                {copy.preparation} La revue de votre demande précède la
                proposition et la planification des audits. Les constats sont
                traités selon les modalités de l’organisme de certification, qui
                reste responsable de la revue et de la décision. Un
                accompagnement préalable peut aider à préparer les équipes ; il
                ne remplace pas cette évaluation indépendante.
              </p>
            </div>
            {guide && <CertificationGuideView guide={guide} />}

            <div className="inline-quote">
              <h2>Parlons de votre projet {item.code}.</h2>
              <InquiryForm
                mode="devis"
                initialService={item.code}
                initialStandard={item.slug}
                source={`/certifications/${item.slug}`}
              />
            </div>
            <RelatedLinks
              title={`Construire votre projet ${item.code}`}
              links={[
                {
                  label: `Accompagnement ${item.code}`,
                  href: `/services/conseil-accompagnement-iso/${item.slug}`,
                },
                ...([
                  'iso-9001',
                  'iso-14001',
                  'iso-45001',
                  'iso-27001',
                  'iso-22000',
                ].includes(item.slug)
                  ? [
                      {
                        label: `Formation ${item.code}`,
                        href: `/services/formation-professionnelle/${item.slug}`,
                      },
                    ]
                  : []),
                {
                  label: 'Audit interne',
                  href: '/services/audit-certification/audit-interne',
                },
                {
                  label: 'Audit à blanc',
                  href: '/services/audit-certification/audit-blanc',
                },
                {
                  label: 'Préparation à la certification',
                  href: '/services/conseil-accompagnement-iso/preparation-certification',
                },
                {
                  label: 'LL-C Certification',
                  href: '/certifications/ll-c-certification',
                },
                {
                  label: 'Processus de certification',
                  href: '/certifications/processus-certification',
                },
              ]}
            />
            <section className="extension-related">
              <h2>Questions sur la certification {item.code}</h2>
              <FaqList
                items={[
                  {
                    question: `Quel périmètre choisir pour ${item.code} ?`,
                    answer: `Le périmètre dépend des activités, des sites et des objectifs liés à ${item.focus.join(', ').toLowerCase()}. Il est défini lors de la revue de la demande.`,
                  },
                  {
                    question: 'L’accompagnement garantit-il le certificat ?',
                    answer:
                      'Non. La certification dépend de l’évaluation et de la décision de l’organisme distinct. NYXPERTISE HSE ne délivre pas directement les certifications ISO.',
                  },
                  ...(guide?.faq ?? []),
                ]}
              />
            </section>
          </div>
          <aside className="side-card">
            <p className="eyebrow">
              <span />
              Votre projet ISO
            </p>
            <h2>Un référentiel. Votre feuille de route.</h2>
            <p>
              Partagez vos objectifs et votre contexte : nous vous proposerons
              une démarche adaptée.
            </p>
            <ButtonLink href="/demande-devis">Demander un devis</ButtonLink>
            <div className="side-links">
              <ButtonLink
                href="/services/conseil-accompagnement-iso"
                variant="outline"
              >
                L’accompagnement ISO
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

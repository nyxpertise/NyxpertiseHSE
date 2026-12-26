import Link from 'next/link';
import { notFound } from 'next/navigation';
import { locations } from '@/content/locations';
import { sectors } from '@/content/sectors';
import { PageHero } from '@/components/shared/page-hero';
import { RelatedLinks } from '@/components/shared/related-links';
import { FaqList } from '@/components/shared/faq-list';
import { InquiryForm } from '@/components/forms/inquiry-form';
import { JsonLd } from '@/components/seo/json-ld';
import { absoluteUrl, createMetadata } from '@/lib/seo/metadata';
import { areaServed, organizationReference } from '@/lib/seo/organization';
export const dynamicParams = false;
export function generateStaticParams() {
  return locations.map(({ slug }) => ({ ville: slug }));
}
type Props = { params: Promise<{ ville: string }> };
async function resolve(props: Props) {
  const { ville } = await props.params;
  const location = locations.find((item) => item.slug === ville);
  if (!location) notFound();
  return location;
}
export async function generateMetadata(props: Props) {
  const item = await resolve(props);
  return createMetadata({
    title: item.title,
    description: item.intro,
    path: `/zones-intervention/${item.slug}`,
    noIndex: !item.validated,
  });
}
export default async function LocationPage(props: Props) {
  const item = await resolve(props);
  const path = `/zones-intervention/${item.slug}` as const;
  const links = sectors
    .filter((sector) => item.sectors.includes(sector.slug))
    .map((sector) => ({
      label: sector.title,
      href: `/secteurs/${sector.slug}`,
    }));
  return (
    <>
      <PageHero
        eyebrow="Zones d’intervention"
        title={item.title}
        description={item.intro}
        parent={{ label: 'Zones d’intervention', href: '/zones-intervention' }}
      />
      <section className="section">
        <div className="extension-editorial container">
          <section className="prose">
            <h2>{item.contextTitle}</h2>
            {item.context.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {item.source && (
              <p>
                Contexte local :{' '}
                <a href={item.source.href}>{item.source.label}</a>.
              </p>
            )}
            <p>
              La disponibilité et les déplacements sont confirmés après l’étude
              de votre demande. Cette page décrit une zone d’intervention, pas
              une agence locale du cabinet.
            </p>
          </section>
          <section className="prose">
            <h2>{item.focus}</h2>
            <ul>
              {item.needs.map((need) => (
                <li key={need}>{need}</li>
              ))}
            </ul>
          </section>
          <section className="prose">
            <h2>{item.servicesTitle}</h2>
            <ul>
              {item.services.map((service) => (
                <li key={service.href}>
                  <Link href={service.href}>{service.label}</Link>{' '}
                  {service.reason}
                </li>
              ))}
            </ul>
          </section>
          <RelatedLinks
            title="Référentiel et secteurs liés à votre projet"
            links={[
              {
                label: `Certification ${item.standard.toUpperCase().replace('-', ' ')}`,
                href: `/certifications/${item.standard}`,
              },
              ...links,
            ]}
          />
          <section>
            <h2>Vos questions pour cette zone</h2>
            <FaqList items={[...item.faq]} />
          </section>
          <div className="inline-quote">
            <InquiryForm mode="devis" initialCity={item.name} source={path} />
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${absoluteUrl(path)}#service`,
          name: item.title,
          description: item.intro,
          url: absoluteUrl(path),
          provider: organizationReference,
          areaServed:
            item.slug === 'zones-industrielles'
              ? areaServed
              : {
                  '@type': 'City',
                  name: item.name,
                  containedInPlace: areaServed,
                },
        }}
      />
    </>
  );
}

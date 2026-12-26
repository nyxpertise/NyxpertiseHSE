import { PageHero } from '@/components/shared/page-hero';
import { PartnerHero, partnerHeroImages } from './partner-hero';
import { RelatedLinks } from '@/components/shared/related-links';
import { JsonLd } from '@/components/seo/json-ld';
import { absoluteUrl } from '@/lib/seo/metadata';
import type { EditorialPage as PageData } from '@/content/extended-pages';
import { FaqList } from '@/components/shared/faq-list';
import { InquiryForm } from '@/components/forms/inquiry-form';
export function EditorialPage({ page }: { page: PageData }) {
  const partnerImage =
    partnerHeroImages[page.path as keyof typeof partnerHeroImages];
  return (
    <>
      {partnerImage ? (
        <PartnerHero page={page} image={partnerImage} />
      ) : (
        <PageHero
          eyebrow={page.category}
          title={page.title}
          description={page.description}
          parent={page.parent}
        />
      )}
      <section className="section">
        <div className="extension-editorial container">
          {page.sections.map((section) => (
            <section className="prose" key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.items && (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          {page.path === '/politique-cookies' && (
            <p className="prose">
              Référence officielle :{' '}
              <a href="https://www.cndp.ma/conformite-des-sites-web/">
                CNDP — conformité des sites web
              </a>
              . Les informations juridiques et les services de l’hébergeur
              restent à valider avant publication.
            </p>
          )}
          <RelatedLinks links={page.links} />
          {page.faq && (
            <section>
              <h2>Questions fréquentes</h2>
              <FaqList items={page.faq} />
            </section>
          )}
          {page.inquiryService && (
            <section className="inline-quote">
              <InquiryForm
                initialService={page.inquiryService}
                source={page.path}
              />
            </section>
          )}
        </div>
      </section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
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

import { notFound } from 'next/navigation';
import { articles } from '@/content/articles';
import { ArticlePageView } from '@/features/resources/components/article-page';
import { JsonLd } from '@/components/seo/json-ld';
import { siteConfig } from '@/config/site.config';
import { absoluteUrl, createMetadata } from '@/lib/seo/metadata';
import { organizationReference } from '@/lib/seo/organization';
export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function resolve({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((entry) => entry.slug === slug);
  if (!article) notFound();
  return article;
}
export async function generateMetadata(props: Props) {
  const article = await resolve(props);
  return createMetadata({
    title: article.title,
    description: article.description,
    path: `/actualites/${article.slug}`,
    image: article.image,
  });
}
export default async function ArticlePage(props: Props) {
  const article = await resolve(props);
  const links = article.slug.includes('veille')
    ? [
        {
          label: 'Organiser la veille HSE',
          href: '/services/veille-reglementaire-conformite/veille-hse',
        },
        {
          label: 'Construire le registre des exigences',
          href: '/services/veille-reglementaire-conformite/registre-exigences-legales',
        },
        {
          label: 'Relier la conformité à un système ISO 9001',
          href: '/certifications/iso-9001',
        },
      ]
    : article.slug.includes('audit')
      ? [
          {
            label: 'Préparer un audit interne',
            href: '/services/audit-certification/audit-interne',
          },
          {
            label: 'Former les auditeurs',
            href: '/services/formation-professionnelle/auditeur-interne',
          },
          {
            label: 'Situer l’audit interne dans un projet ISO 9001',
            href: '/certifications/iso-9001',
          },
        ]
      : [
          {
            label: 'Réaliser le diagnostic initial',
            href: '/services/conseil-accompagnement-iso/diagnostic-initial',
          },
          {
            label: 'Préparer la certification',
            href: '/services/conseil-accompagnement-iso/preparation-certification',
          },
          {
            label: 'Comprendre la certification ISO 9001',
            href: '/certifications/iso-9001',
          },
        ];
  return (
    <>
      <ArticlePageView article={article} links={links} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.description,
          image: absoluteUrl(article.image),
          mainEntityOfPage: absoluteUrl(`/actualites/${article.slug}`),
          datePublished: article.published,
          dateModified: article.modified,
          inLanguage: siteConfig.language,
          author: organizationReference,
          publisher: organizationReference,
        }}
      />
    </>
  );
}

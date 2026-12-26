import { PageData } from '@/components/seo/page-data';
import Link from 'next/link';
import { pageRoutes } from '@/config/routes.config';
import { PageHero } from '@/components/shared/page-hero';
import { createMetadata } from '@/lib/seo/metadata';
export const metadata = createMetadata({
  title: 'Plan du site NYXPERTISE HSE',
  description:
    'Retrouvez les pages du cabinet, les services, les certifications, les secteurs, les solutions et les ressources NYXPERTISE HSE.',
  path: '/plan-du-site',
});
export default function SiteMapPage() {
  const categories = [...new Set(pageRoutes.map((page) => page.category))];
  return (
    <>
      <PageHero
        eyebrow="Navigation"
        title="Plan du site"
        description="Toutes les pages publiques, organisées par domaine pour vous aider à préparer votre démarche."
      />
      <section className="section">
        <div className="extension-sitemap container">
          {categories.map((category) => (
            <section key={category}>
              <h2>{category}</h2>
              <ul>
                {pageRoutes
                  .filter((page) => page.category === category)
                  .map((page) => (
                    <li key={page.path}>
                      <Link href={page.path}>{page.title}</Link>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
      <PageData type="CollectionPage" metadata={metadata} />
    </>
  );
}

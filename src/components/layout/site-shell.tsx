import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { PageTop } from '@/components/layout/page-top';
import { WebMcpTools } from '@/components/shared/web-mcp-tools';
import { JsonLd } from '@/components/seo/json-ld';
import { absoluteUrl } from '@/lib/seo/metadata';
import { organization, organizationId } from '@/lib/seo/organization';
import { company } from '@/content/company';

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <PageTop />
      <WebMcpTools />
      <JsonLd data={organization} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${absoluteUrl('/')}#website`,
          name: company.name,
          url: absoluteUrl('/'),
          inLanguage: ['fr', 'en'],
          publisher: { '@id': organizationId },
        }}
      />
    </>
  );
}

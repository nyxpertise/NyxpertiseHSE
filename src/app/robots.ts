import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site.config';
import { absoluteUrl } from '@/lib/seo/metadata';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      ...(siteConfig.indexable
        ? {
            allow: '/',
            disallow: ['/api/'],
            // Search and answers from AI assistants: yes. Training: no.
            other: {
              'Content-Signal': 'search=yes, ai-input=yes, ai-train=no',
            },
          }
        : { disallow: '/' }),
    },
    ...(siteConfig.indexable ? { sitemap: absoluteUrl('/sitemap.xml') } : {}),
  };
}

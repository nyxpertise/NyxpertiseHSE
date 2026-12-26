import type { MetadataRoute } from 'next';
import { publicRoutes } from '@/config/seo.config';
import { siteConfig } from '@/config/site.config';
import { articles } from '@/content/articles';
import { englishPath } from '@/i18n/paths';
import { absoluteUrl } from '@/lib/seo/metadata';

// Only articles have a known date. A made-up date would mislead search engines.
const modified = new Map<string, string>(
  articles.map((article) => [`/actualites/${article.slug}`, article.modified]),
);

export default function sitemap(): MetadataRoute.Sitemap {
  return siteConfig.indexable
    ? publicRoutes.flatMap((path) =>
        [path, englishPath(path)].map((address) => ({
          url: absoluteUrl(address),
          lastModified: modified.get(path),
        })),
      )
    : [];
}

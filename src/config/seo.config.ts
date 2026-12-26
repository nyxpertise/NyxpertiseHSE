// Keep the sitemap explicit so private or unfinished routes cannot enter it by accident.
import { pageRoutes } from './routes.config';

export const publicRoutes: readonly `/${string}`[] = pageRoutes
  .filter((page) => page.indexable)
  .map((page) => page.path);
export const seoConfig = {
  titleSeparator: ' | ',
  twitterCard: 'summary_large_image',
} as const;

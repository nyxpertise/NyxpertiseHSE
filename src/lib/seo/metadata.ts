import type { Metadata } from 'next';
import { siteConfig } from '@/config/site.config';
import { seoConfig } from '@/config/seo.config';
import en from '@/content/seo/en.json';
import fr from '@/content/seo/fr.json';
import { locale } from '@/i18n/locale';
import { englishPath, frenchPath } from '@/i18n/paths';

/** Google cuts longer titles; the site name only stays when it fits. */
const maximumTitle = 60;
/** Texts written for search results, when those of the page do not suit. */
const searchTexts: Record<string, { title?: string; description?: string }> =
  locale === 'en' ? en : fr;

type PageMetadata = {
  title?: string;
  description?: string;
  path?: `/${string}`;
  image?: `/${string}` | `https://${string}`;
  noIndex?: boolean;
};

export function absoluteUrl(path: `/${string}` = '/'): string {
  if (path.startsWith('//') || path.includes('\\'))
    throw new Error('Expected a local absolute path.');
  const url = new URL(path, siteConfig.url);
  if (url.origin !== new URL(siteConfig.url).origin)
    throw new Error('Canonical URLs must use the configured site origin.');
  url.search = '';
  url.hash = '';
  return url.toString();
}

function fullTitle(title: string) {
  const long = `${title}${seoConfig.titleSeparator}${siteConfig.name}`;
  return long.length > maximumTitle ? title : long;
}

// Call from a static metadata export or an async generateMetadata function.
export function createMetadata({
  title: pageTitle,
  description: pageDescription = siteConfig.description,
  path = '/',
  image = '/images/photos/port-tanger-med.webp',
  noIndex = false,
}: PageMetadata = {}): Metadata {
  const canonical = absoluteUrl(path);
  const texts = searchTexts[frenchPath(path)];
  const title = texts?.title ?? pageTitle;
  const description = texts?.description ?? pageDescription;
  const resolvedTitle = title ? fullTitle(title) : siteConfig.name;
  const indexable = siteConfig.indexable && !noIndex;
  return {
    metadataBase: new URL(siteConfig.url),
    title: resolvedTitle,
    description,
    alternates: {
      canonical,
      languages: {
        fr: absoluteUrl(frenchPath(path)),
        en: absoluteUrl(englishPath(path)),
        'x-default': absoluteUrl(frenchPath(path)),
      },
    },
    // A public page left out of results still leads to the others.
    robots: { index: indexable, follow: siteConfig.indexable },
    openGraph: {
      type: 'website',
      title: resolvedTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      ...(image ? { images: [{ url: image, alt: description }] } : {}),
    },
    twitter: {
      card: seoConfig.twitterCard,
      title: resolvedTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

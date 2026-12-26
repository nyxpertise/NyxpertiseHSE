import { pageRoutes as french, type RouteEntry } from '@/config/routes.config';
import { siteConfig } from '@/config/site.config';
import { company } from '@/content/company';
import en from '@/content/seo/en.json';
import fr from '@/content/seo/fr.json';
import { pageRoutes as english } from '@/en/config/routes.config';
import { frenchPath } from '@/i18n/paths';
import { absoluteUrl } from '@/lib/seo/metadata';

export const dynamic = 'force-static';

type Texts = Record<string, { title?: string; description?: string }>;

function line(page: RouteEntry, texts: Texts) {
  const description =
    texts[frenchPath(page.path)]?.description ?? page.description;
  return `- [${page.title}](${absoluteUrl(page.path)}): ${description}`;
}

const list = (pages: RouteEntry[], texts: Texts) =>
  [...new Set(pages.map((page) => page.category))]
    .map((category) => {
      const items = pages
        .filter((page) => page.category === category && page.indexable)
        .map((page) => line(page, texts));
      return items.length ? `### ${category}\n\n${items.join('\n')}\n` : '';
    })
    .filter(Boolean)
    .join('\n');

/** A plain summary of the site for AI assistants (llmstxt.org). */
export function GET() {
  if (!siteConfig.indexable) return new Response('', { status: 404 });
  return new Response(
    `# ${company.name}

> ${siteConfig.description}

- Adresse : ${company.address}, Maroc
- Téléphone : ${company.phone}
- E-mail : ${company.email}
- Les décisions de certification relèvent d’organismes distincts : NYXPERTISE HSE ne délivre pas directement les certifications ISO.

## Pages en français

${list(french, fr)}
## Pages in English

${list(english, en)}`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
}

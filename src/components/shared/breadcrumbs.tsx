import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd } from '@/components/seo/json-ld';
import { absoluteUrl } from '@/lib/seo/metadata';
export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: `/${string}` }[];
}) {
  const allItems = [{ label: 'Accueil', href: '/' as const }, ...items];
  return (
    <>
      <nav className="breadcrumbs" aria-label="Fil d’Ariane">
        <ol>
          {allItems.map((item, index) => (
            <li key={`${item.label}-${index}`}>
              {index > 0 && <ChevronRight size={13} aria-hidden="true" />}
              {item.href ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: allItems.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.label,
            ...(item.href ? { item: absoluteUrl(item.href) } : {}),
          })),
        }}
      />
    </>
  );
}

import { describe, expect, it } from 'vitest';
import { absoluteUrl, createMetadata } from '@/lib/seo/metadata';
import { serializeStructuredData } from '@/lib/seo/structured-data';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';

describe('SEO infrastructure', () => {
  it('generates canonical and social metadata for dynamic routes', () => {
    const metadata = createMetadata({
      title: 'Example',
      path: '/example?tracking=1#section',
      image: '/images/example.png',
    });
    expect(metadata.alternates?.canonical).toBe('https://example.com/example');
    expect(metadata.title).toBe('Example | NYXPERTISE HSE');
    expect(metadata.openGraph).toMatchObject({
      url: 'https://example.com/example',
      images: [{ url: '/images/example.png' }],
    });
    expect(createMetadata({ noIndex: true }).robots).toEqual({
      index: false,
      follow: true,
    });
  });
  it('rejects external canonical paths', () => {
    expect(() => absoluteUrl('//evil.example')).toThrow();
    expect(() => absoluteUrl('/\\evil.example')).toThrow();
    expect(() => absoluteUrl('/\t/evil.example')).toThrow();
  });
  it('serializes structured data without script injection', () => {
    const data = {
      '@context': 'https://schema.org' as const,
      '@type': 'WebSite',
      name: '</script><script>alert(1)</script>',
    };
    const serialized = serializeStructuredData(data);
    expect(serialized).not.toContain('<');
    expect(JSON.parse(serialized)).toEqual(data);
  });
  it('publishes only the explicitly registered public routes', () => {
    const entries = sitemap();
    expect(entries).toContainEqual({ url: 'https://example.com/' });
    expect(entries).toContainEqual({
      url: 'https://example.com/certifications/iso-9001',
    });
    // Only articles have a known date.
    expect(entries.filter((item) => item.lastModified)).toHaveLength(6);
    expect(entries.some((item) => item.url.includes('mentions-legales'))).toBe(
      false,
    );
    expect(new Set(entries.map((item) => item.url)).size).toBe(entries.length);
    expect(robots()).toMatchObject({
      sitemap: 'https://example.com/sitemap.xml',
      rules: { disallow: ['/api/'] },
    });
  });
});

import { expect, it, vi } from 'vitest';

it('keeps preview deployments out of search results', async () => {
  vi.stubEnv('SITE_INDEXABLE', 'false');
  vi.resetModules();
  try {
    const { createMetadata } = await import('@/lib/seo/metadata');
    const { default: sitemap } = await import('@/app/sitemap');
    const { default: robots } = await import('@/app/robots');
    expect(createMetadata().robots).toEqual({ index: false, follow: false });
    expect(sitemap()).toEqual([]);
    expect(robots()).toEqual({ rules: { userAgent: '*', disallow: '/' } });
  } finally {
    vi.unstubAllEnvs();
  }
});

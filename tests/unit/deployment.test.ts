import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { checkDeployment } from '@/config/deployment.config';

const production = {
  VERCEL_ENV: 'production',
  SITE_URL: 'https://nyxpertisehse.com',
  SITE_INDEXABLE: 'true',
};

describe('production deployment', () => {
  it('accepts complete settings, and a site kept private on purpose', () => {
    expect(() => checkDeployment(production)).not.toThrow();
    expect(() =>
      checkDeployment({ ...production, SITE_INDEXABLE: 'false' }),
    ).not.toThrow();
  });

  it.each(['SITE_URL', 'SITE_INDEXABLE'])('stops without %s', (name) => {
    expect(() => checkDeployment({ ...production, [name]: undefined })).toThrow(
      name,
    );
  });

  it('stops with a local address', () => {
    expect(() =>
      checkDeployment({ ...production, SITE_URL: 'http://localhost:3000' }),
    ).toThrow('public address');
  });

  it('leaves previews and other computers alone', () => {
    expect(() => checkDeployment({ VERCEL_ENV: 'preview' })).not.toThrow();
    expect(() => checkDeployment({})).not.toThrow();
  });
});

describe('with the production settings', () => {
  beforeEach(() => {
    vi.stubEnv('SITE_URL', production.SITE_URL);
    vi.stubEnv('SITE_INDEXABLE', production.SITE_INDEXABLE);
    vi.resetModules();
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('opens the site to search engines, on its own address', async () => {
    const { default: robots } = await import('@/app/robots');
    const { default: sitemap } = await import('@/app/sitemap');
    const { createMetadata } = await import('@/lib/seo/metadata');

    expect(robots()).toMatchObject({
      rules: { userAgent: '*', allow: '/', disallow: ['/api/'] },
      sitemap: 'https://nyxpertisehse.com/sitemap.xml',
    });

    const addresses = sitemap().map(({ url }) => url);
    expect(addresses.length).toBeGreaterThan(300);
    expect(addresses).toContain('https://nyxpertisehse.com/en');
    for (const url of addresses)
      expect(new URL(url).origin).toBe('https://nyxpertisehse.com');

    const metadata = createMetadata({ path: '/services' });
    expect(metadata.robots).toMatchObject({ index: true, follow: true });
    expect(JSON.stringify(metadata)).not.toContain('localhost');
    expect(metadata.alternates?.canonical).toBe(
      'https://nyxpertisehse.com/services',
    );
  });
});

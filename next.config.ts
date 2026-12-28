import type { NextConfig } from 'next';
import { checkDeployment } from './src/config/deployment.config';
import { permanentRedirects } from './src/config/redirects.config';

checkDeployment(process.env);

const site = new URL(process.env.SITE_URL ?? 'http://localhost:3000');
const indexable = process.env.SITE_INDEXABLE === 'true';
// The other form of the domain, with or without www.
const otherHost = site.host.startsWith('www.')
  ? site.host.slice(4)
  : `www.${site.host}`;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Builds the Excel copy of each form request with Node's own require.
  serverExternalPackages: ['exceljs'],
  reactStrictMode: true,
  turbopack: { root: process.cwd() },
  // Hostinger blocks the local connections used by child processes during builds.
  // Next.js applies this on Node.js 22 only; from 24.13.1 it uses child processes.
  experimental: { turbopackPluginRuntimeStrategy: 'workerThreads' },
  images: {
    remotePatterns: [],
    // 31 days, so that images are not converted again every 4 hours. A changed
    // image must get a new file name.
    minimumCacheTTL: 2_678_400,
    // Half as many sizes: lighter pages and fewer images to prepare.
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: otherHost.replaceAll('.', '\\.') }],
        destination: `${site.origin}/:path*`,
        permanent: true,
      },
      ...permanentRedirects,
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Previews and test sites must not appear in search results.
          ...(indexable
            ? []
            : [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]),
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Content-Security-Policy',
            value:
              "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'",
          },
          ...(process.env.NODE_ENV === 'production'
            ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }]
            : []),
        ],
      },
      // Shows AI assistants the versions of the site made for them (RFC 8288).
      ...(indexable
        ? (['fr', 'en'] as const).map((language) => ({
            source: language === 'fr' ? '/' : '/en',
            headers: [
              {
                key: 'Link',
                value: [
                  '</llms.txt>; rel="describedby"; type="text/plain"',
                  `</markdown/${language}>; rel="alternate"; type="text/markdown"`,
                  '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
                ].join(', '),
              },
            ],
          }))
        : []),
    ];
  },
};

export default nextConfig;

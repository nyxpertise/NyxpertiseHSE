import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import { SiteShell } from '@/components/layout/site-shell';
import { siteConfig } from '@/config/site.config';
import { createMetadata } from '@/lib/seo/metadata';
import '@/app/globals.css';

const geist = localFont({
  src: '../../../public/fonts/geist-latin-wght-normal.woff2',
  variable: '--font-geist',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
});

export const metadata: Metadata = {
  ...createMetadata(),
  // Google Search Console. The code is public; removing it ends the access.
  verification: { google: 'g8hRbNWUChJa92wxY0bHjbLOJErqEFuau6Mw6PrQpCo' },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang={siteConfig.language} data-scroll-behavior="smooth">
      <body className={`${geist.variable} font-sans antialiased`}>
        <SiteShell>{children}</SiteShell>
        {/* Ahrefs Web Analytics, on the built site only. The key is public. */}
        {process.env.NODE_ENV === 'production' && (
          <script
            src="https://analytics.ahrefs.com/analytics.js"
            data-key="E66GjHOJ0ii2n6z+LfwueA"
            async
          />
        )}
      </body>
    </html>
  );
}

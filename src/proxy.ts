import { NextResponse, type NextRequest } from 'next/server';
import { isFormerShop } from '@/config/former-site.config';

// "Gone" tells search engines to forget these addresses. They must stay out of
// robots.txt: an address that cannot be read can never be removed.
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (!isFormerShop(pathname, search)) {
    // Browsers never ask for Markdown; some AI assistants do.
    const home = pathname === '/' ? 'fr' : pathname === '/en' ? 'en' : '';
    return home && request.headers.get('accept')?.includes('text/markdown')
      ? NextResponse.rewrite(new URL(`/markdown/${home}`, request.url))
      : NextResponse.next();
  }
  return new NextResponse(
    '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Page supprimée</title><h1>Page supprimée</h1><p>Cette page n’existe plus. / This page no longer exists.</p><p><a href="/">NYXPERTISE HSE</a></p></html>',
    { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
}

export const config = {
  matcher: [
    '/',
    '/en',
    '/index.php',
    '/shop/:path*',
    '/list/:path*',
    '/contents/:path*',
  ],
};

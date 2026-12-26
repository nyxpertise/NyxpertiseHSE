// Add only real legacy routes here; Next.js emits HTTP 308 for permanent redirects.
export const permanentRedirects: {
  source: string;
  destination: string;
  permanent: true;
}[] = [
  {
    source: '/solutions/legalnyx',
    destination: '/solutions/leganyx',
    permanent: true,
  },
  {
    source: '/solutions/legalnyx/demande-demo',
    destination: '/solutions/leganyx/demande-demo',
    permanent: true,
  },
];

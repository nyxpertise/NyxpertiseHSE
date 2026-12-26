import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import sitemap from '@/app/sitemap';
import { pageRoutes } from '@/config/routes.config';
import { locations } from '@/content/locations';
import { locations as english } from '@/en/content/locations';

type Location = (typeof locations)[number];
const words = (item: Location) =>
  new Set(
    [
      ...item.context,
      ...item.needs,
      ...item.services.map(({ reason }) => reason),
      ...item.faq.flatMap(({ question, answer }) => [question, answer]),
    ]
      .join(' ')
      .toLowerCase()
      .match(/[\p{L}]{5,}/gu),
  );

describe('area pages', () => {
  it.each([
    ['fr', locations],
    ['en', english],
  ])('have their own texts: %s', (_, list) => {
    const texts = list.flatMap((item) => [
      item.title,
      item.contextTitle,
      item.focus,
      item.servicesTitle,
      ...item.context,
      ...item.faq.map(({ question }) => question),
    ]);
    expect(new Set(texts).size).toBe(texts.length);
    for (const a of list)
      for (const b of list) {
        if (a === b) continue;
        const other = words(b);
        const own = [...words(a)];
        const shared = own.filter((word) => other.has(word));
        expect(
          shared.length / own.length,
          `${a.slug} / ${b.slug}`,
        ).toBeLessThan(0.35);
      }
  });
  it('link to existing pages', () => {
    const paths = new Set<string>(pageRoutes.map(({ path }) => path));
    for (const item of locations)
      for (const path of [
        ...item.services.map(({ href }) => href),
        ...item.sectors.map((slug) => `/secteurs/${slug}`),
        `/certifications/${item.standard}`,
      ])
        expect(paths.has(path), path).toBe(true);
  });
  it('enter the sitemap only once validated, in both languages', () => {
    const urls = new Set(sitemap().map(({ url }) => new URL(url).pathname));
    for (const { slug, validated } of locations)
      for (const prefix of ['', '/en'])
        expect(urls.has(`${prefix}/zones-intervention/${slug}`)).toBe(
          validated,
        );
  });
});

it('the IndexNow key file matches the script', () => {
  const key = /const key = '([^']+)'/.exec(
    fs.readFileSync('scripts/indexnow.mjs', 'utf8'),
  )![1]!;
  expect(fs.readFileSync(`public/${key}.txt`, 'utf8')).toBe(key);
});

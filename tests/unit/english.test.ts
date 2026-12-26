import { describe, expect, it } from 'vitest';
import { englishPath, frenchPath, isEnglishPath } from '@/i18n/paths';
import { frenchInquiry } from '@/i18n/french-inquiry';
import { inquirySchema } from '@/lib/validations/inquiry';
import {
  heroJourneys,
  heroServices,
} from '@/features/home/components/hero-project-journeys';
import { services } from '@/content/services';
import { sectors } from '@/content/sectors';
import { locations } from '@/content/locations';
import { pageRoutes } from '@/config/routes.config';
import { createMetadata } from '@/lib/seo/metadata';
import { inquiryText } from '@/services/inquiry-email';
import * as enHero from '@/en/features/home/components/hero-project-journeys';
import { services as enServices } from '@/en/content/services';
import { sectors as enSectors } from '@/en/content/sectors';
import { locations as enLocations } from '@/en/content/locations';
import { pageRoutes as enRoutes } from '@/en/config/routes.config';
import { createMetadata as enMetadata } from '@/en/lib/seo/metadata';

const send = (fields: object) =>
  frenchInquiry({ page: '/en/contact', ...fields }) as Record<string, string>;

describe('English site', () => {
  it('gives every French page an address under /en', () => {
    expect(enRoutes.map(({ path }) => path)).toEqual(
      pageRoutes.map(({ path }) => englishPath(path)),
    );
    expect(frenchPath('/en')).toBe('/');
    expect(frenchPath('/en/contact')).toBe('/contact');
    expect(isEnglishPath('/environnement')).toBe(false);
  });
  it('links both languages for search engines', () => {
    const languages = {
      fr: 'https://example.com/contact',
      en: 'https://example.com/en/contact',
      'x-default': 'https://example.com/contact',
    };
    const french = createMetadata({ path: '/contact' });
    const english = enMetadata({ path: '/en/contact' });
    expect(french.alternates).toEqual({ canonical: languages.fr, languages });
    expect(english.alternates).toEqual({ canonical: languages.en, languages });
  });
  it('sends every choice of the English forms to the firm in French', () => {
    enServices.forEach((service, index) => {
      const french = services[index]!;
      expect(send({ service: service.title }).service).toBe(french.title);
      service.offerings.forEach((offering, position) =>
        expect(send({ service: offering.title }).service).toBe(
          french.offerings[position]!.title,
        ),
      );
    });
    enSectors.forEach((sector, index) =>
      expect(send({ sector: sector.title }).sector).toBe(sectors[index]!.title),
    );
    enLocations.forEach((city, index) =>
      expect(send({ city: city.name }).city).toBe(locations[index]!.name),
    );
    for (const { id } of heroServices)
      enHero.heroJourneys[id]!.questions.forEach((question, index) => {
        const french = heroJourneys[id]!.questions[index]!;
        const options = question.options ?? ['12'];
        const details = options.map((value) => ({
          label: question.label,
          value,
        }));
        expect(send({ details }).details).toEqual(
          (french.options ?? ['12']).map((value) => ({
            label: french.label,
            value,
          })),
        );
      });
  });
  it('accepts an English request and tells the firm its language', () => {
    const inquiry = inquirySchema.parse(
      frenchInquiry({
        name: 'Jane Smith',
        company: 'Example Ltd',
        email: 'jane@example.com',
        message: 'Training for our quality team, please.',
        service: 'Professional training',
        need: 'Tracking obligations',
        page: '/en/contact',
        source: '/en/services',
        consent: true,
      }),
    );
    expect(inquiry).toMatchObject({
      language: 'en',
      service: 'Formation professionnelle',
      need: 'Suivi des obligations',
      page: '/contact',
      source: '/services',
      message: 'Training for our quality team, please.',
    });
    expect(inquiryText(inquiry)).toContain('Langue : Anglais');
  });
});

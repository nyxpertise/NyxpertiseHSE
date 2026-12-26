import { describe, expect, it } from 'vitest';
import {
  heroAnswers,
  getHeroQuestions,
  heroJourneys,
  heroServices,
  heroStandard,
} from '@/features/home/components/hero-project-journeys';
import { inquirySchema } from '@/lib/validations/inquiry';
import { inquiryText } from '@/services/inquiry-email';
import { services } from '@/content/services';

describe('hero journeys based on the client brief', () => {
  it('has a specific journey for every published service category', () => {
    expect(heroServices.map((service) => service.id)).toEqual(
      services.map((service) => service.slug),
    );
    const headings = new Set<string>();
    for (const service of heroServices) {
      const journey = heroJourneys[service.id];
      expect(journey).toBeDefined();
      expect(journey?.questions.length).toBeGreaterThan(0);
      expect(journey?.summary).not.toBe('');
      if (journey) headings.add(journey.heading);
    }
    expect(headings.size).toBe(services.length);
  });
  it('uses distinct training topics, formats and participant questions', () => {
    const journey = heroJourneys['formation-professionnelle'];
    expect(
      journey?.questions.find((question) => question.id === 'theme')?.options,
    ).toContain('Auditeur interne');
    expect(
      journey?.questions.find((question) => question.id === 'format')?.options,
    ).toEqual(
      expect.arrayContaining([
        'Intra-entreprise',
        'Interentreprises',
        'Programme sur mesure',
      ]),
    );
    expect(
      journey?.questions.find((question) => question.id === 'participants')
        ?.kind,
    ).toBe('number');
  });
  it('shows certification references only for a certification request', () => {
    const journey = heroJourneys['audit-certification'];
    if (!journey) throw new Error('Missing audit journey');
    expect(
      getHeroQuestions(journey, {
        prestation: 'Audit interne des systèmes de management',
      }).map((question) => question.id),
    ).not.toContain('certification');
    expect(
      getHeroQuestions(journey, {
        prestation: 'Solutions de certification — LL-C Certification',
      }).map((question) => question.id),
    ).toContain('certification');
    const certificationOptions =
      journey.questions.find((question) => question.id === 'certification')
        ?.options ?? [];
    expect(
      certificationOptions.some((option) => option.includes('17020')),
    ).toBe(false);
  });
  it('retains the inspection, certification and independent-app qualifications', () => {
    expect(heroJourneys['inspection-controle-reglementaire']?.notice).toContain(
      'Aucune accréditation',
    );
    expect(heroJourneys['audit-certification']?.notice).toContain(
      'LL-C Certification, organisme distinct',
    );
    expect(heroJourneys['veille-reglementaire-conformite']?.notice).toContain(
      'application indépendante',
    );
    expect(heroJourneys['expertise-laboratoires']?.notice).toContain('SEMAC');
  });
  it('sends each answered question with its own label', () => {
    expect(
      heroAnswers('formation-professionnelle', {
        theme: 'Auditeur interne',
        format: 'Intra-entreprise',
        participants: ' ',
      }),
    ).toEqual([
      { label: 'Domaine de formation', value: 'Auditeur interne' },
      { label: 'Format souhaité', value: 'Intra-entreprise' },
    ]);
    expect(
      heroAnswers('audit-certification', {
        prestation: 'Audit interne des systèmes de management',
        certification: 'ISO 9001 — Management de la qualité',
      }),
    ).toHaveLength(1);
  });
  it('shows every question of every service once in the e-mail', () => {
    for (const { id, value: service } of heroServices) {
      const questions = heroJourneys[id]!.questions;
      const answers = Object.fromEntries(
        questions.map((question) => [
          question.id,
          questions.find((item) => item.when?.question === question.id)?.when
            ?.value ??
            question.options?.[0] ??
            '12',
        ]),
      );
      const details = heroAnswers(id, answers);
      expect(details).toHaveLength(questions.length);
      const result = inquirySchema.safeParse({
        name: 'Test Person',
        company: 'Test Company',
        email: 'test@example.com',
        message: 'a'.repeat(4500),
        service,
        subservice: details[0]?.value,
        standard: heroStandard(id, answers),
        details,
        page: '/',
        source: '/',
        consent: true,
      });
      expect(result.success, service).toBe(true);
      const lines = inquiryText(result.data!).split('\n');
      for (const { label, value } of details)
        expect(
          lines.filter((line) => line.endsWith(` : ${value}`)),
          `${service} / ${label}`,
        ).toEqual([`${label} : ${value}`]);
    }
  });
});

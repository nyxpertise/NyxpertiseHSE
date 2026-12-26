import { describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import inventory from '../../docs/new-activity-routes.json';
import { pageRoutes, draftRoutes } from '@/config/routes.config';
import {
  newActivities,
  laboratoryMethod,
  draftActivities,
} from '@/content/new-activities';
import {
  heroServices,
  heroJourneys,
  heroAnswers,
  heroStandard,
} from '@/features/home/components/hero-project-journeys';
import { standards } from '@/content/standards';
import { companyStatistics } from '@/content/company';
import { handleInquiry } from '@/features/inquiries/services/handle-inquiry';
import { deliverInquiry } from '@/services/email';
import sitemap from '@/app/sitemap';
vi.mock('@/services/email', () => ({
  deliverInquiry: vi.fn(async () => true),
}));
describe('new activity integration', () => {
  it('publishes 35 of the 36 proposed routes and preserves SMETA as an unpublished draft', () => {
    expect(inventory.requested).toHaveLength(36);
    expect(inventory.published).toHaveLength(35);
    for (const route of inventory.published)
      expect(pageRoutes.some((page) => page.path === route)).toBe(true);
    expect(draftRoutes).toEqual(['/services/audit-certification/audit-smeta']);
    expect(
      pageRoutes.some((page) => page.path === draftActivities[0].path),
    ).toBe(false);
    expect(
      pageRoutes.some((page) => page.path === '/certifications/iso-37301'),
    ).toBe(false);
    expect(inventory.alreadyPresent).toEqual([]);
    const urls = sitemap().map((entry) => new URL(entry.url).pathname);
    for (const route of inventory.published) expect(urls).toContain(route);
    expect(urls).not.toContain(draftActivities[0].path);
  });
  it('includes every service in the hero and retains LEGANYX as a compliance option', () => {
    expect(heroServices.map((service) => service.id)).toEqual([
      'conseil-accompagnement-iso',
      'audit-certification',
      'formation-professionnelle',
      'inspection-controle-reglementaire',
      'veille-reglementaire-conformite',
      'expertise-laboratoires',
      'lean-management',
      'environnement-qhse',
      'marquage-ce',
      'certification-produits',
    ]);
    for (const service of heroServices)
      expect(
        heroJourneys[service.id]?.questions.some((question) =>
          question.options?.includes('Autre besoin'),
        ),
      ).toBe(true);
    expect(
      heroJourneys['veille-reglementaire-conformite']?.questions[0]?.options,
    ).toEqual(expect.arrayContaining(['LEGANYX', 'WORLDLEX', 'WORLDLEXNET']));
    expect(
      heroJourneys['audit-certification']?.questions[0]?.options?.some(
        (option) => option.includes('SMETA'),
      ),
    ).toBe(false);
  });
  it('retains the six laboratory stages and displays the client-provided statistics', () => {
    expect(laboratoryMethod.map((step) => step.title)).toEqual([
      'Diagnostic initial',
      'Coordination',
      'Accompagnement',
      'Audit interne',
      'Conseil en amélioration',
      'Préparation à l’évaluation externe',
    ]);
    expect(
      newActivities.find((service) => service.slug === 'expertise-laboratoires')
        ?.content?.objectives,
    ).toHaveLength(9);
    expect(companyStatistics.enabled).toBe(true);
    expect(companyStatistics.items.map((item) => item.value)).toEqual([
      '19',
      '+300',
      '+450',
      '2',
    ]);
    expect(companyStatistics.items).toHaveLength(4);
    expect(standards.map((standard) => standard.slug)).toEqual(
      expect.arrayContaining(['iso-17025', 'iso-22301', 'iso-37301']),
    );
  });
  it('detects a single standard from the hero answers', () => {
    const iso = 'conseil-accompagnement-iso';
    const training = 'formation-professionnelle';
    expect(
      heroStandard(iso, {
        referentiel: 'ISO 22301 — Management de la continuité d’activité',
      }),
    ).toBe('iso-22301');
    expect(heroStandard(training, { theme: 'ISO/IEC 27001' })).toBe(
      'iso-27001',
    );
    expect(
      heroStandard(training, { theme: 'ISO 9001, ISO 14001 et ISO 45001' }),
    ).toBe('');
    expect(heroStandard(training, { theme: 'BRCGS, IFS et FSSC 22000' })).toBe(
      '',
    );
  });
  it('delivers the new service and subservice context through the existing backend', async () => {
    const payload = {
      name: 'Test Person',
      company: 'Test Laboratory',
      email: 'test@example.com',
      consent: true,
      service: 'Expertise des laboratoires',
      subservice: 'Préparation à l’accréditation SEMAC',
      standard: 'iso-17025',
      source: '/',
      message: 'Préparer les activités de notre laboratoire d’essais.',
      details: heroAnswers('expertise-laboratoires', {
        prestation: 'Préparation à l’accréditation SEMAC',
      }),
    };
    const request = new NextRequest('https://example.com/api/devis', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-real-ip': 'new-lab-test',
      },
      body: JSON.stringify(payload),
    });
    expect((await handleInquiry(request, 'devis')).status).toBe(200);
    expect(deliverInquiry).toHaveBeenCalledWith(
      expect.objectContaining({
        service: payload.service,
        subservice: payload.subservice,
        standard: 'iso-17025',
        details: payload.details,
      }),
      'devis',
      '',
    );
  });
});

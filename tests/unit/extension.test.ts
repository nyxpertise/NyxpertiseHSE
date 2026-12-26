import { describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { pageRoutes, technicalRoutes, apiRoutes } from '@/config/routes.config';
import { services } from '@/content/services';
import { serviceDetails } from '@/content/service-details';
import { sectorStandards, sectorRisks } from '@/content/sector-links';
import { sectors } from '@/content/sectors';
import { standards, standardServicePath } from '@/content/standards';
import { handleInquiry } from '@/features/inquiries/services/handle-inquiry';
import { deliverInquiry } from '@/services/email';
import { inquirySchema } from '@/lib/validations/inquiry';
import requestedInventory from '../../docs/requested-routes.json';
import activityInventory from '../../docs/new-activity-routes.json';
vi.mock('@/services/email', () => ({
  deliverInquiry: vi.fn(async () => true),
}));
describe('extension integrity', () => {
  it('preserves the original routes and includes all published activity routes', () => {
    expect(pageRoutes.filter((page) => page.existing)).toHaveLength(65);
    expect(pageRoutes.filter((page) => !page.existing)).toHaveLength(98);
    expect(
      new Set([
        ...pageRoutes.map((page) => page.path),
        ...technicalRoutes,
        ...apiRoutes,
      ]).size,
    ).toBe(168);
    expect(
      [
        ...pageRoutes.map((page) => page.path),
        ...technicalRoutes,
        ...apiRoutes,
      ].sort(),
    ).toEqual(
      [...requestedInventory.requested, ...activityInventory.published].sort(),
    );
    expect(new Set(pageRoutes.map((page) => page.title)).size).toBe(
      pageRoutes.length,
    );
  });
  it('provides complete details for every declared offering and sector', () => {
    for (const service of services)
      for (const offering of service.offerings) {
        const detail = serviceDetails(service, offering);
        expect(detail.topics).toHaveLength(3);
        expect(detail.deliverables).toHaveLength(3);
        expect(detail.faq).toHaveLength(3);
      }
    for (const sector of sectors) {
      expect(sectorStandards[sector.slug]?.length).toBeGreaterThan(0);
      expect(sectorRisks[sector.slug]?.length).toBeGreaterThan(80);
    }
  });
  it('follows the client table of standards by sector', () => {
    const count = (standard: string) =>
      sectors.filter(({ slug }) => sectorStandards[slug]?.includes(standard))
        .length;
    for (const { slug } of standards)
      expect(count(slug), slug).toBe(
        slug === 'iso-22000' ? 8 : slug === 'iso-13485' ? 7 : 15,
      );
    expect(sectorStandards['energie']).toContain('iso-13485');
    expect(sectorStandards['energie']).not.toContain('iso-22000');
    expect(sectorStandards['agroalimentaire']?.[0]).toBe('iso-22000');
    const published = new Set<string>(pageRoutes.map((page) => page.path));
    for (const { slug } of standards)
      expect(published.has(standardServicePath(slug)), slug).toBe(true);
  });
  it('validates phone numbers and rejects unsafe context', () => {
    const input = {
      name: 'Test Person',
      company: 'Test Company',
      email: 'test@example.com',
      message: 'Une demande pour notre entreprise.',
      consent: true,
    };
    for (const phone of ['+212600604286', '+33 6 12 34 56 78', '0600604286'])
      expect(inquirySchema.safeParse({ ...input, phone }).success).toBe(true);
    for (const phone of ['12', '++invalid', '1234567890123456'])
      expect(inquirySchema.safeParse({ ...input, phone }).success).toBe(false);
    expect(
      inquirySchema.safeParse({ ...input, source: '//evil.example' }).success,
    ).toBe(false);
    expect(
      inquirySchema.safeParse({ ...input, standard: 'invented-standard' })
        .success,
    ).toBe(false);
  });
  it('requires a demo need and forwards the complete qualified context', async () => {
    const input = {
      name: 'Test Person',
      company: 'Test Company',
      email: 'test@example.com',
      message: 'Une demande pour découvrir les registres.',
      consent: true,
      city: 'Tanger',
      sector: 'automobile',
      role: 'Responsable HSE',
      source: '/solutions/leganyx/demande-demo',
      need: 'Registres de conformité',
    };
    const request = (body: unknown) =>
      new NextRequest('https://example.com/api/demande-demo', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-real-ip': 'demo-test',
        },
        body: JSON.stringify(body),
      });
    expect(
      (await handleInquiry(request({ ...input, need: '' }), 'demande-demo'))
        .status,
    ).toBe(400);
    expect((await handleInquiry(request(input), 'demande-demo')).status).toBe(
      200,
    );
    expect(deliverInquiry).toHaveBeenCalledWith(
      expect.objectContaining({
        city: 'Tanger',
        sector: 'automobile',
        source: '/solutions/leganyx/demande-demo',
        requestType: 'demo',
        service: 'LEGANYX',
        need: 'Registres de conformité',
      }),
      'demande-demo',
      '',
    );
    vi.mocked(deliverInquiry).mockResolvedValueOnce(false);
    expect((await handleInquiry(request(input), 'demande-demo')).status).toBe(
      503,
    );
  });
  it('enforces the real streamed request size even without content-length', async () => {
    const request = new NextRequest('https://example.com/api/contact', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-real-ip': 'stream-test',
      },
      body: JSON.stringify({ message: 'a'.repeat(17_000) }),
    });
    expect((await handleInquiry(request, 'contact')).status).toBe(413);
  });
});

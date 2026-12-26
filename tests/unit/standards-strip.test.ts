import { describe, it, expect } from 'vitest';
import { stripStandards } from '@/features/home/components/standards-strip-data';
import { standards } from '@/content/standards';
import { pageRoutes } from '@/config/routes.config';

describe('home standards strip', () => {
  it('includes every existing ISO reference once, without non-ISO referentials', () => {
    const codes = stripStandards.map((item) => item.code);
    expect(codes).toEqual(
      expect.arrayContaining(standards.map((item) => item.code)),
    );
    expect(codes).toHaveLength(standards.length);
    expect(codes.every((code) => code.startsWith('ISO'))).toBe(true);
    expect(new Set(codes).size).toBe(codes.length);
  });
  it('links only to published pages and keeps certification, inspection and accreditation distinct', () => {
    for (const item of stripStandards)
      expect(pageRoutes.some((page) => page.path === item.href)).toBe(true);
    const href = (code: string) =>
      stripStandards.find((item) => item.code === code)?.href;
    expect(href('ISO 9001')).toBe('/certifications/iso-9001');
    expect(href('ISO 37301')).toBe(
      '/services/conseil-accompagnement-iso/iso-37301',
    );
    expect(href('ISO/IEC 17020')).toBe(
      '/services/inspection-controle-reglementaire/iso-17020',
    );
    expect(href('ISO/IEC 17025')).toBe(
      '/services/expertise-laboratoires/iso-17025',
    );
  });
});

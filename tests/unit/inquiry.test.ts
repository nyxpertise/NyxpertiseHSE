import { describe, it, expect } from 'vitest';
import { inquirySchema } from '@/lib/validations/inquiry';
import { allowInquiry } from '@/lib/rate-limit';
const valid = {
  name: 'Test Person',
  company: 'Test Company',
  email: 'test@example.com',
  message: 'Une demande de formation pour notre équipe.',
  consent: true,
};
describe('inquiry validation and abuse protection', () => {
  it('accepts a sector from the hero and keeps older forms compatible', () => {
    expect(
      inquirySchema.parse({ ...valid, sector: 'Industrie & métallurgie' })
        .sector,
    ).toBe('Industrie & métallurgie');
    expect(inquirySchema.parse(valid).sector).toBe('');
    expect(
      inquirySchema.safeParse({ ...valid, sector: 'a'.repeat(161) }).success,
    ).toBe(false);
  });
  it('accepts a valid inquiry and strips unrelated fields', () => {
    expect(
      inquirySchema.parse({ ...valid, secret: 'ignored' }),
    ).not.toHaveProperty('secret');
  });
  it('requires consent, a valid email and a meaningful message', () => {
    for (const change of [
      { consent: false },
      { email: 'invalid' },
      { message: 'court' },
      { phone: 'abc' },
    ])
      expect(inquirySchema.safeParse({ ...valid, ...change }).success).toBe(
        false,
      );
  });
  it('accepts pages opened before the hidden field was removed', () => {
    const result = inquirySchema.safeParse({ ...valid, website: 'autofill' });
    expect(result.success).toBe(true);
    expect(result.data).not.toHaveProperty('website');
  });
  it('limits repeated submissions and expires the window', () => {
    for (let count = 0; count < 5; count++)
      expect(allowInquiry('test-limited', 1)).toBe(true);
    expect(allowInquiry('test-limited', 1)).toBe(false);
    expect(allowInquiry('different-sender', 1)).toBe(true);
    expect(allowInquiry('test-limited', 600_002)).toBe(true);
  });
});

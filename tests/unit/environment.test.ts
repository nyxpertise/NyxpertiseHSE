import { describe, expect, it } from 'vitest';
import { environmentSchema } from '@/lib/validations/environment';

describe('environment validation', () => {
  it('defaults to a non-indexable local environment', () => {
    expect(environmentSchema.parse({})).toEqual({
      SMTP_HOST: 'smtp.gmail.com',
      SMTP_PORT: 465,
      SITE_URL: 'http://localhost:3000',
      SITE_INDEXABLE: false,
    });
  });
  it.each([
    'not-a-url',
    'ftp://example.com',
    'https://example.com/path',
    'https://user:secret@example.com',
    'https://example.com?q=1',
  ])('rejects invalid site origins: %s', (SITE_URL) => {
    expect(environmentSchema.safeParse({ SITE_URL }).success).toBe(false);
  });
  it('rejects unsafe indexing configuration and malformed booleans', () => {
    expect(
      environmentSchema.safeParse({ SITE_INDEXABLE: 'true' }).success,
    ).toBe(false);
    expect(environmentSchema.safeParse({ SITE_INDEXABLE: 'yes' }).success).toBe(
      false,
    );
  });
});

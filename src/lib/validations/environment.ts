import { z } from 'zod';

export const environmentSchema = z
  .object({
    SMTP_HOST: z.string().min(1).default('smtp.gmail.com'),
    SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(465),
    SMTP_USER: z.email().optional(),
    SMTP_PASSWORD: z.string().min(1).optional(),
    CONTACT_TO_EMAIL: z.email().optional(),
    LEGALNYX_URL: z.url().startsWith('https://').optional(),
    SITE_URL: z
      .url()
      .superRefine((value, context) => {
        if (!URL.canParse(value)) return;
        const url = new URL(value);
        if (
          !['http:', 'https:'].includes(url.protocol) ||
          url.pathname !== '/' ||
          url.search ||
          url.hash ||
          url.username ||
          url.password
        ) {
          context.addIssue({
            code: 'custom',
            message:
              'SITE_URL must be an HTTP(S) origin without a path, credentials, query, or fragment.',
          });
        }
      })
      .default('http://localhost:3000'),
    SITE_INDEXABLE: z
      .enum(['true', 'false'])
      .default('false')
      .transform((value) => value === 'true'),
  })
  .superRefine((value, context) => {
    if (
      value.SITE_INDEXABLE &&
      URL.canParse(value.SITE_URL) &&
      (new URL(value.SITE_URL).protocol !== 'https:' ||
        ['localhost', '127.0.0.1', '[::1]'].includes(
          new URL(value.SITE_URL).hostname,
        ))
    ) {
      context.addIssue({
        code: 'custom',
        message: 'Indexable deployments require a public HTTPS SITE_URL.',
      });
    }
  });

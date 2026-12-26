import 'server-only';
import { environmentSchema } from '@/lib/validations/environment';

// Explicit allowlist: never export process.env or expose secrets through NEXT_PUBLIC_*.
export const env = environmentSchema.parse({
  SMTP_HOST: process.env.SMTP_HOST,
  SMTP_PORT: process.env.SMTP_PORT,
  SMTP_USER: process.env.SMTP_USER,
  SMTP_PASSWORD: process.env.SMTP_PASSWORD,
  CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
  LEGALNYX_URL: process.env.LEGALNYX_URL,
  SITE_URL: process.env.SITE_URL,
  SITE_INDEXABLE: process.env.SITE_INDEXABLE,
});

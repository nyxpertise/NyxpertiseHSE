import { env } from '@/config/env';
import { locale } from '@/i18n/locale';

export const siteConfig = {
  name: 'NYXPERTISE HSE',
  description:
    'Cabinet de conseil, audit, formation et conformité réglementaire au Maroc. Un accompagnement pragmatique pour vos systèmes de management et votre performance.',
  url: env.SITE_URL,
  locale: locale === 'en' ? 'en_GB' : 'fr_MA',
  language: locale,
  indexable: env.SITE_INDEXABLE,
} as const;

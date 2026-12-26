'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locale } from '@/i18n/locale';
import { englishPath, frenchPath } from '@/i18n/paths';
import styles from './language-switch.module.css';

/** Opens the same page in the other language. */
export function LanguageSwitch() {
  const pathname = usePathname();
  return (
    <div className={styles.switch} role="group" aria-label="Choisir la langue">
      {(
        [
          ['fr', 'FR', 'Français', frenchPath(pathname)],
          ['en', 'EN', 'English', englishPath(pathname)],
        ] as const
      ).map(([code, short, name, href]) => (
        <Link
          key={code}
          href={href}
          hrefLang={code}
          lang={code}
          aria-label={`${short} — ${name}`}
          aria-current={locale === code ? 'true' : undefined}
          prefetch={false}
        >
          {short}
        </Link>
      ))}
    </div>
  );
}

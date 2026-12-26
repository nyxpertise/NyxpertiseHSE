import Link from 'next/link';
import type { ReactNode } from 'react';
import { services } from '@/content/services';
import styles from './services.module.css';

/** End of every service page: the request form, then the other services. */
export function ServiceClosing({
  id,
  title,
  text,
  current,
  children,
}: {
  id: string;
  title: string;
  text: string;
  current: string;
  children: ReactNode;
}) {
  return (
    <>
      <section
        id={id}
        className={styles.request}
        aria-labelledby={`${id}-title`}
      >
        <div className={`container ${styles.requestGrid}`}>
          <div className={styles.requestText}>
            <h2 id={`${id}-title`}>{title}</h2>
            <p>{text}</p>
          </div>
          {children}
        </div>
      </section>
      <nav className={styles.others} aria-labelledby="others-title">
        <div className="container">
          <h2 id="others-title">Toutes nos expertises</h2>
          <ul>
            {services.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/services/${item.slug}`}
                  aria-current={item.slug === current ? 'page' : undefined}
                >
                  {item.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}

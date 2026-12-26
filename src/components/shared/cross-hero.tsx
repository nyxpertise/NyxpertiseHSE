import Image from 'next/image';
import type { ReactNode } from 'react';
import { Breadcrumbs } from './breadcrumbs';
import styles from './cross-hero.module.css';

export type Photo = { src: string; alt: string };

function Stroke({ photo, className }: { photo: Photo; className: string }) {
  return (
    <div className={`${styles.stroke} ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 1000px) 100vw, 60vw"
        preload
        fetchPriority="high"
      />
    </div>
  );
}

/** French punctuation never starts a line. */
const keepPunctuation = (text: string) =>
  text.replace(/ ([:;?!»])/g, '\u00a0$1');

/** Page opening built on the X of the logo: two crossing strokes, each one a
 * photo. */
export function CrossHero({
  breadcrumbs,
  title,
  description,
  front,
  back,
  size = 'large',
  children,
}: {
  breadcrumbs: { label: string; href?: `/${string}` }[];
  title: string;
  description: string;
  front: Photo;
  back: Photo;
  size?: 'large' | 'small';
  children?: ReactNode;
}) {
  return (
    <section className={`${styles.hero} ${styles[size]}`}>
      <div className={`container ${styles.text}`}>
        <Breadcrumbs items={breadcrumbs} />
        <h1>{keepPunctuation(title)}</h1>
        <p>{keepPunctuation(description)}</p>
        {children && <div className={styles.actions}>{children}</div>}
      </div>
      <div className={styles.cross}>
        <Stroke photo={back} className={styles.back!} />
        <div className={styles.gap} />
        <Stroke photo={front} className={styles.front!} />
      </div>
    </section>
  );
}

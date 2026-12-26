import Image from 'next/image';
import type { Organism } from '@/content/organisms';
import { organismLogos } from '@/content/organism-logos';
import styles from './organisms-page.module.css';

/** The official logo, or the name when the logo may not be used (ISO). */
export function OrganismBadge({
  organism,
  size = 'card',
}: {
  organism: Organism;
  size?: 'card' | 'wall';
}) {
  const logo = organismLogos[organism.id];
  if (!logo)
    return (
      <span
        className={`${styles.badge} ${styles.logo} ${styles.wordmark} ${styles[`${size}Badge`]}`}
        aria-hidden="true"
      >
        {organism.acronym}
      </span>
    );
  return (
    <span
      className={`${styles.badge} ${styles.logo} ${styles[`${size}Badge`]}`}
    >
      <Image
        src={logo.src}
        width={logo.width}
        height={logo.height}
        alt={`Logo ${logo.owner ?? organism.acronym ?? organism.name}`}
        // Small files, sent as they are: no conversion on the server.
        unoptimized
      />
    </span>
  );
}

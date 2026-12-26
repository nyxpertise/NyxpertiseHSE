'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { sectors } from '@/content/sectors';
import styles from './sectors.module.css';

const ALL = 'Tous les secteurs';
const PER_ROW = 5;
const categories = [ALL, ...new Set(sectors.map((sector) => sector.category))];

/** Gallery of sectors. In each row, the panel pointed at opens and the
 * others make room for it. */
export function SectorDirectory() {
  const [active, setActive] = useState(ALL);
  const items =
    active === ALL
      ? sectors
      : sectors.filter((sector) => sector.category === active);
  const rows = Array.from(
    { length: Math.ceil(items.length / PER_ROW) },
    (_, row) => items.slice(row * PER_ROW, (row + 1) * PER_ROW),
  );
  return (
    <>
      <div className={styles.toolbar}>
        <div
          className={styles.filters}
          role="group"
          aria-label="Filtrer les secteurs"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={active === category}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <p role="status">
          {items.length} secteur{items.length > 1 ? 's' : ''} d’intervention
        </p>
      </div>
      <div
        className={`${styles.gallery} ${active === ALL ? '' : styles.few}`}
        key={active}
      >
        {rows.map((row) => (
          <ul key={row[0]!.slug}>
            {row.map((sector) => (
              <li key={sector.slug}>
                <Link href={`/secteurs/${sector.slug}`}>
                  <Image
                    src={sector.image}
                    alt=""
                    fill
                    sizes="(max-width: 1000px) 50vw, 720px"
                    style={{ objectPosition: sector.focus }}
                  />
                  <ArrowUpRight size={22} aria-hidden="true" />
                  <div>
                    <h2>{sector.title}</h2>
                    <p>{sector.description}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </>
  );
}

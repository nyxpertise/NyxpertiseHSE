import Image from 'next/image';
import styles from './service-wall.module.css';

const COLUMNS = 3;
const ROWS = 7;
const colors = [styles.blue, styles.white, styles.cyan, styles.line];

/** Tilted wall of the subjects covered by a service. Decorative: the same
 * subjects are listed as links further down the page. */
export function ServiceWall({
  labels,
  photos,
}: {
  labels: string[];
  photos: string[];
}) {
  const short = labels.every((label) => label.length < 16);
  return (
    <div className={styles.frame} aria-hidden="true">
      <div className={styles.wall}>
        {Array.from({ length: COLUMNS }, (_, column) => (
          <div className={styles.column} key={column}>
            {Array.from({ length: ROWS }, (_, row) => {
              const index = row * COLUMNS + column;
              const photo =
                (row + column * 2) % 4 === 2
                  ? photos[column % photos.length]
                  : undefined;
              return (
                <div
                  key={row}
                  className={`${styles.tile} ${short ? styles.short : ''} ${photo ? '' : colors[(row + column * 3) % colors.length]}`}
                  style={{ animationDelay: `${(row + column) * 70}ms` }}
                >
                  {photo ? (
                    <Image src={photo} alt="" fill sizes="280px" />
                  ) : (
                    labels[index % labels.length]
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

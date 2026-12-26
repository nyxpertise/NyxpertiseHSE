import Image from 'next/image';
import { clients, type Client } from '@/content/clients';
import styles from './clients-marquee.module.css';

/** 140 px at most; files under 256 px wide stay smaller, to remain sharp. */
const displayWidth = (width: number) =>
  Math.min(140, Math.round((width * 140) / 256));

function Logos({ items, copy }: { items: readonly Client[]; copy: boolean }) {
  return (
    <ul className={styles.group} aria-hidden={copy || undefined}>
      {items.map((client) => (
        <li key={client.name} className={styles.tile}>
          <Image
            src={client.logo}
            alt={copy ? '' : client.name}
            title={client.name}
            width={client.width}
            height={client.height}
            // Small files, sent as they are: no conversion on the server.
            unoptimized
            style={{ width: displayWidth(client.width) }}
            className={styles.logo}
          />
        </li>
      ))}
    </ul>
  );
}

/** Logos of companies the firm has worked with, moving to the left. */
export function ClientsMarquee() {
  return (
    <section className={styles.band} aria-label="Ils nous ont fait confiance">
      <div className={styles.row} data-row={0}>
        <div className={styles.track}>
          <Logos items={clients} copy={false} />
          <Logos items={clients} copy />
        </div>
      </div>
    </section>
  );
}

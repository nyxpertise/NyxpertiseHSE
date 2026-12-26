import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/content/services';
import { mosaicPhotos } from '@/content/visuals';
import styles from './service-mosaic.module.css';

/** Size and colour of each tile. Together they fill four columns exactly;
 * tiles with a photo get their colour from it. */
const tiles: Record<string, string | undefined> = {
  'conseil-accompagnement-iso': styles.big,
  'audit-certification': styles.blue,
  'formation-professionnelle': styles.tall,
  'inspection-controle-reglementaire': styles.pale,
  'veille-reglementaire-conformite': styles.deep,
  'expertise-laboratoires': styles.green,
  'lean-management': styles.wide,
  'environnement-qhse': styles.wide,
  'marquage-ce': styles.pale,
  'certification-produits': styles.blue,
};

export function ServiceMosaic() {
  return (
    <ul className={styles.mosaic}>
      {services.map((service) => {
        const photo = mosaicPhotos[service.slug];
        return (
          <li key={service.slug} className={tiles[service.slug] ?? styles.pale}>
            <Link
              href={`/services/${service.slug}`}
              className={photo ? styles.withPhoto : undefined}
            >
              {photo && (
                <Image
                  src={photo}
                  alt=""
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1000px) 90vw, 640px"
                />
              )}
              <ArrowUpRight size={22} aria-hidden="true" />
              <div>
                <h3>{service.shortTitle}</h3>
                <p>{service.description}</p>
                {service.number === '04' && (
                  <p className={styles.label}>Pôle en développement</p>
                )}
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

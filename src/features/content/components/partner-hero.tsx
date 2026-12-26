import Image from 'next/image';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import type { EditorialPage } from '@/content/extended-pages';
import styles from './partner-hero.module.css';

export const partnerHeroImages = {
  '/certifications/ll-c-certification': {
    src: '/images/partners/ll-c-certification.svg',
    alt: 'LL-C Certification',
    width: 280,
    height: 120,
  },
  '/solutions/worldlex': {
    src: '/images/partners/worldlex.webp',
    alt: 'WORLDLEX',
    width: 1200,
    height: 828,
  },
};

export function PartnerHero({
  page,
  image,
}: {
  page: Pick<EditorialPage, 'title' | 'description' | 'category' | 'parent'>;
  image: { src: string; alt: string; width: number; height: number };
}) {
  return (
    <section className="page-hero">
      <div className={`container ${styles.shell}`}>
        <Breadcrumbs
          items={[...(page.parent ? [page.parent] : []), { label: page.title }]}
        />
        <div className={styles.layout}>
          <div className={styles.copy}>
            <p className="eyebrow">
              <span />
              {page.category}
            </p>
            <h1>{page.title}</h1>
            <p className="page-hero-description">{page.description}</p>
          </div>
          <Image
            {...image}
            alt={image.alt}
            sizes="(max-width: 700px) 220px, 300px"
            preload
            fetchPriority="high"
            className={styles.logo}
          />
        </div>
      </div>
    </section>
  );
}

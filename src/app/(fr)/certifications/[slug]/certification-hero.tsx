import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Image from 'next/image';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PageHero } from '@/components/shared/page-hero';
import { standardImages } from '@/content/standard-images';
import styles from './certification-hero.module.css';

export function CertificationHero({
  slug,
  code,
  title,
  description,
}: {
  slug: string;
  code: string;
  title: string;
  description: string;
}) {
  const image = standardImages[slug];
  const heading = `Certification ${code} : ${title}`;
  if (
    !image ||
    !existsSync(join(process.cwd(), 'public', image.src.slice(1)))
  ) {
    console.warn(
      `Visuel de certification manquant : ${image?.src ?? `/images/certifications/${slug}.png`}`,
    );
    return (
      <PageHero
        eyebrow={code}
        title={heading}
        description={description}
        parent={{ label: 'Certifications', href: '/certifications' }}
      />
    );
  }
  return (
    <section className="page-hero">
      <div className={`container ${styles.shell}`}>
        <Breadcrumbs
          items={[
            { label: 'Certifications', href: '/certifications' },
            { label: heading },
          ]}
        />
        <div className={styles.layout}>
          <div className={styles.copy}>
            <p className="eyebrow">
              <span />
              {code}
            </p>
            <h1>{heading}</h1>
            <p className="page-hero-description">{description}</p>
          </div>
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={`Visuel ${code}`}
            sizes="(max-width: 700px) 200px, (max-width: 1000px) 240px, 300px"
            preload
            fetchPriority="high"
            className={styles.badge}
          />
        </div>
      </div>
    </section>
  );
}

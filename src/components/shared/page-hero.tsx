import Image from 'next/image';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = '',
  parent,
  ancestors,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  parent?: { label: string; href: `/${string}` };
  ancestors?: { label: string; href: `/${string}` }[];
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-shell container">
        <div className="page-hero-content">
          <Breadcrumbs
            items={[
              ...(ancestors ?? (parent ? [parent] : [])),
              { label: title },
            ]}
          />
          <p className="eyebrow">
            <span />
            {eyebrow}
          </p>
          <h1>{title}</h1>
          <p className="page-hero-description">{description}</p>
        </div>
        {image && (
          <div className="page-hero-visual">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1400px) 38vw, 500px"
              preload
              fetchPriority="high"
              className="page-hero-image"
            />
          </div>
        )}
      </div>
    </section>
  );
}

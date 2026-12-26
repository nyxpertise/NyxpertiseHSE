import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { articles } from '@/content/articles';
import styles from './news-page.module.css';

/** News: a magazine contents page, one large row per article. */
export function NewsPage() {
  return (
    <>
      <section className={styles.head}>
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Ressources', href: '/ressources' },
              { label: 'Regards & éclairages' },
            ]}
          />
          <div className={styles.title}>
            <p className={styles.kicker}>
              Regards & éclairages · {articles.length} articles
            </p>
            <h1>
              Prendre du recul.
              <br />
              <span>Pour mieux avancer.</span>
            </h1>
            <p>
              Des repères pour comprendre les démarches de management, d’audit
              et de conformité. Des contenus pour nourrir vos réflexions.
            </p>
          </div>
        </div>
      </section>
      <ol className={`container ${styles.list}`}>
        {articles.map((article, index) => (
          <li key={article.slug}>
            <Link href={`/actualites/${article.slug}`}>
              <span className={styles.number}>0{index + 1}</span>
              <span className={styles.text}>
                <small>
                  {article.category} · {article.readingTime} de lecture
                </small>
                <strong>{article.title}</strong>
                <span>{article.description}</span>
              </span>
              <span className={styles.photo}>
                <Image
                  src={article.image}
                  alt=""
                  fill
                  preload={index === 0}
                  fetchPriority={index === 0 ? 'high' : undefined}
                  sizes="(max-width: 800px) 100vw, 420px"
                />
              </span>
              <ArrowUpRight
                size={26}
                className={styles.arrow}
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}

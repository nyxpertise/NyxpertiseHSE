import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { JsonLd } from '@/components/seo/json-ld';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { ScrollSpyNav } from '@/components/shared/scroll-spy-nav';
import { ButtonLink } from '@/components/ui/button-link';
import { articles } from '@/content/articles';
import type { EditorialPage } from '@/content/extended-pages';
import { absoluteUrl } from '@/lib/seo/metadata';
import styles from './guides-page.module.css';

/** Guides: one path in three stages, each with the article that details it. */
export function GuidesPage({ page }: { page: EditorialPage }) {
  const stages = page.sections.map((section, index) => ({
    ...section,
    id: `etape-${index + 1}`,
    article: articles[index]!,
  }));
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs
            items={[
              ...(page.parent ? [page.parent] : []),
              { label: 'Guides pratiques' },
            ]}
          />
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.kicker}>
                {stages.length} guides · lecture libre
              </p>
              <h1>{page.title}</h1>
              <p>{page.description}</p>
            </div>
            <ol className={styles.overview}>
              {stages.map((stage, index) => (
                <li key={stage.id}>
                  <a href={`#${stage.id}`}>
                    <span>0{index + 1}</span>
                    {stage.title}
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className={`container ${styles.path}`}>
        <ScrollSpyNav className={styles.rail} label="Étapes du guide">
          {stages.map((stage, index) => (
            <a href={`#${stage.id}`} key={stage.id}>
              <span>0{index + 1}</span>
              {stage.title}
            </a>
          ))}
        </ScrollSpyNav>
        <div className={styles.stages}>
          {stages.map(({ id, title, paragraphs, article }, index) => (
            <section
              className={styles.stage}
              id={id}
              key={id}
              aria-labelledby={`${id}-title`}
            >
              <div className={styles.photo}>
                <Image
                  src={article.image}
                  alt=""
                  fill
                  preload={index === 0}
                  fetchPriority={index === 0 ? 'high' : undefined}
                  sizes="(max-width: 900px) 100vw, 840px"
                />
                <span>Étape 0{index + 1}</span>
              </div>
              <div className={styles.text}>
                <h2 id={`${id}-title`}>{title}</h2>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <Link href={`/actualites/${article.slug}`}>
                  <span>
                    <small>Pour aller plus loin</small>
                    {article.title}
                  </span>
                  <ArrowRight size={22} aria-hidden="true" />
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className={`container ${styles.next}`}>
        <div>
          <h2>Une question précise sur votre démarche ?</h2>
          <p>Les réponses aux questions les plus posées sont réunies ici.</p>
        </div>
        <ButtonLink href="/ressources/faq">
          Consulter les questions fréquentes
        </ButtonLink>
      </section>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${absoluteUrl(page.path)}#webpage`,
          name: page.title,
          description: page.description,
          url: absoluteUrl(page.path),
          isPartOf: { '@id': `${absoluteUrl('/')}#website` },
        }}
      />
    </>
  );
}

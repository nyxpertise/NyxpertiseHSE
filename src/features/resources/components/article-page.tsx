import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { siteConfig } from '@/config/site.config';
import { articles } from '@/content/articles';
import styles from './article-page.module.css';
import { ScrollSpyNav } from '@/components/shared/scroll-spy-nav';

const publicationDate = new Intl.DateTimeFormat(
  siteConfig.locale.replace('_', '-'),
  { dateStyle: 'long', timeZone: 'UTC' },
);

export function ArticlePageView({
  article,
  links,
}: {
  article: (typeof articles)[number];
  links: { label: string; href: string }[];
}) {
  const others = articles.filter((item) => item.slug !== article.slug);
  return (
    <>
      <div className={styles.progress} aria-hidden="true" />
      <article>
        <header className={styles.head}>
          <div className="container">
            <Breadcrumbs
              items={[
                { label: 'Ressources', href: '/ressources' },
                { label: 'Éclairages', href: '/actualites' },
                { label: article.title },
              ]}
            />
            <div className={styles.headGrid}>
              <div className={styles.title}>
                <p className={styles.meta}>
                  <span>{article.category}</span>
                  <span>{article.readingTime} de lecture</span>
                  <span>
                    Publié le{' '}
                    <time dateTime={article.published}>
                      {publicationDate.format(new Date(article.published))}
                    </time>
                  </span>
                </p>
                <h1>{article.title}</h1>
                <p>{article.description}</p>
              </div>
              <div className={styles.photo}>
                <Image
                  src={article.image}
                  alt=""
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 1000px) 100vw, 560px"
                />
              </div>
            </div>
          </div>
        </header>
        <div className={`container ${styles.body}`}>
          <ScrollSpyNav label="Dans cet éclairage" className={styles.contents}>
            <p>Dans cet éclairage</p>
            <ol>
              {article.sections.map((section, index) => (
                <li key={section.title}>
                  <a href={`#partie-${index + 1}`}>{section.title}</a>
                </li>
              ))}
            </ol>
          </ScrollSpyNav>
          <div className={styles.text}>
            {article.sections.map((section, index) => (
              <section key={section.title} id={`partie-${index + 1}`}>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
              </section>
            ))}
            <aside>
              <h2>Mettre ces repères en pratique</h2>
              <ul>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      {link.label}
                      <ArrowRight size={22} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
            <p className={styles.notice}>
              Ce contenu présente des repères généraux. Le choix d’un
              référentiel et les exigences applicables à votre organisation
              nécessitent un examen de votre situation et un accompagnement
              adapté.
            </p>
          </div>
        </div>
      </article>
      <section className={styles.next} aria-labelledby="next-title">
        <div className="container">
          <h2 id="next-title">À lire ensuite</h2>
          <div>
            {others.map((item) => (
              <Link href={`/actualites/${item.slug}`} key={item.slug}>
                <span className={styles.thumb}>
                  <Image src={item.image} alt="" fill sizes="220px" />
                </span>
                <span>
                  <strong>{item.title}</strong>
                  {item.category}, {item.readingTime}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

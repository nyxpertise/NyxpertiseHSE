import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import showcase from '@/components/shared/showcase.module.css';
import { ButtonLink } from '@/components/ui/button-link';
import { articles } from '@/content/articles';
import { getEditorialPage } from '@/content/extended-pages';
import { faqItems } from '@/content/faq';
import { organisms } from '@/content/organisms';
import { OrganismBadge } from './organism-badge';
import { ResourceSearch, type SearchEntry } from './resource-search';
import styles from './resources-page.module.css';

const guides = getEditorialPage('/ressources/guides')!;
const entries: SearchEntry[] = [
  ...articles.map((article) => ({
    kind: 'Éclairage',
    title: article.title,
    text: `${article.description} ${article.sections.map((s) => `${s.title} ${s.text}`).join(' ')}`,
    href: `/actualites/${article.slug}`,
  })),
  ...guides.sections.map((section) => ({
    kind: 'Guide',
    title: section.title,
    text: section.paragraphs.join(' '),
    href: '/ressources/guides',
  })),
  ...faqItems.map((item) => ({
    kind: 'Question',
    title: item.question,
    text: `${item.answer} ${item.category}`,
    href: '/ressources/faq',
  })),
];
const doors = [
  {
    title: 'Guides pratiques',
    text: 'Trois parcours pour préparer une certification, un audit ou votre veille.',
    href: '/ressources/guides',
    image: '/images/photos/ressources-guides-v2.webp',
    tone: styles.sky,
  },
  {
    title: 'Questions fréquentes',
    text: `${faqItems.length} réponses claires sur le conseil, l’audit et la conformité.`,
    href: '/ressources/faq',
    image: '/images/photos/ressources-questions-v2.webp',
    tone: styles.mint,
  },
  {
    title: 'Regards & éclairages',
    text: 'Des repères pour comprendre les démarches de management.',
    href: '/actualites',
    image: '/images/photos/ressources-eclairages.webp',
    tone: styles.sun,
  },
  {
    title: 'Documentation',
    text: 'Programme de formation, présentation d’une mission ou modalités de veille.',
    href: '/ressources/documents',
    image: '/images/photos/ressources-documents.webp',
    tone: styles.lilac,
  },
];
const starts = [
  {
    title: 'Comprendre les référentiels',
    text: 'Explorez les normes de management et les enjeux qu’elles adressent.',
    href: '/certifications',
  },
  {
    title: 'Cadrer votre projet',
    text: 'Identifiez les prestations adaptées à votre contexte et à votre organisation.',
    href: '/services',
  },
  {
    title: 'Explorer la conformité',
    text: 'Découvrez nos solutions pour organiser votre veille et suivre vos obligations.',
    href: '/solutions',
  },
] as const;

export function ResourcesPage() {
  const [lead, ...others] = articles;
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.glow} aria-hidden="true" />
        <div className="container">
          <Breadcrumbs items={[{ label: 'Ressources' }]} />
          <div className={styles.heroText}>
            <p className={styles.kicker}>Centre de ressources</p>
            <h1>
              Mieux comprendre.
              <br />
              <span>Pour mieux décider.</span>
            </h1>
            <p>
              Une sélection de repères pour préparer votre démarche et explorer
              nos domaines d’expertise.
            </p>
          </div>
          <ResourceSearch
            entries={entries}
            topics={['Certification', 'Audit', 'Veille', 'Formation']}
          />
        </div>
      </section>

      <section
        className={`container ${styles.featured}`}
        aria-labelledby="featured-title"
      >
        <div className={styles.sectionHead}>
          <h2 id="featured-title">À la une</h2>
          <Link href="/actualites">
            Tous les éclairages
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.featuredGrid}>
          <Link href={`/actualites/${lead.slug}`} className={styles.lead}>
            <span className={styles.photo}>
              <Image
                src={lead.image}
                alt=""
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 900px) 100vw, 720px"
              />
            </span>
            <span className={styles.leadText}>
              <small>
                {lead.category} · {lead.readingTime}
              </small>
              <strong>{lead.title}</strong>
              <span>{lead.description}</span>
            </span>
          </Link>
          <div className={styles.side}>
            {others.map((article) => (
              <Link href={`/actualites/${article.slug}`} key={article.slug}>
                <span className={styles.thumb}>
                  <Image src={article.image} alt="" fill sizes="200px" />
                </span>
                <span>
                  <small>
                    {article.category} · {article.readingTime}
                  </small>
                  <strong>{article.title}</strong>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`container ${styles.doors}`}
        aria-labelledby="doors-title"
      >
        <div className={styles.sectionHead}>
          <h2 id="doors-title">Explorer nos ressources</h2>
        </div>
        <ul>
          {doors.map((door) => (
            <li key={door.href}>
              <Link href={door.href} className={door.tone}>
                <span className={styles.doorPhoto}>
                  <Image
                    src={door.image}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 300px"
                  />
                </span>
                <span className={styles.doorText}>
                  <strong>
                    {door.title}
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </strong>
                  <span>{door.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container">
        <Link
          href="/ressources/organismes-controle"
          className={styles.directory}
        >
          <span className={styles.directoryText}>
            <small>Nouveau · Répertoire</small>
            <strong>Organismes et autorités de contrôle au Maroc</strong>
            <span>
              {organisms.length} autorités, agences, laboratoires, organismes
              d’inspection, fédérations et référentiels, avec leur rôle et leur
              page de référence.
            </span>
            <span className={styles.directoryCta}>
              Explorer le répertoire
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </span>
          <span className={styles.directoryBadges} aria-hidden="true">
            {organisms
              .filter((item) =>
                [1, 3, 14, 16, 18, 21, 28, 41, 44, 99, 103, 107].includes(
                  item.id,
                ),
              )
              .map((item) => (
                <OrganismBadge organism={item} key={item.id} />
              ))}
          </span>
        </Link>
      </section>

      <section
        className={`container ${styles.starts}`}
        aria-labelledby="starts-title"
      >
        <h2 id="starts-title">Les bons repères pour démarrer.</h2>
        <ol>
          {starts.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section
        className={`${showcase.band} ${showcase.soft}`}
        aria-labelledby="answer-title"
      >
        <div className={`container ${showcase.bandGrid}`}>
          <div>
            <h2 id="answer-title">
              Besoin d’une réponse adaptée à votre situation ?
            </h2>
            <p>
              Un guide donne des repères. Un échange permet de prendre en compte
              votre réalité.
            </p>
          </div>
          <ButtonLink href="/contact">Échangeons ensemble</ButtonLink>
        </div>
      </section>
    </>
  );
}

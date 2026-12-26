import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Clock3 } from 'lucide-react';
import type { articles } from '@/content/articles';
export function ArticleCard({
  article,
}: {
  article: (typeof articles)[number];
}) {
  return (
    <Link href={`/actualites/${article.slug}`} className="article-card">
      <div className="article-card-image">
        <Image
          src={article.image}
          alt=""
          fill
          sizes="(max-width: 700px) 100vw, 33vw"
        />
        <span>{article.category}</span>
      </div>
      <div className="article-card-content">
        <p className="reading-time">
          <Clock3 size={13} aria-hidden="true" />
          {article.readingTime} de lecture
        </p>
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        <span className="text-link">
          Lire l’éclairage
          <ArrowUpRight size={17} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

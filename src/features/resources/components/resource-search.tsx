'use client';
import { useId, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import styles from './resource-search.module.css';

export type SearchEntry = {
  kind: string;
  title: string;
  text: string;
  href: string;
};

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/** One field searches the guides, the articles and the questions at once. */
export function ResourceSearch({
  entries,
  topics,
}: {
  entries: SearchEntry[];
  topics: string[];
}) {
  const id = useId();
  const [query, setQuery] = useState('');
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const results = words.length
    ? entries
        .filter((entry) => {
          const text = normalize(`${entry.title} ${entry.text} ${entry.kind}`);
          return words.every((word) => text.includes(word));
        })
        .slice(0, 6)
    : [];
  return (
    <div className={styles.search}>
      <label htmlFor={`${id}-q`} className={styles.label}>
        Rechercher dans les ressources
      </label>
      <div className={styles.field}>
        <Search size={24} aria-hidden="true" />
        <input
          id={`${id}-q`}
          type="search"
          value={query}
          autoComplete="off"
          placeholder="Certification, audit interne, veille…"
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <div className={styles.topics} role="group" aria-label="Sujets fréquents">
        {topics.map((topic) => (
          <button
            key={topic}
            type="button"
            aria-pressed={normalize(query) === normalize(topic)}
            onClick={() => setQuery(topic)}
          >
            {topic}
          </button>
        ))}
      </div>
      <p className={styles.count} role="status">
        {words.length
          ? results.length
            ? `${results.length} résultat${results.length > 1 ? 's' : ''}`
            : 'Aucun résultat. Essayez un autre mot ou consultez les questions fréquentes.'
          : ''}
      </p>
      {results.length > 0 && (
        <ul className={styles.results}>
          {results.map((entry) => (
            <li key={entry.href + entry.title}>
              <Link href={entry.href}>
                <span>{entry.kind}</span>
                <strong>{entry.title}</strong>
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

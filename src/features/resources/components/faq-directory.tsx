'use client';
import { useId, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Plus, Search } from 'lucide-react';
import { faqItems } from '@/content/faq';
import styles from './faq-directory.module.css';

const ALL = 'Toutes';
const categories = [ALL, ...new Set(faqItems.map((item) => item.category))];
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export function FaqDirectory() {
  const id = useId();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>(ALL);
  const matches = faqItems.filter((item) =>
    normalize(`${item.question} ${item.answer}`).includes(
      normalize(query.trim()),
    ),
  );
  const filtered = matches.filter(
    (item) => category === ALL || item.category === category,
  );
  const count = (name: string) =>
    name === ALL
      ? matches.length
      : matches.filter((item) => item.category === name).length;
  return (
    <>
      <div className={styles.finder}>
        <div className="container">
          <label htmlFor={`${id}-search`}>Rechercher une question</label>
          <div className={styles.search}>
            <Search size={24} aria-hidden="true" />
            <input
              id={`${id}-search`}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Audit, formation, conformité…"
            />
          </div>
        </div>
      </div>
      <div className={`container ${styles.layout}`}>
        <div
          className={styles.categories}
          role="group"
          aria-label="Filtrer par catégorie"
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
              <span>{count(item)}</span>
            </button>
          ))}
        </div>
        <div>
          <p role="status" className={styles.status}>
            {filtered.length} question{filtered.length > 1 ? 's' : ''}
          </p>
          <div className={`extension-faq ${styles.list}`}>
            {filtered.map((item) => (
              <details key={item.question} name={`${id}-faq`}>
                <summary>
                  <span>{item.category}</span>
                  <strong>{item.question}</strong>
                  <Plus size={22} aria-hidden="true" />
                </summary>
                <div>
                  <p>{item.answer}</p>
                  <Link href={item.href}>
                    Consulter la page {item.category.toLowerCase()}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </details>
            ))}
          </div>
          {!filtered.length && (
            <p className={styles.empty}>
              Aucune question ne correspond. Essayez un autre mot-clé ou{' '}
              <Link href="/contact">contactez notre équipe</Link>.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

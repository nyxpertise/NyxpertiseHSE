'use client';
import { useDeferredValue, useId, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  organismFamilies,
  organisms,
  type OrganismFamily,
} from '@/content/organisms';
import { OrganismBadge } from './organism-badge';
import styles from './organisms-page.module.css';

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
const haystack = new Map(
  organisms.map((item) => [
    item.id,
    normalize(
      `${item.name} ${item.category} ${item.role} ${item.keywords.join(' ')}`,
    ),
  ]),
);
// Numbers follow the order of the directory.
const position = new Map(organisms.map((item, index) => [item.id, index + 1]));
const host = (url: string) => new URL(url).hostname.replace(/^www\./, '');
const suggestions = ['ONSSA', 'Énergie', 'BTP', 'Eau', 'Agroalimentaire'];

export function OrganismDirectory() {
  const id = useId();
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState<OrganismFamily | 'all'>('all');
  const deferred = useDeferredValue(query);
  const words = normalize(deferred).split(/\s+/).filter(Boolean);
  const matches = organisms.filter((item) =>
    words.every((word) => haystack.get(item.id)!.includes(word)),
  );
  const shown = matches.filter(
    (item) => family === 'all' || item.family === family,
  );
  const groups = organismFamilies
    .map((group) => ({
      ...group,
      items: shown.filter((item) => item.family === group.id),
    }))
    .filter((group) => group.items.length);
  const count = (name: OrganismFamily | 'all') =>
    name === 'all'
      ? matches.length
      : matches.filter((item) => item.family === name).length;

  return (
    <div className={`container ${styles.directory}`} id="repertoire">
      <aside className={styles.panel}>
        <label htmlFor={`${id}-q`} className={styles.panelLabel}>
          Rechercher un organisme
        </label>
        <div className={styles.field}>
          <Search size={20} aria-hidden="true" />
          <input
            id={`${id}-q`}
            type="search"
            value={query}
            autoComplete="off"
            placeholder="Nom, sigle, domaine…"
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Effacer la recherche"
            >
              <X size={18} aria-hidden="true" />
            </button>
          )}
        </div>
        <div className={styles.suggestions}>
          {suggestions.map((word) => (
            <button key={word} type="button" onClick={() => setQuery(word)}>
              {word}
            </button>
          ))}
        </div>
        <p className={styles.panelLabel} id={`${id}-families`}>
          Familles
        </p>
        <div
          className={styles.families}
          role="group"
          aria-labelledby={`${id}-families`}
        >
          {[
            { id: 'all' as const, label: 'Tous les organismes' },
            ...organismFamilies,
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={family === item.id}
              onClick={() => setFamily(item.id)}
            >
              <i
                className={item.id === 'all' ? styles.dotAll : styles[item.id]}
                aria-hidden="true"
              />
              {item.label}
              <span>{count(item.id)}</span>
            </button>
          ))}
        </div>
      </aside>

      <div className={styles.results}>
        <p role="status" className={styles.status}>
          {shown.length ? (
            <>
              <strong>{shown.length}</strong> résultat
              {shown.length > 1 ? 's' : ''}
              {query && <> pour « {query} »</>}
            </>
          ) : (
            'Aucun organisme ne correspond. Essayez un autre mot ou une autre famille.'
          )}
        </p>
        {groups.map((group) => (
          <section
            key={group.id}
            className={styles.group}
            aria-labelledby={`${id}-${group.id}`}
          >
            <h2 id={`${id}-${group.id}`}>
              <i className={styles[group.id]} aria-hidden="true" />
              {group.label}
              <span>{group.items.length}</span>
            </h2>
            <ul className={styles.cards}>
              {group.items.map((item) => {
                const [lead, rest] = item.name.split(' – ');
                return (
                  <li key={item.id} className={styles.card}>
                    <div
                      className={`${styles.stage} ${styles[`${item.family}Soft`]}`}
                    >
                      <OrganismBadge organism={item} />
                      <span className={styles.number}>
                        N° {String(position.get(item.id)).padStart(2, '0')}
                      </span>
                    </div>
                    <div className={styles.cardBody}>
                      <p className={styles.category}>{item.category}</p>
                      <h3>
                        {rest ? (
                          <>
                            <strong>{lead}</strong>
                            <span>{rest}</span>
                          </>
                        ) : (
                          <strong>{item.name}</strong>
                        )}
                      </h3>
                      <p className={styles.role}>{item.role}</p>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.visit}
                      >
                        <span>
                          Page de référence
                          <small>{host(item.url)}</small>
                        </span>
                        <ArrowUpRight size={18} aria-hidden="true" />
                        <span className={styles.srOnly}>
                          {' '}
                          : {item.name} (nouvel onglet)
                        </span>
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

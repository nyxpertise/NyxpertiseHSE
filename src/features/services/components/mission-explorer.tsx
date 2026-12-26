'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './mission-explorer.module.css';

export type Mission = {
  href: string;
  title: string;
  text: string;
  topics: string[];
  deliverables: string[];
};

/** List of missions with a large preview of the one being pointed at. The
 * preview repeats what the linked page says, so it is hidden from assistive
 * technology and from small screens, where each row shows its own text. */
export function MissionExplorer({
  missions,
  labels,
}: {
  missions: Mission[];
  labels: { topics: string; deliverables: string };
}) {
  const [active, setActive] = useState(0);
  // The preview only moves once the visitor has picked another mission.
  const [moved, setMoved] = useState(false);
  const show = (index: number) => {
    if (index === active) return;
    setActive(index);
    setMoved(true);
  };
  const mission = missions[active]!;
  return (
    <div className={styles.explorer}>
      <ul>
        {missions.map((item, index) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={index === active ? styles.active : undefined}
              onMouseEnter={() => show(index)}
              onFocus={() => show(index)}
            >
              <h3>{item.title}</h3>
              <ArrowRight size={20} aria-hidden="true" />
              <p>{item.text}</p>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={mission.href}
        className={styles.preview}
        aria-hidden="true"
        tabIndex={-1}
      >
        <div key={mission.href} className={moved ? styles.swapped : undefined}>
          <strong>{mission.title}</strong>
          <p>{mission.text}</p>
          <dl>
            <div>
              <dt>{labels.topics}</dt>
              {mission.topics.map((topic) => (
                <dd key={topic}>{topic}</dd>
              ))}
            </div>
            <div>
              <dt>{labels.deliverables}</dt>
              {mission.deliverables.map((item) => (
                <dd key={item}>{item}</dd>
              ))}
            </div>
          </dl>
          <span>
            En savoir plus
            <ArrowRight size={20} />
          </span>
        </div>
      </Link>
    </div>
  );
}

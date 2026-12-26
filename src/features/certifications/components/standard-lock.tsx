'use client';
import { useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { certifications } from '@/content/certifications';
import styles from './standard-lock.module.css';

const WHEELS = 5;

/** Combination lock: choosing a standard rolls the giant digits to its number.
 * The wheels are decorative; the panel below says the same thing in words. */
export function StandardLock() {
  const [active, setActive] = useState(0);
  const standard = certifications[active]!;
  const number = standard.code.replace(/\D/g, '').padStart(WHEELS, ' ');
  return (
    <div className={styles.lock}>
      <div className={styles.display} aria-hidden="true">
        <span className={styles.iso}>ISO</span>
        <div className={styles.wheels}>
          {[...number].map((digit, index) => (
            <div key={index} className={styles.wheel}>
              <div
                style={
                  {
                    '--row': digit === ' ' ? 0 : Number(digit) + 1,
                    '--wheel': index,
                  } as CSSProperties
                }
              >
                <span />
                {Array.from({ length: 10 }, (_, value) => (
                  <span key={value}>{value}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className={styles.choices}
        role="group"
        aria-label="Choisir un référentiel"
      >
        {certifications.map((item, index) => (
          <button
            key={item.slug}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            {item.code}
          </button>
        ))}
      </div>

      <div className={styles.details} aria-live="polite">
        <div key={standard.slug}>
          <h2>
            <span className={styles.hidden}>{standard.code} : </span>
            {standard.title}
          </h2>
          <p>{standard.description}</p>
          <ul>
            {standard.focus.map((item) => (
              <li key={item}>
                <Check size={18} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <Link href={`/certifications/${standard.slug}`}>
            Découvrir {standard.code}
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

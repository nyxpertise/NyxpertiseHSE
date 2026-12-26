import styles from './leganyx-logo.module.css';

/** The four-colour X of the application. */
export function LeganyxMark() {
  return (
    <svg viewBox="0 0 150 150" aria-hidden="true">
      <path fill="#3b82f6" d="M50 0 90 75 50 150H0L37 75 25 48z" />
      <path fill="#ef4444" d="M0 0H50L12 75z" />
      <path fill="#10b981" d="M100 0H150L113 75 127 103 100 150 63 75z" />
      <path fill="#eab308" d="M138 75 150 150H100z" />
    </svg>
  );
}

/** Logo of the application on a white card. Its size follows the card. */
export function LeganyxLogo({ className = '' }: { className?: string }) {
  return (
    <div
      className={`${styles.card} ${className}`}
      role="img"
      aria-label="LEGANYX"
    >
      <div className={styles.logo}>
        <div className={styles.row} aria-hidden="true">
          <LeganyxMark />
          <span>LEGANYX</span>
        </div>
      </div>
    </div>
  );
}

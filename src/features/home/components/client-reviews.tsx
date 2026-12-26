'use client';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { ArrowLeft, ArrowRight, Quote, Star, X } from 'lucide-react';
import { SectionHeading } from '@/components/shared/section-heading';
import { locale } from '@/i18n/locale';
import {
  clientReviews,
  googleReviewsUrl,
  type ClientReview,
} from '@/content/reviews';
import styles from './client-reviews.module.css';

/** The English site shows most reviews in translation: say so. */
const translated = (review: ClientReview) =>
  locale === 'en' && review.language !== 'en';

const REVIEW_INTERVAL = 2500;

export function ClientReviews() {
  const viewport = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [selected, setSelected] = useState<ClientReview | null>(null);
  const [active, setActive] = useState(0);
  const activeIndex = useRef(0);
  const pointerStart = useRef<number | null>(null);
  const swiped = useRef(false);
  const autoplay = useRef({ visible: false, focused: false, nextAt: 0 });
  const center = useCallback((index: number) => {
    const next =
      ((index % clientReviews.length) + clientReviews.length) %
      clientReviews.length;
    activeIndex.current = next;
    setActive(next);
  }, []);
  function move(direction: number) {
    autoplay.current.nextAt = performance.now() + 6000;
    center(activeIndex.current + direction);
  }
  useEffect(() => {
    const element = viewport.current;
    if (!element || selected) return;
    const state = autoplay.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = !!entry && entry.intersectionRatio >= 0.35;
        if (visible && !state.visible)
          state.nextAt = performance.now() + REVIEW_INTERVAL;
        state.visible = visible;
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(element);
    const timer = window.setInterval(() => {
      if (
        !state.visible ||
        state.focused ||
        document.hidden ||
        performance.now() < state.nextAt ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      )
        return;
      state.nextAt = performance.now() + REVIEW_INTERVAL;
      center(activeIndex.current + 1);
    }, 200);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      state.visible = false;
    };
  }, [center, selected]);
  useEffect(() => {
    if (!selected || !dialog.current) return;
    const previousOverflow = document.body.style.overflow;
    dialog.current.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  function reviewCard(review: ClientReview, index: number) {
    const half = Math.floor(clientReviews.length / 2);
    const offset =
      ((index - active + clientReviews.length + half) % clientReviews.length) -
      half;
    const previewLength = review.note ? 90 : 120;
    const shortened = review.text.length > previewLength;
    return (
      <article
        key={review.author}
        className={styles.card}
        aria-label={`Avis de ${review.author}`}
        style={{ '--slot': offset } as CSSProperties}
        data-offset={offset}
        data-visible={Math.abs(offset) <= 1}
        data-active={index === active}
        aria-hidden={index !== active}
        inert={index !== active}
      >
        {review.rating ? (
          <div
            className={styles.rating}
            role="img"
            aria-label={`${review.rating} sur 5`}
          >
            {Array.from({ length: 5 }, (_, star) => (
              <Star
                key={star}
                size={18}
                fill={star < review.rating! ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            ))}
          </div>
        ) : (
          <p className={styles.cardSource}>{review.source}</p>
        )}
        <div className={styles.quoteBody}>
          {review.note && (
            <p className={styles.translation}>
              Traduction Google{review.truncated ? ' · Extrait' : ''}
            </p>
          )}
          {translated(review) && (
            <p className={styles.translation}>Traduit du français</p>
          )}
          <blockquote lang={review.language}>
            {shortened
              ? review.text.slice(0, previewLength - 1).trimEnd() + '…'
              : review.text}
            {(shortened || review.note) && (
              <button
                type="button"
                className={styles.readMore}

                aria-label={`Lire ${review.truncated ? 'l’extrait' : 'l’avis'} de ${review.author}`}
                onClick={(event) => {
                  trigger.current = event.currentTarget;
                  setSelected(review);
                }}
              >
                {review.truncated ? 'Lire l’extrait' : 'Lire la suite'}
              </button>
            )}
          </blockquote>
        </div>
        <footer className={styles.author}>
          <div>
            <p className={styles.name}>{review.author}</p>
            <p className={styles.date}>{review.date}</p>
            <a
              className={styles.source}
              href={review.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {review.source}
            </a>
          </div>
        </footer>
        <Quote className={styles.decoration} size={82} aria-hidden="true" />
      </article>
    );
  }

  return (
    <section
      id="avis"
      className={`section ${styles.section}`}
      aria-label="Avis clients"
      onFocusCapture={() => {
        autoplay.current.focused = true;
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          autoplay.current.focused = false;
          autoplay.current.nextAt = performance.now() + REVIEW_INTERVAL;
        }
      }}
      onPointerDownCapture={() => {
        autoplay.current.nextAt = performance.now() + 6000;
      }}
      onWheelCapture={() => {
        autoplay.current.nextAt = performance.now() + 6000;
      }}
    >
      <div className={`container ${styles.heading}`}>
        <SectionHeading
          eyebrow="Ce qu’ils disent"
          title={
            <>
              Clients qui <span className={styles.accent}>font confiance.</span>
            </>
          }
        />
      </div>
      <div className={`container ${styles.carousel}`}>
        <button
          type="button"
          className={`${styles.arrow} ${styles.previous}`}
          aria-label="Avis précédents"
          onClick={() => move(-1)}
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`${styles.arrow} ${styles.next}`}
          aria-label="Avis suivants"
          onClick={() => move(1)}
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
        <div
          ref={viewport}
          className={styles.viewport}
          role="region"
          aria-label="Avis clients, défilement horizontal"
          tabIndex={0}
          onPointerDown={(event) => {
            pointerStart.current = event.clientX;
            swiped.current = false;
            if (event.target instanceof Element)
              event.target.setPointerCapture(event.pointerId);
          }}
          onPointerCancel={() => {
            pointerStart.current = null;
          }}
          onPointerUp={(event) => {
            if (pointerStart.current === null) return;
            const delta = event.clientX - pointerStart.current;
            pointerStart.current = null;
            if (Math.abs(delta) > 40) {
              swiped.current = true;
              move(delta < 0 ? 1 : -1);
            }
          }}
          onClickCapture={(event) => {
            if (swiped.current) {
              if (event.detail > 0) {
                event.preventDefault();
                event.stopPropagation();
              }
              swiped.current = false;
            }
          }}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
              event.preventDefault();
              move(event.key === 'ArrowRight' ? 1 : -1);
            }
          }}
        >
          <div className={styles.track}>
            {clientReviews.map((review, index) => reviewCard(review, index))}
          </div>
        </div>
      </div>
      <div className={styles.controls}>
        <div
          className={styles.positions}
          role="group"
          aria-label="Choisir un avis"
        >
          {clientReviews.map((review, index) => (
            <button
              key={review.author}
              type="button"
              className={styles.position}
              aria-label={`Afficher l’avis de ${review.author}`}
              aria-pressed={index === active}
              onClick={() => center(index)}
            >
              <span />
            </button>
          ))}
        </div>
        <a
          href={googleReviewsUrl}
          className="button button--outline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Voir les avis sur Google <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="review-author"
        onClose={() => {
          setSelected(null);
          trigger.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const box = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < box.left ||
            event.clientX > box.right ||
            event.clientY < box.top ||
            event.clientY > box.bottom
          )
            event.currentTarget.close();
        }}
      >
        <button
          type="button"
          className={styles.close}
          aria-label="Fermer l’avis"
          onClick={() => dialog.current?.close()}
        >
          <X size={22} aria-hidden="true" />
        </button>
        {selected && (
          <>
            <Quote size={28} className={styles.quoteMark} aria-hidden="true" />
            {selected.note && (
              <p className={styles.modalNote}>{selected.note}</p>
            )}
            {translated(selected) && (
              <p className={styles.modalNote}>Traduit du français</p>
            )}
            <blockquote className={styles.fullQuote} lang={selected.language}>
              {selected.text}
            </blockquote>
            <footer className={styles.author}>
              <span className={styles.avatar} aria-hidden="true">
                {selected.initials}
              </span>
              <div>
                <h3 id="review-author" className={styles.name}>
                  {selected.author}
                </h3>
                <p className={styles.date}>{selected.date}</p>
              </div>
            </footer>
            <a
              className={styles.modalSource}
              href={selected.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consulter sur {selected.source}{' '}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </>
        )}
      </dialog>
    </section>
  );
}

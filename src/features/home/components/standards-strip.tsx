'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { StripStandard } from './standards-strip-data';
import styles from './standards-strip.module.css';

const subscribeMotion = (listener: () => void) => {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
};
const reducedSnapshot = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function StandardLabel({ item }: { item: StripStandard }) {
  return item.image ? (
    <Image
      src={item.image.src}
      width={item.image.width}
      height={item.image.height}
      alt={item.code}
      sizes="128px"
      className={styles.image}
    />
  ) : (
    item.code
  );
}

export function StandardsStrip({ items }: { items: StripStandard[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const firstList = useRef<HTMLUListElement>(null);
  const reasons = useRef({
    hover: false,
    focus: false,
    pointer: false,
    manualUntil: 0,
  });
  const lastAuto = useRef(-Infinity);
  const [copies, setCopies] = useState(3);
  const reduced = useSyncExternalStore(
    subscribeMotion,
    reducedSnapshot,
    () => true,
  );

  useEffect(() => {
    const element = viewport.current,
      list = firstList.current;
    if (!element || !list) return;
    let frame = 0,
      last = 0,
      position = element.scrollLeft,
      width = list.getBoundingClientRect().width,
      visible = true;
    // Enough copies to fill wide screens as well as the whole loop's travel.
    const resize = new ResizeObserver(() => {
      width = list.getBoundingClientRect().width;
      position = element.scrollLeft;
      if (width > 0)
        setCopies(Math.max(2, Math.ceil(element.clientWidth / width) + 1));
    });
    resize.observe(list);
    resize.observe(element);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
    });
    intersection.observe(element);
    function tick(now: number) {
      if (!element) return;
      const state = reasons.current;
      if (!last) last = now;
      if (
        !visible ||
        document.hidden ||
        state.hover ||
        state.focus ||
        state.pointer ||
        now < state.manualUntil ||
        width <= 0
      ) {
        position = element.scrollLeft;
      } else {
        position += Math.min(now - last, 64) * 0.018;
        if (position >= width) position %= width;
        lastAuto.current = now;
        element.scrollLeft = position;
      }
      last = now;
      frame = requestAnimationFrame(tick);
    }
    if (!reduced) frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
    };
  }, [reduced]);

  useEffect(() => {
    const release = () => {
      if (!reasons.current.pointer) return;
      reasons.current.pointer = false;
      reasons.current.manualUntil = performance.now() + 1400;
    };
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    return () => {
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
    };
  }, []);

  const manual = () => {
    reasons.current.manualUntil = performance.now() + 1400;
  };
  return (
    <section
      className="standards-strip"
      aria-label="Normes ISO"
      onMouseEnter={() => {
        reasons.current.hover = true;
      }}
      onMouseLeave={() => {
        reasons.current.hover = false;
      }}
      onFocusCapture={() => {
        reasons.current.focus = true;
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          reasons.current.focus = false;
      }}
    >
      <div className={styles.inner}>
        <div
          ref={viewport}
          className={styles.viewport}
          role="region"
          aria-label="Normes ISO, défilement horizontal"
          tabIndex={0}
          onPointerDown={() => {
            reasons.current.pointer = true;
            manual();
          }}
          onWheel={manual}
          onScroll={() => {
            if (performance.now() - lastAuto.current > 80) manual();
          }}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            const element = event.currentTarget;
            if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
              event.preventDefault();
              manual();
              element.scrollBy({
                left: event.key === 'ArrowRight' ? 180 : -180,
                behavior: 'instant',
              });
            } else if (event.key === 'Home' || event.key === 'End') {
              event.preventDefault();
              manual();
              element.scrollLeft =
                event.key === 'Home'
                  ? 0
                  : Math.max(
                      0,
                      (firstList.current?.getBoundingClientRect().width ?? 0) -
                        element.clientWidth,
                    );
            }
          }}
        >
          <div className={styles.track}>
            <ul ref={firstList} className={styles.list}>
              {items.map((item) => (
                <li key={item.code}>
                  <Link href={item.href}>
                    <StandardLabel item={item} />
                  </Link>
                </li>
              ))}
            </ul>
            {Array.from({ length: copies - 1 }, (_, index) => (
              <ul key={index} className={styles.list} aria-hidden="true">
                {items.map((item) => (
                  <li key={item.code}>
                    <Link href={item.href} tabIndex={-1}>
                      <StandardLabel item={item} />
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

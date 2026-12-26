'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useId, useRef, type CSSProperties } from 'react';
import { certifications } from '@/content/certifications';
import { standardImages } from '@/content/standard-images';
import styles from './certification-orbit.module.css';

const scene = { width: 1440, height: 830, cx: 720, cy: 415, rx: 440, ry: 310 };
const items = certifications.map((certification, index) => {
  const angle = (((index * 360) / certifications.length - 90) * Math.PI) / 180;
  return {
    ...certification,
    href: `/certifications/${certification.slug}`,
    image: standardImages[certification.slug],
    x: ((scene.cx + scene.rx * Math.cos(angle)) / scene.width) * 100,
    y: ((scene.cy + scene.ry * Math.sin(angle)) / scene.height) * 100,
  };
});

export function CertificationOrbit() {
  const section = useRef<HTMLElement>(null);
  const id = useId().replace(/:/g, '');
  const titleId = `${id}-title`;
  const glowId = `${id}-glow`;
  const trailId = `${id}-trail`;

  useEffect(() => {
    const element = section.current;
    if (!element || !('IntersectionObserver' in window)) return;
    let entered = false;
    element.dataset.reveal = 'ready';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        element.dataset.inView = String(entry.isIntersecting);
        if (entry.isIntersecting && !entered) {
          entered = true;
          element.dataset.reveal = 'entered';
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(element);
    const visibility = () => {
      element.dataset.documentHidden = String(document.hidden);
    };
    visibility();
    document.addEventListener('visibilitychange', visibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  return (
    <section ref={section} className={styles.section} aria-labelledby={titleId}>
      <div className={`container ${styles.container}`}>
        <div className={styles.scene}>
          <div className={styles.art}>
            <svg
              className={styles.orbit}
              viewBox={`0 0 ${scene.width} ${scene.height}`}
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <linearGradient
                  id={trailId}
                  gradientUnits="userSpaceOnUse"
                  x1="-.766"
                  y1="-.643"
                  x2=".174"
                  y2="-.985"
                >
                  <stop stopColor="#00CDFA" stopOpacity="0" />
                  <stop offset=".5" stopColor="#00CDFA" stopOpacity=".5" />
                  <stop offset=".9" stopColor="#00E8F6" />
                  <stop offset="1" stopColor="#F7FFFF" />
                </linearGradient>
                <filter
                  id={glowId}
                  x="-60%"
                  y="-60%"
                  width="220%"
                  height="220%"
                >
                  <feGaussianBlur stdDeviation=".014" />
                </filter>
              </defs>
              <ellipse
                cx={scene.cx}
                cy={scene.cy}
                rx={scene.rx}
                ry={scene.ry}
                stroke="#67B5F3"
                strokeWidth="2.5"
                strokeDasharray="1 10"
                strokeLinecap="round"
              />
              <g
                transform={`translate(${scene.cx} ${scene.cy}) scale(${scene.rx} ${scene.ry})`}
              >
                <g className={styles.arcs}>
                  {[0, 180].map((angle) => (
                    <g key={angle} transform={`rotate(${angle})`}>
                      <path
                        d="M -.766 -.643 A 1 1 0 0 1 .174 -.985"
                        stroke="#00CDFA"
                        strokeWidth=".028"
                        opacity=".7"
                        filter={`url(#${glowId})`}
                      />
                      <path
                        d="M -.766 -.643 A 1 1 0 0 1 .174 -.985"
                        stroke={`url(#${trailId})`}
                        strokeWidth=".009"
                        strokeLinecap="round"
                      />
                      <path
                        d="M -.7 -.76 A 1.035 1.035 0 0 1 -.02 -1.035"
                        stroke="#FFF"
                        strokeWidth=".003"
                        opacity=".75"
                      />
                      <path
                        d="M .2 -.98 L .159 -1.006 L .151 -.964 Z"
                        fill="#EFFFFF"
                      />
                    </g>
                  ))}
                </g>
              </g>
            </svg>
            <svg
              className={styles.globe}
              viewBox="0 0 320 320"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <circle cx="160" cy="160" r="150" />
              <ellipse cx="160" cy="160" rx="64" ry="150" />
              <path d="M160 10v300M10 160h300M34 80c70 30 182 30 252 0M34 240c70-30 182-30 252 0M21 112c80 24 198 24 278 0M21 208c80 24 198 24 278 0" />
            </svg>
            <h2
              id={titleId}
              className={styles.title}
              aria-label="Certifications ISO"
            >
              Certifications<span>ISO</span>
            </h2>
            <Image
              src="/images/brand/nyxpertise-logo.jpeg"
              width={1600}
              height={533}
              alt="NYXPERTISE HSE"
              sizes="(max-width: 1099px) 180px, 20vw"
              className={styles.brand}
            />
          </div>
          <ol className={styles.cards}>
            {items.map((item, index) => (
              <li
                key={item.slug}
                className={styles.item}
                style={
                  {
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                    '--delay': `${index * 50}ms`,
                  } as CSSProperties
                }
              >
                <Link
                  href={item.href}
                  className={styles.card}
                  aria-label={`${item.code} — ${item.title}`}
                >
                  {item.image && (
                    <Image
                      src={item.image.src}
                      width={item.image.width}
                      height={item.image.height}
                      alt=""
                      sizes="(max-width: 1099px) 100px, 7vw"
                      className={styles.badge}
                    />
                  )}
                  <span className={styles.divider} aria-hidden="true" />
                  <span className={styles.label}>{item.title}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.footer}>
          <p>
            NYXPERTISE HSE vous accompagne. La certification relève de LL-C
            Certification, organisme distinct.
          </p>
          <Link href="/certifications">
            Explorer les référentiels{' '}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

'use client';
import { useEffect, useRef, type ReactNode } from 'react';

/**
 * A page menu whose links light up with the part being read: the link of the
 * last part whose title has passed the upper third of the screen is marked.
 */
export function ScrollSpyNav({
  className,
  label,
  children,
}: {
  className?: string;
  label: string;
  children: ReactNode;
}) {
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const links = [
      ...(nav.current?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]') ??
        []),
    ];
    const parts = links.map((link) =>
      document.getElementById(decodeURIComponent(link.hash.slice(1))),
    );
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      let active = -1;
      parts.forEach((part, index) => {
        if (part && part.getBoundingClientRect().top <= line) active = index;
      });
      if (atBottom) active = parts.length - 1;
      links.forEach((link, index) => {
        if (index === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return (
    <nav ref={nav} className={className} aria-label={label}>
      {children}
    </nav>
  );
}

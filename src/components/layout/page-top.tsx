'use client';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const toTop = () => window.scrollTo({ top: 0, behavior: 'instant' });

/**
 * Every link to a page shows its first section at once. The router alone keeps
 * the position on the home page and on a link to the current page.
 * The back button still returns to where the visitor was.
 */
export function PageTop() {
  const pathname = usePathname();
  const followed = useRef(false);

  useLayoutEffect(() => {
    if (followed.current) toTop();
    followed.current = false;
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      followed.current = false;
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey)
        return;
      const link = event.target instanceof Element && event.target.closest('a');
      if (
        !link ||
        link.target === '_blank' ||
        // '#section', but not the choices of '/contact#service=…'.
        (link.hash && !link.hash.includes('=')) ||
        link.origin !== location.origin
      )
        return;
      if (link.pathname !== location.pathname) followed.current = true;
      else if (link.search === location.search) toTop();
    };
    const onHistory = () => {
      followed.current = false;
    };
    // Capture: the router handles the click after this.
    document.addEventListener('click', onClick, true);
    window.addEventListener('popstate', onHistory);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', onHistory);
    };
  }, []);
  return null;
}

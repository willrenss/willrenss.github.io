import { useEffect } from 'react';

/** Smooth-scroll to a section on the current page without touching the URL. */
export function scrollToSection(id: string, smooth = true) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  return true;
}

/**
 * In-page links (href="#work") normally add "#work" to the address bar.
 * Intercept them so the page scrolls but the URL stays clean.
 */
export function useCleanHashLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.('a');
      const href = a?.getAttribute('href');
      if (!href || !href.startsWith('#') || href.length < 2) return;
      if (scrollToSection(href.slice(1))) {
        e.preventDefault();
        if (href === '#main') document.getElementById('main')?.focus({ preventScroll: true });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Blocks that fade in when they enter the viewport and fade out again when they leave it.
const TARGETS = [
  '.hero__text',
  '.hero__visual',
  '.stats__panel',
  '.about__left',
  '.about__right',
  '.section-heading',
  '.work__filters',
  '.stage-wrap',
  '.chips-strip',
  '.github-cta',
  '.timeline__item',
  '.education > .h3',
  '.card',
  '.contact',
  '.viewer__header',
  '.viewer__selector',
  '.window',
  '.slide-strip',
  '.info',
  '.not-found > *',
].join(',');

// Siblings in the same grid/list come in one after another.
const STAGGER_PARENTS = new Set(['grid-2', 'grid-3', 'grid-4', 'timeline', 'stats__panel']);

export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('reveal', 'is-visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.classList.toggle('is-visible', e.isIntersecting);
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    els.forEach((el) => {
      const parent = el.parentElement;
      if (parent && [...parent.classList].some((c) => STAGGER_PARENTS.has(c))) {
        const i = Array.from(parent.children).indexOf(el);
        el.style.setProperty('--reveal-delay', `${Math.min(i, 6) * 80}ms`);
      }
      el.classList.add('reveal');
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, [pathname]);
}

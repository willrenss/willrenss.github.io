import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n, type StringKey } from '../i18n';
import { useTheme } from '../theme';
import { asset } from '../data/projects';
import { MaskIcon } from './ui';

const links: { id: string; key: StringKey }[] = [
  { id: 'home', key: 'nav.home' },
  { id: 'about', key: 'nav.about' },
  { id: 'work', key: 'nav.work' },
  { id: 'experience', key: 'nav.experience' },
];

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState('home');
  useEffect(() => {
    if (!enabled) return;
    const els = links.map((l) => document.getElementById(l.id)).filter((e): e is HTMLElement => !!e);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, [enabled]);
  return active;
}

/* Theme Toggle · Figma 21:760 */
function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const { t } = useI18n();
  return (
    <button className="toggle toggle--theme" onClick={toggle} aria-label={theme === 'dark' ? t('theme.toLight') : t('theme.toDark')}>
      <MaskIcon src={asset(theme === 'dark' ? 'icons/sun.svg' : 'icons/moon.svg')} size={20} />
    </button>
  );
}

/* Language Toggle · Figma 21:771 */
function LanguageToggle() {
  const { lang, setLang, t } = useI18n();
  return (
    <div className="toggle toggle--lang" role="group" aria-label={t('lang.label')}>
      {(['en', 'id'] as const).map((l) => (
        <button key={l} className={lang === l ? 'is-active' : ''} aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function Nav() {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const active = useActiveSection(onHome);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const href = (id: string) => `#${id}`;

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <nav className="nav__bar" aria-label="Main">
        <Link to="/" className="nav__logo" aria-label="William, home">
          {/* WL serif monogram (Figma: Logo / WL Monogram); follows the heading colour in both themes */}
          <svg className="nav__mark" viewBox="190 210 820 820" aria-hidden="true">
            <g fill="currentColor">
              <path d="M245 408 L430 408 C404 418 394 446 408 470 L493 650 L556 518 L578 552 C530 650 490 730 462 800 L315 470 C298 438 275 420 245 408 Z" />
              <path d="M470 408 L610 408 L690 565 L635 670 L578 552 C565 520 545 470 520 440 C505 420 490 412 470 408 Z" />
              <path d="M708 408 L910 408 C875 418 845 438 810 470 C760 518 700 580 640 662 L690 565 C730 520 755 480 752 452 C750 430 735 415 708 408 Z" />
              <path d="M487 830 C560 812 610 770 655 690 C700 610 760 545 815 495 C785 540 760 590 745 640 L716 790 L810 790 C880 790 925 750 958 690 L918 830 Z" />
            </g>
          </svg>
          <span>William.</span>
        </Link>
        <ul className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map((l) => {
            const isActive = onHome && active === l.id;
            return (
              <li key={l.id}>
                {onHome ? (
                  <a className={`nav__link ${isActive ? 'is-active' : ''}`} href={href(l.id)} aria-current={isActive ? 'true' : undefined} onClick={() => setOpen(false)}>
                    {t(l.key)}
                  </a>
                ) : (
                  <Link className="nav__link" to="/" state={{ section: l.id }}>
                    {t(l.key)}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
        <div className="nav__toggles">
          <LanguageToggle />
          <ThemeToggle />
        </div>
        {onHome ? (
          <a className="btn btn--primary btn--default nav__cta" href="#contact">
            {t('nav.contact')}
          </a>
        ) : (
          <Link className="btn btn--primary btn--default nav__cta" to="/" state={{ section: 'contact' }}>
            {t('nav.contact')}
          </Link>
        )}
        <button className="nav__menu" aria-expanded={open} aria-label={t('nav.menu')} onClick={() => setOpen((o) => !o)}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d={open ? 'M5 5l10 10M15 5L5 15' : 'M3 6h14M3 10h14M3 14h14'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </nav>
    </header>
  );
}

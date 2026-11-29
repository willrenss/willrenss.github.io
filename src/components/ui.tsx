import type { AnchorHTMLAttributes, ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Logo } from '../data/projects';
import { asset } from '../data/projects';

/* Button · Figma component 2:65 (Primary / Outline / Dark, Default / Large) */
type ButtonStyle = 'primary' | 'outline' | 'dark';
type ButtonSize = 'default' | 'large';
type ButtonBase = { variant?: ButtonStyle; size?: ButtonSize; children: ReactNode; className?: string };

const btnClass = (variant: ButtonStyle, size: ButtonSize, className?: string) =>
  ['btn', `btn--${variant}`, `btn--${size}`, className].filter(Boolean).join(' ');

export function ButtonLink({
  variant = 'primary',
  size = 'default',
  children,
  className,
  to,
  ...rest
}: ButtonBase & { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const cls = btnClass(variant, size, className);
  if (to.startsWith('#') || /^(https?:|mailto:|tel:)/.test(to)) {
    return (
      <a className={cls} href={to} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link className={cls} to={to}>
      {children}
    </Link>
  );
}

export function Button({ variant = 'primary', size = 'default', children, className, ...rest }: ButtonBase & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={btnClass(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

/* Tag · Figma component 2:83 (Soft / Outline) */
export function Tag({ variant = 'soft', children }: { variant?: 'soft' | 'outline'; children: ReactNode }) {
  return <span className={`tag tag--${variant}`}>{children}</span>;
}

/* Section Heading · Figma component 2:91 */
export function SectionHeading({ eyebrow, title, description, id }: { eyebrow: string; title: string; description?: string; id?: string }) {
  return (
    <div className="section-heading">
      <Tag>{eyebrow}</Tag>
      <h2 className="h2" id={id}>
        {title}
      </h2>
      {description && <p className="body-lg">{description}</p>}
    </div>
  );
}

/* Bullet · Figma component 30:1674 */
export function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="bullet">
      <img className="bullet__dot" src={asset('icons/bullet-dot.svg')} width={6} height={16} alt="" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

/* An SVG asset recoloured with currentColor through a CSS mask, so it follows the theme. */
export function MaskIcon({ src, size, className, style }: { src: string; size: number; className?: string; style?: CSSProperties }) {
  return (
    <span
      aria-hidden="true"
      className={['mask-icon', className].filter(Boolean).join(' ')}
      style={{ width: size, height: size, WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`, ...style }}
    />
  );
}

/* Project logo tile used in the wheel, chips and the project selector. */
export function ProjectLogo({ logo, size, wideWidth }: { logo: Logo; size: number; wideWidth?: number }) {
  const radius = Math.round(size * 0.27);
  if (logo.kind === 'wide') {
    const w = wideWidth ?? Math.round(size * 1.4);
    return (
      <span className="logo-tile logo-tile--wide" style={{ height: size, borderRadius: Math.min(12, radius), padding: `0 ${Math.round(size * 0.15)}px` }}>
        <img src={logo.src} alt="" width={w} height={Math.round(w * 0.2556)} style={{ width: w, height: 'auto' }} />
      </span>
    );
  }
  if (logo.kind === 'tile') {
    return <img className="logo-tile" src={logo.src} alt="" width={size} height={size} style={{ width: size, height: size, borderRadius: radius }} />;
  }
  if (logo.kind === 'mark') {
    const inner = Math.round(size * 0.62);
    return (
      <span className="logo-tile" style={{ width: size, height: size, borderRadius: radius, background: logo.bg }}>
        <img src={logo.src} alt="" width={inner} height={inner} style={{ width: inner, height: inner, objectFit: 'contain' }} />
      </span>
    );
  }
  return (
    <span className="logo-tile logo-tile--letter" style={{ width: size, height: size, borderRadius: radius, fontSize: Math.round(size * 0.39) }}>
      {logo.letter}
    </span>
  );
}

/* Social Link · Figma component 22:3916 — round logo button for a contact channel. */
export function SocialLink({ href, label, icon }: { href: string; label: string; icon: string }) {
  const external = href.startsWith('http');
  return (
    <a className="social-link" href={href} aria-label={label} title={label} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      <img src={icon} alt="" width={28} height={28} />
    </a>
  );
}

import { useI18n } from '../i18n';
import { contact } from '../data/content';
import { asset } from '../data/projects';

/* Footer / Desktop · Figma 2:129 — contact channels as icon-only links. */
export function Footer() {
  const { t } = useI18n();
  const items = [
    { href: `mailto:${contact.email}`, label: `Email · ${contact.email}`, icon: 'icons/mail.svg' },
    { href: contact.whatsappHref, label: `WhatsApp · ${contact.phone}`, icon: 'icons/whatsapp.svg' },
    { href: contact.github, label: `GitHub · ${contact.githubLabel}`, icon: 'icons/github.svg' },
    { href: contact.linkedin, label: `LinkedIn · ${contact.linkedinLabel}`, icon: 'icons/linkedin.svg' },
  ];
  return (
    <footer className="footer">
      <p className="footer__copy">{t('footer.rights')}</p>
      <ul className="footer__links">
        {items.map((i) => (
          <li key={i.href}>
            <a href={i.href} aria-label={i.label} title={i.label} {...(i.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
              {/* Icons are dark on transparent; the footer is always dark, so they are inverted in CSS. */}
              <img className="footer__icon" src={asset(i.icon)} alt="" width={20} height={20} />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

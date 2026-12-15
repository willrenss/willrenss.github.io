import { useI18n } from '../i18n';
import { activities, contact, education, experience, skillGroups, softSkills, techRibbon } from '../data/content';
import { asset, projects } from '../data/projects';
import { Bullet, ButtonLink, SectionHeading, SocialLink, Tag } from '../components/ui';

export function Hero() {
  const { t } = useI18n();
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__text">
        <h1 className="display-xl" id="hero-title">
          {t('hero.title1')}
          <span className="text-accent">{t('hero.title2')}</span>
        </h1>
        <p className="body-lg hero__intro">{t('hero.intro')}</p>
        <div className="hero__actions">
          <ButtonLink to="#work" size="large">
            {t('hero.cta1')}
          </ButtonLink>
          <ButtonLink to="#contact" size="large" variant="outline">
            {t('hero.cta2')}
          </ButtonLink>
          <ButtonLink to={asset('CV_William_Lourensius.pdf')} size="large" variant="outline" download="CV_William_Lourensius.pdf">
            {t('hero.cta3')}
          </ButtonLink>
        </div>
      </div>
      <div className="hero__visual">
        <img className="hero__brush hero__brush--light" src={asset('brush.svg')} alt="" aria-hidden="true" width={683} height={591} />
        <img className="hero__brush hero__brush--dark" src={asset('brush-dark.svg')} alt="" aria-hidden="true" width={683} height={591} />
        <img className="hero__photo" src={asset('profile.png')} alt={t('hero.photoAlt')} width={430} height={576} {...{ fetchpriority: 'high' }} />
        <a className="hero__scroll" href="#stats">
          {t('hero.scroll')}
        </a>
      </div>
    </section>
  );
}

export function TechRibbon() {
  return (
    <div className="ribbon" aria-label="Tech stack">
      <p>{techRibbon}</p>
    </div>
  );
}

export function Stats() {
  const { t } = useI18n();
  const stats = [
    { value: String(projects.length), key: 'stats.1' as const },
    { value: '3.83', key: 'stats.2' as const },
    { value: String(projects.filter((p) => p.appStoreUrl).length), key: 'stats.3' as const },
  ];
  return (
    <section className="stats" id="stats" aria-label="Highlights">
      <div className="stats__panel">
        {stats.map((s) => (
          <div className="stat" key={s.key}>
            <p className="display-lg text-accent">{s.value}</p>
            <p className="body-md">{t(s.key)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function About() {
  const { t } = useI18n();
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about__left">
        <h2 className="h2" id="about-title">
          {t('about.title')}
        </h2>
      </div>
      <div className="about__right">
        <p className="body-lg">{t('about.bio')}</p>
        <div className="chips">
          <Tag variant="outline">{t('about.h1')}</Tag>
          <Tag variant="outline">{t('about.h2')}</Tag>
          <Tag variant="outline">{t('about.h3')}</Tag>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const { t, tr } = useI18n();
  return (
    <section className="experience" id="experience" aria-labelledby="exp-title">
      <SectionHeading id="exp-title" eyebrow={t('exp.tag')} title={t('exp.title')} description={t('exp.desc')} />
      <ol className="timeline">
        {experience.map((e) => (
          <li className="timeline__item" key={tr(e.role) + tr(e.period)}>
            <p className="timeline__period label-md">{tr(e.period)}</p>
            <div className="timeline__rail" aria-hidden="true">
              <img src={asset('icons/timeline-node.svg')} width={16} height={16} alt="" />
              <span />
            </div>
            <div className="timeline__details">
              <h3 className="h3">{tr(e.role)}</h3>
              <p className="label-md text-accent">{tr(e.company)}</p>
              {e.tags && (
                <div className="chips">
                  {e.tags.map((tag) => (
                    <Tag key={tag.en}>{tr(tag)}</Tag>
                  ))}
                </div>
              )}
              <ul className="bullets">
                {e.bullets.map((b) => (
                  <Bullet key={b.en}>{tr(b)}</Bullet>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Education() {
  const { t, tr } = useI18n();
  return (
    <section className="education" id="education" aria-labelledby="edu-title">
      <SectionHeading id="edu-title" eyebrow={t('edu.tag')} title={t('edu.title')} description={t('edu.desc')} />
      <h3 className="h3">{t('edu.education')}</h3>
      <div className="grid-3">
        {education.map((e) => (
          <article className="card" key={e.title.en}>
            <p className="label-md text-muted">{tr(e.period)}</p>
            <h4 className="h4">{tr(e.title)}</h4>
            <p className="label-md text-accent">{tr(e.institution)}</p>
            <p className="body-sm">{tr(e.description)}</p>
          </article>
        ))}
      </div>
      <h3 className="h3">{t('edu.additional')}</h3>
      <div className="grid-2">
        {activities.map((a) => (
          <article className="card card--activity" key={a.title.en}>
            <Tag>{tr(a.period)}</Tag>
            <h4 className="h4">{tr(a.title)}</h4>
            <p className="label-md text-accent">{tr(a.organization)}</p>
            <ul className="bullets">
              {a.bullets.map((b) => (
                <Bullet key={b.en}>{tr(b)}</Bullet>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  const { t, tr } = useI18n();
  return (
    <section className="skills" id="skills" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" eyebrow={t('skills.tag')} title={t('skills.title')} description={t('skills.desc')} />
      <div className="grid-4">
        {skillGroups.map((g) => (
          <article className="card skill-card" key={g.title.en}>
            <ul className="logo-stack" aria-label={g.icons.map((i) => i.name).join(', ')}>
              {g.icons.map((i) => (
                <li key={i.name} title={i.name}>
                  <img src={i.src} alt="" width={24} height={24} />
                </li>
              ))}
            </ul>
            <h3 className="h4">{tr(g.title)}</h3>
            <p className="body-sm">{g.summary}</p>
          </article>
        ))}
      </div>
      <div className="card soft-skills">
        <h3 className="h3">{t('skills.beyond')}</h3>
        <p className="body-sm">{t('skills.beyondDesc')}</p>
        <div className="chips">
          {softSkills.map((s) => (
            <Tag key={s.en}>{tr(s)}</Tag>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useI18n();
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact">
        <h2 className="display-lg" id="contact-title">
          {t('contact.title1')}
          <span className="text-highlight">{t('contact.title2')}</span>
          {t('contact.title3')}
        </h2>
        <p className="body-lg">{t('contact.desc')}</p>
        <div className="social-links">
          <SocialLink href={`mailto:${contact.email}`} label={`Email · ${contact.email}`} icon={asset('icons/mail.svg')} />
          <SocialLink href={contact.whatsappHref} label={`WhatsApp · ${contact.phone}`} icon={asset('icons/whatsapp.svg')} />
          <SocialLink href={contact.linkedin} label="LinkedIn" icon={asset('icons/linkedin.svg')} />
          <SocialLink href={contact.github} label="GitHub" icon={asset('icons/github.svg')} />
        </div>
      </div>
    </section>
  );
}

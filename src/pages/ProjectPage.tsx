import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useI18n } from '../i18n';
import { asset, projectBySlug, projects, type Project, type Slide } from '../data/projects';
import { ProjectLogo } from '../components/ui';
import { NotFound } from './NotFound';

const slideDevice = (p: Project, s: Slide) => s.device ?? p.device;

function PhoneHero({ project, index }: { project: Project; index: number }) {
  // Only the phone screens rotate through the three-phone hero.
  const phones = project.slides.filter((s) => slideDevice(project, s) === 'phone');
  const n = phones.length;
  const pos = Math.max(0, phones.indexOf(project.slides[index]));
  const at = (k: number) => phones[(pos + k + n) % n];
  // Matches the Figma frames: active screen in the middle, the next two as smaller neighbours.
  const mid = at(0);
  const left = at(1);
  const right = at(2);
  return (
    <div className="viewer__phones">
      {[left, mid, right].map((s, k) => (
        <div key={`${k}-${s.label.en}`} className={`phone ${k === 1 ? 'phone--mid' : 'phone--side'}`}>
          {s.src ? <img src={s.src} alt="" /> : <PhonePlaceholder project={project} />}
        </div>
      ))}
    </div>
  );
}

function PhonePlaceholder({ project }: { project: Project }) {
  return (
    <div className="phone__placeholder">
      <ProjectLogo logo={project.logo} size={56} />
    </div>
  );
}

export function ProjectPage() {
  const { slug = '' } = useParams();
  const project = projectBySlug(slug);
  const { t, tr, lang } = useI18n();
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
    window.scrollTo({ top: 0 });
  }, [slug]);

  useEffect(() => {
    if (project) document.title = `${project.name} – William Lourensius`;
    return () => {
      document.title = 'William Lourensius – Software Developer';
    };
  }, [project]);

  const n = project?.slides.length ?? 0;
  useEffect(() => {
    if (!n) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % n);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + n) % n);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [n]);

  if (!project) return <NotFound />;

  const slide = project.slides[index];
  const hasShots = project.slides.some((s) => s.src);
  const eyebrow = [project.featured ? t('work.featured') : null, tr(project.platform), project.year, project.demo && !/DEMO/i.test(tr(project.platform)) ? 'DEMO' : null].filter(Boolean).join(' · ');

  return (
    <main className="viewer" id="main">
      <div className="viewer__header">
        <Link to="/" state={{ section: 'work' }} className="viewer__back">
          {t('viewer.back')}
        </Link>
        <span className="viewer__crumb">{t('viewer.label')}</span>
      </div>

      <div className="viewer__body">
        <nav className="viewer__selector" aria-label={t('viewer.projects')}>
          <p className="viewer__eyebrow">{t('viewer.projects')}</p>
          <ul>
            {projects.map((p) => (
              <li key={p.slug}>
                <button className={`selector-item ${p.slug === project.slug ? 'is-active' : ''}`} aria-current={p.slug === project.slug ? 'page' : undefined} onClick={() => navigate(`/projects/${p.slug}`)}>
                  <ProjectLogo logo={p.logo} size={36} wideWidth={56} />
                  <span className="selector-item__name">{p.name}</span>
                  <span className="selector-item__year">{p.year}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="viewer__main">
          {project.device !== 'none' && slide && (
            <>
              <div className="window">
                <div className="window__bar">
                  <img src={asset('icons/win-red.svg')} width={10} height={10} alt="" />
                  <img src={asset('icons/win-yellow.svg')} width={10} height={10} alt="" />
                  <img src={asset('icons/win-green.svg')} width={10} height={10} alt="" />
                  <span>{slide.path ?? project.windowPath}</span>
                  {project.demo && <span className="window__badge">{t('viewer.demo')}</span>}
                </div>
                {slideDevice(project, slide) === 'browser' ? (
                  <img className="window__slide" src={slide.src} alt={`${project.name} – ${tr(slide.label)}`} />
                ) : (
                  <div className="window__stage" role="img" aria-label={`${project.name} – ${tr(slide.label)}`}>
                    <PhoneHero project={project} index={index} />
                    {!hasShots && <p className="window__note">{t('viewer.noScreens')}</p>}
                  </div>
                )}
              </div>

              <div className="slide-strip" role="tablist" aria-label={t('viewer.slides')}>
                {project.slides.map((s, i) => (
                  <button key={s.label.en} role="tab" aria-selected={i === index} className={`slide-thumb ${i === index ? 'is-active' : ''}`} onClick={() => setIndex(i)}>
                    <span className={`slide-thumb__img ${slideDevice(project, s) === 'phone' ? 'slide-thumb__img--phone' : ''}`}>
                      {s.src ? (
                        <img src={s.src} alt="" loading="lazy" />
                      ) : (
                        <span className="slide-thumb__placeholder">
                          <ProjectLogo logo={project.logo} size={28} />
                        </span>
                      )}
                    </span>
                    <span className="slide-thumb__label">{tr(s.label)}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          <section className="info" aria-labelledby="project-title">
            <div className="info__left">
              <p className="viewer__eyebrow viewer__eyebrow--accent">{eyebrow}</p>
              <h1 className="info__title" id="project-title">
                {project.name}
              </h1>
              <p className="info__desc">{tr(project.description)}</p>
              <ul className="info__stack">
                {project.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {project.team && (
                <p className="info__team">
                  <span>{t('viewer.team')}</span> {project.team.join(' · ')}
                </p>
              )}
              {project.appStoreUrl && (
                <a className="info__appstore" href={project.appStoreUrl} target="_blank" rel="noreferrer" aria-label={t('viewer.appstore')}>
                  <img src={asset(`badges/app-store-${lang}.svg`)} alt="" width={132} height={44} />
                </a>
              )}
              {project.links && (
                <div className="info__links">
                  {project.links.map((l, i) => (
                    <a key={l.url} className={`btn ${i === 0 ? 'btn--primary' : 'btn--outline'} btn--default`} href={l.url} target="_blank" rel="noreferrer">
                      {tr(l.label)}
                    </a>
                  ))}
                </div>
              )}
              {project.liveUrl && (
                <a className="btn btn--primary btn--default info__live" href={project.liveUrl} target="_blank" rel="noreferrer">
                  {t('viewer.live')}
                </a>
              )}
            </div>
            {project.highlights.length > 0 && (
              <div className="info__highlights">
                <p className="viewer__eyebrow">{t('viewer.highlights')}</p>
                <ul>
                  {project.highlights.map((h) => (
                    <li key={h.en}>
                      <img src={asset('icons/hl-dot.svg')} width={8} height={20} alt="" />
                      <span>{tr(h)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
          {(project.footnote || project.demo) && (
            <p className="viewer__foot">
              {project.demo && `${t('viewer.demoNote')} `}
              {project.footnote && tr(project.footnote)}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

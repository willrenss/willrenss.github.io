import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n';
import { asset, projects, type Category, type Project } from '../data/projects';
import { contact } from '../data/content';
import { ButtonLink, ProjectLogo, SectionHeading } from '../components/ui';

/* ---------- shared cover art (used by wheel cards, chips preview and the project page) ---------- */

export function ProjectCover({ project, className, style }: { project: Project; className?: string; style?: CSSProperties }) {
  const shots = project.slides.filter((s) => s.src);
  if (project.device === 'browser' && shots[0]) {
    return <img className={['cover', className].filter(Boolean).join(' ')} style={style} src={shots[0].src} alt="" loading="lazy" />;
  }
  if (project.device === 'phone' && shots.length) {
    const [mid, left, right] = shots;
    return (
      <div className={['cover cover--phones', className].filter(Boolean).join(' ')} style={style}>
        {left && <img className="cover__phone cover__phone--side" src={left.src} alt="" loading="lazy" />}
        <img className="cover__phone cover__phone--mid" src={mid.src} alt="" loading="lazy" />
        {right && <img className="cover__phone cover__phone--side" src={right.src} alt="" loading="lazy" />}
      </div>
    );
  }
  return (
    <div className={['cover cover--logo', className].filter(Boolean).join(' ')} style={style}>
      <ProjectLogo logo={project.logo} size={96} wideWidth={180} />
    </div>
  );
}

/* ---------- wheel maths (Figma 2:205 · Project Stage) ---------- */

const R = 430; // arc radius
const PITCH = 94; // vertical distance between rows
const CY = 350; // vertical centre of the stage
const LEFT0 = 69; // left edge of the selected item

const lerp3 = (a: number, b: number, c: number, t: number) => (t <= 1 ? a + (b - a) * t : b + (c - b) * (t - 1));
const wrap = (d: number, n: number) => {
  let x = ((d % n) + n) % n;
  if (x >= n / 2) x -= n;
  return x;
};
const mod = (i: number, n: number) => ((i % n) + n) % n;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

/** A continuous wheel position that springs to integer targets. */
function useSpringPosition(reduced: boolean) {
  const [pos, setPos] = useState(0);
  const posRef = useRef(0);
  const velRef = useRef(0);
  const targetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const draggingRef = useRef(false);

  const step = useCallback(() => {
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      if (draggingRef.current) {
        rafRef.current = null;
        return;
      }
      const x = posRef.current;
      const v = velRef.current;
      const a = 180 * (targetRef.current - x) - 24 * v;
      const nv = v + a * dt;
      const nx = x + nv * dt;
      velRef.current = nv;
      posRef.current = nx;
      if (Math.abs(targetRef.current - nx) < 0.001 && Math.abs(nv) < 0.01) {
        posRef.current = targetRef.current;
        velRef.current = 0;
        setPos(targetRef.current);
        rafRef.current = null;
        return;
      }
      setPos(nx);
      rafRef.current = requestAnimationFrame(tick);
    };
    if (rafRef.current == null) rafRef.current = requestAnimationFrame(tick);
  }, []);

  const goTo = useCallback(
    (target: number) => {
      targetRef.current = target;
      if (reduced) {
        posRef.current = target;
        velRef.current = 0;
        setPos(target);
        return;
      }
      step();
    },
    [reduced, step],
  );

  const setDirect = useCallback((x: number) => {
    posRef.current = x;
    setPos(x);
  }, []);

  useEffect(() => () => {
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
  }, []);

  return { pos, posRef, velRef, targetRef, draggingRef, goTo, setDirect };
}

/* ---------- Work section ---------- */

type Filter = 'all' | Category;
const filters: Filter[] = ['all', 'mobile', 'web', 'fullstack'];

export function Work() {
  const { t, tr } = useI18n();
  const navigate = useNavigate();
  const reduced = usePrefersReducedMotion();
  const [filter, setFilter] = useState<Filter>('all');
  const list = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))), [filter]);
  const n = list.length;
  const { pos, posRef, velRef, targetRef, draggingRef, goTo, setDirect } = useSpringPosition(reduced);
  const sel = mod(Math.round(pos), n);
  const target = mod(targetRef.current, n);
  const active = list[mod(Math.round(targetRef.current), n)] ?? list[0];
  const wheelRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // The stage is laid out at the Figma size (1312 × 700) and scaled down to fit narrower containers.
  useEffect(() => {
    const el = stageWrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / 1312)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Open on Digital Insight (as in the design) when it is in the current list.
  useEffect(() => {
    const start = Math.max(0, list.findIndex((p) => p.slug === 'digital-insight'));
    targetRef.current = start;
    setDirect(start);
  }, [list, setDirect, targetRef]);

  const move = useCallback((delta: number) => goTo(Math.round(targetRef.current) + delta), [goTo, targetRef]);
  const select = useCallback(
    (i: number) => {
      // move the shortest way round the cycle
      const cur = Math.round(targetRef.current);
      goTo(cur + wrap(i - mod(cur, n), n));
    },
    [goTo, n, targetRef],
  );
  const open = (p: Project) => navigate(`/projects/${p.slug}`);

  // Mouse wheel over the wheel area rotates it (non-passive so the page does not scroll meanwhile).
  useEffect(() => {
    const el = wheelRef.current;
    if (!el) return;
    let acc = 0;
    let lastTime = 0;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      acc += e.deltaY;
      const now = performance.now();
      if (Math.abs(acc) >= 40 && now - lastTime > 90) {
        move(acc > 0 ? 1 : -1);
        acc = 0;
        lastTime = now;
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [move]);

  // Vertical drag rotates; release snaps to the nearest item with a spring.
  const drag = useRef<{ y: number; start: number; lastY: number; lastT: number; v: number; moved: boolean } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { y: e.clientY, start: posRef.current, lastY: e.clientY, lastT: performance.now(), v: 0, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.abs(dy) < 4) return;
    if (!d.moved) {
      d.moved = true;
      draggingRef.current = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    const now = performance.now();
    d.v = (-(e.clientY - d.lastY) / PITCH / Math.max(1, now - d.lastT)) * 1000;
    d.lastY = e.clientY;
    d.lastT = now;
    setDirect(d.start - dy / (PITCH * scale));
  };
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d || !d.moved) return;
    draggingRef.current = false;
    velRef.current = d.v;
    goTo(Math.round(posRef.current + Math.max(-2, Math.min(2, d.v * 0.15))));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      move(1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      move(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      select(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      select(n - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open(active);
    }
  };

  // Keep the active chip in view on mobile.
  useEffect(() => {
    const strip = chipsRef.current;
    const chip = strip?.querySelector<HTMLElement>(`[data-slug="${active.slug}"]`);
    if (strip && chip && strip.offsetParent) {
      strip.scrollTo({ left: chip.offsetLeft - strip.clientWidth / 2 + chip.clientWidth / 2, behavior: reduced ? 'auto' : 'smooth' });
    }
  }, [active.slug, reduced]);

  const eyebrow = (p: Project) => [p.featured ? t('work.featured') : null, tr(p.platform), p.year].filter(Boolean).join(' · ');
  const counter = `${String(mod(Math.round(targetRef.current), n) + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;

  // gear dots rotate with the wheel
  const dotStep = (2.48 * Math.PI) / 180;
  const gearOffset = mod(-pos * (PITCH / 446), dotStep * 3);
  const dots = Array.from({ length: 40 }, (_, k) => {
    const ang = Math.PI - (19.5 * dotStep) + k * dotStep + gearOffset - dotStep;
    return { x: 470.9 + 445.9 * Math.cos(ang), y: 349 + 445.9 * Math.sin(ang), big: k % 3 === 0 };
  }).filter((d) => d.y > 40 && d.y < 660);

  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="work__header">
        <SectionHeading id="work-title" eyebrow={t('work.tag')} title={t('work.title')} description={t('work.desc')} />
        <div className="work__filters" role="group" aria-label={t('work.filters')}>
          {filters.map((f) => (
            <button key={f} className={`tag ${filter === f ? 'tag--soft' : 'tag--outline'}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {t(`work.filter.${f}`)}
            </button>
          ))}
        </div>
      </div>

      <div className="stage-wrap" ref={stageWrapRef} style={{ '--s': scale } as CSSProperties}>
      <div className="stage">
        <img className="stage__glow" src={asset('stage-ellipse.svg')} alt="" aria-hidden="true" width={760} height={760} />
        <img className="stage__rim" src={asset('gear-rim.svg')} alt="" aria-hidden="true" width={117} height={580} />
        <img className="stage__inner" src={asset('gear-inner.svg')} alt="" aria-hidden="true" width={99} height={499} />
        <svg className="stage__dots" width="200" height="700" viewBox="0 0 200 700" aria-hidden="true">
          {dots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={d.big ? 3 : 1.5} fill="white" fillOpacity={d.big ? 0.5 : 0.28} />
          ))}
        </svg>

        <p className="stage__eyebrow">{t('work.eyebrow')}</p>
        <p className="stage__title">{t('work.turn')}</p>

        {/* Wheel: a listbox of projects */}
        <div
          ref={wheelRef}
          className="wheel"
          role="listbox"
          tabIndex={0}
          aria-label={t('work.list')}
          aria-activedescendant={`wheel-opt-${active.slug}`}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {list.map((p, i) => {
            const d = wrap(i - pos, n);
            const ad = Math.abs(d);
            const visible = ad <= 2.6;
            const a = Math.min(ad, 2);
            const w = lerp3(408, 380, 346, a);
            const h = lerp3(86, 76, 66, a);
            const dy = Math.max(-R + 1, Math.min(R - 1, d * PITCH));
            const left = LEFT0 + (R - Math.sqrt(R * R - dy * dy));
            const top = CY + d * PITCH - h / 2;
            const opacity = ad <= 2 ? lerp3(1, 0.85, 0.55, a) : Math.max(0, 0.55 * (1 - (ad - 2) / 0.6));
            const isSel = i === sel;
            return (
              <div
                key={p.slug}
                id={`wheel-opt-${p.slug}`}
                role="option"
                aria-selected={i === target}
                aria-hidden={!visible}
                className={`wheel__item ${isSel ? 'is-selected' : ''}`}
                style={{ transform: `translate(${left}px, ${top}px)`, width: w, height: h, opacity, visibility: visible ? 'visible' : 'hidden' }}
                onClick={() => (i === target ? open(p) : select(i))}
              >
                <ProjectLogo logo={p.logo} size={52} wideWidth={72} />
                <span className="wheel__name">{p.name}</span>
                <span className="wheel__year">{p.year}</span>
              </div>
            );
          })}
        </div>

        <div className="stage__controls">
          <button className="stage__btn" onClick={() => move(-1)} aria-label={t('work.prev')}>
            ↑
          </button>
          <button className="stage__btn" onClick={() => move(1)} aria-label={t('work.next')}>
            ↓
          </button>
          <span className="stage__hint">{t('work.hint')}</span>
        </div>

        {/* Preview stack: active card with the next three projects peeking behind it */}
        <div className="stack" aria-live="polite">
          {[3, 2, 1, 0].map((depth) => {
            if (depth >= n) return null;
            const p = list[mod(Math.round(targetRef.current) + depth, n)];
            if (depth === 0) {
              return (
                <article key={p.slug} className="stack__card stack__card--active">
                  <ProjectCover project={p} className="stack__cover" />
                  <div className="stack__body">
                    <div>
                      <p className="stack__eyebrow">{eyebrow(p)}</p>
                      <h3 className="stack__title">{p.name}</h3>
                      <p className="stack__desc">{tr(p.tagline)}</p>
                    </div>
                    <Link className="stack__cta" to={`/projects/${p.slug}`}>
                      {t('work.detail')}
                    </Link>
                  </div>
                </article>
              );
            }
            return (
              <div key={p.slug} className={`stack__card stack__card--back stack__card--d${depth}`} aria-hidden="true">
                <p className="stack__label">
                  {p.name} · {p.year}
                </p>
                <ProjectCover project={p} className="stack__peek" />
              </div>
            );
          })}
        </div>

        <p className="stage__counter" aria-live="polite">
          {counter}
        </p>
      </div>
      </div>

      {/* Mobile: chip strip under the active card */}
      <div className="chips-strip" ref={chipsRef} role="listbox" aria-label={t('work.list')}>
        {list.map((p, i) => (
          <button
            key={p.slug}
            data-slug={p.slug}
            role="option"
            aria-selected={p.slug === active.slug}
            className={`project-chip ${p.slug === active.slug ? 'is-active' : ''}`}
            onClick={() => select(i)}
          >
            <ProjectLogo logo={p.logo} size={32} wideWidth={44} />
            <span className="project-chip__name">{p.name}</span>
            <span className="project-chip__year">{p.year}</span>
          </button>
        ))}
      </div>

      <div className="github-cta">
        <div>
          <p className="github-cta__eyebrow">{t('work.more.eyebrow')}</p>
          <h3 className="github-cta__title">{t('work.more.title')}</h3>
          <p className="github-cta__desc">{t('work.more.desc')}</p>
        </div>
        <ButtonLink to={contact.github} target="_blank" rel="noreferrer">
          {t('work.more.cta')}
        </ButtonLink>
      </div>
    </section>
  );
}

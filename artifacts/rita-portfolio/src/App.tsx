import { useCallback, useEffect, useState, type CSSProperties, type MouseEvent } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Download } from 'lucide-react';

import {
  EMAIL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  PDF_URL,
  apps,
  asset,
  inkOf,
  pageById,
  pages,
  pics,
  portrait,
  projects,
  sectionId,
  skills,
  type Page,
  type Pic,
} from './portfolio/data';
import { popConfetti } from './portfolio/confetti';
import { PaintDots, Squiggle, StickFigure } from './portfolio/Decor';
import { MenuSheet } from './portfolio/MenuSheet';
import { Contact, Contents } from './portfolio/Notebook';
import { PageViewer } from './portfolio/PageViewer';
import { PaintPalette } from './portfolio/PaintPalette';
import { PaintTrail, brush } from './portfolio/PaintTrail';
import './portfolio/portfolio.css';

const NAV = [
  { label: 'About', page: 3, pages: [3], color: 'var(--red)' },
  { label: 'Work', page: 4, pages: [4, 5, 6, 7, 8, 9, 10], color: 'var(--blue)' },
  { label: 'Social Work', page: 11, pages: [11], color: 'var(--yellow)' },
  { label: 'Contact', page: 12, pages: [12], color: 'var(--red)' },
];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function scrollToPage(page: number) {
  const el = document.getElementById(sectionId(page));
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', `#${sectionId(page)}`);
}

/** Tracks which page section is crossing the upper-middle of the viewport. */
function useCurrentPage() {
  const [current, setCurrent] = useState(1);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-page]'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(Number(entry.target.getAttribute('data-page')));
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return current;
}

type Open = (pic: Pic) => void;

function Picture({ pic, onOpen }: { pic: Pic; onOpen: Open }) {
  return (
    <button
      type="button"
      className="pic"
      style={{ '--r': pic.w / pic.h } as CSSProperties}
      onClick={() => onOpen(pic)}
      aria-label={`${pic.alt}. Open full size`}
    >
      <img
        src={pic.src}
        srcSet={`${pic.sm} 1100w, ${pic.src} ${pic.w}w`}
        sizes="(max-width: 1099px) 100vw, 1000px"
        alt=""
        width={pic.w}
        height={pic.h}
        loading="lazy"
        decoding="async"
      />
    </button>
  );
}

function Rows({ rows, onOpen }: { rows: Pic[][]; onOpen: Open }) {
  return (
    <div className="frame">
      {rows.map((row) => (
        <div key={row[0].src} className="frame__row">
          {row.map((p) => (
            <Picture key={p.src} pic={p} onOpen={onOpen} />
          ))}
        </div>
      ))}
    </div>
  );
}

const paintVars = (page: Page) => ({ '--paint': page.color, '--on': page.on }) as CSSProperties;

function Project({ page, onOpen }: { page: Page; onOpen: Open }) {
  return (
    <section id={sectionId(page.n)} data-page={page.n} className="pg" style={paintVars(page)}>
      {page.n === 4 && <h2 className="title title--blue">Design Projects</h2>}
      <div className={`proj${page.textBelow ? ' proj--below' : ''}`}>
        <div className="box">
          <h3 className="box__name">{page.title}</h3>
          <p className="box__kind">{page.meta}</p>
          <p>{page.body}</p>
        </div>
        <Rows rows={page.rows!} onOpen={onOpen} />
      </div>
    </section>
  );
}

function Cover() {
  return (
    <section id={sectionId(1)} data-page={1} className="pg cover">
      <img
        className="cover__art"
        src={asset('art/cover.svg')}
        alt="Portfolio, in hand-drawn letters: a man with a fez, a cedar, an evil eye, a set square, a pencil and a sun"
        width={583}
        height={472}
      />
      <h1 className="cover__name">Rita Matar</h1>
      <p className="cover__role">Graphic Design &amp; Advertising Student</p>
    </section>
  );
}

function About() {
  return (
    <section id={sectionId(3)} data-page={3} className="pg">
      <h2 className="title title--red">About me</h2>
      <div className="about">
        <div className="about__who">
          <img className="about__photo" src={portrait.sm} alt={portrait.alt} width={portrait.w} height={portrait.h} loading="lazy" />
          <div className="about__id">
            <img src={asset('art/grad.svg')} alt="" width={94} height={150} />
            <p className="about__tag">
              Rita Matar, Lebanese,
              <br />
              Graphic Design Student
            </p>
          </div>
        </div>
        <p className="about__bio">
          Graphic design student at Antonine University (UA) who sees design as a way to tell stories and give meaning
          to ideas. Enjoys transforming concepts into clear, expressive visuals, especially through branding,
          illustration, and editorial design. Working on becoming a designer who values concept and attention to
          detail, while exploring new visual styles with intention and creativity.
        </p>
      </div>
      <h3 className="subtitle">Personal Skills:</h3>
      <ul className="chips">
        {skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <ul className="apps" aria-label="Adobe apps">
        {apps.map((a) => (
          <li key={a}>
            <img src={asset(`art/${a.toLowerCase()}.svg`)} alt={`Adobe ${a}`} width={64} height={64} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Social({ page, onOpen }: { page: Page; onOpen: Open }) {
  const [booklets, carousel] = page.rows!;
  return (
    <section id={sectionId(page.n)} data-page={page.n} className="pg" style={paintVars(page)}>
      <h2 className="title title--red">Social Work Designs</h2>
      <div className="social">
        <Rows rows={[booklets]} onOpen={onOpen} />
        <div className="social__side">
          <Rows rows={[carousel]} onOpen={onOpen} />
          <div className="box">
            <h3 className="box__kind">Booklet Cover Designs</h3>
            <p>
              Editorial booklet covers that visually communicate individual scouting members’ ideas and stories through
              concept-driven illustrations, typography, and color.
            </p>
            <h3 className="box__kind">Instagram Carousel Campaign</h3>
            <p>
              Multi-slide Instagram carousel to promote a scouting initiative through engaging visual storytelling. It
              focuses on creating a cohesive visual flow that encouraged users to swipe through while reinforcing the
              campaign’s message.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const current = useCurrentPage();
  const [hovered, setHovered] = useState<number | null>(null);
  const [viewer, setViewer] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (current === pages.length && !prefersReducedMotion()) popConfetti();
  }, [current]);

  const goTo = useCallback((page: number) => scrollToPage(page), []);
  const closeViewer = useCallback(() => setViewer(null), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const open = (pic: Pic) => setViewer(pics.findIndex((p) => p.src === pic.src));

  const navLink = (page: number) => ({
    href: `#${sectionId(page)}`,
    onClick: (e: MouseEvent) => {
      e.preventDefault();
      goTo(page);
    },
  });

  const shown = pageById(hovered ?? current);
  const activeNav = NAV.find((n) => n.pages.includes(current));

  const siteVars = {
    // under 52px tall, or Chrome hides it near the window edges; Safari can't use an SVG cursor and takes the PNG
    '--brush': `url("${brush(inkOf(shown))}") 2 51, url(${asset('brush-cursor.png')}) 4 88, auto`,
  } as CSSProperties;

  return (
    <div className="site" style={siteVars}>
      <a className="skip" href={`#${sectionId(3)}`}>
        Skip to the work
      </a>

      <header className="hdr">
        <div className="hdr__in">
          <a className="logo" {...navLink(1)} aria-label="Rita Matar, back to the cover">
            <PaintDots />
            <span className="logo__name">Rita Matar</span>
          </a>
          <span className="hdr__divider" aria-hidden="true" />
          <span className="hdr__role">Graphic Design &amp; Advertising Student</span>

          <nav className="nav" aria-label="Main">
            {NAV.map((n) => (
              <a
                key={n.label}
                {...navLink(n.page)}
                aria-current={activeNav === n ? 'true' : undefined}
                style={{ '--sq': n.color } as CSSProperties}
              >
                {n.label}
                <Squiggle className="nav__sq" />
              </a>
            ))}
          </nav>

          <div className="hdr__actions">
            <a className="btn btn--ghost hdr__pdf" href={PDF_URL} download="Rita_Matar_Portfolio.pdf">
              <Download size={18} aria-hidden="true" />
              PDF
            </a>
            <a className="btn btn--primary hdr__talk" {...navLink(12)}>
              Let’s talk
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="btn btn--ghost menu-btn"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <svg className="menu-btn__dots" width="22" height="12" viewBox="0 0 22 12" aria-hidden="true">
                <circle cx="4" cy="6" r="4" fill="#D41F26" />
                <circle cx="11" cy="6" r="4" fill="#FEC20F" />
                <circle cx="18" cy="6" r="4" fill="#3F4DA1" />
              </svg>
              Menu
            </button>
          </div>
        </div>
      </header>

      <div className="layout">
        <main className="pages" id="main">
          <Cover />
          <section id={sectionId(2)} data-page={2} className="pg">
            <Contents goTo={goTo} />
          </section>
          <About />
          {projects.map((p) => (
            <Project key={p.n} page={p} onOpen={open} />
          ))}
          <Social page={pageById(11)} onOpen={open} />
          <section id={sectionId(12)} data-page={12} className="pg">
            <Contact />
          </section>
        </main>

        <aside className="rail" aria-label="Quick navigation">
          <span className="label">Jump with paint</span>
          <PaintPalette current={current} onHover={setHovered} onPick={goTo} />
          <div className="now" aria-live="polite">
            <span className="label">{hovered ? 'Jump to' : 'Now viewing'}</span>
            <div className="now__count">
              <span className="now__num">{shown.num}</span>
              <span className="now__of">/ 12</span>
            </div>
            <span className="now__title">{shown.title}</span>
            <span className="now__meta">{shown.meta}</span>
            <div className="progress" aria-hidden="true">
              {pages.map((p) => (
                <span
                  key={p.n}
                  style={{
                    background:
                      p.n < current ? 'var(--blue)' : p.n === current ? 'var(--red)' : undefined,
                  }}
                />
              ))}
            </div>
            <div className="now__nav">
              <button
                type="button"
                className="btn btn--ghost btn--icon"
                aria-label="Previous page"
                disabled={current <= 1}
                onClick={() => goTo(current - 1)}
              >
                <ChevronUp size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--icon"
                aria-label="Next page"
                disabled={current >= 12}
                onClick={() => goTo(current + 1)}
              >
                <ChevronDown size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
          <p className="rail__hint">Hover a paint to see its page, click to jump. Click any picture to see it full size.</p>
        </aside>
      </div>

      <footer className="foot">
        {/* like the page numbers in the PDF: the second man opens page 2 */}
        <nav className="crowd" aria-label="Pages">
          {pages.map((p) => (
            <a
              key={p.n}
              {...navLink(p.n)}
              title={p.title}
              aria-label={`Page ${p.n}: ${p.title}`}
              aria-current={p.n === current ? 'true' : undefined}
              style={{ '--paint': inkOf(p) } as CSSProperties}
            >
              <StickFigure />
              {p.n}
            </a>
          ))}
        </nav>
        <div className="foot__links">
          <a className="btn btn--sun" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <a className="btn btn--soft" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a className="btn btn--soft" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
        <p className="foot__copy">© {new Date().getFullYear()} Rita Matar</p>
      </footer>

      {!prefersReducedMotion() && <PaintTrail color={inkOf(shown)} />}
      {viewer !== null && <PageViewer index={viewer} onChange={setViewer} onClose={closeViewer} />}
      {menuOpen && <MenuSheet current={current} onClose={closeMenu} goTo={goTo} />}
    </div>
  );
}

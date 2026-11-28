'use client';

import { portfolioPath } from '@/lib/portfolio-path';
import { useEffect, useId, useRef, useState } from 'react';
import { profile } from '@/content/profile';
import { AppearanceControls } from './AppearanceControls';
import { PortfolioMark } from './PortfolioMark';

function HeaderWave() {
  const id = useId();
  const paper = `${id}-paper`;
  const ink = `${id}-ink`;
  const mask = `${id}-mask`;
  return (
    <svg className="header-wave" width="100%" height="10" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={paper} width="80" height="10" patternUnits="userSpaceOnUse">
          <path className="header-wave-paper" d="M0 0H80V5C70 9 50 9 40 5S10 1 0 5Z" />
        </pattern>
        <pattern id={ink} width="80" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 5C10 1 30 1 40 5S70 9 80 5" fill="none" stroke="white" />
        </pattern>
        <mask id={mask} x="0" y="0" width="100%" height="10" maskUnits="userSpaceOnUse">
          <rect width="100%" height="10" fill={`url(#${ink})`} />
        </mask>
      </defs>
      <rect width="100%" height="10" fill={`url(#${paper})`} />
      <g mask={`url(#${mask})`}>
        <rect className="header-wave-base" width="100%" height="10" />
        <rect className="header-wave-accent" width="0" height="10" />
      </g>
    </svg>
  );
}

export function Header({ resume = false, caseStudy = false }: { resume?: boolean; caseStudy?: boolean }) {
  const standalone = resume || caseStudy;
  const prefix = standalone ? portfolioPath('/') : '';
  const [active, setActive] = useState('');
  const header = useRef<HTMLElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const current = useRef('');
  const refresh = useRef<(() => void) | null>(null);

  useEffect(() => {
    const bar = header.current;
    const nav = navigation.current;
    if (!bar || !nav) return;
    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[data-nav-id]'));
    const patterns = bar.querySelectorAll('.header-wave pattern');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pointer: string | undefined;
    let focused: string | undefined;
    let frame = 0;
    let disposed = false;
    const abort = new AbortController();
    const paint = () => {
      frame = 0;
      if (disposed) return;
      const root = document.documentElement;
      const scrollY = window.scrollY;
      const range = root.scrollHeight - window.innerHeight;
      const progress = range > 0 ? Math.max(0, Math.min(100, scrollY / range * 100)) : 0;
      bar.style.setProperty('--reading-progress', `${progress.toFixed(3)}%`);
      const shift = reducedMotion.matches || root.dataset.motion === 'reduced' ? 0 : scrollY * .08 % 80;
      patterns.forEach(pattern => pattern.setAttribute('patternTransform', `translate(${shift.toFixed(3)} 0)`));
      bar.dataset.scrolled = String(scrollY > 12);
      const selected = focused ?? pointer ?? current.current;
      const target = links.find(link => link.dataset.navId === selected);
      if (!target) {
        nav.style.setProperty('--pill-opacity', '0');
        return;
      }
      const rect = target.getBoundingClientRect();
      const navRect = nav.getBoundingClientRect();
      nav.style.setProperty('--pill-x', `${rect.left - navRect.left}px`);
      nav.style.setProperty('--pill-width', `${rect.width}px`);
      nav.style.setProperty('--pill-opacity', '1');
    };
    const schedule = () => { if (!disposed && !frame) frame = requestAnimationFrame(paint); };
    const findLink = (target: EventTarget | null) => target instanceof Element
      ? target.closest<HTMLAnchorElement>('a[data-nav-id]') : null;
    nav.addEventListener('pointerover', event => {
      if (event.pointerType === 'touch') return;
      pointer = findLink(event.target)?.dataset.navId;
      schedule();
    }, { signal: abort.signal });
    nav.addEventListener('pointerleave', () => { pointer = undefined; schedule(); }, { signal: abort.signal });
    nav.addEventListener('focusin', event => { focused = findLink(event.target)?.dataset.navId; schedule(); }, { signal: abort.signal });
    nav.addEventListener('focusout', event => {
      if (!(event.relatedTarget instanceof Node) || !nav.contains(event.relatedTarget)) focused = undefined;
      schedule();
    }, { signal: abort.signal });
    // A parked pointer must not hold the pill on an old section while reading.
    window.addEventListener('scroll', () => { pointer = undefined; schedule(); }, { passive: true, signal: abort.signal });
    window.addEventListener('resize', schedule, { signal: abort.signal });
    reducedMotion.addEventListener('change', schedule, { signal: abort.signal });
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    resize.observe(nav);
    document.fonts.ready.then(schedule);
    refresh.current = schedule;
    paint();
    return () => {
      disposed = true;
      abort.abort();
      resize.disconnect();
      cancelAnimationFrame(frame);
      refresh.current = null;
      delete bar.dataset.scrolled;
      bar.style.removeProperty('--reading-progress');
    };
  }, []);

  useEffect(() => { current.current = active; refresh.current?.(); }, [active]);

  useEffect(() => {
    if (standalone) return;
    let activeFrame = 0;
    const syncActive = () => {
      const readingLine = Math.round(window.innerHeight * .3) + 1;
      const crossesReadingLine = ({ top, bottom }: DOMRect) => top <= readingLine && bottom > readingLine;
      const footerRect = document.querySelector('footer')?.getBoundingClientRect();
      const atBottom = window.scrollY >= document.documentElement.scrollHeight - window.innerHeight - 2;
      if (footerRect && (crossesReadingLine(footerRect) || (atBottom && footerRect.top < window.innerHeight))) {
        setActive('contact');
        return;
      }
      const section = [...document.querySelectorAll('main > section[id]')]
        .find(el => crossesReadingLine(el.getBoundingClientRect()));
      setActive(section?.getAttribute('data-nav-section') ?? section?.id ?? '');
    };
    const scheduleActive = () => { if (!activeFrame) activeFrame = requestAnimationFrame(() => { activeFrame = 0; syncActive(); }); };
    let observer: IntersectionObserver;
    const observeSections = () => {
      observer?.disconnect();
      // Pixel margins keep the reading band tied to height, including wide viewports.
      const bandStart = Math.round(window.innerHeight * .3);
      observer = new IntersectionObserver(syncActive, {
        rootMargin: `-${bandStart}px 0px -${window.innerHeight - bandStart - 1}px 0px`,
      });
      document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
      syncActive();
    };
    observeSections();
    window.addEventListener('resize', observeSections);
    // Fractional footer geometry can stop short of an observer's 100% threshold.
    window.addEventListener('scroll', scheduleActive, { passive: true });
    // The final section cannot always reach the upper observation band on tall screens.
    const footerObserver = new IntersectionObserver(syncActive, { threshold: [0, .5, 1] });
    const footer = document.querySelector('footer');
    if (footer) footerObserver.observe(footer);
    return () => { observer.disconnect(); footerObserver.disconnect(); cancelAnimationFrame(activeFrame); window.removeEventListener('resize', observeSections); window.removeEventListener('scroll', scheduleActive); };
  }, [standalone]);
  return (
    <header className="site-header" ref={header}>
      <div className="header-inner page-width">
        <a className="wordmark" href={`${prefix}#main`} aria-label={`${profile.name}, home`}><PortfolioMark /></a>
        <nav aria-label="Main navigation" ref={navigation}>
          <span className="nav-indicator-track" aria-hidden="true"><span className="nav-indicator" /></span>
          <a data-nav-id="approach" href={`${prefix}#approach`} aria-current={active === 'approach' ? 'location' : undefined}>Approach</a>
          <a data-nav-id="experience" href={`${prefix}#experience`} aria-current={active === 'experience' ? 'location' : undefined}>Experience</a>
          <a data-nav-id="about" href={`${prefix}#about`} aria-current={active === 'about' ? 'location' : undefined}>About</a>
          <a data-nav-id="contact" href={`${prefix}#contact`} aria-current={active === 'contact' ? 'location' : undefined}>Contact</a>
        </nav>
        <div className="header-actions">
          {!resume && <a className="header-resume" href={portfolioPath('/resume')}>Resume</a>}
          <AppearanceControls companion={!standalone} />
        </div>
      </div>
      <HeaderWave />
    </header>
  );
}

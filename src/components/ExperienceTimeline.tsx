'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import styles from './ExperienceTimeline.module.css';

/** Native scroll chapters; all narratives remain server-rendered and reachable. */
export function ExperienceTimeline({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    const rows = Array.from(element.children) as HTMLLIElement[];
    const chapterLinks = Array.from(element.closest('section')?.querySelectorAll<HTMLAnchorElement>('[data-role-link]') ?? []);
    let frame = 0;
    let active = -1;
    let layoutDirty = true;
    let stacking = false;
    let stackTop = 0;
    let heights: number[] = [];
    let rowGap = 0;
    let hasInteracted = false;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const measure = () => {
      frame = 0;
      const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
      if (layoutDirty) {
        stackTop = Math.ceil(headerBottom + 24);
        heights = rows.map(row => row.getBoundingClientRect().height);
        rowGap = parseFloat(getComputedStyle(element).rowGap) || 0;
        const tallest = Math.max(...heights);
        stacking = !reducedMotion.matches && tallest + stackTop + 32 <= window.innerHeight;
        element.dataset.stacking = String(stacking);
        element.style.setProperty('--career-stack-top', `${stackTop}px`);
        const firstYear = rows[0].querySelector<HTMLElement>('.role-year')!;
        const nextYear = rows[1].querySelector<HTMLElement>('.role-year')!;
        const inset = (nextYear.getBoundingClientRect().top - rows[1].getBoundingClientRect().top)
          - (firstYear.getBoundingClientRect().top - rows[0].getBoundingClientRect().top);
        rows[0].style.setProperty('--first-dot-inset', `${inset}px`);
        rows.forEach((row, index) => {
          const scale = (12 + index * 2.4) / 9;
          row.style.setProperty('--stack-dot-scale', String(scale));
          row.style.setProperty('--stack-dot-peak', String(scale + .25));
        });
        layoutDirty = false;
      }
      // Compact chapters sit close together. Keep the reading line near the
      // header so a native year anchor selects its own chapter after settling.
      const readingLine = Math.max(headerBottom + 48, Math.min(window.innerHeight * .3, headerBottom + 100));
      const bounds = rows.map(row => row.getBoundingClientRect());
      const copies = rows.map(row => row.querySelector<HTMLElement>('[data-career-copy]')!.getBoundingClientRect());
      const listBounds = element.getBoundingClientRect();
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      let naturalTop = listBounds.top;
      const naturalPositions: number[] = [];
      let front = -1;
      bounds.forEach((rect, index) => {
        naturalPositions.push(naturalTop);
        // Compensate only fragment alignment, never the scroll position or
        // history entry. A pinned box still links to its original reading slot.
        const displacement = stacking ? rect.top - naturalTop : 0;
        rows[index].style.setProperty('--career-anchor-offset', `${displacement + stackTop - padding}px`);
        if (naturalTop <= stackTop + 1) front = index;
        naturalTop += heights[index] + rowGap;
      });
      let next = -1;
      let nearest = Infinity;
      bounds.forEach((rect, index) => {
        const copy = copies[index];
        if (copy.bottom > headerBottom + 24 && copy.top < window.innerHeight * .88) {
          const distance = Math.abs(copy.top + copy.height / 2 - readingLine);
          if (distance < nearest) { nearest = distance; next = index; }
        }
        if (rect.top < window.innerHeight * .88) rows[index].dataset.entered = 'true';
        else if (!rows[index].dataset.entered) rows[index].dataset.entered = 'false';
      });
      if (stacking) {
        next = front >= 0 ? front : (listBounds.top < window.innerHeight * .88 ? 0 : -1);
      }
      rows.forEach((row, index) => {
        row.dataset.covered = String(stacking && index < front);
        // Once the incoming circle touches the accumulated dot, show one
        // silhouette until its chapter reaches the pin and triggers the beat.
        row.dataset.joining = String(stacking && front >= 0 && index === front + 1
          && naturalPositions[index] - stackTop < (12 + front * 2.4) / 2 + 6.5);
      });
      element.dataset.enhanced = 'true';
      if (next >= 0) {
        const year = rows[next].querySelector<HTMLElement>('.role-year');
        if (year) {
          const dot = window.getComputedStyle(year, '::before');
          const progress = year.getBoundingClientRect().top + parseFloat(dot.top) + (parseFloat(dot.marginTop) || 0) + 4.5 - listBounds.top;
          element.style.setProperty('--career-progress', `${Math.max(0, progress)}px`);
        }
      }
      if (next !== active) {
        rows.forEach((row, index) => {
          row.dataset.active = String(index === next);
          delete row.dataset.dotMotion;
          if (index === next && stacking && active >= 0 && hasInteracted) {
            row.style.setProperty('--stack-dot-from', String((12 + active * 2.4) / 9));
            row.dataset.dotMotion = next > active ? 'merge' : 'split';
          }
        });
        chapterLinks.forEach((link, index) => {
          if (index === next) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
        active = next;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const layout = () => {
      layoutDirty = true;
      schedule();
    };
    const interact = () => { hasInteracted = true; };
    const restore = () => { hasInteracted = false; layout(); };
    const resize = new ResizeObserver(layout);
    resize.observe(element);
    rows.forEach(row => resize.observe(row));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', layout);
    window.addEventListener('pageshow', restore);
    const inputEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    inputEvents.forEach(event => window.addEventListener(event, interact, { passive: true }));
    reducedMotion.addEventListener('change', layout);
    layout();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', layout);
      window.removeEventListener('pageshow', restore);
      inputEvents.forEach(event => window.removeEventListener(event, interact));
      reducedMotion.removeEventListener('change', layout);
      rows.forEach(row => {
        delete row.dataset.active; delete row.dataset.entered; delete row.dataset.covered; delete row.dataset.joining; delete row.dataset.dotMotion;
        ['--career-anchor-offset', '--stack-dot-scale', '--stack-dot-peak', '--stack-dot-from', '--first-dot-inset'].forEach(property => row.style.removeProperty(property));
      });
      chapterLinks.forEach(link => link.removeAttribute('aria-current'));
      delete element.dataset.enhanced;
      delete element.dataset.stacking;
      element.style.removeProperty('--career-stack-top');
      element.style.removeProperty('--career-progress');
      element.style.removeProperty('--career-anchor-offset');
    };
  }, []);

  return <ol className={`experience-list ${styles.timeline}`} ref={list}>{children}</ol>;
}

'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import styles from './ExperienceTimeline.module.css';

const dotScale = (index: number) => (12 + index * 2.4) / 9;

/** Native scroll chapters; all narratives remain server-rendered and reachable. */
export function ExperienceTimeline({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = list.current;
    const activeMarker = marker.current;
    if (!element || !activeMarker) return;
    const rows = Array.from(element.children) as HTMLLIElement[];
    const chapterLinks = Array.from(element.closest('section')?.querySelectorAll<HTMLAnchorElement>('[data-role-link]') ?? []);
    let frame = 0;
    let pinned = -1;
    let active = -1;
    let layoutDirty = true;
    let stacking = false;
    let stackTop = 0;
    let heights: number[] = [];
    let rowGap = 0;
    let cardGap = 0;
    let markerAnimation: Animation | undefined;
    let pushed = -1;
    let push = 0;
    let hasInteracted = false;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const clearPush = (row: HTMLLIElement) => {
      row.style.removeProperty('--career-card-push');
      row.style.removeProperty('--career-card-opacity');
      row.style.removeProperty('--career-card-mask');
    };

    const measure = () => {
      frame = 0;
      const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
      if (layoutDirty) {
        stackTop = Math.ceil(headerBottom + 24);
        heights = rows.map(row => row.getBoundingClientRect().height);
        const listStyle = getComputedStyle(element);
        const hold = parseFloat(listStyle.getPropertyValue('--career-card-hold')) || 0;
        const tallest = Math.max(...heights);
        stacking = hold > 0 && !reducedMotion.matches && tallest + stackTop + 32 <= window.innerHeight;
        element.dataset.stacking = String(stacking);
        rowGap = parseFloat(getComputedStyle(element).rowGap) || 0;
        cardGap = parseFloat(listStyle.getPropertyValue('--career-card-gap')) || rowGap;
        element.style.setProperty('--career-stack-top', `${stackTop}px`);
        const firstYear = rows[0].querySelector<HTMLElement>('.role-year')!;
        const nextYear = rows[1].querySelector<HTMLElement>('.role-year')!;
        const inset = (nextYear.getBoundingClientRect().top - rows[1].getBoundingClientRect().top)
          - (firstYear.getBoundingClientRect().top - rows[0].getBoundingClientRect().top);
        rows[0].style.setProperty('--first-dot-inset', `${inset}px`);
        rows.forEach((row, index) => {
          row.style.setProperty('--stack-dot-scale', String(dotScale(index)));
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
        const displacement = stacking ? rect.top - (index === pushed ? push : 0) - naturalTop : 0;
        rows[index].style.setProperty('--career-anchor-offset', `${displacement + stackTop - padding}px`);
        if (naturalTop <= stackTop + 1) front = index;
        naturalTop += heights[index] + rowGap;
      });
      let next = -1;
      let nearest = Infinity;
      copies.forEach((copy, index) => {
        if (copy.bottom > headerBottom + 24 && copy.top < window.innerHeight * .88) {
          const distance = Math.abs(copy.top + copy.height / 2 - readingLine);
          if (distance < nearest) { nearest = distance; next = index; }
        }
      });
      if (stacking) {
        next = front >= 0 ? front : (listBounds.top < window.innerHeight * .88 ? 0 : -1);
      }
      // The extra row gap lets a card hold before the incoming card reaches it.
      // Then move only the painted card, keeping the normal gap and native anchors.
      const incomingTop = stacking && front >= 0 ? naturalPositions[front + 1] : undefined;
      const previousPush = front === pushed ? push : 0;
      const nextPush = incomingTop === undefined ? 0
        : Math.min(0, incomingTop - cardGap - bounds[front].bottom + previousPush);
      const visibleHeight = incomingTop === undefined ? Infinity : incomingTop - cardGap - headerBottom;
      const outgoingOpacity = Math.max(0, Math.min(1, (visibleHeight - 60) / 44));
      if (pushed >= 0 && (pushed !== front || nextPush === 0)) clearPush(rows[pushed]);
      if (nextPush < 0) {
        const style = rows[front].style;
        style.setProperty('--career-card-push', `${nextPush}px`);
        // Let the outgoing card fade before a fragment of its copy hangs below the header.
        style.setProperty('--career-card-opacity', String(outgoingOpacity));
        const fadeStart = headerBottom - bounds[front].top + previousPush - nextPush;
        const fadeEnd = fadeStart + 12;
        if (fadeEnd > 0) style.setProperty('--career-card-mask', `linear-gradient(transparent ${fadeStart}px, #000 ${fadeEnd}px)`);
        else style.removeProperty('--career-card-mask');
      }
      pushed = nextPush < 0 ? front : -1;
      push = nextPush;
      rows.forEach((row, index) => {
        row.dataset.covered = String(stacking && (index < front || (index === pushed && outgoingOpacity === 0)));
        // Once the incoming circle touches the accumulated dot, show one
        // silhouette until its chapter reaches the pin and triggers the beat.
        row.dataset.joining = String(stacking && front >= 0 && index === front + 1
          && naturalPositions[index] - stackTop < (12 + front * 2.4) / 2 + 6.5);
      });
      const showRailMarker = stacking && front >= 0;
      element.toggleAttribute('data-rail-marker', showRailMarker);
      if (next >= 0) {
        const year = rows[next].querySelector<HTMLElement>('.role-year');
        if (year) {
          const dot = window.getComputedStyle(year, '::before');
          const yearBounds = year.getBoundingClientRect();
          const progress = yearBounds.top + parseFloat(dot.top) + (parseFloat(dot.marginTop) || 0) + 4.5 - listBounds.top;
          const markerY = showRailMarker ? progress - nextPush : progress;
          element.style.setProperty('--career-progress', `${Math.max(0, markerY)}px`);
          if (showRailMarker) {
            // The outgoing card can travel behind the header while its dot stays at the pin.
            activeMarker.style.setProperty('--career-marker-x', `${yearBounds.left - listBounds.left + parseFloat(dot.left) + 4.5}px`);
            activeMarker.style.setProperty('--career-marker-y', `${markerY}px`);
            activeMarker.style.setProperty('--stack-dot-scale', String(dotScale(next)));
          }
        }
      }
      if (next !== pinned) {
        const animateDot = showRailMarker && pinned >= 0 && hasInteracted;
        markerAnimation?.cancel();
        if (animateDot) {
          const from = String(dotScale(pinned));
          const to = String(dotScale(next));
          const peak = String(dotScale(next) + .25);
          markerAnimation = next > pinned
            ? activeMarker.animate([
                { scale: from }, { scale: peak, offset: .22 }, { scale: to, offset: .42 },
                { scale: peak, offset: .62 }, { scale: to },
              ], { duration: 720, easing: 'ease-in-out' })
            : activeMarker.animate([{ scale: from }, { scale: to }], { duration: 240, easing: 'ease-out' });
        }
        rows.forEach((row, index) => { row.dataset.pinned = String(index === next); });
        pinned = next;
      }
      // The outgoing title is already behind the header before the next dot
      // reaches the pin. Transfer reading emphasis halfway through the fade.
      const reading = incomingTop !== undefined && outgoingOpacity <= .5 ? front + 1 : next;
      if (reading !== active) {
        rows.forEach((row, index) => {
          row.dataset.active = String(index === reading);
        });
        chapterLinks.forEach((link, index) => {
          if (index === reading) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
        active = reading;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const layout = () => {
      layoutDirty = true;
      schedule();
    };
    // Sticky cards share a screen position, so native focus scrolling can
    // leave a link behind a later card. Use the same slot as its year link.
    const revealFocusedCard = (event: FocusEvent) => {
      if (!stacking || !(event.target instanceof HTMLElement) || !event.target.matches(':focus-visible')) return;
      const row = event.target.closest('li');
      if (row && (row.dataset.covered === 'true' || row === rows[pushed])) {
        row.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    };
    // Keyboard focus or a rapid return to the year links can scroll them into
    // view before the pending frame. Refresh sticky offsets before native navigation.
    const alignChapter = () => {
      cancelAnimationFrame(frame);
      measure();
    };
    const interact = () => { hasInteracted = true; };
    const restore = () => { hasInteracted = false; layout(); };
    const resize = new ResizeObserver(layout);
    chapterLinks.forEach(link => link.addEventListener('click', alignChapter));
    element.addEventListener('focusin', revealFocusedCard);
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
      markerAnimation?.cancel();
      resize.disconnect();
      element.removeEventListener('focusin', revealFocusedCard);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', layout);
      window.removeEventListener('pageshow', restore);
      inputEvents.forEach(event => window.removeEventListener(event, interact));
      reducedMotion.removeEventListener('change', layout);
      rows.forEach(row => {
        delete row.dataset.pinned; delete row.dataset.active; delete row.dataset.covered; delete row.dataset.joining;
        clearPush(row);
        ['--career-anchor-offset', '--stack-dot-scale', '--first-dot-inset'].forEach(property => row.style.removeProperty(property));
      });
      chapterLinks.forEach(link => {
        link.removeEventListener('click', alignChapter);
        link.removeAttribute('aria-current');
      });
      delete element.dataset.stacking;
      delete element.dataset.railMarker;
      element.style.removeProperty('--career-stack-top');
      element.style.removeProperty('--career-progress');
      element.style.removeProperty('--career-anchor-offset');
    };
  }, []);

  return <div className={styles.frame}>
    <ol className={`experience-list ${styles.timeline}`} ref={list}>{children}</ol>
    <span ref={marker} className={styles.activeMarker} aria-hidden="true" />
  </div>;
}

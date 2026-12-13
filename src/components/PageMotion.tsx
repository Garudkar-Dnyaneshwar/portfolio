'use client';

import { useEffect } from 'react';
import { drawWireframeHero, drawWireframeRow } from '@/lib/wireframeReveal';
import { homepageReplayDocked, playHomepageOpening } from '@/lib/homepageOpening';

function paceWheel(event: WheelEvent) {
  const root = document.documentElement;
  if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey
    || root.dataset.anchorNavigation || root.dataset.motion === 'reduced') return;

  // Read the delta mode before the deltas so browsers use the declared units.
  const mode = event.deltaMode;
  const distance = Math.abs(event.deltaY);
  if (!distance || Math.abs(event.deltaX) >= distance * .15 || event.deltaZ) return;

  // Leave scrollable regions and editable controls to the browser, including at their edges.
  for (const element of event.composedPath()) {
    if (element === document.body) break;
    if (!(element instanceof HTMLElement)) continue;
    if (element.matches('input, select, textarea, [contenteditable]')) return;
    if (element.scrollHeight > element.clientHeight && /^(auto|scroll)$/.test(getComputedStyle(element).overflowY)) return;
  }

  const direction = Math.sign(event.deltaY);
  if (direction < 0 ? window.scrollY <= 0 : window.scrollY + root.clientHeight >= root.scrollHeight) return;

  const unit = mode === WheelEvent.DOM_DELTA_LINE
    ? Number.parseFloat(getComputedStyle(document.body).lineHeight) || 16
    : mode === WheelEvent.DOM_DELTA_PAGE ? root.clientHeight : 1;
  const pacedDistance = Math.max(1, Math.min(distance * unit * .28, root.clientHeight * .12));
  event.preventDefault();
  window.scrollBy({ top: direction * pacedDistance, behavior: 'instant' });
}

function navigationType() {
  return (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type;
}

// The embedded sketch can be on screen while the signature is still drawing.
// Wait for both the entrance and the entire SVG, including under the sticky header.
function previewRetry(header: Element | null, reduceMotion: () => boolean) {
  const form = document.querySelector<HTMLFormElement>('#approach #retry[data-embedded]');
  const diagram = form?.querySelector(':scope > svg');
  const choice = form?.querySelector<HTMLInputElement>('input[value="new"]');
  if (!form || !diagram || !choice || reduceMotion() || form.querySelector(':checked')) return;

  const listeners = new AbortController();
  const { signal } = listeners;
  let visible = false;
  let timer: number | undefined;
  let viewport: IntersectionObserver;
  const ready = () => visible && form.dataset.entry === 'shown' && !document.hidden
    && !signal.aborted && !reduceMotion() && !form.matches(':focus-within') && !form.querySelector(':checked');
  const schedule = () => {
    window.clearTimeout(timer);
    if (!ready()) return;
    // Let the lost reply register before showing the second sheet.
    timer = window.setTimeout(() => {
      if (!ready()) return;
      stop();
      // Use the existing radio-driven animation without moving focus or firing a click.
      choice.checked = true;
    }, 350);
  };
  const entrance = new MutationObserver(schedule);
  entrance.observe(form, { attributeFilter: ['data-entry'] });
  const measure = () => {
    viewport?.disconnect();
    visible = false;
    const top = Math.ceil(header?.getBoundingClientRect().height ?? 0);
    viewport = new IntersectionObserver(entries => {
      visible = entries.at(-1)!.intersectionRatio >= 1;
      schedule();
    }, { rootMargin: `-${top}px 0px 0px`, threshold: 1 });
    viewport.observe(diagram);
  };
  measure();
  const resize = new ResizeObserver(measure);
  if (header) resize.observe(header);
  document.addEventListener('visibilitychange', schedule, { signal });
  for (const event of ['focusin', 'change', 'reset']) form.addEventListener(event, stop, { signal });

  function stop() {
    listeners.abort();
    window.clearTimeout(timer);
    viewport.disconnect();
    resize.disconnect();
    entrance.disconnect();
  }
  return stop;
}

/** Progressive polish for the homepage, with native anchors and scroll timelines. */
export function PageMotion() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const update = () => {
      if (motion.matches) window.addEventListener('wheel', paceWheel, { passive: false });
      else window.removeEventListener('wheel', paceWheel);
    };
    update();
    motion.addEventListener('change', update);
    return () => {
      motion.removeEventListener('change', update);
      window.removeEventListener('wheel', paceWheel);
    };
  }, []);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const forcedColors = window.matchMedia('(forced-colors: active)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const narrow = window.matchMedia('(max-width: 700px)');
    const nativeScroll = CSS.supports('animation-timeline', 'view()')
      && CSS.supports('view-timeline-name', '--workflow')
      && CSS.supports('animation-range', 'cover 0% cover 24%');
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const animations = new Map<HTMLElement, Animation>();
    const siteHeader = document.querySelector('.site-header');
    const opening = document.querySelector<HTMLElement>('[data-angle-scene="opening"]');
    const heroRows = Array.from(opening?.querySelectorAll<HTMLElement>('[data-draft]') ?? []);
    // The opening has its own sequence. Everything below it uses the original row entrances.
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-appear]'))
      .filter(element => !opening?.contains(element));
    const wireframes = new Map<HTMLElement, () => void>();
    let clearHero: (() => void) | undefined;
    const resolveHero = () => {
      clearHero?.();
      clearHero = undefined;
    };
    let disposed = false;
    const reduceEntrances = () => motion.matches || forcedColors.matches || document.documentElement.dataset.motion === 'reduced';
    const stopRetry = previewRetry(siteHeader, reduceEntrances);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.setAttribute('data-in-view', String(entry.isIntersecting)));
    }, { threshold: .08 });
    sections.forEach(el => observer.observe(el));

    const showImmediately = (element: HTMLElement) => {
      element.dataset.entry = 'shown';
      animations.get(element)?.cancel();
      animations.delete(element);
      wireframes.get(element)?.();
      wireframes.delete(element);
      entrances.unobserve(element);
    };
    // Captions start with their own sketch. The whole Approach example
    // waits for the final stroke, even if it already fits in the viewport.
    const signature = document.querySelector('[data-pen="signature"]')?.closest('[data-sketch-caption]');
    // Tall tablets can also see the start of Skills below the hidden example.
    const followingSections = Array.from(document.querySelectorAll('#approach, #capabilities'));
    const aheadOfPen = (element: HTMLElement) => element.parentElement?.dataset.sketch === 'waiting'
      || (signature?.hasAttribute('data-sketch') && !signature.hasAttribute('data-drawn')
        && followingSections.some(section => section.contains(element)));
    const enter = (element: HTMLElement, viewportDelay = 0) => {
      if (disposed || document.hidden || element.dataset.entry !== 'waiting' || aheadOfPen(element)) return;
      entrances.unobserve(element);
      if (reduceEntrances() || typeof element.animate !== 'function' || element.contains(document.activeElement)) {
        showImmediately(element);
        return;
      }
      const group = element.parentElement?.matches('[data-appear-group]') ? element.parentElement : null;
      const siblings = group ? Array.from(group.children).filter(child => child.hasAttribute('data-appear')) : [];
      const rowDelay = Math.max(0, Math.min(3, siblings.indexOf(element))) * 90;
      const explicit = Number(element.dataset.appearDelay);
      const delay = Number.isFinite(explicit) ? Math.max(0, Math.min(420, explicit)) : rowDelay;
      element.dataset.entry = 'entering';
      if (element.hasAttribute('data-draft')) {
        if (element.closest('.experience-list > [data-covered="true"]')) {
          showImmediately(element);
          return;
        }
        wireframes.set(element, drawWireframeRow(element, Math.max(delay, viewportDelay), () => showImmediately(element)));
        return;
      }
      const style = element.dataset.appear;
      const fadeOnly = style === 'fade' || element.matches('a, button, input, select, textarea, summary')
        || !!element.querySelector('a, button, input, select, textarea, summary');
      const side = narrow.matches ? 12 : 36;
      const rise = narrow.matches ? 18 : 28;
      const angle = narrow.matches ? .8 : 1.6;
      const poses: Record<string, Keyframe> = {
        left: { translate: `${-side}px 0` },
        title: { clipPath: 'inset(0 0 100% 0)', translate: `0 ${rise}px` },
        heading: { clipPath: 'inset(-.2em -.25em 105% -.2em)', translate: `0 ${narrow.matches ? 6 : 10}px` },
        copy: { translate: '0 5px' },
        right: { translate: `${side}px 0` },
        turn: { rotate: `${-angle}deg`, scale: .98 },
        portrait: { translate: `${side / 2}px ${rise / 2}px`, rotate: `${angle}deg`, scale: .965 },
        settle: { translate: `0 ${rise / 2}px`, scale: .97 },
      };
      const startOpacity = style === 'portrait' ? 1 : 0;
      const finish: Keyframe = { opacity: 1, translate: '0 0', rotate: '0deg', scale: 1 };
      if (style === 'title' || style === 'heading') finish.clipPath = 'inset(-.2em -.25em -.2em -.2em)';
      const frames = fadeOnly ? [{ opacity: startOpacity }, { opacity: 1 }]
        : [{ opacity: startOpacity, ...(poses[style ?? ''] ?? { translate: `0 ${rise}px` }) }, finish];
      const animation = element.animate(frames, {
        duration: style === 'copy' || fadeOnly ? 580 : 850,
        delay,
        easing: style === 'heading' ? 'cubic-bezier(.35,.1,.35,1)' : 'cubic-bezier(.22,1,.36,1)',
        fill: 'backwards',
      });
      animations.set(element, animation);
      animation.onfinish = () => { if (!disposed) { showImmediately(element); schedulePaths(); } };
    };
    const handleEntrances: IntersectionObserverCallback = entries => {
      let rowIndex = 0;
      entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach(({ target }) => {
          const element = target as HTMLElement;
          const delay = element.hasAttribute('data-draft') ? Math.min(rowIndex++, 8) * 85 : 0;
          enter(element, delay);
        });
    };
    const entranceBounds = () => {
      const top = Math.ceil(siteHeader?.getBoundingClientRect().height ?? 0);
      // Leave room for tall elements to intersect below the sticky header in short windows.
      const bottom = Math.min(48, Math.max(0, Math.floor((window.innerHeight - top) / 4)));
      return { rootMargin: `-${top}px 0px -${bottom}px 0px`, threshold: bottom < 48 ? 0 : .08, bottom };
    };
    let entranceOptions = entranceBounds();
    let entrances = new IntersectionObserver(handleEntrances, entranceOptions);
    // Re-arm the affected rows on rewind, cancelling any ink still running
    // from the previous pass. Observe milestones instead of polling on scroll.
    const captions = document.querySelectorAll<HTMLElement>('[data-sketch-caption]');
    const syncPenRows = (group: Element) => {
      group.querySelectorAll<HTMLElement>('[data-appear]').forEach(row => {
        if (reduceEntrances()) return;
        if (aheadOfPen(row)) {
          showImmediately(row);
          row.dataset.entry = 'waiting';
        } else if (row.dataset.entry === 'waiting') {
          entrances.observe(row);
        }
      });
    };
    const penObserver = new MutationObserver(records => {
      const groups = new Set<Element>();
      for (const { target, attributeName } of records) {
        if (attributeName === 'data-sketch') groups.add(target as Element);
        if (target === signature) followingSections.forEach(section => groups.add(section));
      }
      groups.forEach(syncPenRows);
    });
    const updateEntranceBounds = () => {
      if (reduceEntrances()) return;
      const next = entranceBounds();
      if (next.rootMargin === entranceOptions.rootMargin) return;
      entrances.disconnect();
      entranceOptions = next;
      entrances = new IntersectionObserver(handleEntrances, entranceOptions);
      items.forEach(element => {
        if (element.dataset.entry === 'waiting' && !aheadOfPen(element)) entrances.observe(element);
      });
    };
    // Let native hash links own the URL and scroll destination. Smoothness is
    // scoped to their click, never to history restoration or initial page load.
    let anchorDestination: string | undefined;
    let anchorScrollTimeout: number | undefined;
    const clearAnchorScroll = () => {
      window.clearTimeout(anchorScrollTimeout);
      anchorScrollTimeout = undefined;
      anchorDestination = undefined;
      delete document.documentElement.dataset.anchorNavigation;
    };
    const restoreHistoryScroll = () => { if (window.location.href !== anchorDestination) clearAnchorScroll(); };
    const beginAnchorScroll = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || reduceEntrances()) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
      try {
        const destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin || destination.pathname !== window.location.pathname
          || destination.search !== window.location.search || !destination.hash
          || !document.getElementById(decodeURIComponent(destination.hash.slice(1)))) return;
        clearAnchorScroll();
        // These jumps cross several sections. An instant native anchor lets
        // Back restore the exhibit even if the visitor returns immediately.
        if (link.dataset.exhibitCase === 'true') return;
        anchorDestination = destination.href;
        document.documentElement.dataset.anchorNavigation = 'true';
        // A link already at its destination may never produce scrollend.
        anchorScrollTimeout = window.setTimeout(clearAnchorScroll, 1200);
      } catch { /* Invalid fragments keep their normal browser behavior. */ }
    };
    document.addEventListener('click', beginAnchorScroll, true);
    window.addEventListener('scrollend', clearAnchorScroll);
    window.addEventListener('pagehide', clearAnchorScroll);
    window.addEventListener('popstate', restoreHistoryScroll);
    motion.addEventListener('change', clearAnchorScroll);
    // Keyboard focus and a first click always win over decorative motion.
    const revealInteraction = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      resolveHero();
      items.forEach(element => { if (element.contains(target)) showImmediately(element); });
    };
    const restoreVisible = () => {
      items.forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0 && !aheadOfPen(element)) showImmediately(element);
      });
    };
    const restorePage = (event: PageTransitionEvent) => { clearAnchorScroll(); if (event.persisted) { resolveHero(); restoreVisible(); } };
    document.addEventListener('focusin', revealInteraction);
    document.addEventListener('pointerdown', revealInteraction, { passive: true });
    window.addEventListener('pageshow', restorePage);

    const paths = Array.from(document.querySelectorAll<HTMLOListElement>('[data-scroll-path]')).map(element => ({
      element,
      steps: Array.from(element.children) as HTMLLIElement[],
    }));
    const scopeList = document.querySelector<HTMLElement>('[data-scope-steps]');
    const scopeSteps = Array.from(scopeList?.children ?? []);
    let activeScopeStep = scopeSteps[0];
    const focusHorizontal = window.matchMedia('(min-width: 601px)');
    const backgroundHorizontal = window.matchMedia('(min-width: 801px)');
    let pathFrame = 0;
    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    const measurePaths = () => {
      pathFrame = 0;
      if (document.hidden) return;
      const headerBottom = siteHeader?.getBoundingClientRect().bottom ?? 0;
      const start = window.innerHeight * .76;
      const end = Math.max(headerBottom + 48, window.innerHeight * .38);
      const readingLine = Math.max(headerBottom + 48, window.innerHeight * .55);
      // Read every bound before painting. Only decorative color changes;
      // native scrolling, content and document geometry remain untouched.
      const readings = paths.map(({ element, steps }) => {
        // JourneyThread owns mobile Background while the scroll pen is active.
        if (element.hasAttribute('data-follows-pen')) return null;
        const first = steps[0]?.getBoundingClientRect();
        const last = steps[steps.length - 1]?.getBoundingClientRect();
        if (!first || !last) return 0;
        const horizontal = (element.dataset.scrollPath === 'focus' ? focusHorizontal : backgroundHorizontal).matches;
        if (horizontal) return clamp((start - first.top) / Math.max(1, start - end));
        return clamp((readingLine - first.top - 11.5) / Math.max(1, last.top - first.top));
      });
      // Keep each title active until the next row reaches the reading line.
      const nextScopeIndex = scopeSteps.findIndex(step => step.getBoundingClientRect().top > readingLine);
      const scopeIndex = nextScopeIndex < 0 ? scopeSteps.length - 1 : Math.max(0, nextScopeIndex - 1);
      const scopeStep = scopeSteps[scopeIndex];
      // The animated text mask itself can shrink the intersection to zero.
      // Use the stable layout bounds after the row has left the entrance observer.
      const leaving = Array.from(wireframes.keys()).filter(element => {
        const bounds = element.getBoundingClientRect();
        return bounds.bottom <= headerBottom || bounds.top >= window.innerHeight
          || element.closest('.experience-list > [data-covered="true"]');
      });
      leaving.forEach(showImmediately);
      paths.forEach(({ element, steps }, pathIndex) => {
        const progress = readings[pathIndex];
        if (progress === null) return;
        const continuesPastLast = element.dataset.scrollPath === 'background' && backgroundHorizontal.matches;
        const segments = continuesPastLast ? steps.length : steps.length - 1;
        const position = progress * segments;
        element.style.setProperty('--path-progress', progress.toFixed(4));
        steps.forEach((step, index) => {
          step.style.setProperty('--step-progress', clamp(position - index).toFixed(4));
          step.dataset.pathReached = String(progress > 0 && position >= index);
        });
      });
      if (scopeStep && scopeStep !== activeScopeStep) {
        activeScopeStep?.removeAttribute('data-scope-active');
        scopeStep.setAttribute('data-scope-active', 'true');
        activeScopeStep = scopeStep;
      }
    };
    const schedulePaths = () => { if (!pathFrame) pathFrame = requestAnimationFrame(measurePaths); };
    const pathResize = new ResizeObserver(schedulePaths);
    paths.forEach(({ element }) => pathResize.observe(element));
    if (scopeList) pathResize.observe(scopeList);
    // A reveal can translate a path without resizing it; settle its reading
    // after that transition as well as after native scroll/resize events.
    document.addEventListener('transitionend', schedulePaths);

    const resets: Array<() => void> = [];
    const disposePointers: Array<() => void> = [];
    document.querySelectorAll<HTMLElement>('.portrait-art').forEach(el => {
      let frame = 0;
      let rect: DOMRect | undefined;
      let x = 0;
      let y = 0;
      const reset = () => {
        if (!frame && !rect && !el.dataset.pointerActive) return;
        cancelAnimationFrame(frame);
        frame = 0;
        rect = undefined;
        delete el.dataset.pointerActive;
        ['--pointer-rx', '--pointer-ry'].forEach(name => el.style.removeProperty(name));
      };
      const paint = () => {
        frame = 0;
        if (!rect || motion.matches || !finePointer.matches || document.hidden) return;
        el.style.setProperty('--pointer-rx', `${((.5 - y / rect.height) * 3).toFixed(2)}deg`);
        el.style.setProperty('--pointer-ry', `${((x / rect.width - .5) * 3).toFixed(2)}deg`);
        el.dataset.pointerActive = 'true';
      };
      const enter = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse' || motion.matches || !finePointer.matches) return;
        rect = el.getBoundingClientRect();
      };
      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse' || motion.matches || !finePointer.matches) return;
        rect ??= el.getBoundingClientRect();
        x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
        y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
        if (!frame) frame = requestAnimationFrame(paint);
      };
      el.addEventListener('pointerenter', enter, { passive: true });
      el.addEventListener('pointermove', move, { passive: true });
      el.addEventListener('pointerleave', reset);
      resets.push(reset);
      disposePointers.push(() => {
        reset();
        el.removeEventListener('pointerenter', enter);
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', reset);
      });
    });
    const preferencesChanged = () => {
      resets.forEach(reset => reset());
      schedulePaths();
    };
    const motionChanged = () => {
      preferencesChanged();
      if (reduceEntrances()) {
        entrances.disconnect();
        resolveHero();
        items.forEach(showImmediately);
      } else {
        captions.forEach(syncPenRows);
        followingSections.forEach(syncPenRows);
      }
    };
    const visibilityChanged = () => {
      if (document.hidden) {
        clearAnchorScroll();
        resets.forEach(reset => reset());
        resolveHero();
        animations.forEach((_, element) => showImmediately(element));
        wireframes.forEach((_, element) => showImmediately(element));
      } else {
        items.forEach(element => {
          const rect = element.getBoundingClientRect();
          if (rect.top < window.innerHeight - entranceOptions.bottom && rect.bottom > (siteHeader?.getBoundingClientRect().bottom ?? 0)) enter(element);
        });
        schedulePaths();
      }
    };
    motion.addEventListener('change', motionChanged);
    forcedColors.addEventListener('change', motionChanged);
    finePointer.addEventListener('change', preferencesChanged);
    document.addEventListener('visibilitychange', visibilityChanged);
    // Cached pointer bounds must be measured again after native scrolling or reflow.
    window.addEventListener('resize', preferencesChanged);
    window.addEventListener('resize', updateEntranceBounds);
    window.addEventListener('scroll', preferencesChanged, { passive: true });
    const settleOnScroll = () => { if (window.scrollY > 12) resolveHero(); };
    window.addEventListener('scroll', settleOnScroll, { passive: true });
    window.addEventListener('resize', settleOnResize);
    function settleOnResize() {
      resolveHero();
      wireframes.forEach((_, element) => showImmediately(element));
    }
    const revealHero = (brief = false) => {
      if (!opening || document.hidden || window.scrollY > 12 || reduceEntrances()) return;
      resolveHero();
      clearHero = drawWireframeHero(opening, heroRows, resolveHero, brief);
    };
    const replayHero = () => revealHero();
    document.addEventListener(homepageReplayDocked, replayHero);
    const stopOpening = playHomepageOpening((docked, brief) => {
      const fragment = window.location.hash;
      const restored = navigationType() === 'back_forward' || window.scrollY > 12
        || Boolean(fragment && fragment !== '#main');
      const linkedChapter = fragment
        ? document.getElementById(fragment.slice(1))?.closest('section, footer')
        : null;
      items.forEach(el => {
        const bounds = el.getBoundingClientRect();
        const alreadyPassed = bounds.height > 0 && bounds.bottom <= 0;
        const visibleOnArrival = restored && !aheadOfPen(el) && !el.parentElement?.hasAttribute('data-sketch-caption')
          && (bounds.top < window.innerHeight || linkedChapter?.contains(el));
        el.dataset.entry = reduceEntrances() || (nativeScroll && el.dataset.appear === 'flow')
          || alreadyPassed || visibleOnArrival ? 'shown' : 'waiting';
        if (el.dataset.entry === 'waiting' && !aheadOfPen(el)) entrances.observe(el);
      });
      captions.forEach(group => penObserver.observe(group, {
        attributeFilter: group === signature ? ['data-sketch', 'data-drawn'] : ['data-sketch'],
      }));
      document.documentElement.dataset.pageMotion = 'ready';
      if (docked && !restored) revealHero(brief);
      schedulePaths();
    });
    return () => {
      disposed = true;
      stopRetry?.();
      stopOpening?.();
      penObserver.disconnect();
      observer.disconnect();
      entrances.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
      resolveHero();
      wireframes.forEach(remove => remove());
      wireframes.clear();
      clearAnchorScroll();
      document.removeEventListener('click', beginAnchorScroll, true);
      window.removeEventListener('scrollend', clearAnchorScroll);
      window.removeEventListener('pagehide', clearAnchorScroll);
      window.removeEventListener('popstate', restoreHistoryScroll);
      motion.removeEventListener('change', clearAnchorScroll);
      document.removeEventListener('focusin', revealInteraction);
      document.removeEventListener('pointerdown', revealInteraction);
      window.removeEventListener('pageshow', restorePage);
      cancelAnimationFrame(pathFrame);
      pathResize.disconnect();
      document.removeEventListener('transitionend', schedulePaths);
      paths.forEach(({ element, steps }) => {
        element.style.removeProperty('--path-progress');
        steps.forEach(step => {
          step.style.removeProperty('--step-progress');
          delete step.dataset.pathReached;
        });
      });
      activeScopeStep?.removeAttribute('data-scope-active');
      scopeSteps[0]?.setAttribute('data-scope-active', 'true');
      disposePointers.forEach(dispose => dispose());
      motion.removeEventListener('change', motionChanged);
      forcedColors.removeEventListener('change', motionChanged);
      finePointer.removeEventListener('change', preferencesChanged);
      document.removeEventListener('visibilitychange', visibilityChanged);
      document.removeEventListener(homepageReplayDocked, replayHero);
      window.removeEventListener('resize', preferencesChanged);
      window.removeEventListener('resize', updateEntranceBounds);
      window.removeEventListener('scroll', preferencesChanged);
      window.removeEventListener('scroll', settleOnScroll);
      window.removeEventListener('resize', settleOnResize);
      items.forEach(el => { delete el.dataset.entry; });
      sections.forEach(el => { delete el.dataset.inView; });
      delete document.documentElement.dataset.pageMotion;
    };
  }, []);
  return null;
}

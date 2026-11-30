'use client';

import { useEffect, useRef } from 'react';
import { playHomepageOpening } from '@/lib/homepageOpening';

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

/** Progressive polish for the homepage, with native anchors and scroll timelines. */
export function PageMotion() {
  const paintedOpeningRef = useRef<Set<Element> | null>(null);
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
    const draftNavigation = siteHeader?.querySelector<HTMLElement>('nav');
    // Opt-in markers survive CSS-module renames and component redesigns.
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-appear]'));
    if (draftNavigation) items.unshift(draftNavigation);
    const opening = document.querySelector('[data-angle-scene="opening"]');
    // Keep the static paint decision across a development-mode effect restart.
    const paintedOpening = paintedOpeningRef.current ??= new Set(
      Array.from(opening?.querySelectorAll('[data-draft]') ?? []).filter(el => getComputedStyle(el).opacity === '1'),
    );
    const draftOrigin = siteHeader?.querySelector('.wordmark [data-draft-origin]');
    let logoReadyAt = 0;
    const draftSource = document.querySelector('[data-draft-source]');
    const draftCanvas = draftSource?.parentElement;
    const activeDrafts = new Map<HTMLElement, HTMLElement>();
    const navigationCursorInset = 10;
    let activeDraftPointer: HTMLElement | undefined;
    let disposed = false;
    const reduceEntrances = () => motion.matches || forcedColors.matches || document.documentElement.dataset.motion === 'reduced';
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.setAttribute('data-in-view', String(entry.isIntersecting)));
    }, { threshold: .08 });
    sections.forEach(el => observer.observe(el));

    const showImmediately = (element: HTMLElement) => {
      element.dataset.entry = 'shown';
      animations.get(element)?.cancel();
      animations.delete(element);
      const mark = activeDrafts.get(element);
      if (mark === activeDraftPointer) activeDraftPointer = undefined;
      mark?.remove();
      activeDrafts.delete(element);
      entrances.unobserve(element);
    };
    const enter = (element: HTMLElement, viewportDelay = 0) => {
      if (disposed || document.hidden || element.dataset.entry !== 'waiting') return;
      entrances.unobserve(element);
      if (reduceEntrances() || typeof element.animate !== 'function' || element.contains(document.activeElement)) {
        showImmediately(element); return;
      }
      const group = element.parentElement?.hasAttribute('data-appear-group') ? element.parentElement : null;
      const siblings = group ? Array.from(group.children).filter(child => child.hasAttribute('data-appear')) : [];
      const explicitDelay = Number(element.dataset.appearDelay);
      const entryDelay = Number.isFinite(explicitDelay) ? Math.max(0, Math.min(420, explicitDelay))
        : Math.max(0, Math.min(3, siblings.indexOf(element))) * 90;
      // A link or control must not move underneath a first click/focus.
      const fadeOnly = element.dataset.appear === 'fade' || element.matches('a, button, input, select, textarea, summary')
        || !!element.querySelector('a, button, input, select, textarea, summary');
      const side = narrow.matches ? 12 : 36;
      const rise = narrow.matches ? 18 : 28;
      const angle = narrow.matches ? .8 : 1.6;
      const style = element.dataset.appear;
      const navigationDraft = element === draftNavigation;
      const drafting = navigationDraft || element.hasAttribute('data-draft');
      const handoffDelay = style === 'title' && opening?.contains(element)
        && draftNavigation && activeDrafts.has(draftNavigation) ? 440 : 0;
      const delay = drafting
        ? Math.max(entryDelay, viewportDelay, handoffDelay) + Math.max(0, Math.ceil(logoReadyAt - performance.now()))
        : entryDelay;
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
      const pose = fadeOnly ? {} : poses[style ?? ''] ?? { translate: `0 ${rise}px` };
      const finishPose: Keyframe = { opacity: 1, translate: '0 0', rotate: '0deg', scale: 1 };
      if (style === 'title' || style === 'heading') finishPose.clipPath = 'inset(-.2em -.25em -.2em -.2em)';
      // Keep the hero portrait visible while its frame settles into place.
      const startOpacity = style === 'portrait' ? 1 : 0;
      const mask = (right: string) => fadeOnly ? {} : { clipPath: `inset(-.2em ${right} -.2em -.2em)` };
      // The navbar uses the drafting frame while its links remain fully visible.
      const keyframes: Keyframe[] = navigationDraft ? [] : drafting ? [
        { opacity: 0, ...mask('100%') },
        { opacity: 0, ...mask('100%'), offset: .18 },
        { opacity: 1, ...mask('78%'), offset: .28 },
        { opacity: 1, ...mask('-.25em'), offset: .57 },
        { opacity: 1, ...mask('-.25em') },
      ] : fadeOnly ? [{ opacity: startOpacity }, { opacity: 1 }]
        : [{ opacity: startOpacity, ...pose }, finishPose];
      element.dataset.entry = 'entering';
      const duration = navigationDraft ? 920 : drafting ? 1700 : style === 'copy' || fadeOnly ? 580 : 850;
      const easing = drafting ? 'linear' : style === 'heading' ? 'cubic-bezier(.35,.1,.35,1)' : 'cubic-bezier(.22,1,.36,1)';
      if (drafting && draftOrigin && draftCanvas && draftSource?.firstElementChild instanceof HTMLElement) {
        const mark = draftSource.firstElementChild.cloneNode(true) as HTMLElement;
        mark.setAttribute('aria-hidden', 'true');
        if (navigationDraft) {
          mark.dataset.draftTarget = 'navigation';
          mark.style.setProperty('--draft-cursor-inset', `${navigationCursorInset}px`);
        }
        mark.style.setProperty('--draft-delay', `${delay}ms`);
        mark.style.setProperty('--draft-duration', `${duration}ms`);
        draftCanvas.appendChild(mark);
        activeDrafts.set(element, mark);
        schedulePaths();
      }
      const animation = element.animate(keyframes, { duration, delay, easing, fill: 'backwards' });
      animations.set(element, animation);
      animation.onfinish = () => { if (!disposed) { showImmediately(element); schedulePaths(); } };
    };
    const handleEntrances: IntersectionObserverCallback = entries => {
      let draftIndex = 0;
      entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach(({ target }) => {
          const delay = target.hasAttribute('data-draft') ? Math.min(draftIndex++, 8) * 85 : 0;
          enter(target as HTMLElement, delay);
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
    const updateEntranceBounds = () => {
      if (reduceEntrances()) return;
      const next = entranceBounds();
      if (next.rootMargin === entranceOptions.rootMargin) return;
      entrances.disconnect();
      entranceOptions = next;
      entrances = new IntersectionObserver(handleEntrances, entranceOptions);
      items.forEach(element => {
        if (element.dataset.entry === 'waiting') entrances.observe(element);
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
      items.forEach(element => { if (element.contains(target)) showImmediately(element); });
    };
    const restoreVisible = () => {
      items.forEach(element => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) showImmediately(element);
      });
    };
    const restorePage = (event: PageTransitionEvent) => { clearAnchorScroll(); if (event.persisted) restoreVisible(); };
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
    const finishDraftPointer = (event: AnimationEvent) => {
      const cursor = event.target;
      if (!(cursor instanceof HTMLElement) || !cursor.hasAttribute('data-draft-cursor') || !activeDraftPointer?.contains(cursor)) return;
      activeDraftPointer.dataset.draftPointer = 'done';
      activeDraftPointer = undefined;
      schedulePaths();
    };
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
      const canvasBounds = activeDrafts.size ? draftCanvas?.getBoundingClientRect() : undefined;
      const draftBounds = canvasBounds ? Array.from(activeDrafts, ([element, mark]) => ({ element, mark, bounds: element.getBoundingClientRect() })) : [];
      const originBounds = draftBounds.length ? draftOrigin?.getBoundingClientRect() : undefined;
      if (canvasBounds) {
        const viewportWidth = document.documentElement.clientWidth;
        const viewportHeight = window.innerHeight;
        draftBounds.forEach(({ element, mark, bounds }) => {
          const navigationDraft = element === draftNavigation;
          const topBoundary = navigationDraft ? 0 : headerBottom;
          if ((navigationDraft && window.scrollY > 12)
            || bounds.bottom <= topBoundary || bounds.top >= viewportHeight || bounds.right <= 0 || bounds.left >= viewportWidth
            || element.closest('.experience-list > [data-covered="true"]')) {
            showImmediately(element);
            return;
          }
          const horizontalPadding = navigationDraft ? 6 : 0;
          const verticalPadding = navigationDraft ? 2 : 0;
          const cursorInset = navigationDraft ? navigationCursorInset : 0;
          const left = Math.max(0, bounds.left - 6 - horizontalPadding);
          const top = Math.max(topBoundary, bounds.top - 6 - verticalPadding);
          if (originBounds) {
            // Start the pointer tip on the lower-left stroke of the G.
            mark.style.setProperty('--draft-from-x', `${originBounds.left + originBounds.width * .61 - left - 6 + cursorInset}px`);
            mark.style.setProperty('--draft-from-y', `${originBounds.top + originBounds.height * .82 - top - 6}px`);
          }
          mark.style.left = `${left - canvasBounds.left}px`;
          mark.style.top = `${top - canvasBounds.top}px`;
          mark.style.width = `${Math.min(viewportWidth, bounds.right + 22 - cursorInset + horizontalPadding) - left}px`;
          mark.style.height = `${Math.min(viewportHeight, bounds.bottom + 24 + verticalPadding) - top}px`;
          mark.style.visibility = 'visible';
        });
        if (!activeDraftPointer && originBounds) {
          for (const { element, mark } of draftBounds) {
            const animation = animations.get(element);
            if (!animation || mark.dataset.draftPointer || typeof animation.currentTime !== 'number') continue;
            const elapsed = animation.currentTime - (animation.effect?.getTiming().delay ?? 0);
            // Pass over frames that are already drawing so the cursor can still start at DG.
            if (elapsed > 230) continue;
            mark.style.setProperty('--draft-pointer-delay', `${Math.max(0, -elapsed)}ms`);
            mark.dataset.draftPointer = 'active';
            activeDraftPointer = mark;
            break;
          }
        }
      }
      paths.forEach(({ element, steps }, pathIndex) => {
        const progress = readings[pathIndex];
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
    draftCanvas?.addEventListener('animationend', finishDraftPointer);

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
        items.forEach(showImmediately);
      }
    };
    const visibilityChanged = () => {
      if (document.hidden) {
        clearAnchorScroll();
        resets.forEach(reset => reset());
        animations.forEach((_, element) => showImmediately(element));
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
    const stopOpening = playHomepageOpening(() => {
      const accents = Array.from(draftOrigin?.querySelectorAll('[data-mark-accent]') ?? []);
      const logoAnimations = accents.flatMap(accent => accent.getAnimations?.() ?? []);
      const assemblyRemaining = Math.max(0, ...logoAnimations.map(animation => {
        const end = animation.effect?.getComputedTiming().endTime;
        const elapsed = animation.currentTime ?? 0;
        return typeof end === 'number' && typeof elapsed === 'number' ? end - elapsed : 0;
      }));
      // Leave the joined mark visible for a beat before the first draft leaves it.
      logoReadyAt = assemblyRemaining > 0 ? performance.now() + assemblyRemaining + 60 : 0;
      items.forEach(el => {
        if (el === draftNavigation) return;
        // Already-passed content stays visible on deep links and history returns.
        const bounds = el.getBoundingClientRect();
        const alreadyPassed = bounds.height > 0 && bounds.bottom <= 0;
        const alreadyPainted = paintedOpening.has(el) && bounds.top < window.innerHeight;
        el.dataset.entry = reduceEntrances() || (nativeScroll && el.dataset.appear === 'flow') || alreadyPassed || alreadyPainted ? 'shown' : 'waiting';
        if (el.dataset.entry === 'waiting') entrances.observe(el);
      });
      // Enable scroll and drafting effects once the dot has joined the line.
      document.documentElement.dataset.pageMotion = 'ready';
      if (draftNavigation && draftOrigin && draftSource && window.scrollY <= 12
        && (!window.location.hash || window.location.hash === '#main')) {
        draftNavigation.dataset.entry = 'waiting';
        enter(draftNavigation);
      }
      schedulePaths();
    });
    return () => {
      disposed = true;
      stopOpening?.();
      observer.disconnect();
      entrances.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
      activeDrafts.forEach(mark => mark.remove());
      activeDrafts.clear();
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
      draftCanvas?.removeEventListener('animationend', finishDraftPointer);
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
      window.removeEventListener('resize', preferencesChanged);
      window.removeEventListener('resize', updateEntranceBounds);
      window.removeEventListener('scroll', preferencesChanged);
      items.forEach(el => { delete el.dataset.entry; });
      sections.forEach(el => { delete el.dataset.inView; });
      delete document.documentElement.dataset.pageMotion;
    };
  }, []);
  return null;
}

'use client';

import { useEffect } from 'react';

const pace = .8;
const decayMs = 135;

// Make this decision once per gesture. A link, its label and the space
// around it must all scroll at the same speed.
function usesNativeGesture(event: TouchEvent) {
  const root = document.documentElement;
  if (root.dataset.motion === 'reduced'
    || (window.visualViewport?.scale ?? 1) !== 1 || window.getSelection()?.isCollapsed === false) return true;

  for (const element of event.composedPath()) {
    if (element === document.body) break;
    if (!(element instanceof HTMLElement)) continue;
    if (element.isContentEditable || element.matches('textarea, select, input:not([type=radio],[type=checkbox]), video')) return true;
    const style = getComputedStyle(element);
    if (style.touchAction === 'none' || (element.scrollHeight > element.clientHeight
      && /^(auto|scroll)$/.test(style.overflowY))) return true;
  }
  return false;
}

function installPacing() {
  const abort = new AbortController();
  const passive = { passive: true, signal: abort.signal };
  let drag: { x: number; y: number; time: number; velocity: number; top: number; limit?: number } | undefined;
  let frame = 0;
  function stop() {
    drag = undefined;
    cancelAnimationFrame(frame);
    frame = 0;
  }

  window.addEventListener('touchstart', event => {
    stop();
    if (event.touches.length !== 1) return;
    const { clientX: x, clientY: y } = event.touches[0];
    drag = { x, y, time: event.timeStamp, top: window.scrollY, velocity: 0 };
  }, passive);

  window.addEventListener('touchmove', event => {
    if (!drag) return;
    if (!event.cancelable || event.defaultPrevented || event.touches.length !== 1) return stop();
    const touch = event.touches[0];
    const dy = drag.y - touch.clientY;
    if (drag.limit === undefined) {
      // Leave sideways swipes, pull-to-refresh and edge bounce to the browser.
      const root = document.documentElement;
      if (Math.abs(dy) <= Math.abs(touch.clientX - drag.x) || usesNativeGesture(event)) return stop();
      drag.top = window.scrollY;
      drag.limit = root.scrollHeight - root.clientHeight;
      if (dy < 0 ? drag.top <= 0 : drag.top >= drag.limit) return stop();
    }
    event.preventDefault();
    const elapsed = Math.max(1, event.timeStamp - drag.time);
    const delta = dy * pace;
    // Filter noisy samples at the same rate on 60 Hz and 120 Hz screens.
    const prior = drag.velocity * delta > 0 ? Math.exp(-elapsed / 40) : 0;
    drag.velocity = prior * drag.velocity + (1 - prior) * delta / elapsed;
    drag.y = touch.clientY;
    drag.time = event.timeStamp;
    drag.top = Math.max(0, Math.min(drag.limit, drag.top + delta));
    window.scrollTo({ top: drag.top, behavior: 'instant' });
  }, { passive: false, signal: abort.signal });

  window.addEventListener('touchend', event => {
    const release = drag;
    drag = undefined;
    if (release?.limit === undefined || event.touches.length || event.timeStamp - release.time > 70) return;
    // A careful drag ends under the finger. Only a flick coasts, and it
    // cannot add more than half a screen after release.
    const speed = Math.max(0, Math.abs(release.velocity) - .4);
    const room = release.velocity < 0 ? release.top : release.limit - release.top;
    const distance = Math.sign(release.velocity) * Math.min(room, window.innerHeight / 2, speed * decayMs);
    if (Math.abs(distance) < 2) return;
    const start = performance.now();
    const coast = (now: number) => {
      const remaining = Math.exp(-Math.max(0, now - start) / decayMs);
      window.scrollTo({ top: release.top + distance * (1 - remaining), behavior: 'instant' });
      if (Math.abs(distance) * remaining > 1) frame = requestAnimationFrame(coast);
    };
    frame = requestAnimationFrame(coast);
  }, passive);

  for (const event of ['touchcancel', 'wheel', 'keydown', 'hashchange', 'pagehide', 'blur', 'popstate']) {
    window.addEventListener(event, stop, passive);
  }
  document.addEventListener('visibilitychange', stop, passive);
  return () => {
    stop();
    abort.abort();
  };
}

export function PhoneScroll() {
  useEffect(() => {
    const phones = matchMedia(
      '(pointer: coarse) and (max-width: 960px) and (prefers-reduced-motion: no-preference) and (forced-colors: none)',
    );
    let remove: (() => void) | undefined;
    const sync = () => {
      remove?.();
      remove = phones.matches ? installPacing() : undefined;
    };
    sync();
    phones.addEventListener('change', sync);
    return () => {
      phones.removeEventListener('change', sync);
      remove?.();
    };
  }, []);
  return null;
}

'use client';

import { useEffect } from 'react';

const swipeScale = .4;
const edgeSpace = 24;

function keepsNativeTouch(event: TouchEvent) {
  for (const target of event.composedPath()) {
    if (target === document.body) break;
    if (!(target instanceof Element)) continue;
    if (target.matches('a, button, input, select, textarea, summary, [contenteditable], canvas, video, audio')) return true;

    // Scene, drawing, and other gesture surfaces already declare their own handling.
    const style = getComputedStyle(target);
    if (style.touchAction && style.touchAction !== 'auto') return true;
    if (target.scrollHeight > target.clientHeight && /^(auto|scroll)$/.test(style.overflowY)) return true;
    if (target.scrollWidth > target.clientWidth && /^(auto|scroll)$/.test(style.overflowX)) return true;
  }
  return false;
}

export function MobileReadingScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const touchScreen = window.matchMedia('(hover: none) and (pointer: coarse)');
    const nativeMotion = window.matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)');
    let gesture: { id: number; x: number; y: number; target: number; reading: boolean } | undefined;
    let frame = 0;

    const enabled = () => touchScreen.matches && !nativeMotion.matches && root.dataset.motion !== 'reduced';
    const nativeGesture = () => !!root.dataset.anchorNavigation
      || Math.abs((window.visualViewport?.scale ?? 1) - 1) > .01
      || window.getSelection()?.isCollapsed === false;

    const paintScroll = () => {
      frame = 0;
      if (!gesture) return;
      gesture.target = Math.max(0, Math.min(root.scrollHeight - root.clientHeight, gesture.target));
      window.scrollTo({ top: gesture.target, behavior: 'instant' });
    };

    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      gesture = undefined;
    }

    function move(event: TouchEvent) {
      if (!gesture) return;
      const touch = event.touches[0];
      if (!event.cancelable || event.defaultPrevented || event.touches.length !== 1
        || touch.identifier !== gesture.id || !enabled() || nativeGesture()) {
        clear();
        return;
      }

      const distance = gesture.y - touch.clientY;
      if (!gesture.reading) {
        const sideways = Math.abs(touch.clientX - gesture.x);
        if (sideways >= Math.abs(distance) && sideways > 0) {
          clear();
          return;
        }
        if (Math.abs(distance) < 2) return;
        gesture.reading = true;
        gesture.target = window.scrollY;
      }

      event.preventDefault();
      gesture.y = touch.clientY;
      gesture.target += distance * swipeScale;
      // Keep fractional distance between events and paint at most once per frame.
      if (!frame) frame = requestAnimationFrame(paintScroll);
    }

    const start = (event: TouchEvent) => {
      clear();
      if (!enabled() || nativeGesture() || event.defaultPrevented || event.touches.length !== 1) return;
      const touch = event.touches[0];
      // Keep OS edge navigation and native interactive areas available.
      if (touch.clientX < edgeSpace || touch.clientX > root.clientWidth - edgeSpace || keepsNativeTouch(event)) return;

      gesture = { id: touch.identifier, x: touch.clientX, y: touch.clientY, target: 0, reading: false };
    };

    const finish = () => {
      if (frame && enabled() && !nativeGesture()) {
        cancelAnimationFrame(frame);
        paintScroll();
      }
      clear();
    };

    const update = () => {
      clear();
      if (enabled()) {
        window.addEventListener('touchstart', start, { passive: true });
        // Register before the gesture so the first move can be canceled.
        window.addEventListener('touchmove', move, { passive: false });
      } else {
        window.removeEventListener('touchstart', start);
        window.removeEventListener('touchmove', move);
      }
    };

    update();
    touchScreen.addEventListener('change', update);
    nativeMotion.addEventListener('change', update);
    window.addEventListener('touchend', finish, { passive: true });
    window.addEventListener('touchcancel', clear, { passive: true });
    window.addEventListener('pagehide', clear);
    document.addEventListener('visibilitychange', clear);
    return () => {
      clear();
      touchScreen.removeEventListener('change', update);
      nativeMotion.removeEventListener('change', update);
      window.removeEventListener('touchstart', start);
      window.removeEventListener('touchmove', move);
      window.removeEventListener('touchend', finish);
      window.removeEventListener('touchcancel', clear);
      window.removeEventListener('pagehide', clear);
      document.removeEventListener('visibilitychange', clear);
    };
  }, []);

  return null;
}

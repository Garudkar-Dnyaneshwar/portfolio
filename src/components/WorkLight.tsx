'use client';

import { useEffect } from 'react';
import styles from './WorkLight.module.css';

/** Decorative light on the two existing work illustrations; no input capture. */
export function WorkLight() {
  useEffect(() => {
    const surfaces = Array.from(document.querySelectorAll<HTMLElement>('[data-work-light]'));
    const preference = matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
    const cleanups = surfaces.map(surface => {
      let frame = 0;
      let x = 0;
      let y = 0;
      surface.classList.add(styles.surface);
      const reset = () => {
        cancelAnimationFrame(frame); frame = 0;
        delete surface.dataset.light;
      };
      const move = (event: PointerEvent) => {
        if (!preference.matches || document.hidden || event.pointerType !== 'mouse') return;
        x = event.clientX; y = event.clientY;
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const rect = surface.getBoundingClientRect();
          surface.style.setProperty('--light-x', `${x - rect.left}px`);
          surface.style.setProperty('--light-y', `${y - rect.top}px`);
          surface.dataset.light = 'true';
        });
      };
      surface.addEventListener('pointermove', move, { passive: true });
      surface.addEventListener('pointerleave', reset);
      preference.addEventListener('change', reset);
      window.addEventListener('blur', reset);
      window.addEventListener('scroll', reset, { passive: true });
      document.addEventListener('visibilitychange', reset);
      return () => {
        reset(); surface.classList.remove(styles.surface);
        surface.style.removeProperty('--light-x'); surface.style.removeProperty('--light-y');
        surface.removeEventListener('pointermove', move);
        surface.removeEventListener('pointerleave', reset);
        preference.removeEventListener('change', reset);
        window.removeEventListener('blur', reset);
        window.removeEventListener('scroll', reset);
        document.removeEventListener('visibilitychange', reset);
      };
    });
    return () => cleanups.forEach(cleanup => cleanup());
  }, []);
  return null;
}

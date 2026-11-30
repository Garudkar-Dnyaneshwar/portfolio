'use client';

import { useEffect, useRef } from 'react';
import { pulseForTouch } from '@/lib/haptics';
import {
  rippleSpringDamping, rippleSpringStiffness, sampleRippleWave, sampleTapRipple, tapRippleDuration,
} from '@/lib/rippleWave';
import styles from './ParticleSignature.module.css';

type Point = { homeX: number; homeY: number; x: number; y: number; vx: number; vy: number; color: string };

/** Shared name artwork. Native text remains the layout and accessibility source. */
export function ParticleSignature({ name, variant = 'footer', id }: { name: string; variant?: 'footer' | 'hero'; id?: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!root || !canvas || !context) return;

    const hero = variant === 'hero';
    const padding = hero ? 12 : 0;
    let radius = 1.05;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const contrast = window.matchMedia('(forced-colors: active)');
    const motionDisabled = () => motion.matches || contrast.matches;
    let ambientStrength = hero ? 7 : 11;
    let disposed = false;
    let visible = false;
    let frame = 0;
    let lastTime = 0;
    let width = 0;
    let height = 0;
    let points: Point[] = [];
    let inkBounds = { left: 0, right: 0, top: 0, bottom: 0 };
    let pointer: { x: number; y: number } | null = null;
    let touchStart: { x: number; y: number; id: number } | null = null;
    let ripple: { x: number; y: number; start: number; ambient?: boolean; speed?: number; strength?: number } | null = null;
    let dropTimer: ReturnType<typeof setTimeout> | undefined;
    const clearDrop = () => { clearTimeout(dropTimer); dropTimer = undefined; };
    const scheduleDrop = () => {
      if (disposed || !visible || document.hidden || motionDisabled()
        || pointer || touchStart || ripple || !points.length || root.dataset.ready !== 'true' || dropTimer) return;
      dropTimer = setTimeout(() => {
        dropTimer = undefined;
        if (disposed || !visible || document.hidden || motionDisabled() || pointer || touchStart) return;
        let x = inkBounds.left + Math.random() * (inkBounds.right - inkBounds.left);
        let y = inkBounds.top + Math.random() * (inkBounds.bottom - inkBounds.top);
        if (Math.random() < .4) {
          // Occasionally drop near any canvas edge, including the empty margins.
          const edge = Math.floor(Math.random() * 4);
          const inset = 2 + Math.random() * Math.min(12, width * .025, height * .08);
          x = Math.random() * width;
          y = Math.random() * height;
          if (edge === 0) x = inset;
          else if (edge === 1) x = width - inset;
          else if (edge === 2) y = inset;
          else y = height - inset;
        }
        // Let waves from empty space reach the letters before they fade out.
        let nearestInk = Infinity;
        for (const point of points) nearestInk = Math.min(nearestInk, Math.hypot(point.homeX - x, point.homeY - y));
        ripple = {
          x, y, start: performance.now(), ambient: true,
          // Edge drops reach the lettering promptly; each drop has its own
          // bounded energy, from a lighter ripple to a more noticeable pulse.
          speed: Math.max(.32 + Math.random() * .12, nearestInk / 160),
          strength: ambientStrength * (.7 + Math.random() * .65),
        };
        requestDraw();
      }, 2000 + Math.random() * 2000);
    };

    const paint = () => {
      context.clearRect(0, 0, width, height);
      for (const point of points) {
        context.fillStyle = point.color;
        context.beginPath();
        context.arc(point.x, point.y, radius, 0, Math.PI * 2);
        context.fill();
      }
    };
    const settle = () => {
      clearDrop();
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      pointer = null;
      ripple = null;
      touchStart = null;
      for (const point of points) {
        point.x = point.homeX; point.y = point.homeY; point.vx = 0; point.vy = 0;
      }
      paint();
    };
    const draw = (time: number) => {
      frame = 0;
      if (disposed || !visible || document.hidden || motionDisabled()) return;
      const step = Math.min(2, Math.max(.1, (time - (lastTime || time - 16.67)) / 16.67));
      lastTime = time;
      let moving = false;
      const age = ripple ? time - ripple.start : 1400;
      const duration = ripple?.ambient ? 1050 : tapRippleDuration;
      if (age >= duration) ripple = null;
      const damping = rippleSpringDamping ** step;
      for (const point of points) {
        let offsetX = 0;
        let offsetY = 0;
        if (pointer) {
          const dx = point.homeX - pointer.x;
          const dy = point.homeY - pointer.y;
          const distance = Math.hypot(dx, dy);
          const force = Math.max(0, 1 - distance / (hero ? 70 : 110)) ** 2 * (hero ? 8 : 22);
          if (distance > .1) { offsetX += dx / distance * force; offsetY += dy / distance * force; }
        }
        if (ripple) {
          const dx = point.homeX - ripple.x;
          const dy = point.homeY - ripple.y;
          const distance = Math.hypot(dx, dy);
          const entrance = Math.min(1, age / 45);
          const force = ripple.ambient
            ? sampleRippleWave(distance - age * (ripple.speed ?? .38)) * (1 - age / duration)
              * (ripple.strength ?? ambientStrength) * entrance * entrance * (3 - 2 * entrance)
            : sampleTapRipple(distance, age) * (hero ? 7 : 15);
          if (distance > .1) { offsetX += dx / distance * force; offsetY += dy / distance * force; }
        }
        const targetX = point.homeX + offsetX;
        const targetY = point.homeY + offsetY;
        point.vx = (point.vx + (targetX - point.x) * rippleSpringStiffness * step) * damping;
        point.vy = (point.vy + (targetY - point.y) * rippleSpringStiffness * step) * damping;
        point.x += point.vx * step;
        point.y += point.vy * step;
        if (Math.abs(point.x - targetX) + Math.abs(point.y - targetY) + Math.abs(point.vx) + Math.abs(point.vy) > .06) moving = true;
        else { point.x = targetX; point.y = targetY; point.vx = 0; point.vy = 0; }
      }
      paint();
      if (moving || ripple) frame = requestAnimationFrame(draw);
      else { lastTime = 0; scheduleDrop(); }
    };
    const requestDraw = () => {
      if (!frame && visible && !disposed && !document.hidden && !motionDisabled()) frame = requestAnimationFrame(draw);
    };
    const rebuild = () => {
      if (disposed) return;
      const bounds = root.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      ambientStrength = hero ? (bounds.width < 500 ? 5 : 7) : (bounds.width < 600 ? 7 : 11);
      width = bounds.width + padding * 2; height = bounds.height + padding * 2;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const mask = document.createElement('canvas');
      mask.width = Math.ceil(width); mask.height = Math.ceil(height);
      const ink = mask.getContext('2d', { willReadFrequently: true });
      if (!ink) { delete root.dataset.ready; return; }
      ink.fillStyle = '#fff'; ink.textBaseline = 'middle'; ink.textAlign = 'center';
      root.querySelectorAll<HTMLSpanElement>('[data-particle-word]').forEach(word => {
        const box = word.getBoundingClientRect();
        const type = getComputedStyle(word);
        ink.font = `${type.fontWeight} ${type.fontSize} ${type.fontFamily}`;
        ink.letterSpacing = type.letterSpacing;
        if (hero) {
          // Match the native inline font baseline so the mobile text silhouette
          // and canvas lettering sit together without a doubled edge.
          ink.textAlign = 'left'; ink.textBaseline = 'alphabetic';
          const metrics = ink.measureText(word.textContent || '');
          ink.fillText(word.textContent || '', box.left - bounds.left + padding,
            box.bottom - bounds.top + padding - metrics.fontBoundingBoxDescent);
        } else {
          ink.fillText(word.textContent || '', box.left - bounds.left + box.width / 2,
            box.top - bounds.top + box.height / 2, width - 8);
        }
      });
      const pixels = ink.getImageData(0, 0, mask.width, mask.height).data;
      const smallType = parseFloat(getComputedStyle(root).fontSize) < 32;
      const spacing = hero ? (smallType ? 1.25 : 1.6) : (width < 600 ? 2 : 3.2);
      radius = hero ? (smallType ? .6 : .75) : (width < 600 ? .9 : 1.05);
      points = [];
      inkBounds = { left: width, right: 0, top: height, bottom: 0 };
      const light = document.documentElement.dataset.theme === 'light';
      const edition = document.documentElement.dataset.palette;
      const editionInk = edition && edition !== 'sage' ? getComputedStyle(root).getPropertyValue('--accent').trim() : '';
      for (let y = 0; y < mask.height; y += spacing) {
        for (let x = 0; x < mask.width; x += spacing) {
          if (pixels[(Math.floor(y) * mask.width + Math.floor(x)) * 4 + 3] < 100) continue;
          inkBounds.left = Math.min(inkBounds.left, x);
          inkBounds.right = Math.max(inkBounds.right, x);
          inkBounds.top = Math.min(inkBounds.top, y);
          inkBounds.bottom = Math.max(inkBounds.bottom, y);
          const blend = x / width;
          const color = editionInk || (light ? (hero ? '#263a2d' : '#35643e') : hero
            ? `rgb(${Math.round(220 - 26 * blend)} ${Math.round(230 - 10 * blend)} ${Math.round(218 - 23 * blend)})`
            : `rgb(${Math.round(143 + 23 * blend)} ${Math.round(190 - 20 * blend)} ${Math.round(142 + 31 * blend)})`);
          points.push({ homeX: x, homeY: y, x, y, vx: 0, vy: 0, color });
        }
      }
      settle();
      if (points.length) root.dataset.ready = 'true';
      else delete root.dataset.ready;
      scheduleDrop();
    };
    const position = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      return { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    const move = (event: PointerEvent) => {
      if (!event.isPrimary || motionDisabled() || event.pointerType !== 'mouse') return;
      clearDrop();
      if (ripple?.ambient) ripple = null;
      pointer = position(event); requestDraw();
    };
    const leave = () => { pointer = null; requestDraw(); scheduleDrop(); };
    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0 || motionDisabled()) return;
      clearDrop();
      if (ripple?.ambient) ripple = null;
      touchStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
    };
    const up = (event: PointerEvent) => {
      if (touchStart?.id === event.pointerId && Math.hypot(event.clientX - touchStart.x, event.clientY - touchStart.y) < 10) {
        ripple = { ...position(event), start: performance.now() }; requestDraw();
        pulseForTouch(event);
      }
      touchStart = null;
      // A drag that ends without a tap should still resume idle motion.
      requestDraw(); scheduleDrop();
    };
    const cancel = () => { touchStart = null; leave(); };
    const scroll = () => {
      // Pointer coordinates belong to the old viewport position after scrolling.
      // Release the effect rather than leaving a dent under a stationary cursor.
      clearDrop();
      if (!pointer && !ripple && !touchStart) { scheduleDrop(); return; }
      pointer = null; ripple = null; touchStart = null; requestDraw();
    };
    const contextLost = () => { settle(); delete root.dataset.ready; };
    const visibility = () => { if (document.hidden) settle(); else scheduleDrop(); };
    const preference = () => { settle(); scheduleDrop(); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) settle(); else scheduleDrop();
    });
    const resize = new ResizeObserver(rebuild);
    const theme = new MutationObserver(rebuild);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-palette'] });
    observer.observe(root); resize.observe(root);
    document.fonts.ready.then(() => { if (!disposed) rebuild(); });
    canvas.addEventListener('pointerenter', move, { passive: true });
    canvas.addEventListener('pointermove', move, { passive: true });
    canvas.addEventListener('pointerleave', leave, { passive: true });
    canvas.addEventListener('pointerdown', down, { passive: true });
    canvas.addEventListener('pointerup', up, { passive: true });
    canvas.addEventListener('pointercancel', cancel, { passive: true });
    canvas.addEventListener('contextlost', contextLost);
    canvas.addEventListener('contextrestored', rebuild);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('blur', settle);
    window.addEventListener('focus', scheduleDrop);
    document.addEventListener('visibilitychange', visibility);
    motion.addEventListener('change', preference);
    contrast.addEventListener('change', preference);
    return () => {
      disposed = true; clearDrop(); cancelAnimationFrame(frame); observer.disconnect(); resize.disconnect(); theme.disconnect();
      canvas.removeEventListener('pointerenter', move);
      canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointerup', up); canvas.removeEventListener('pointercancel', cancel);
      canvas.removeEventListener('contextlost', contextLost); canvas.removeEventListener('contextrestored', rebuild);
      window.removeEventListener('scroll', scroll); window.removeEventListener('blur', settle); window.removeEventListener('focus', scheduleDrop);
      document.removeEventListener('visibilitychange', visibility); motion.removeEventListener('change', preference); contrast.removeEventListener('change', preference);
      delete root.dataset.ready;
    };
  }, [name, variant]);

  if (variant === 'hero') return (
    <h1 ref={node => { rootRef.current = node; }} id={id} className={styles.heroSignature} aria-label={name}>
      <span className={styles.heroText} aria-hidden="true">{name.split(' ').map((word, index) => <span data-particle-word key={`${word}-${index}`}>{index > 0 ? ' ' : ''}{word}</span>)}</span>
      <canvas ref={canvasRef} aria-hidden="true" />
    </h1>
  );

  return (
    <div ref={node => { rootRef.current = node; }} className={`${styles.signature} page-width`} aria-hidden="true" data-appear="fade" data-draft>
      <p className={styles.name}>{name.split(' ').map((word, index) => <span data-particle-word key={`${word}-${index}`}>{word}</span>)}</p>
      <canvas ref={canvasRef} />
    </div>
  );
}

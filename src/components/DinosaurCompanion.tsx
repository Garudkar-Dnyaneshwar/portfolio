'use client';

import { useEffect, useRef } from 'react';
import styles from './DinosaurCompanion.module.css';

/** Original pixel dinosaur. Native input and the native cursor always win. */
export function DinosaurCompanion() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const dinosaur = ref.current;
    if (!dinosaur) return;
    const mouse = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 901px) and (min-height: 300px)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let x = 24, y = innerHeight - 60, tx = x, ty = y, vx = 0, vy = 0;
    let frame = 0, last = 0, keyboard = false, disposed = false;
    let pointerX = 0, pointerY = 0, hasPointer = false;
    let press: { x: number; y: number; interactive: boolean } | null = null;
    let follow: ReturnType<typeof setTimeout> | undefined;
    let restTimer: ReturnType<typeof setTimeout> | undefined;
    let sleep: ReturnType<typeof setTimeout> | undefined;
    let reaction: ReturnType<typeof setTimeout> | undefined;
    const editable = (target: EventTarget | null) => target instanceof Element && Boolean(target.closest('input,textarea,select,[contenteditable="true"]'));
    const allowed = () => mouse.matches && !reduced.matches && !document.hidden && document.hasFocus() && !keyboard && !editable(document.activeElement);
    const lookAtPointer = () => {
      if (!hasPointer) return;
      const dx = pointerX - (x + 18);
      const seated = dinosaur.dataset.pose === 'rest' || dinosaur.dataset.pose === 'sleep';
      const dy = pointerY - (y + (seated ? 23 : 10));
      if (Math.abs(dx) > 8) dinosaur.style.setProperty('--facing', dx < 0 ? '-1' : '1');
      dinosaur.dataset.gaze = dy < -14 ? 'up' : dy > 14 ? 'down' : 'level';
    };
    const trackPointer = (clientX: number, clientY: number) => { pointerX = clientX; pointerY = clientY; hasPointer = true; lookAtPointer(); };
    const paint = () => { dinosaur.style.transform = `translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`; lookAtPointer(); };
    const clearIdle = () => { clearTimeout(restTimer); clearTimeout(sleep); };
    const stop = (resetReaction = true) => {
      clearTimeout(follow); follow = undefined; clearIdle();
      if (resetReaction) { clearTimeout(reaction); dinosaur.dataset.reaction = ''; }
      cancelAnimationFrame(frame); frame = 0; last = 0; vx = vy = 0;
      dinosaur.dataset.moving = 'false';
    };
    const rest = () => {
      clearIdle(); dinosaur.dataset.pose = 'watch'; dinosaur.dataset.moving = 'false'; lookAtPointer();
      restTimer = setTimeout(() => { dinosaur.dataset.pose = 'rest'; lookAtPointer(); }, 1600);
      sleep = setTimeout(() => { dinosaur.dataset.pose = 'sleep'; }, 6500);
    };
    const park = () => {
      stop(); press = null; hasPointer = false; dinosaur.dataset.gaze = 'level'; x = tx = 24; y = ty = Math.max(110, innerHeight - 60); paint();
      dinosaur.dataset.visible = String(allowed()); dinosaur.dataset.pose = 'rest';
      if (allowed()) rest();
    };
    const hold = (keepGreeting = false) => { stop(!keepGreeting); tx = x; ty = y; if (allowed()) rest(); };
    const draw = (now: number) => {
      frame = 0;
      if (disposed || !allowed()) { park(); return; }
      const dt = Math.min(32, now - (last || now - 16.67)) / 16.67; last = now;
      const dx = tx - x, dy = ty - y;
      if (Math.hypot(dx, dy) < .7 && Math.hypot(vx, vy) < .15) {
        x = tx; y = ty; vx = vy = 0; last = 0; paint();
        rest(); return;
      }
      vx = (vx + dx * .025 * dt) * .78 ** dt;
      vy = (vy + dy * .025 * dt) * .78 ** dt;
      const speed = Math.hypot(vx, vy);
      if (speed > 6.8) { vx *= 6.8 / speed; vy *= 6.8 / speed; }
      x = Math.max(8, Math.min(innerWidth - 44, x + vx * dt));
      y = Math.max(92, Math.min(innerHeight - 44, y + vy * dt));
      dinosaur.dataset.pose = 'walk'; dinosaur.dataset.moving = 'true'; paint(); frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      keyboard = false;
      if (!allowed()) return;
      trackPointer(event.clientX, event.clientY);
      if (event.buttons) { hold(); return; }
      clearIdle(); dinosaur.dataset.visible = 'true';
      if (!frame) dinosaur.dataset.pose = 'watch';
      const header = document.querySelector('header')?.getBoundingClientRect().bottom ?? 80;
      // Watch from a distance around navigation and controls; never rush into a click.
      if (event.clientY < header + 14) { hold(true); return; }
      tx = Math.max(12, Math.min(innerWidth - 46, event.clientX + (event.clientX > innerWidth - 100 ? -62 : 34)));
      ty = Math.max(header + 12, Math.min(innerHeight - 46, event.clientY + (event.clientY > innerHeight - 90 ? -58 : 28)));
      if (Math.hypot(tx - x, ty - y) < 16) { hold(true); return; }
      if (!frame && !follow) follow = setTimeout(() => { follow = undefined; if (!disposed && allowed()) frame = requestAnimationFrame(draw); }, 100);
    };
    const click = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || !allowed()) return;
      trackPointer(event.clientX, event.clientY);
      const element = event.target instanceof Element ? event.target : null;
      press = { x: event.clientX, y: event.clientY, interactive: Boolean(element?.closest('a,button,input,textarea,select,[contenteditable="true"],canvas,[role="radio"]')) };
      hold(); dinosaur.dataset.pose = 'watch'; dinosaur.dataset.reaction = 'greet';
      reaction = setTimeout(() => { dinosaur.dataset.reaction = ''; }, 1100);
    };
    const pointerUp = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && allowed()) {
        rest();
        // A quiet invitation on blank space; a drag or real control is left alone.
        if (press && !press.interactive && Math.hypot(event.clientX - press.x, event.clientY - press.y) < 6) move(event);
      }
      press = null;
    };
    const cancel = () => { press = null; hold(); };
    const key = (event: KeyboardEvent) => { if (event.key === 'Tab') { keyboard = true; press = null; stop(); dinosaur.dataset.visible = 'false'; } };
    const focus = () => { if (editable(document.activeElement)) { stop(); dinosaur.dataset.visible = 'false'; } };
    const leave = (event: PointerEvent) => { if (!event.relatedTarget) hold(); };
    const abort = new AbortController();
    window.addEventListener('pointermove', move, { passive: true, signal: abort.signal });
    window.addEventListener('pointerdown', click, { passive: true, signal: abort.signal });
    window.addEventListener('pointerup', pointerUp, { passive: true, signal: abort.signal });
    window.addEventListener('pointercancel', cancel, { passive: true, signal: abort.signal });
    window.addEventListener('pointerout', leave, { passive: true, signal: abort.signal });
    window.addEventListener('keydown', key, { signal: abort.signal });
    window.addEventListener('resize', park, { signal: abort.signal });
    window.addEventListener('blur', park, { signal: abort.signal });
    window.addEventListener('focus', park, { signal: abort.signal });
    document.addEventListener('focusin', focus, { signal: abort.signal });
    document.addEventListener('visibilitychange', park, { signal: abort.signal });
    mouse.addEventListener('change', park); reduced.addEventListener('change', park); park();
    return () => { disposed = true; stop(); abort.abort(); mouse.removeEventListener('change', park); reduced.removeEventListener('change', park); delete dinosaur.dataset.visible; };
  }, []);

  return <span ref={ref} className={styles.dinosaur} data-pointer-character data-dinosaur-companion aria-hidden="true">
    <span className={styles.hop}><DinosaurArtwork /></span>
  </span>;
}

// Original 32-column pixel silhouette, rendered on an integer CSS-pixel grid.
const bodyRows = [
  '..................###########...',
  '.................#############..',
  '.................#############..',
  '.................#############..',
  '.................#############..',
  '.................#############..',
  '.................#############..',
  '.................#############..',
  '.................######.........',
  '.................##########.....',
  '.................######.........',
  '................#######.........',
  '...............############.....',
  '..............#########.###.....',
  '.............##########.........',
  '..#.........###########.........',
  '..##.......############.........',
  '..###.....#############.........',
  '..####...##############.........',
  '...####################.........',
  '....###################.........',
  '.....#################..........',
  '......###############...........',
  '.......#############............',
  '........###########.............',
  '.........#########..............',
  '..........#######...............',
  '...........#####................',
] as const;
const pixelPath = (rows: readonly string[], offsetY: number) => rows.flatMap((row, y) => [...row.matchAll(/#+/g)].map(run => `M${run.index! + 1} ${y + offsetY}h${run[0].length}v1H${run.index! + 1}Z`)).join('');
const headPath = pixelPath(bodyRows.slice(0, 11), 3);
const torsoPath = pixelPath(bodyRows.slice(11), 14);
const neckPath = 'M18 10h6v9h-6Z';
const frontHeadPath = 'M19 3h10v1h2v9h-2v3H18v-3h-1V4h2Z';
const standingFeet = 'M13 27h4v5h-2v2h-5v-2h3ZM20 25h4v6h3v3h-6v-5h-1Z';
const walkingFeetA = 'M13 27h4v2h3v2h-5v-1h-2ZM20 25h4v6h3v3h-6v-5h-1Z';
const walkingFeetB = 'M13 27h4v5h-2v2h-5v-2h3ZM20 25h4v3h4v2h-6v-1h-2Z';
const seatedTorso = 'M14 21h8v3h4v5h2v3H12v-2H9v-3h2v-3h3Z';
const seatedTail = 'M3 24h2v3h3v2h5v3H8v-1H5v-2H3Z';
const foldedFeet = 'M12 29h6v4h-8v-2h2ZM22 29h6v4h-7v-2h1Z';

/** Shared sprite and header icon; artwork is not the Chrome game asset. */
export function DinosaurArtwork({ icon = false, paused = false }: { icon?: boolean; paused?: boolean }) {
  const pixels = (path: string) => <><path d={path} className={styles.outline} /><path d={path} className={styles.fill} /></>;
  const head = () => <>
    <g className={styles.profileHead}>
      {pixels(headPath)}
      <path d="M19 11h4v9h-4Z" className={styles.fill} />
      <g className={styles.gazeEyes}>
        <rect x="23" y="6" width="2" height="2" className={styles.eye} />
        <rect x="23" y="7" width="2" height="1" className={styles.closedEye} />
      </g>
    </g>
    <g className={styles.frontHead}>
      {pixels(frontHeadPath)}
      <path d="M20 14h4v6h-4Z" className={styles.fill} />
      <path d="M18 11h12v4H18Z" className={styles.chest} />
      <path d="M20 6h2v3h-2Zm7 0h2v3h-2ZM21 12h1v1h-1Zm5 0h1v1h-1ZM22 15h4v1h-4Z" className={styles.faceInk} />
    </g>
  </>;
  return <svg viewBox="0 0 36 36" className={`${styles.art} ${icon ? styles.icon : ''}`} shapeRendering="crispEdges" data-pose={icon ? paused ? 'rest' : 'watch' : undefined} aria-hidden="true">
    <g className={styles.facing}>
      <g className={styles.standingPose}>
        <g className={styles.standingFeet}>{pixels(standingFeet)}</g>
        <g className={styles.walkingFeetA}>{pixels(walkingFeetA)}</g>
        <g className={styles.walkingFeetB}>{pixels(walkingFeetB)}</g>
        <g className={styles.body}>
          {pixels(neckPath)}{pixels(torsoPath)}
          <path d="M17 21h2v4h-2Zm-2 4h2v2h-2Z" className={styles.chest} />
          {head()}
        </g>
      </g>
      <g className={styles.sittingPose}>
        {pixels(seatedTail)}{pixels(foldedFeet)}
        <g className={styles.body}>
          {pixels(seatedTorso)}{pixels('M18 18h6v9h-6Z')}
          <path d="M22 25h2v4h-2Z" className={styles.chest} />
          <g transform="translate(0 7)">{head()}</g>
        </g>
      </g>
    </g>
  </svg>;
}

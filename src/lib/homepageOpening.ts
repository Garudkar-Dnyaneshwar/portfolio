import { rememberSettledPalette } from './appearance';
import { playHaptic } from './haptics';
import { scrollLineDotRadius } from './journeyDots';
import {
  rippleSpringDamping, rippleSpringStiffness, sampleTapRipple, tapRippleDuration, tapRippleSpeed,
} from './rippleWave';

export const openingMotion = '(prefers-reduced-motion: no-preference) and (forced-colors: none)';
const openingStartBudget = 1400;
const openingDuration = 1840;
const seenKey = 'portfolio-opening-seen';
export const homepageReplayDocked = 'portfolio:opening-replay-docked';

// Use matching vertices so the pointed silhouette can round out at impact.
function openingOutline(rightSide: [number, number][]) {
  const leftSide = rightSide.slice(1, -1).reverse().map(([x, y]) => [100 - x, y]);
  return `polygon(${[...rightSide, ...leftSide].map(([x, y]) => `${x}% ${y}%`).join(', ')})`;
}

const dropOutline = openingOutline([
  [50, 0], [54, 9], [59, 18], [66, 27], [73, 35], [81, 44], [88, 52], [94, 60],
  [98, 68], [100, 75], [98, 82], [94, 88], [87, 94], [78, 97], [68, 99], [58, 99.7], [50, 100],
]);
const roundOutline = openingOutline(Array.from({ length: 17 }, (_, index) => {
  const angle = index * Math.PI / 16;
  return [+(50 + 50 * Math.sin(angle)).toFixed(2), +(50 - 50 * Math.cos(angle)).toFixed(2)];
}));

export const homepageOpeningInit = `(() => {
  const root = document.documentElement;
  const navigation = performance.getEntriesByType('navigation')[0];
  if (navigation?.type === 'reload') {
    // WebKit can restore an old scroll position over a freshly resolved anchor.
    // Let the fragment place the document on reload and restore the browser mode afterwards.
    const restoreMode = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    if (!location.hash || location.hash === '#main') {
      scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    const restoreScrollMode = () => {
      history.scrollRestoration = restoreMode;
      removeEventListener('pagehide', restoreScrollMode);
    };
    addEventListener('pagehide', restoreScrollMode, { once: true });
    addEventListener('pageshow', () => setTimeout(restoreScrollMode, 0), { once: true });
  }
  if ((!location.hash || location.hash === '#main') && scrollY <= 12 && !document.hidden
    && navigation?.type !== 'back_forward'
    && !(navigation?.type === 'navigate' && document.referrer.startsWith(location.origin + '/'))
    && root.dataset.motion !== 'reduced' && matchMedia(${JSON.stringify(openingMotion)}).matches) {
    let start = String(performance.now());
    try {
      if (sessionStorage.getItem('${seenKey}')) start = 'brief';
    } catch { /* The opening works without storage. */ }
    root.dataset.homepageOpening = start;
    setTimeout(() => {
      if (root.dataset.homepageOpening === start) delete root.dataset.homepageOpening;
    }, ${openingStartBudget});
  }
})()`;

/** Join the temporary opening dot to the real start of the scroll drawing. */
export function playHomepageOpening(onReady: (docked: boolean, brief?: boolean) => void, replay = false) {
  const root = document.documentElement;
  const veil = document.querySelector<HTMLElement>('[data-opening-veil]');
  const backdrop = veil?.querySelector('[data-opening-backdrop]');
  const jet = veil?.querySelector('[data-opening-jet]');
  const dot = veil?.querySelector<HTMLElement>('[data-opening-dot]');
  const pulse = veil?.querySelector<HTMLCanvasElement>('[data-opening-pulse]');
  const shadow = veil?.querySelector<HTMLElement>('[data-opening-shadow]');
  const surface = dot?.querySelector('[data-opening-surface]');
  const route = document.querySelector('[data-journey-thread]');
  const motion = window.matchMedia(openingMotion);
  if (replay) {
    if (!veil || !dot || !route || !motion.matches || root.dataset.motion === 'reduced'
      || document.hidden || root.dataset.pageMotion !== 'ready' || root.hasAttribute('data-homepage-opening')) return;
    if ((window.scrollY > 12 || location.hash) && location.hash !== '#main') {
      history.pushState(history.state, '', '#main');
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    root.dataset.homepageOpening = 'replaying';
  }
  const openingRequestedAt = replay ? String(performance.now()) : root.dataset.homepageOpening;
  const brief = openingRequestedAt === 'brief';
  const startDeadline = brief ? openingStartBudget : Number(openingRequestedAt) + openingStartBudget;
  const remaining = startDeadline - performance.now();
  if (!veil || !backdrop || !dot || !route || !motion.matches || root.dataset.motion === 'reduced'
    || document.hidden || window.scrollY > 12 || remaining <= 0 || !Number.isFinite(remaining)
    || typeof dot.animate !== 'function') {
    delete root.dataset.homepageOpening;
    rememberSettledPalette();
    onReady(false);
    return;
  }

  const events = new AbortController();
  const signal = events.signal;
  let droplet: Animation | undefined;
  let rippleFrame = 0;
  const animations: Animation[] = [];
  const cleanup = () => {
    observer.disconnect();
    window.clearTimeout(deadline);
    cancelAnimationFrame(rippleFrame);
    dot.style.removeProperty('translate');
    shadow?.style.removeProperty('translate');
    events.abort();
    animations.forEach(animation => animation.cancel());
    if (!veil.isConnected) delete root.dataset.homepageOpening;
  };
  const finish = () => settle(false);
  const settle = (docked: boolean) => {
    if (signal.aborted) return;
    cleanup();
    delete root.dataset.homepageOpening;
    rememberSettledPalette();
    if (!brief && droplet) {
      try { sessionStorage.setItem(seenKey, '1'); } catch { /* Storage is optional. */ }
    }
    onReady(docked, brief);
    if (replay && docked) document.dispatchEvent(new Event(homepageReplayDocked));
  };
  const startOpening = () => {
    const origin = route.querySelector('[data-journey-origin]');
    if (!origin || droplet) return;
    if (performance.now() >= startDeadline) {
      finish();
      return;
    }
    // On reload the real pen is already at its starting point. Wait for the
    // measured route before handing it to the shorter wireframe animation.
    if (brief) {
      settle(true);
      return;
    }
    const destination = origin.getBoundingClientRect();
    const initial = dot.getBoundingClientRect();
    const dx = destination.left + destination.width / 2 - initial.left - initial.width / 2;
    const dy = destination.top + destination.height / 2 - initial.top - initial.height / 2;
    if (!destination.width || !initial.width || dy >= 0) {
      finish();
      return;
    }
    observer.disconnect();
    window.clearTimeout(deadline);
    // The bootstrap timeout only releases an opening that never started.
    root.dataset.homepageOpening = replay ? 'replaying' : 'playing';
    deadline = window.setTimeout(finish, openingDuration + 120);

    const at = (time: number) => time / openingDuration;
    const impact = at(476);
    const impactStretch = 1.51;
    const squash = at(525);
    const release = at(706);
    const depart = at(905);
    const arrival = at(1640);
    const dropY = -(veil.clientHeight / 2 + initial.width);
    const dockedScale = (scrollLineDotRadius * 2 + 1) / initial.width;
    const pose = (x: number, y: number, width: number, height = width) => (
      `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${width}, ${height})`
    );
    const startTime = document.timeline.currentTime;
    const play = (element: Element, frames: Keyframe[], timing?: KeyframeAnimationOptions) => {
      const animation = element.animate(frames, { duration: openingDuration, ...timing });
      if (startTime !== null) animation.startTime = startTime;
      animations.push(animation);
      return animation;
    };

    const width = veil.clientWidth;
    const height = veil.clientHeight;
    const diagonal = Math.hypot(width, height);
    const bead = { x: 0, y: -initial.width * 1.36, scaleX: .7, scaleY: .7, height: .029, shape: roundOutline };
    const ctx = pulse?.getContext('2d');
    // WebKit can composite a transform one frame ahead of a canvas. Move the
    // bead and its trail in the same paint. Without canvas, fly directly.
    const drawTrace = ctx && 'translate' in dot.style;
    const docked = {
      x: drawTrace ? 0 : dx, y: drawTrace ? bead.y : dy,
      scaleX: dockedScale, scaleY: dockedScale, height: 0, shape: roundOutline,
    };
    const flight = [
      { offset: 0, x: 0, y: dropY, scaleX: .7, scaleY: 1.16, height: .145, shape: dropOutline, easing: 'cubic-bezier(.55, .16, .72, .55)' },
      { offset: at(308), x: 0, y: dropY * .58, scaleX: .77, scaleY: 1.34, height: .065, shape: dropOutline, easing: 'cubic-bezier(.32, .26, .66, .59)' },
      { offset: impact, x: 0, y: -initial.width * impactStretch / 2, scaleX: .83, scaleY: impactStretch, height: .009, shape: dropOutline, easing: 'ease-out' },
      { offset: squash, x: 0, y: 0, scaleX: 1.20, scaleY: .73, height: 0, shape: roundOutline, easing: 'cubic-bezier(.39, .16, .58, .6)' },
      { offset: at(602), x: 0, y: -initial.width * .57, scaleX: .68, scaleY: .88, height: .016, shape: roundOutline, easing: 'cubic-bezier(.30, .35, .55, 1)' },
      // Let the water column fall away beneath the rebound bead before it departs.
      { offset: release, ...bead, y: -initial.width * 1.57, easing: 'ease-in-out' },
      { offset: depart, ...bead, easing: 'cubic-bezier(.333, 0, .667, 1)' },
      { offset: arrival, ...docked },
      { offset: 1, ...docked },
    ];
    droplet = play(dot, flight.map(frame => ({
      offset: frame.offset,
      easing: frame.easing,
      transform: pose(frame.x, frame.y, frame.scaleX, frame.scaleY),
      clipPath: frame.shape,
      borderRadius: frame.shape === roundOutline ? '50%' : '0',
      boxShadow: `inset 0 0 0 ${frame.offset === 1 ? 1 / dockedScale : 0}px var(--background)`,
      opacity: 1,
    })), { fill: 'forwards' });
    play(backdrop, [{ opacity: 1 }, { opacity: 1, offset: arrival, easing: 'ease-in-out' }, { opacity: 0 }], { fill: 'forwards' });
    if (jet) {
      const jetPose = (x: number, y: number) => `translate(-50%, -100%) scale(${x}, ${y})`;
      // The bead rises out of the column, then the column collapses back into the ripple center.
      play(jet, [
        { offset: 0, transform: jetPose(1.14, .05), opacity: 0 },
        { offset: squash, transform: jetPose(1.14, .05), opacity: 0, easing: 'ease-out' },
        { offset: at(603), transform: jetPose(1, .86), opacity: .86, easing: 'ease-in-out' },
        { offset: release, transform: jetPose(.91, .69), opacity: .72, easing: 'ease-in' },
        { offset: at(777), transform: jetPose(1.12, .22), opacity: .21, easing: 'ease-out' },
        { offset: at(840), transform: jetPose(1.24, .06), opacity: 0 },
        { offset: 1, transform: jetPose(1.24, .06), opacity: 0 },
      ]);
    }
    if (shadow) {
      const lightX = width * .54;
      const lightY = -height * .58;
      const lightHeight = diagonal * .64;
      const lightRadius = diagonal * .055;
      play(shadow, flight.map(frame => {
        // Extend the ray from the light through the drop onto the backdrop plane.
        const lift = frame.height * diagonal;
        const projection = lift / (lightHeight - lift);
        const spread = lightRadius * projection;
        const blurScale = 2 * (spread + 1.5) / initial.width;
        const magnification = 1 + projection;
        const projectedRadius = initial.width * Math.max(frame.scaleX, frame.scaleY) * magnification / 2;
        const shadowStrength = .67 * (projectedRadius / (projectedRadius + spread)) ** 2;
        return {
          offset: frame.offset,
          easing: frame.easing,
          transform: pose(
            frame.x + (frame.x - lightX) * projection,
            frame.y + (frame.y - lightY) * projection,
            frame.scaleX * magnification + blurScale,
            frame.scaleY * magnification + blurScale,
          ),
          opacity: frame.offset <= depart ? shadowStrength : 0,
        };
      }));
    }
    if (surface) {
      play(surface, [
        { opacity: 1 },
        { opacity: 1, offset: release, easing: 'ease-in-out' },
        { opacity: 0, offset: at(1060) },
        { opacity: 0 },
      ], { fill: 'forwards' });
    }
    if (pulse && ctx) {
      // Let the same impulse and spring recovery as a footer tap move the surface.
      const pixelRatio = Math.min(1.5, 1440 / Math.max(width, height));
      pulse.width = Math.round(width * pixelRatio);
      pulse.height = Math.round(height * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const ink = ctx.createLinearGradient(width, 0, 0, height);
      const theme = getComputedStyle(veil);
      const accent = theme.getPropertyValue('--opening-ink').trim();
      const highlight = theme.getPropertyValue('--opening-highlight').trim();
      const fringe = theme.getPropertyValue('--opening-fringe').trim();
      ink.addColorStop(0, highlight);
      ink.addColorStop(.72, accent);
      ink.addColorStop(1, fringe);

      // Draw the character texture once and tint only the moving wave.
      const tile = document.createElement('canvas');
      const columns = 8;
      const rows = 8;
      const spacingX = 18;
      const spacingY = 12;
      tile.width = columns * spacingX;
      tile.height = rows * spacingY;
      const glyphs = tile.getContext('2d');
      let texture: CanvasPattern | null = null;
      if (glyphs) {
        const marks = '.:+-:';
        glyphs.font = '8px monospace';
        for (let row = 0; row < rows; row++) {
          for (let column = 0; column < columns; column++) {
            // Stagger the glyphs so the repeated tile does not form vertical bands.
            const x = column * spacingX + 2 + (row * 7 + column * 3) % 9;
            const y = row * spacingY + 7 + (column * 2 + row) % 4;
            const mark = marks[(row * row + column * 3) % marks.length];
            glyphs.globalAlpha = .46;
            glyphs.fillStyle = fringe;
            glyphs.fillText(mark, x + 1, y);
            glyphs.globalAlpha = .72;
            glyphs.fillStyle = highlight;
            glyphs.fillText(mark, x, y);
          }
        }
        texture = ctx.createPattern(tile, 'repeat');
      }
      const cx = width / 2;
      const cy = height / 2;
      const radius = diagonal / 2;
      // Give the wave enough time to cross the corners and recover before docking.
      const pulseScale = radius / (tapRippleDuration * .67 * tapRippleSpeed);
      const penInk = theme.getPropertyValue('--accent').trim();
      // Lift vertically from the rebound and turn towards the first horizontal rule.
      const trace = (time: number) => {
        const t = time * time * (3 - 2 * time);
        const bend = .86 * t * (1 - t);
        return { x: dx * (t - bend), y: (dy - bead.y) * (t + bend) };
      };
      const paintTrace = (progress: number) => {
        const head = trace(progress);
        const translation = `${head.x}px ${head.y}px`;
        dot.style.translate = translation;
        if (shadow) shadow.style.translate = translation;
        if (progress === 1) return;

        // Let the last few pixels of the wet stroke break into type-sized flecks.
        const tail = Math.min(progress, .28);
        const end = trace(progress - tail * .55);
        const fade = Math.min(1, progress * 6, (1 - progress) * 6);
        ctx.save();
        ctx.translate(cx, cy + bead.y);
        const stroke = ctx.createLinearGradient(head.x, head.y, end.x, end.y);
        stroke.addColorStop(0, penInk);
        stroke.addColorStop(1, 'transparent');
        ctx.strokeStyle = stroke;
        ctx.globalAlpha = .84 * fade;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(head.x, head.y);
        for (let i = 1; i <= 16; i++) {
          const point = trace(progress - tail * i / 32);
          ctx.lineTo(point.x, point.y);
        }
        ctx.stroke();
        ctx.fillStyle = penInk;
        for (let i = 16; i < 32; i += 3) {
          const point = trace(progress - tail * i / 32);
          const size = 1 + (1 - i / 32) * 3;
          ctx.globalAlpha = .68 * (1 - i / 32) * fade;
          ctx.fillRect(point.x - size / 2, point.y - size / 2, size, size);
        }
        ctx.restore();
      };
      const samples = 96;
      const displacement = new Float64Array(samples + 1);
      const velocity = new Float64Array(samples + 1);
      let lastAge = 0;
      const paintRipple = () => {
        const age = Number(droplet?.currentTime) - impact * openingDuration;
        if (age > lastAge) {
          if (!lastAge && age < 80) playHaptic('impact');
          ctx.clearRect(0, 0, width, height);
          const progress = (age / openingDuration + impact - depart) / (arrival - depart);
          paintWaves(age);
          if (drawTrace && progress > 0) paintTrace(Math.min(1, progress));
          if (progress >= 1) return;
        }
        rippleFrame = requestAnimationFrame(paintRipple);
      };
      const paintWaves = (age: number) => {
        if (age >= tapRippleDuration + 120) return;

        // The footer moves points back into place. Here their radial displacement
        // bends a continuous surface, with light and shade on opposite slopes.
        const step = Math.min(2, Math.max(.1, (age - lastAge) / 16.67));
        const damping = rippleSpringDamping ** step;
        lastAge = age;
        for (let i = 0; i <= samples; i++) {
          const fraction = i / samples;
          const distance = fraction * radius / pulseScale;
          // The cavity draws back, then the collapsing jet releases a smaller crest.
          const pull = age > 116 ? sampleTapRipple(distance, age - 116) : 0;
          const echo = age > 232 ? sampleTapRipple(distance, age - 232) : 0;
          const target = (sampleTapRipple(distance, age) - .61 * pull + .39 * echo)
            * Math.min(1, fraction * 10);
          velocity[i] = (velocity[i] + (target - displacement[i]) * rippleSpringStiffness * step) * damping;
          displacement[i] += velocity[i] * step;
        }

        const fade = Math.min(1, (tapRippleDuration + 120 - age) / 240);
        const shade = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        const light = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        for (let i = 0; i <= samples; i++) {
          const fraction = i / samples;
          const slope = (displacement[Math.min(samples, i + 1)] - displacement[Math.max(0, i - 1)]) / 2;
          const attenuation = 1 / Math.sqrt(1 + 1.8 * fraction);
          const shadowAlpha = Math.min(.15, Math.max(0, -slope * 3.3 + displacement[i] * .047)) * attenuation * fade;
          const lightAlpha = Math.min(.12, Math.max(0, slope * 2.6)) * attenuation * fade;
          shade.addColorStop(fraction, `rgba(0, 0, 0, ${shadowAlpha})`);
          light.addColorStop(fraction, `rgba(255, 255, 255, ${lightAlpha})`);
        }
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = 'source-in';
        ctx.fillStyle = ink;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = light;
        ctx.fillRect(0, 0, width, height);
        if (texture) {
          ctx.globalCompositeOperation = 'source-atop';
          ctx.fillStyle = texture;
          ctx.fillRect(0, 0, width, height);
          ctx.globalCompositeOperation = 'source-over';
        }
      };
      rippleFrame = requestAnimationFrame(paintRipple);
    }
    droplet.onfinish = () => settle(true);
  };
  const observer = new MutationObserver(startOpening);
  let deadline = window.setTimeout(finish, remaining);
  window.addEventListener('scroll', () => { if (window.scrollY > 12) finish(); }, { passive: true, signal });
  window.addEventListener('resize', finish, { passive: true, signal });
  window.addEventListener('hashchange', finish, { signal });
  window.addEventListener('pagehide', finish, { signal });
  document.addEventListener('pointerdown', finish, { capture: true, passive: true, signal });
  document.addEventListener('focusin', finish, { signal });
  document.addEventListener('keydown', finish, { capture: true, signal });
  document.addEventListener('visibilitychange', finish, { signal });
  motion.addEventListener('change', finish, { signal });
  observer.observe(route, { childList: true });
  startOpening();
  if (signal.aborted) return;
  return () => {
    cleanup();
    // React can restart this effect in development while the viewport is still eligible.
    if (replay) delete root.dataset.homepageOpening;
    else if (root.dataset.homepageOpening === 'playing') {
      if (openingRequestedAt && performance.now() < startDeadline) root.dataset.homepageOpening = openingRequestedAt;
      else delete root.dataset.homepageOpening;
    }
  };
}

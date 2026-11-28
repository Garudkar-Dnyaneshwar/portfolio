import { drawPortraitFlight, portraitArrival, portraitEntrance, portraitReturn } from './portraitFlight';

// The portrait uses a 128 × 128 grid so a completed field of dots can carry the photo.
const gridSize = 128;
const canvasSize = 1024;
const splitDuration = 300;

type Point = { x: number; y: number };
type Color = [number, number, number];

type Dot = Point & {
  size: number;
  color: Color;
  readyAt: number;
  painted: boolean;
};

type Transition = {
  from: Dot;
  to: Dot;
  start: number;
  opacity: number;
};

type PortraitMosaic = {
  returnToPhoto: (origin: Point, onReturn: () => void) => void;
  dispose: () => void;
};

export function mountPortraitMosaic(
  canvas: HTMLCanvasElement,
  flight: HTMLCanvasElement,
  image: HTMLImageElement,
  origin: Point,
  onComplete: () => void,
): PortraitMosaic | undefined {
  const display = canvas.getContext('2d');
  const particles = flight.getContext('2d');
  const ink = document.createElement('canvas');
  const settled = ink.getContext('2d');
  const sample = document.createElement('canvas');
  const source = sample.getContext('2d');
  if (!display || !particles || !settled || !source) return;

  sample.width = sample.height = gridSize;
  source.fillStyle = getComputedStyle(canvas).color;
  source.fillRect(0, 0, gridSize, gridSize);
  let pixels: Uint8ClampedArray;

  try {
    source.drawImage(image, 0, 0, gridSize, gridSize);
    pixels = source.getImageData(0, 0, gridSize, gridSize).data;
  } catch {
    return;
  }

  function makeDot(x: number, y: number, size: number, readyAt: number): Dot {
    let red = 0;
    let green = 0;
    let blue = 0;
    for (let row = y; row < y + size; row += 1) {
      for (let column = x; column < x + size; column += 1) {
        const offset = (row * gridSize + column) * 4;
        red += pixels[offset];
        green += pixels[offset + 1];
        blue += pixels[offset + 2];
      }
    }
    const area = size * size;
    return { x, y, size, readyAt, painted: false, color: [red / area, green / area, blue / area] };
  }

  canvas.width = canvas.height = ink.width = ink.height = flight.width = flight.height = canvasSize;
  settled.scale(canvasSize / gridSize, canvasSize / gridSize);

  const started = performance.now();
  const root = makeDot(0, 0, gridSize, started + portraitEntrance);
  const flightColor = dotColor(root.color);
  const cells = new Array<Dot>(gridSize * gridSize).fill(root);
  let transitions: Transition[] = [{
    from: { ...root, x: gridSize / 2 - 3, y: gridSize / 2 - 3, size: 6 },
    to: root,
    start: started + portraitArrival,
    opacity: 1,
  }];
  let frame = 0;
  let splits = 0;
  let launching = true;
  let departure: { start: number; origin: Point; onReturn: () => void } | undefined;
  const maximumSplits = (cells.length - 1) / 3;
  canvas.dataset.splits = '0';

  function dotColor(color: Color) {
    return `rgb(${color.map(Math.round).join(' ')})`;
  }

  function drawDot(context: CanvasRenderingContext2D, dot: Dot, opacity = 1) {
    const radius = dot.size / 2;
    context.beginPath();
    context.arc(dot.x + radius, dot.y + radius, radius, 0, 2 * Math.PI);
    context.fillStyle = dotColor(dot.color);
    context.globalAlpha = opacity;
    context.fill();
    context.globalAlpha = 1;
  }

  function requestPaint() {
    if (frame === 0) frame = requestAnimationFrame(paint);
  }

  function paint(now: number) {
    frame = 0;
    const context = display!;
    const still = settled!;
    const overlay = particles!;
    if (departure) {
      const elapsed = now - departure.start;
      context.clearRect(0, 0, canvasSize, canvasSize);
      context.save();
      context.globalAlpha = Math.max(0, 1 - elapsed / 320);
      context.drawImage(ink, 0, 0);
      context.restore();
      overlay.clearRect(0, 0, canvasSize, canvasSize);
      drawPortraitFlight(overlay, canvasSize, departure.origin, elapsed, flightColor, true);
      if (elapsed < portraitReturn) requestPaint();
      else departure.onReturn();
      return;
    }

    const moving: Transition[] = [];

    for (const transition of transitions) {
      const { to } = transition;
      if (now >= to.readyAt) {
        drawDot(still, to);
        to.painted = true;
      } else {
        moving.push(transition);
      }
    }

    context.clearRect(0, 0, canvasSize, canvasSize);
    context.drawImage(ink, 0, 0);
    context.save();
    context.scale(canvasSize / gridSize, canvasSize / gridSize);
    for (const { from, to, start, opacity } of moving) {
      if (now < start) continue;
      const progress = (now - start) / (to.readyAt - start);
      const eased = progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
      const interpolate = (a: number, b: number) => a + (b - a) * eased;
      drawDot(context, {
        x: interpolate(from.x, to.x),
        y: interpolate(from.y, to.y),
        size: interpolate(from.size, to.size),
        color: [
          interpolate(from.color[0], to.color[0]),
          interpolate(from.color[1], to.color[1]),
          interpolate(from.color[2], to.color[2]),
        ],
        readyAt: to.readyAt,
        painted: false,
      }, interpolate(opacity, 1));
    }
    context.restore();
    if (launching) {
      overlay.clearRect(0, 0, canvasSize, canvasSize);
      if (root.painted) launching = false;
      else drawPortraitFlight(overlay, canvasSize, origin, now - started, flightColor);
    }

    transitions = moving;
    canvas.dataset.splits = String(splits);
    if (moving.length) requestPaint();
    else if (splits === maximumSplits) onComplete();
  }

  function split(dot: Dot, now: number) {
    settled!.clearRect(dot.x, dot.y, dot.size, dot.size);
    const size = dot.size / 2;

    for (let y = dot.y; y < dot.y + dot.size; y += size) {
      for (let x = dot.x; x < dot.x + dot.size; x += size) {
        const child = makeDot(x, y, size, now + splitDuration);
        for (let row = y; row < y + size; row += 1) {
          const offset = row * gridSize + x;
          cells.fill(child, offset, offset + size);
        }
        transitions.push({ from: dot, to: child, start: now, opacity: .68 });
      }
    }

    splits += 1;
    requestPaint();
  }

  function contains(dot: Dot, point: Point) {
    const radius = dot.size / 2;
    const dx = point.x - dot.x - radius;
    const dy = point.y - dot.y - radius;
    return dx * dx + dy * dy <= radius * radius;
  }

  function trace(start: Point | undefined, end: Point, now: number) {
    if (splits === maximumSplits) return;

    // Subdivide fast strokes so they reach the small circles between browser events.
    const dx = start ? end.x - start.x : 0;
    const dy = start ? end.y - start.y : 0;
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy)));
    let previous = start;
    for (let step = 1; step <= steps; step += 1) {
      const point = { x: end.x - dx * (1 - step / steps), y: end.y - dy * (1 - step / steps) };
      if (point.x >= 0 && point.x < gridSize && point.y >= 0 && point.y < gridSize) {
        const dot = cells[Math.floor(point.y) * gridSize + Math.floor(point.x)];
        if (dot.size > 1 && dot.painted && contains(dot, point)
          && (!previous || !contains(dot, previous))) {
          split(dot, now);
        }
      }
      previous = point;
    }
  }

  const pointers = new Map<number, { point: Point; overCanvas: boolean }>();

  function track(event: PointerEvent) {
    if (departure) return;
    const previous = pointers.get(event.pointerId);
    if (event.pointerType === 'touch' && !previous && event.type !== 'pointerdown') return;
    const point = { x: event.clientX, y: event.clientY };
    const overCanvas = event.target === canvas;
    pointers.set(event.pointerId, { point, overCanvas });
    if (event.type !== 'pointermove' || (!overCanvas && !previous?.overCanvas)) return;

    const { left, top, width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const toGrid = (position: Point): Point => ({
      x: (position.x - left) * gridSize / width,
      y: (position.y - top) * gridSize / height,
    });
    trace(previous && toGrid(previous.point), toGrid(point), performance.now());
  }

  function release(event: PointerEvent) {
    if (event.type === 'pointercancel' || event.pointerType === 'touch') pointers.delete(event.pointerId);
  }

  const owner = canvas.ownerDocument;
  canvas.addEventListener('pointerdown', track);
  owner.addEventListener('pointermove', track);
  owner.addEventListener('pointerup', release);
  owner.addEventListener('pointercancel', release);
  requestPaint();

  return {
    returnToPhoto(origin, onReturn) {
      // Keep the exact visible mosaic still while the return particles fly home.
      settled.save();
      settled.setTransform(1, 0, 0, 1, 0, 0);
      settled.clearRect(0, 0, canvasSize, canvasSize);
      settled.drawImage(canvas, 0, 0);
      settled.restore();
      departure = { start: performance.now(), origin, onReturn };
      requestPaint();
    },
    dispose() {
      cancelAnimationFrame(frame);
      canvas.removeEventListener('pointerdown', track);
      owner.removeEventListener('pointermove', track);
      owner.removeEventListener('pointerup', release);
      owner.removeEventListener('pointercancel', release);
    },
  };
}

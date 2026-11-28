type Point = { x: number; y: number };

export const portraitArrival = 460;
export const portraitEntrance = 1120;
export const portraitReturn = 620;

// Offsets alternate across the diagonal so the particles peel away as a stream.
const lanes = [-.11, .075, -.045, .14, -.16, .025, -.085, .105, -.025, .05, -.125];

export function drawPortraitFlight(
  context: CanvasRenderingContext2D,
  size: number,
  origin: Point,
  elapsed: number,
  color: string,
  returning = false,
) {
  const button = { x: origin.x * size, y: origin.y * size };
  const center = { x: size / 2, y: size / 2 };
  const start = returning ? center : button;
  const end = returning ? button : center;
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const stagger = returning ? 22 : 36;
  const travel = returning ? 365 : portraitArrival;

  context.save();
  context.fillStyle = color;
  lanes.forEach((lane, index) => {
    const time = (elapsed - index * stagger) / travel;
    if (time < 0 || time > 1) return;

    const radius = size * (.012 + (index % 4) * .004);
    // Fainter preceding beads trace each arc, then shrink into its destination.
    for (let tail = 2; tail >= 0; tail -= 1) {
      const t = time - tail * .045;
      if (t < 0) continue;
      const progress = t * t * (3 - 2 * t);
      const arc = Math.sin(Math.PI * progress) * lane;
      const x = start.x + dx * progress - dy * arc;
      const y = start.y + dy * progress + dx * arc;
      const envelope = Math.min(1, .7 + t * 9, (1 - t) * 8 + (returning ? .7 : 0));

      context.globalAlpha = envelope * (1 - tail * .32);
      context.beginPath();
      context.arc(x, y, radius * (1 - tail * .22) * (.55 + .45 * envelope), 0, 2 * Math.PI);
      context.fill();
    }
  });
  context.restore();
}

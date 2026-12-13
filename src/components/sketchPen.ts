type Point = { x: number; y: number };

export type Sketch = {
  svg: SVGSVGElement;
  x: number;
  y: number;
  width: number;
  reverse: boolean;
  prefix: string;
};

// Measure only at layout changes. All stroke lengths and pen lifts stay in the
// original viewBox, so the on-screen dot uses the exact same scale as the ink.
export function prepareSketch(sketch: Sketch, start: number, routeLength: number) {
  const { svg, x, y, width, reverse } = sketch;
  const item = svg.closest('li')!;
  const view = svg.viewBox.baseVal;
  const scale = width / view.width;
  const span = width / routeLength;
  const paths = Array.from(svg.querySelectorAll<SVGPathElement>('path'));
  // On the return row swap the entrance and exit, but still construct the
  // frame before its contents. Always write the signature left to right.
  const signature = svg.dataset.pen === 'signature';
  if (reverse && !signature) {
    const last = paths.length - 1;
    [paths[0], paths[last]] = [paths[last], paths[0]];
  }
  if (reverse && signature) paths.unshift(paths.pop()!);
  // Measure the two chart states once. The switch stays interactive without
  // changing the scroll distance occupied by the chart or the next sketch.
  const toggle = item.querySelector('input');
  const exit = { x: reverse ? 0 : view.width, y: view.height / 2 };
  function measure(checked: boolean) {
    let cursor: Point = { x: reverse ? view.width : 0, y: view.height / 2 };
    let total = 0;
    const distance = (point: Point) => Math.hypot(point.x - cursor.x, point.y - cursor.y);
    const visible = checked ? paths : paths.filter(path => path.dataset.chart !== 'trend');
    const strokes = visible.map((path, index) => {
      const backward = reverse && (index === 0 || (!signature && index === visible.length - 1));
      const length = path.getTotalLength();
      const dx = !checked && path.dataset.chart === 'knob'
        ? parseFloat(getComputedStyle(path).getPropertyValue('--knob-shift')) || 0 : 0;
      const pointAt = (t: number) => {
        const point = path.getPointAtLength(length * (backward ? 1 - t : t));
        return { x: point.x + dx, y: point.y };
      };
      const from = pointAt(0);
      const lift = cursor;
      // A lifted pen moves quicker than a pen touching paper.
      total += distance(from) * .55;
      const begin = total;
      total += length;
      cursor = pointAt(1);
      return { path, backward, from, lift, begin, end: total, length, pointAt };
    });
    total += distance(exit) * .55;
    return { strokes, cursor, total };
  }
  const full = measure(true);
  const withoutTrend = toggle ? measure(false) : full;
  let plan = full;
  const pagePoint = (point: Point) => ({ x: x + point.x * scale, y: y + (point.y - view.height / 2) * scale });
  function move(from: Point, to: Point, t: number) {
    return pagePoint({ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t });
  }

  // The last dimensions and the exit follow the two finished cogs.
  const turnStart = item === item.parentElement?.firstElementChild ? full.strokes.at(-3)?.begin : undefined;
  let previous = -1;
  let finished = 0;
  let writing: typeof full.strokes[number] | undefined;
  function clearTip() {
    writing?.path.removeAttribute('data-writing');
    writing?.path.style.removeProperty('--remaining');
    writing = undefined;
  }
  function draw(fraction: number) {
    const progress = Math.max(0, Math.min(1, (fraction - start) / span));
    const nextPlan = toggle && !toggle.checked ? withoutTrend : full;
    if (nextPlan !== plan) {
      clearTip();
      for (const path of paths) path.toggleAttribute('data-unwritten', path.dataset.chart !== 'trend' || nextPlan === full);
      plan = nextPlan;
      finished = 0;
    } else if (progress === previous && (progress === 0 || progress === 1)) return;
    previous = progress;
    const { total, strokes, cursor } = plan;
    const at = progress * total;
    // Change only crossed boundaries, even when a fling skips an entire row.
    while (finished < strokes.length && at >= strokes[finished].end) {
      strokes[finished++].path.removeAttribute('data-unwritten');
    }
    while (finished && at < strokes[finished - 1].end) {
      strokes[--finished].path.setAttribute('data-unwritten', '');
    }
    const stroke = strokes[finished];
    const active = stroke && at > stroke.begin ? stroke : undefined;
    if (writing !== active) {
      if (writing && at < writing.end) writing.path.setAttribute('data-unwritten', '');
      clearTip();
      if (active) {
        writing = active;
        writing.path.removeAttribute('data-unwritten');
        writing.path.setAttribute('data-writing', '');
      }
    }
    if (turnStart !== undefined) {
      const t = Math.max(0, (at - turnStart) / (total - turnStart));
      item.style.setProperty('--turn', String(t * t * (3 - 2 * t)));
    }
    // Only notify the text renderer when the pen crosses the caption threshold.
    const state = progress > .04 ? 'started' : 'waiting';
    if (item.dataset.sketch !== state) item.dataset.sketch = state;
    item.toggleAttribute('data-drawn', progress === 1);
    if (progress === 0 || progress === 1) return;
    if (!stroke) return move(cursor, exit, (at - strokes.at(-1)!.end) / (total - strokes.at(-1)!.end));
    if (!active) {
      const last = strokes[finished - 1]?.end ?? 0;
      return move(stroke.lift, stroke.from, stroke.begin === last ? 1 : (at - last) / (stroke.begin - last));
    }
    const done = (at - active.begin) / active.length;
    active.path.style.setProperty('--remaining', String((1 - done) * (active.backward ? -1 : 1)));
    return pagePoint(active.pointAt(done));
  }

  function reset() {
    clearTip();
    for (const path of paths) path.removeAttribute('data-unwritten');
    item.removeAttribute('data-drawn');
    item.removeAttribute('data-sketch');
    item.style.removeProperty('--turn');
  }
  for (const path of paths) path.setAttribute('data-unwritten', '');
  return { draw, reset, start, end: start + span, distance: full.total * scale };
}

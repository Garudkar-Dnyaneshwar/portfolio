const svgNamespace = 'http://www.w3.org/2000/svg';

// Open top contour, registered to the alpha silhouette of the existing portrait (100 × 100).
const portraitContour = 'M48 7C57 6 66 16 70 27L73 44C74 49 76 53 80 56'
  + 'C85 54 89 53 92 55L94 60L100 65'
  + 'M48 7C43 7 29 11 24 17C18 19 16 28 23 32L25 47L27 49L26 51L26 57'
  + 'C28 59 32 60 35 61L36 67C37 73 39 73 45 72L38 76C33 80 30 87 27 100';

const portraitSilhouette = 'M48 7C57 6 66 16 70 27L73 44C74 49 76 53 80 56'
  + 'C85 54 89 53 92 55L94 60L100 65L100 100L27 100C30 87 33 80 38 76L45 72'
  + 'C39 73 37 73 36 67L35 61C32 60 28 59 26 57L26 51L27 49L25 47'
  + 'L23 32C16 28 18 19 24 17C29 11 43 7 48 7Z';

const pixel = (value: number) => Math.round(value * 2) / 2;

type Ink = ReturnType<typeof createInk>;

function inkBounds(box: DOMRect, origin: DOMRect) {
  return { x: pixel(box.left - origin.left), y: pixel(box.top - origin.top), w: pixel(box.width), h: pixel(box.height) };
}

function roundedOutline(x: number, y: number, w: number, h: number, radius: number) {
  const r = Math.max(0, Math.min(radius, w / 2, h / 2));
  return `M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}`
    + `Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}`
    + `V${y+r}Q${x} ${y} ${x+r} ${y}Z`;
}

function drawSurface(element: Element, ink: Ink, delay: number, layered = false) {
  const { x, y, w, h } = inkBounds(element.getBoundingClientRect(), ink.origin);
  if (w < 3 || h < 3 || !element.getClientRects().length) return;
  const corner = getComputedStyle(element).borderTopLeftRadius;
  const n = parseFloat(corner) || 0;
  const radius = corner.endsWith('%') ? Math.min(w, h) * n / 100 : n;
  ink.stroke(roundedOutline(x, y, w, h, radius), layered ? 1.2 : 1, layered ? .76 : .62, delay, 290);
  if (layered) {
    // Keep the lower edge registered to the face as the surface fills.
    const r = Math.min(radius, h / 2, w / 2);
    ink.stroke(
      `M${x} ${y+h-r}v3Q${x} ${y+h+3} ${x+r} ${y+h+3}H${x+w-r}`
      + `Q${x+w} ${y+h+3} ${x+w} ${y+h-r+3}v-3`,
      1, .45, delay + 55, 250,
    );
  }
}

function drawControl(element: Element, ink: Ink, delay: number, layered = false) {
  drawSurface(element, ink, delay, layered);
  const source = element.querySelector('svg[viewBox]');
  if (!source || source.querySelector('defs, use, [id]')) return;
  const { x, y, w, h } = inkBounds(source.getBoundingClientRect(), ink.origin);
  if (w < 2 || h < 2) return;
  const icon = document.createElementNS(svgNamespace, 'svg');
  icon.setAttribute('viewBox', source.getAttribute('viewBox')!);
  icon.setAttribute('data-wireframe-icon', '');
  icon.setAttribute('x', String(x));
  icon.setAttribute('y', String(y));
  icon.setAttribute('width', String(w));
  icon.setAttribute('height', String(h));
  icon.append(...Array.from(source.children, part => part.cloneNode(true)));
  ink.svg.append(icon);
  ink.animations.push(icon.animate([{ opacity: 0 }, { opacity: 1 }], {
    delay: delay + 105, duration: 170, fill: 'both', easing: 'ease-out',
  }));
}

function drawGuides(element: Element, ink: Ink, delay: number) {
  const { x, y, w, h } = inkBounds(element.getBoundingClientRect(), ink.origin);
  if (w < 30 || h < 22) return;
  const corner = Math.min(13, h / 4);
  const right = x + w;
  const bottom = y + h;
  ink.stroke(
    `M${x} ${y + corner}V${y}h${corner}M${right - corner} ${y}H${right}v${corner}`
    + `M${right} ${bottom - corner}V${bottom}h-${corner}M${x + corner} ${bottom}H${x}v-${corner}`,
    1, .58, delay, 260,
  );
  ink.stroke(
    `M${x + corner} ${y}H${right - corner}M${x} ${y + corner}V${bottom - corner}`,
    .75, .24, delay + 20, 270,
  );
}

let typeMeasure: CanvasRenderingContext2D | null | undefined;

function fontAscent(style: CSSStyleDeclaration) {
  if (typeMeasure === undefined) typeMeasure = document.createElement('canvas').getContext('2d');
  if (typeMeasure) {
    typeMeasure.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const ascent = typeMeasure.measureText('Hg').fontBoundingBoxAscent;
    if (Number.isFinite(ascent)) return ascent;
  }
  return parseFloat(style.fontSize) * .95;
}

function drawType(element: HTMLElement, ink: Ink, delay: number) {
  const heading = element.matches('h1, h2, h3, h4, dt, .hero-statement');
  const isLabel = element.matches('.chapter-label, .role-year-label, .role-dates, .hero-role');
  const type = document.createElementNS(svgNamespace, 'g');
  type.setAttribute('data-wireframe-type', '');
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, node =>
    node.textContent?.trim() && !node.parentElement?.closest('[hidden], .sr-only, svg')
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
  );
  const range = document.createRange();
  let segments = '';
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement!;
    const glyphs = heading || isLabel || !!parent.closest('button, a');
    const style = glyphs ? getComputedStyle(parent) : null;
    const ascent = style ? fontAscent(style) : 0;
    for (const word of (node.textContent ?? '').matchAll(/\S+/g)) {
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      const rects = range.getClientRects();
      if (style && rects.length === 1 && rects[0].width > 1) {
        const { x, y, w } = inkBounds(rects[0], ink.origin);
        const text = document.createElementNS(svgNamespace, 'text');
        text.textContent = word[0];
        text.setAttribute('x', String(x));
        text.setAttribute('y', String(y + ascent));
        text.setAttribute('textLength', String(w));
        text.setAttribute('lengthAdjust', 'spacingAndGlyphs');
        text.setAttribute('stroke-width', heading ? '.9' : '.65');
        text.style.fontFamily = style.fontFamily;
        text.style.fontSize = style.fontSize;
        text.style.fontWeight = style.fontWeight;
        type.append(text);
      } else {
        for (const rect of rects) {
          const { x, y, w, h } = inkBounds(rect, ink.origin);
          if (w < 2 || h < 2) continue;
          const line = pixel(y + h * .71);
          segments += `M${x} ${line}h${Math.max(1, w - 1.2)}`;
        }
      }
    }
  }
  ink.stroke(segments, 1.15, .59, delay + 36, 245);
  if (type.childElementCount) {
    ink.svg.append(type);
    ink.animations.push(type.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 200, delay: delay + 85, fill: 'both', easing: 'ease-out',
    }));
  }
}

function drawMedia(element: Element, ink: Ink, delay: number) {
  drawSurface(element, ink, delay, true);
  const { x, y, w, h } = inkBounds(element.getBoundingClientRect(), ink.origin);
  const guides = [1, 2, 3].map(step => {
    const xx = x + w * step / 4;
    const yy = y + h * step / 4;
    return `M${xx} ${y + 5}V${y + h - 5}M${x + 5} ${yy}H${x + w - 5}`;
  });
  ink.stroke(guides.join(''), .8, .26, delay + 45, 280);
}

function drawPortraitMesh(photo: DOMRect, ink: Ink, delay: number) {
  const { x, y, w, h } = inkBounds(photo, ink.origin);
  if (w < 8 || h < 8) return;
  const fit = (path: string) => path.replace(/(\d+) (\d+)/g, (_, xx: string, yy: string) =>
    `${pixel(x + w * Number(xx) / 100)} ${pixel(y + h * Number(yy) / 100)}`,
  );
  const clip = document.createElementNS(svgNamespace, 'clipPath');
  clip.id = 'opening-wireframe-portrait-clip';
  const silhouette = document.createElementNS(svgNamespace, 'path');
  silhouette.setAttribute('d', fit(portraitSilhouette));
  silhouette.setAttribute('fill', 'black');
  clip.append(silhouette);
  ink.svg.append(clip);
  const grid = [1, 2, 3, 4, 5, 6].map(step => {
    const xx = x + w * step / 7;
    const yy = y + h * step / 7;
    return `M${xx} ${y}V${y+h}M${x} ${yy}H${x+w}M${x} ${yy}L${x+w} ${yy-h}`
      + `M${x} ${yy+h}L${x+w} ${yy}`;
  }).join('');
  const mesh = ink.stroke(grid, .75, .3, delay + 50, 290);
  mesh?.setAttribute('clip-path', `url(#${clip.id})`);
  ink.stroke(fit(portraitContour), 1.35, .85, delay + 25, 315);
}

function createInk(host: HTMLElement, box: DOMRect, kind: 'hero' | 'row') {
  const origin = host.getBoundingClientRect();
  // Absolute insets start inside the host's border and follow its scrolling content.
  const left = origin.left + host.clientLeft - host.scrollLeft;
  const top = origin.top + host.clientTop - host.scrollTop;
  const width = Math.ceil(box.width);
  const height = Math.ceil(box.height);
  const svg = document.createElementNS(svgNamespace, 'svg');
  svg.setAttribute('data-wireframe-ink', kind);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.setAttribute('width', String(width));
  svg.setAttribute('height', String(height));
  svg.setAttribute('viewBox', `${box.left - left} ${box.top - top} ${width} ${height}`);
  svg.style.left = `${box.left - left}px`;
  svg.style.top = `${box.top - top}px`;

  const animations: Animation[] = [];
  function stroke(d: string, width: number, opacity: number, delay: number, drawTime: number) {
    if (!d) return;
    const path = document.createElementNS(svgNamespace, 'path');
    path.setAttribute('d', d);
    path.setAttribute('pathLength', '1');
    path.setAttribute('stroke-width', String(width));
    path.setAttribute('opacity', String(opacity));
    path.setAttribute('vector-effect', 'non-scaling-stroke');
    svg.append(path);
    animations.push(path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
      duration: drawTime, delay, easing: 'cubic-bezier(.24,.64,.32,1)', fill: 'both',
    }));
    return path;
  }
  return { svg, origin: new DOMRect(left, top), stroke, animations };
}

const rowDuration = 1700;
const rowOffset = (milliseconds: number) => milliseconds / rowDuration;
const heroDuration = 1220;

/** Draw a row in its own reading slot, including inside sticky career cards. */
export function drawWireframeRow(row: HTMLElement, delay: number, onFinish: () => void) {
  const host = row.offsetParent instanceof HTMLElement ? row.offsetParent : document.body;
  const box = row.getBoundingClientRect();
  const ink = createInk(host, box, 'row');
  const { svg, animations } = ink;
  const action = row.matches('a,button');
  const controls = Array.from(row.querySelectorAll('button, a')).filter(control => !control.closest('[hidden]'));
  const media = row.querySelector('[role="img"], canvas');
  const card = row.matches('h3') ? row.closest('.experience-list > li') : null;
  if (card) drawSurface(card, ink, delay, true);
  if (action) drawControl(row, ink, delay, row.classList.contains('perspective-career'));
  if (media) {
    drawMedia(media, ink, delay);
  } else {
    controls.forEach(control => drawControl(control, ink, delay));
    if (!card && row.matches('h2') && row.parentElement) drawGuides(row.parentElement, ink, delay);
    drawType(row, ink, delay);
  }
  host.append(svg);
  animations.push(svg.animate([
    { opacity: 1 },
    { opacity: 1, offset: rowOffset(570) },
    { opacity: 0, offset: rowOffset(1010) },
    { opacity: 0 },
  ], { duration: rowDuration, delay, fill: 'both' }));

  const fadeOnly = action || row.dataset.appear === 'fade' || row.querySelector('a, button, input, select, textarea, summary');
  const mask = (right: string) => fadeOnly ? {} : { clipPath: `inset(-.2em ${right} -.2em -.2em)` };
  const content = row.animate([
    { opacity: 0, ...mask('100%') },
    { opacity: 0, ...mask('100%'), offset: rowOffset(450) },
    { opacity: 1, ...mask('78%'), offset: rowOffset(640) },
    { opacity: 1, ...mask('-.25em'), offset: rowOffset(1080) },
    { opacity: 1, ...mask('-.25em') },
  ], { duration: rowDuration, delay, fill: 'backwards' });
  content.onfinish = onFinish;
  return () => {
    content.onfinish = null;
    content.cancel();
    animations.forEach(animation => animation.cancel());
    svg.remove();
  };
}

export function drawWireframeHero(host: HTMLElement, rows: HTMLElement[], onFinish: () => void, brief = false) {
  host.dataset.wireframeActive = '';
  const ink = createInk(host, host.getBoundingClientRect(), 'hero');
  const { svg, origin, stroke, animations } = ink;
  let waveInk: SVGRectElement | undefined;
  const identity = host.querySelector('.hero-identity')?.getBoundingClientRect();
  const dot = document.querySelector('[data-journey-origin]')?.getBoundingClientRect();
  const wave = document.querySelector<SVGRectElement>('.header-wave-base');
  if (wave?.parentElement && dot) {
    const edge = wave.getBoundingClientRect();
    const pivot = (dot.left + dot.width / 2 - edge.left) / Math.max(1, edge.width) * 100;
    waveInk = wave.cloneNode() as SVGRectElement;
    waveInk.removeAttribute('class');
    waveInk.setAttribute('data-wireframe-wave', '');
    waveInk.style.transformOrigin = `${pivot}% center`;
    wave.parentElement.append(waveInk);
    animations.push(waveInk.animate([
      { transform: 'scaleX(0)', opacity: .75 },
      { transform: 'scaleX(1)', opacity: .55, offset: .58 },
      { transform: 'scaleX(1)', opacity: 0 },
    ], { duration: 720, easing: 'ease-out', fill: 'both' }));
  }
  if (identity) {
    const x = pixel(identity.left - origin.left);
    const y = pixel(identity.bottom - origin.top - .5);
    const startX = dot ? pixel(dot.left + dot.width / 2 - origin.left) : x;
    const startY = dot ? pixel(dot.top + dot.height / 2 - origin.top) : y;
    const endX = pixel(identity.right - origin.left);
    const gutter = Math.max(12 - origin.left, x - 28);
    const bend = Math.min(10, Math.max(4, (y - startY) / 3));
    stroke(
      `M${startX} ${startY}H${gutter + bend}Q${gutter} ${startY} ${gutter} ${startY + bend}`
      + `V${y - bend}Q${gutter} ${y} ${gutter + bend} ${y}H${endX}`, 1, .62, 0, 330,
    );
  }

  rows.forEach(row => {
    const title = row.matches('.hero-statement');
    const portrait = row.classList.contains('portrait-art');
    const action = row.matches('a');
    let delay = 150;
    if (portrait || action) delay += 130;
    const b = row.getBoundingClientRect();
    const x = pixel(b.left - origin.left);
    const y = pixel(b.top - origin.top);
    const w = pixel(b.width);
    const h = pixel(b.height);

    if (portrait) {
      const a = pixel(x + w * .07);
      const c = pixel(x + w * .92);
      const t = pixel(y + h * .07);
      const f = pixel(y + h * .93);
      stroke(
        `M${a - 7} ${f - 18}V${t + 12}L${c} ${t}H${c + 7}V${t + 19}`
        + `M${c + 7} ${f - 32}V${f - 12}L${a - 7} ${f}`,
        1, .45, delay, 305,
      );
      const photo = row.querySelector('img')?.getBoundingClientRect();
      if (photo) {
        const plane = row.querySelector('.portrait-backdrop');
        if (plane) drawSurface(plane, ink, delay, true);
        drawPortraitMesh(photo, ink, delay);
      }
      stroke(`M${a - 11} ${t + 12}h8m-4 -4v8M${c + 3} ${f - 12}h8m-4 -4v8`, 1.2, .66, delay + 125, 200);
    } else {
      if (title && row.parentElement) drawGuides(row.parentElement, ink, 80);
      if (action) drawControl(row, ink, delay, row.classList.contains('hero-action-experience'));
      drawType(row, ink, title ? 100 : delay);
    }

    // The portrait mesh finishes around 620 ms. Hold the assembled layout before filling it.
    const start = row.matches('.hero-identity > *') ? 755 : title ? 780
      : portrait || action ? 850 : row.matches('.hero-location') ? 885 : 820;
    animations.push(row.animate([{ opacity: 0 }, { opacity: 1 }], {
      delay: start, duration: 320, easing: 'ease-out', fill: 'both',
    }));
  });

  host.append(svg);
  const dissolve = svg.animate([
    { opacity: 1 },
    { opacity: 1, offset: 830 / heroDuration },
    { opacity: 0 },
  ], { duration: heroDuration, fill: 'both' });
  if (brief) {
    // Keep the wave, type, drawing and final fill on one clock.
    for (const animation of [...animations, dissolve]) animation.playbackRate = 2;
  }
  const finish = () => {
    dissolve.onfinish = null;
    dissolve.cancel();
    animations.forEach(animation => animation.cancel());
    svg.remove();
    waveInk?.remove();
    delete host.dataset.wireframeActive;
  };
  dissolve.onfinish = onFinish;
  return finish;
}

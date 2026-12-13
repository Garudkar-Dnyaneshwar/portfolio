'use client';

import { portfolioPath } from '@/lib/portfolio-path';
import { type CSSProperties, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { scrollLineDotRadius } from '@/lib/journeyDots';
import { prepareSketch, type Sketch } from './sketchPen';
import styles from './JourneyThread.module.css';

type Point = { x: number; y: number };
type Drawing = { before: string; after: string; y: number; row?: number };
type ClosingRoute = {
  frame: HTMLElement;
  top: number;
  height: number;
  wheels: string;
  wheelHubs: string;
  approach: string;
  road: string;
  roadOcclusion: string;
  startScroll: number;
  captionStartScroll: number;
  wheelsEndScroll: number;
  rideStartScroll: number;
  endScroll: number;
};
type Route = {
  width: number;
  height: number;
  path: string;
  guide: string;
  turns: string;
  drawings: Drawing[];
  sketches: Sketch[];
  careerRail: { start: number; end: number } | null;
  start: Point;
  topOnPage: number;
  viewportHeight: number;
  closing: ClosingRoute | null;
};

// The road, ridge and occlusion were traced on this grid. Image exports can
// change resolution while preserving the same 3:1 composition.
const LANDSCAPE_COORDINATES = { width: 2040, height: 680 };
const FOOTER_STROKE_OVERLAP = 2;

function plotClosingRoute(gutter: number, viewport: number, mainBottom: number, image: HTMLImageElement): ClosingRoute | null {
  const frame = image.closest<HTMLElement>('[data-journey-ride-frame]');
  const caption = frame?.querySelector('[data-journey-ride-note]');
  const pass = frame?.parentElement?.getBoundingClientRect();
  const footer = image.closest('footer')?.getBoundingClientRect();
  const landscape = image.getBoundingClientRect();
  const { width: sourceWidth, height: sourceHeight } = LANDSCAPE_COORDINATES;
  if (!frame || !caption || !pass || !footer || !landscape.width || !landscape.height || !image.naturalWidth) return null;
  if (image.naturalWidth * sourceHeight !== image.naturalHeight * sourceWidth) return null;
  const frameBounds = frame.getBoundingClientRect();
  const note = caption.getBoundingClientRect();

  // Map the road's source-image coordinates through the same cover crop as the image.
  const scale = Math.max(landscape.width / sourceWidth, landscape.height / sourceHeight);
  const width = sourceWidth * scale;
  const height = sourceHeight * scale;
  const [positionX, positionY] = getComputedStyle(image).objectPosition.split(' ').map(value => Number.parseFloat(value) / 100);
  // Overlap the two strokes so their join stays solid on fractional pixels.
  const leadHeight = pass.top - mainBottom + FOOTER_STROKE_OVERLAP;
  const artTop = landscape.top - frameBounds.top + leadHeight;
  const cropX = landscape.left - frameBounds.left + (landscape.width - width) * positionX;
  const cropY = artTop + (landscape.height - height) * positionY;
  const point = (x: number, y: number) => `${cropX + x * scale} ${cropY + y * scale}`;
  // Start just behind the distant cliff and follow the road as it emerges.
  const entrance = { x: 1124, y: 397 };
  const roadX = cropX + entrance.x * scale;
  const roadStart = cropY + entrance.y * scale;
  // Follow the road's initial heading as it emerges from the cliff.
  const entranceLine = (distance: number) => point(entrance.x + 18 * distance, entrance.y + 2 * distance);
  const roadEnd = cropY + 586 * scale;
  if (![cropX, cropY, roadX, roadStart, roadEnd].every(Number.isFinite)) return null;
  if (roadStart < artTop + 10 || roadEnd > artTop + landscape.height - 24) return null;

  const hold = Math.max(0, pass.height - frameBounds.height);
  const scrollBottom = footer.bottom + window.scrollY - viewport;
  // Leave the completed trail and rider in view before the visitor reaches the end.
  const endScroll = Math.floor(scrollBottom - Math.min(164, hold * .15));
  const startScroll = Math.max(0, Math.min(footer.top + window.scrollY - viewport * .62, endScroll - 160));
  if (endScroll <= startScroll) return null;
  // Give the ridge turn part of the sticky travel before the rider emerges.
  const firstView = hold > 0
    ? pass.top + window.scrollY + frameBounds.height - viewport - 20 + Math.min(160, hold * .14)
    : pass.top + window.scrollY + roadStart - leadHeight - viewport + 18;
  const rideStartScroll = Math.max(startScroll + 1, Math.min(endScroll - 32, firstView));
  const wheelsEndScroll = startScroll + (rideStartScroll - startScroll) * .57;
  const captionStartScroll = startScroll + (wheelsEndScroll - startScroll) * .62;

  const wheelRadius = Math.min(24, Math.max(20, landscape.width * .035));
  const wheelGap = Number.parseFloat(getComputedStyle(caption).getPropertyValue('--ride-wheel-gap')) || 8;
  const wheelBottom = Math.max(
    note.top + note.height / 2 + wheelRadius,
    note.bottom + 8,
  ) - frameBounds.top + leadHeight;
  const rearWheel = note.left - frameBounds.left - wheelRadius - wheelGap;
  const frontWheel = note.right - frameBounds.left + wheelRadius + wheelGap;
  const wheelTop = wheelBottom - 2 * wheelRadius;
  const wheel = (x: number) => [
    `A ${wheelRadius} ${wheelRadius} 0 0 0 ${x} ${wheelTop}`,
    `A ${wheelRadius} ${wheelRadius} 0 0 0 ${x} ${wheelBottom}`,
  ].join(' ');
  const entryTurn = Math.max(3, Math.min(16, (rearWheel - gutter) / 2));
  const exitLead = Math.min(110, (landscape.width - frontWheel) * .65);
  const ridgeEntryX = frontWheel < cropX + 1037 * scale ? 969 : 994;

  const silhouette = (vertices: [number, number][]) =>
    `M ${vertices.map(([x, y]) => point(x, y)).join(' L ')} Z`;

  return {
    frame,
    top: -leadHeight,
    height: frameBounds.height + leadHeight,
    wheels: [
      `M ${gutter} 0 V ${wheelBottom - entryTurn}`,
      `Q ${gutter} ${wheelBottom} ${gutter + entryTurn} ${wheelBottom} H ${rearWheel}`,
      wheel(rearWheel),
      `H ${frontWheel}`,
      wheel(frontWheel),
    ].join(' '),
    wheelHubs: `M ${rearWheel} ${wheelBottom - wheelRadius} h .01 M ${frontWheel} ${wheelBottom - wheelRadius} h .01`,
    approach: [
      `M ${frontWheel} ${wheelBottom}`,
      // Touch the saddle, turn back across the slope, then disappear before the cliff.
      `C ${frontWheel + exitLead} ${wheelBottom} ${point(ridgeEntryX, 254)} ${point(1037, 293)}`,
      `C ${point(1045, 298)} ${point(1056, 298)} ${point(1041, 301)}`,
      `C ${point(999, 309)} ${point(896, 298)} ${point(892, 331)}`,
      `C ${point(889, 353)} ${point(947, 345)} ${point(976, 347)}`,
    ].join(' '),
    road: [
      `M ${roadX} ${roadStart}`,
      `L ${entranceLine(1)}`,
      `C ${entranceLine(1.65)} ${point(1184, 399)} ${point(1184, 406)}`,
      `C ${point(1184, 413)} ${point(1148, 417)} ${point(1130, 422)}`,
      `C ${point(1118, 426)} ${point(1108, 429)} ${point(1108, 436)}`,
      `C ${point(1108, 443)} ${point(1124, 444)} ${point(1141, 450)}`,
      `C ${point(1155, 455)} ${point(1178, 459)} ${point(1178, 467)}`,
      `C ${point(1178, 477)} ${point(1144, 480)} ${point(1120, 485)}`,
      `C ${point(1080, 493)} ${point(1043, 498)} ${point(1000, 510)}`,
      `C ${point(970, 518)} ${point(937, 527)} ${point(914, 542)}`,
      `C ${point(891, 557)} ${point(865, 568)} ${point(854, 586)}`,
    ].join(' '),
    // Hide the bike, headlight and trail behind both foreground silhouettes.
    roadOcclusion: [
      silhouette([[1060, 372], [1122, 372], [1124, 391], [1126, 396], [1129, 401], [1134, 405], [1139, 408], [1060, 408]]),
      silhouette([[1084, 429], [1098, 432], [1107, 434], [1110, 434], [1116, 432], [1122, 435], [1126, 440], [1124, 443], [1121, 446], [1119, 449], [1124, 454], [1084, 456]]),
    ].join(' '),
    startScroll,
    captionStartScroll,
    wheelsEndScroll,
    rideStartScroll,
    endScroll,
  };
}

function drawChapterStory(
  chapter: 'experience' | 'approach' | 'capabilities' | 'about', gutter: number, top: number, width: number, milestones: number,
) {
  const point = (x: number, y: number) => `${Math.round(gutter + x * width / 300)} ${top + y}`;
  const close = (x: number, y: number) => [
    `C ${point(x, y + 12)} ${point(x - 13, 72)} ${point(x - 39, 72)}`,
    `H ${gutter + 12}`, `Q ${gutter} ${top + 72} ${gutter} ${top + 82}`,
  ];

  if (chapter === 'experience') {
    const nodes = Array.from({ length: milestones }, (_, index) => {
      const progress = milestones > 1 ? index / (milestones - 1) : 0;
      const x = 44 + progress * 214;
      const y = Math.round(53 - progress * 35);
      const radius = 3.5;
      const cx = Math.round(gutter + x * width / 300);
      // Pass around each milestone so the pen leaves the center open.
      return [
        `L ${cx - radius} ${top + y}`,
        'a 3.5 3.5 0 0 1 7 0 a 3.5 3.5 0 0 1 -7 0 a 3.5 3.5 0 0 1 7 0',
      ];
    });
    return [
      `Q ${point(0, 57)} ${point(16, 57)}`, ...nodes.flat(),
      `C ${point(277, 15)} ${point(286, 22)} ${point(286, 37)}`,
      ...close(286, 37),
    ];
  }

  const entry = [`Q ${point(0, 38)} ${point(14, 38)}`];
  if (chapter === 'approach') {
    return [
      ...entry,
      // Code brackets, a system with two branches, and two people on one path.
      `L ${point(37, 38)} ${point(49, 27)} ${point(37, 38)} ${point(49, 49)} ${point(37, 38)}`,
      `L ${point(59, 38)} ${point(65, 23)} ${point(53, 53)} ${point(59, 38)}`,
      `L ${point(81, 38)} ${point(69, 27)} ${point(81, 38)} ${point(69, 49)} ${point(81, 38)}`,
      `L ${point(117, 38)} ${point(117, 30)} ${point(134, 30)} ${point(134, 46)} ${point(117, 46)}`,
      `L ${point(117, 38)} ${point(134, 38)} ${point(146, 38)} ${point(146, 24)} ${point(158, 24)}`,
      `L ${point(158, 16)} ${point(176, 16)} ${point(176, 32)} ${point(158, 32)} ${point(158, 24)}`,
      `L ${point(146, 24)} ${point(146, 52)} ${point(158, 52)} ${point(158, 44)} ${point(176, 44)}`,
      `L ${point(176, 60)} ${point(158, 60)} ${point(158, 52)} ${point(146, 52)} ${point(146, 38)}`,
      `L ${point(204, 38)}`,
      `Q ${point(217, 38)} ${point(217, 52)}`,
      `L ${point(219, 52)}`, `Q ${point(220, 36)} ${point(232, 36)}`,
      `L ${point(232, 31)}`, 'a 6 6 0 1 0 0 -12 a 6 6 0 1 0 0 12',
      `L ${point(232, 36)}`, `Q ${point(244, 36)} ${point(245, 52)}`,
      `Q ${point(246, 36)} ${point(258, 36)}`,
      `L ${point(258, 31)}`, 'a 6 6 0 1 0 0 -12 a 6 6 0 1 0 0 12',
      `L ${point(258, 36)}`, `Q ${point(270, 36)} ${point(272, 52)}`,
      ...close(272, 52),
    ];
  }

  if (chapter === 'capabilities') {
    return [
      ...entry,
      // The combination wrench leads into a microchip on the same line.
      `L ${point(30, 38)}`,
      `Q ${point(25, 31)} ${point(29, 22)}`,
      `L ${point(39, 30)} ${point(48, 30)} ${point(51, 22)} ${point(43, 14)}`,
      `Q ${point(59, 14)} ${point(62, 29)}`,
      `L ${point(103, 29)}`,
      `C ${point(109, 16)} ${point(128, 18)} ${point(130, 35)}`,
      `C ${point(131, 51)} ${point(110, 58)} ${point(103, 43)}`,
      `L ${point(61, 43)}`,
      `Q ${point(44, 55)} ${point(30, 38)}`,
      `Q ${point(44, 55)} ${point(61, 43)}`,
      `L ${point(103, 43)} ${point(109, 40)}`,
      `L ${point(109, 32)} ${point(117, 28)} ${point(124, 32)} ${point(124, 40)} ${point(117, 44)} ${point(109, 40)}`,
      `L ${point(117, 44)} ${point(124, 40)} ${point(168, 40)} ${point(168, 27)}`,
      `Q ${point(168, 22)} ${point(173, 22)}`,
      `L ${point(184, 22)} ${point(184, 14)} ${point(184, 22)} ${point(202, 22)} ${point(202, 14)} ${point(202, 22)}`,
      `L ${point(220, 22)} ${point(220, 14)} ${point(220, 22)} ${point(231, 22)}`,
      `Q ${point(236, 22)} ${point(236, 27)}`,
      `L ${point(236, 33)} ${point(248, 33)} ${point(236, 33)} ${point(236, 47)} ${point(248, 47)} ${point(236, 47)} ${point(236, 53)}`,
      `Q ${point(236, 58)} ${point(231, 58)}`,
      `L ${point(220, 58)} ${point(220, 66)} ${point(220, 58)} ${point(202, 58)} ${point(202, 66)} ${point(202, 58)}`,
      `L ${point(184, 58)} ${point(184, 66)} ${point(184, 58)} ${point(173, 58)}`,
      `Q ${point(168, 58)} ${point(168, 53)}`,
      `L ${point(168, 40)} ${point(188, 40)} ${point(188, 31)} ${point(216, 31)} ${point(216, 49)} ${point(188, 49)} ${point(188, 40)}`,
      `L ${point(196, 40)} ${point(200, 36)} ${point(205, 44)} ${point(209, 40)} ${point(236, 40)} ${point(265, 39)}`,
      ...close(265, 39),
    ];
  }

  const teeth = Array.from({ length: 32 }, (_, index) => {
    const angle = Math.PI + index * Math.PI / 16;
    const radius = index % 4 < 2 ? 17 : 23;
    return point(77 + Math.cos(angle) * radius, Math.round(38 + Math.sin(angle) * radius));
  });
  return [
    ...entry,
    // A mechanical gear feeds into a terminal prompt.
    `L ${teeth.join(' ')} ${teeth[0]}`,
    `L ${point(70, 38)}`, 'a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
    `L ${point(60, 38)}`,
    `C ${point(51, 72)} ${point(108, 71)} ${point(119, 48)}`,
    `Q ${point(125, 38)} ${point(138, 38)}`,
    `L ${point(150, 38)} ${point(144, 32)} ${point(150, 38)} ${point(144, 44)} ${point(150, 38)}`,
    `L ${point(174, 38)} ${point(174, 18)} ${point(272, 18)} ${point(272, 58)} ${point(174, 58)} ${point(174, 38)}`,
    `L ${point(193, 38)} ${point(187, 29)} ${point(197, 38)} ${point(187, 47)} ${point(197, 38)}`,
    `L ${point(205, 38)} ${point(205, 47)} ${point(225, 47)} ${point(205, 47)} ${point(205, 38)}`,
    `L ${point(197, 38)} ${point(174, 38)} ${point(174, 58)}`,
    `C ${point(174, 68)} ${point(166, 72)} ${point(150, 72)}`,
    `H ${gutter + 12}`, `Q ${gutter} ${top + 72} ${gutter} ${top + 82}`,
  ];
}

function plotCareerRail(chapter: HTMLElement, main: DOMRect, gutter: number, afterDrawing: number) {
  const list = chapter.querySelector('.experience-list');
  const year = list?.querySelector('.role-year');
  if (!list || !year) return null;
  const bounds = list.getBoundingClientRect();
  const dot = getComputedStyle(year, '::before');
  const x = year.getBoundingClientRect().left - main.left + parseFloat(dot.left) + parseFloat(dot.width) / 2;
  const top = bounds.top - main.top;
  const end = bounds.bottom - main.top;
  const bend = 32;
  const start = top - bend;
  if (!Number.isFinite(x) || start < afterDrawing || bounds.height <= bend) return null;
  // The end turn fits within the list's existing 64px runway after the last card.
  return { start, end, commands: [
    `V ${start}`,
    `C ${gutter} ${top - bend / 2} ${x} ${top - bend / 2} ${x} ${top}`,
    `V ${end - bend}`,
    `C ${x} ${end - bend / 2} ${gutter} ${end - bend / 2} ${gutter} ${end}`,
  ] };
}

// Each illustration occupies a straight interval in the page distance map.
// Clip that interval out of the page stroke and paint its actual strokes locally.
function drawingRows(chapter: HTMLElement, bounds: DOMRect) {
  const rows: { y: number; sketches: Sketch[] }[] = [];
  for (const svg of chapter.querySelectorAll<SVGSVGElement>('svg[data-pen]')) {
    const box = svg.getBoundingClientRect();
    if (!box.width) continue;
    const y = box.top + box.height / 2 - bounds.top;
    if (!rows.length || Math.abs(rows.at(-1)!.y - y) > 1) rows.push({ y, sketches: [] });
    rows.at(-1)!.sketches.push({
      svg, x: box.left - bounds.left, y, width: box.width, reverse: rows.length % 2 === 0, prefix: '',
    });
  }
  return rows;
}

function plotRoute(main: HTMLElement, chapters: HTMLElement[], landscape: HTMLImageElement | null): Route | null {
  const bounds = main.getBoundingClientRect();
  const width = main.clientWidth;
  const height = bounds.height;
  const opening = chapters[0]?.getBoundingClientRect();
  if (!opening || !width || !height) return null;

  const edge = opening.left - bounds.left;
  const gutter = Math.max(12, edge - 28);
  const narrow = width <= 800;
  const singleColumnCareer = window.matchMedia('(max-width: 900px)').matches;
  const start = { x: edge + (narrow ? 18 : 48), y: 10 };
  const path = [`M ${start.x} ${start.y}`, `H ${gutter + 10}`, `Q ${gutter} 10 ${gutter} 20`];
  const guide = [...path];
  const drawings: Drawing[] = [];
  const sketches: Route['sketches'] = [];
  const turns: string[] = [];
  let careerRail: Route['careerRail'] = null;
  const add = (...commands: string[]) => {
    path.push(...commands);
    guide.push(...commands);
  };
  const recordDrawing = (start: number, y: number, row?: number) => {
    drawings.push({ before: path.slice(0, start).join(' '), after: path.join(' '), y, row });
  };

  for (const chapter of chapters) {
    if (!chapter.id) continue;
    const chapterBounds = chapter.getBoundingClientRect();
    const top = Math.round(chapterBounds.top - bounds.top);

    // All turns clear the section's first content, including its entry motion.
    const inset = Number.parseFloat(getComputedStyle(chapter).paddingTop);
    if (inset < 36) continue;
    const depth = Math.min(44, Math.floor(inset - 10));
    const middle = top + Math.round(depth / 2);

    if (chapter.id === 'contact') {
      const x = gutter + (narrow ? 46 : 82);
      const y = top + depth - 32;
      const wing = narrow ? 42 : 54;
      const nose = x + wing;
      const returnY = y + 50;
      add(`V ${y + 2}`);
      const drawingStart = path.length;
      add(`Q ${gutter} ${y + 21} ${gutter + 20} ${y + 20}`,
        `Q ${x - 14} ${y + 18} ${x} ${y + 15}`);
      // Exit from the folded tail and rejoin the gutter above the Contact label.
      path.push(`L ${nose} ${y}`, `L ${nose - 10} ${y + 29}`,
        `L ${x + 21} ${y + 22}`, `L ${x + 14} ${y + 28}`,
        `L ${x + 12} ${y + 19}`, `L ${nose} ${y}`, `L ${x} ${y + 15}`,
        `L ${x + 12} ${y + 19}`,
        `C ${x - 7} ${y + 33} ${gutter + 30} ${y + 36} ${gutter + 14} ${y + 36}`,
        `Q ${gutter} ${y + 36} ${gutter} ${returnY}`);
      recordDrawing(drawingStart, y + 20);
      break;
    }

    if (chapter.id === 'one-line') {
      const rows = drawingRows(chapter, bounds);
      if (rows.length) {
        const right = chapterBounds.right - bounds.left;
        add(`V ${rows[0].y - 18}`);
        for (const [index, row] of rows.entries()) {
          const x = index % 2 ? gutter : right;
          const sign = index % 2 ? -1 : 1;
          const start = path.length;
          const nextY = rows[index+1]?.y ?? chapterBounds.bottom - bounds.top - 24;
          if (index === 0) path.push(`q 0 18 18 18`);
          for (const sketch of row.sketches) {
            path.push(`H ${sketch.reverse ? sketch.x + sketch.width : sketch.x}`);
            sketches.push({ ...sketch, prefix: path.join(' ') });
            path.push(`h ${sign * sketch.width}`);
          }
          if (index < rows.length - 1) {
            turns.push(`M ${x-sign*16} ${row.y} q ${sign*16} 0 ${sign*16} 16 V ${nextY-16} q 0 16 ${-sign*16} 16`);
          }
          path.push(`H ${x-sign*16} q ${sign*16} 0 ${sign*16} 16`);
          recordDrawing(start, row.y, index);
          path.push(`V ${nextY-16}`);
          if (index < rows.length-1 || x === right) path.push(`q 0 16 ${-sign*16} 16`);
          if (index === rows.length-1 && x === right) path.push(`H ${gutter+16} q -16 0 -16 16`);
        }
        guide.push(`M ${gutter} ${chapterBounds.bottom - bounds.top - (rows.length % 2 ? 8 : 40)}`);
        continue;
      }
    }

    if (chapter.id === 'experience' || chapter.id === 'approach' || chapter.id === 'capabilities' || chapter.id === 'about') {
      const milestoneCount = chapter.id === 'experience' ? chapter.querySelectorAll('[data-role-link]').length : 0;
      add(`V ${top + 18}`);
      const drawingStart = path.length;
      path.push(...drawChapterStory(chapter.id, gutter, top, Math.min(chapterBounds.width, 350), milestoneCount));
      recordDrawing(drawingStart, top + 40);
      guide.push(`M ${gutter} ${top + 82}`);
      if (chapter.id === 'experience' && singleColumnCareer) {
        const sharedRail = plotCareerRail(chapter, bounds, gutter, top + 82);
        if (sharedRail) {
          const { start, end, commands } = sharedRail;
          add(...commands);
          careerRail = { start, end };
        }
      }
      continue;
    }

    const reach = edge + (narrow ? 12 : 42);
    add(`V ${top}`,
      `C ${gutter} ${top + 15} ${reach} ${top + 2} ${reach} ${middle}`,
      `S ${gutter} ${top + depth - 13} ${gutter} ${top + depth}`);
  }

  // The visible ink enters Contact after the plane, without a guide ahead of it.
  path.push(`V ${height}`);
  const viewportHeight = document.documentElement.clientHeight;
  return {
    width, height, path: path.join(' '), guide: guide.join(' '), turns: turns.join(' '), drawings, sketches, start, careerRail,
    topOnPage: bounds.top + window.scrollY,
    viewportHeight,
    closing: landscape ? plotClosingRoute(gutter, viewportHeight, bounds.bottom, landscape) : null,
  };
}

/** Geometry follows document reflow; marker positions share the ink's scroll map. */
export function JourneyThread() {
  const closingInk = useId();
  const element = useRef<SVGSVGElement>(null);
  const ink = useRef<SVGPathElement>(null);
  const ruler = useRef<SVGPathElement>(null);
  const pageDot = useRef<SVGCircleElement>(null);
  const footerDot = useRef<SVGCircleElement>(null);
  const wheelPath = useRef<SVGPathElement>(null);
  const approachPath = useRef<SVGPathElement>(null);
  const [route, setRoute] = useState<Route | null>(null);

  useEffect(() => {
    const main = element.current?.parentElement;
    if (!main) return;
    const chapters = Array.from(main.querySelectorAll<HTMLElement>(':scope > section'));
    const landscape = document.querySelector<HTMLImageElement>('[data-journey-landscape]');
    const footer = landscape?.closest('footer');
    const rideFrame = landscape?.closest('[data-journey-ride-frame]');
    const rideNote = rideFrame?.querySelector<HTMLElement>('[data-journey-ride-note]');
    let frame = 0;
    let disposed = false;
    const measure = () => {
      frame = 0;
      if (disposed) return;
      const next = plotRoute(main, chapters, landscape);
      if (!next) return;
      if (next.careerRail) {
        main.style.setProperty('--career-thread-start', `${next.careerRail.start}px`);
        main.style.setProperty('--career-thread-end', `${next.careerRail.end}px`);
      } else {
        main.style.removeProperty('--career-thread-start');
        main.style.removeProperty('--career-thread-end');
      }
      if (rideNote && next.closing) {
        const { captionStartScroll, wheelsEndScroll } = next.closing;
        rideNote.style.setProperty('--ride-caption-start', `${captionStartScroll}px`);
        rideNote.style.setProperty('--ride-caption-span', `${wheelsEndScroll - captionStartScroll}px`);
      }
      setRoute(previous => previous?.width === next.width && previous.height === next.height
        && previous.path === next.path && previous.guide === next.guide && previous.topOnPage === next.topOnPage
        && previous.viewportHeight === next.viewportHeight
        && previous.closing?.frame === next.closing?.frame
        && previous.closing?.wheels === next.closing?.wheels && previous.closing?.wheelsEndScroll === next.closing?.wheelsEndScroll
        && previous.closing?.approach === next.closing?.approach && previous.closing?.road === next.closing?.road
        && previous.closing?.roadOcclusion === next.closing?.roadOcclusion
        && previous.closing?.top === next.closing?.top
        && previous.closing?.height === next.closing?.height
        && previous.closing?.startScroll === next.closing?.startScroll && previous.closing?.endScroll === next.closing?.endScroll
        && previous.closing?.rideStartScroll === next.closing?.rideStartScroll ? previous : next);
      main.dataset.journeyReady = 'true';
    };
    const schedule = () => { if (!frame && !disposed) frame = requestAnimationFrame(measure); };
    const observer = new ResizeObserver(schedule);
    observer.observe(main);
    chapters.forEach(chapter => observer.observe(chapter));
    if (footer && landscape) {
      observer.observe(footer);
      observer.observe(landscape);
      if (rideFrame) observer.observe(rideFrame);
      if (rideNote) observer.observe(rideNote);
      landscape.addEventListener('load', schedule);
    }
    window.addEventListener('resize', schedule, { passive: true });
    schedule();
    void document.fonts.ready.then(schedule);
    return () => {
      disposed = true;
      observer.disconnect();
      landscape?.removeEventListener('load', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      rideNote?.style.removeProperty('--ride-caption-start');
      rideNote?.style.removeProperty('--ride-caption-span');
      main.style.removeProperty('--career-thread-start');
      main.style.removeProperty('--career-thread-end');
      delete main.dataset.journeyReady;
    };
  }, []);

  useLayoutEffect(() => {
    const svg = element.current;
    const path = ink.current;
    const measurePath = ruler.current;
    if (!svg || !path || !measurePath || !route) return;
    const nativeTimeline = CSS.supports('animation-timeline', 'scroll()');

    const length = path.getTotalLength();
    const viewport = route.viewportHeight;
    if (!length || !viewport) return;
    const availableScroll = document.documentElement.scrollHeight - viewport;
    const originOnPage = route.topOnPage;
    const finishOnPage = originOnPage + route.height;
    const handoff = route.closing?.startScroll ?? finishOnPage - viewport * .36;
    const endScroll = Math.max(1, Math.min(availableScroll, handoff));
    const startOnPage = originOnPage + route.start.y;
    const lead = finishOnPage - endScroll - startOnPage;

    // Give the detailed drawings time in view even where the pen moves sideways.
    const drawingScroll = Math.max(155, Math.min(330, viewport * .36));
    const fractionAt = (prefix: string) => {
      measurePath.setAttribute('d', prefix);
      return measurePath.getTotalLength() / length;
    };
    // Measure on reflow only. Use the pen's existing scroll map in both directions.
    const diagram = route.sketches.at(-1)?.svg.closest('section');
    const paper = diagram?.getBoundingClientRect();
    const diagramEnd = paper ? paper.bottom + window.scrollY - originOnPage : 0;
    const clearance = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const landing = diagram && paper
      ? paper.top + window.scrollY - clearance - parseFloat(getComputedStyle(diagram).scrollMarginTop) : 0;
    const halfHeight = (route.sketches[0]?.svg.getBoundingClientRect().height ?? 0) / 2;
    const sketches = route.sketches.map(sketch => prepareSketch(sketch, fractionAt(sketch.prefix), length));
    const drawSketches = (fraction: number) => {
      let tip: Point | undefined;
      for (const sketch of sketches) tip = sketch.draw(fraction) ?? tip;
      return tip;
    };
    const anchors = [{ fraction: 0, scroll: 0, drawing: false }];
    for (const [index, { before, after, y, row }] of route.drawings.entries()) {
      const last = anchors.at(-1)!;
      const a = fractionAt(before);
      const center = originOnPage + y;
      let end = Math.min(endScroll, center - viewport * .36);
      let start = end - drawingScroll;
      if (row !== undefined) {
        // Keep the whole pen stroke inside the visible paper on short screens.
        // A tall viewport must not advance past Drafting on a direct visit.
        const entry = viewport - halfHeight - 10;
        const exit = Math.max(clearance + halfHeight, Math.min(218, viewport * .25));
        end = Math.min(endScroll, center - Math.min(exit, entry - 48));
        start = Math.max(center - entry, end - 580, row === 0 ? landing - 42 : 0);
      } else if (route.drawings[index - 1]?.row !== undefined) {
        // The phone route crosses the full sheet after the signature. Budget
        // travel by path length, including the horizontal run at constant y.
        const latest = center - clearance - 32;
        const travel = Math.min((a - last.fraction) * length / 4, (latest - last.scroll) * .6);
        last.drawing = true;
        start = Math.max(start, last.scroll + travel);
        end = Math.min(endScroll, latest, Math.max(end, start + 120));
      }
      start = Math.max(last.scroll + (row ? 46 : 1), start);
      if (end <= start) continue;
      const b = after === route.path ? 1 : fractionAt(after);
      anchors.push({ fraction: a, scroll: start, drawing: true });
      if (row !== undefined) {
        // Spend more scroll on ink than on the straight gaps. The gears get
        // proportionally more time than the simpler browser next to them.
        const parts = sketches.filter(part => part.start >= a && part.end <= b);
        const weight = (part: typeof sketches[number]) => Math.sqrt(part.distance) * 18 / length;
        const extra = parts.reduce((sum, part) => sum + weight(part), 0);
        let spent = 0;
        for (const part of parts) {
          for (const fraction of [part.start, part.end]) {
            if (fraction === part.end) spent += weight(part);
            const scroll = start + (end - start) * ((fraction - a) + spent) / (b - a + extra);
            anchors.push({ fraction, scroll, drawing: true });
          }
        }
      }
      anchors.push({ fraction: b, scroll: end, drawing: false });
    }
    measurePath.removeAttribute('d');
    if (anchors.at(-1)!.fraction < 1) anchors.push({ fraction: 1, scroll: endScroll, drawing: false });

    // Between drawings, follow the vertical position of the route. During a
    // drawing, spread the stroke evenly over its reserved scroll distance.
    const naturalScroll = (fraction: number) => {
      const distanceDown = path.getPointAtLength(length * fraction).y - route.start.y;
      return .9 * (distanceDown - lead * Math.min(1, distanceDown / (1.6 * viewport))) + .1 * endScroll * fraction;
    };
    const steps = Math.max(1, Math.min(256, Math.ceil(length / 36)));
    const stops = [{ fraction: 0, position: 0 }];
    let lastStop = 0;
    for (let index = 1; index < anchors.length; index++) {
      const from = anchors[index - 1];
      const to = anchors[index];
      const count = Math.max(1, Math.ceil((to.fraction - from.fraction) * steps));
      const naturalFrom = naturalScroll(from.fraction);
      const naturalSpan = naturalScroll(to.fraction) - naturalFrom;
      for (let step = 1; step <= count; step++) {
        const ratio = step / count;
        const fraction = from.fraction + (to.fraction - from.fraction) * ratio;
        const progress = from.drawing || naturalSpan <= 0 || step === count
          ? ratio : (naturalScroll(fraction) - naturalFrom) / naturalSpan;
        const scroll = from.scroll + (to.scroll - from.scroll) * Math.max(0, Math.min(1, progress));
        const position = Math.max(lastStop, 100 * scroll / endScroll);
        stops.push({ fraction, position });
        lastStop = position;
      }
    }
    svg.style.setProperty('--route-scroll-end', `${endScroll}px`);
    svg.style.setProperty('--route-timing', `linear(${stops.map(({ fraction, position }) => `${fraction.toFixed(5)} ${position.toFixed(3)}%`).join(', ')})`);

    const pageMarker = pageDot.current;
    const footerMarker = footerDot.current;
    if (!pageMarker) return;
    const wheels = wheelPath.current;
    const approach = approachPath.current;
    const closing = route.closing;
    const wheelLength = wheels?.getTotalLength() ?? 0;
    const approachLength = approach?.getTotalLength() ?? 0;
    const nativeTiming = nativeTimeline && CSS.supports('animation-timing-function', 'linear(0, 1)');
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (forced-colors: none)');
    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    // On phones the page pen passes directly through the education milestones.
    // Cache their centres on reflow so scrolling needs no additional layout reads.
    const background = window.matchMedia('(max-width: 800px)').matches
      ? svg.parentElement?.querySelector<HTMLElement>('[data-scroll-path="background"]') : null;
    const backgroundStops = Array.from(background?.querySelectorAll<HTMLElement>('.background-step') ?? [], step => {
      const dot = getComputedStyle(step, '::before');
      const y = step.getBoundingClientRect().top + window.scrollY - originOnPage
        + parseFloat(dot.top) + parseFloat(dot.height) / 2;
      return { step, y };
    });
    const markBackground = (penY: number) => {
      for (const { step, y } of backgroundStops) {
        const value = String(penY >= y);
        if (step.dataset.pathReached !== value) step.dataset.pathReached = value;
      }
    };
    const put = (marker: SVGCircleElement, position: Point, opacity: number) => {
      marker.setAttribute('cx', String(position.x));
      marker.setAttribute('cy', String(position.y));
      marker.style.opacity = String(opacity);
    };
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!motion.matches) return;
      const scroll = window.scrollY;
      if (scroll > endScroll) drawSketches(1);
      if (scroll <= endScroll || !nativeTimeline || !closing || !footerMarker || !wheels || !approach) {
        const position = clamp(scroll / endScroll) * 100;
        // Follow the same scroll-to-distance map as the ink.
        const next = stops.findIndex(stop => stop.position > position);
        const from = stops[next - 1];
        const to = stops[next];
        const fraction = next < 0 ? 1
          : from.fraction + (to.fraction - from.fraction) * (position - from.position) / (to.position - from.position);
        if (!nativeTiming) path.style.strokeDashoffset = String(1 - fraction);
        const pen = drawSketches(fraction) ?? path.getPointAtLength(fraction * length);
        // WebKit can paint the dash past the measured pen after many curves.
        // Leave the diagram and looping chapter drawings free to double back.
        const onRail = pen.y >= diagramEnd && !anchors.some((anchor, i) => anchor.drawing
          && fraction >= anchor.fraction && fraction < anchors[i + 1].fraction);
        path.style.clipPath = onRail ? `inset(-2px -2px ${route.height - pen.y}px)` : '';
        markBackground(pen.y);
        put(pageMarker, pen, 1);
        if (footerMarker) footerMarker.style.opacity = '0';
        return;
      }

      path.style.removeProperty('clip-path');
      markBackground(route.height);
      pageMarker.style.opacity = '0';
      const { startScroll, wheelsEndScroll, rideStartScroll } = closing;
      if (scroll >= wheelsEndScroll) {
        const progress = clamp((scroll - wheelsEndScroll) / (rideStartScroll - wheelsEndScroll) / .86);
        put(footerMarker, approach.getPointAtLength(progress * approachLength), clamp((1 - progress) / .10));
        return;
      }
      const wheelDistance = clamp((scroll - startScroll) / (wheelsEndScroll - startScroll)) * wheelLength;
      const overlap = FOOTER_STROKE_OVERLAP * (1 - clamp(wheelDistance / 32));
      put(footerMarker, wheels.getPointAtLength(wheelDistance + overlap), 1);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const syncBackground = () => background?.toggleAttribute('data-follows-pen', motion.matches);
    syncBackground();
    motion.addEventListener('change', syncBackground);
    svg.dataset.hasDots = 'true';
    svg.toggleAttribute('data-manual-ink', !nativeTiming);
    footerMarker?.ownerSVGElement?.setAttribute('data-has-dots', 'true');
    update();
    motion.addEventListener('change', schedule);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      path.style.removeProperty('clip-path');
      path.style.removeProperty('stroke-dashoffset');
      svg.removeAttribute('data-manual-ink');
      sketches.forEach(sketch => sketch.reset());
      motion.removeEventListener('change', syncBackground);
      background?.removeAttribute('data-follows-pen');
      motion.removeEventListener('change', schedule);
      window.removeEventListener('scroll', schedule);
    };
  }, [route]);

  const closing = route?.closing;
  const rideRange = closing ? `${closing.rideStartScroll}px ${closing.endScroll}px` : '';
  return (<>
    <svg ref={element} className={styles.thread} viewBox={route ? `0 0 ${route.width} ${route.height}` : undefined}
      preserveAspectRatio="none" aria-hidden="true" focusable="false" data-journey-thread
      data-continues={closing ? 'true' : undefined} data-joins-career={route?.careerRail ? 'true' : undefined}>
      {route && <>
        <defs>
          <path ref={ruler} />
          <clipPath id={`${closingInk}-paper`}>
            <path clipRule="evenodd" d={`M-8 -8H${route.width + 8}V${route.height + 8}H-8Z ` +
              route.sketches.map(({ x, y, width }) => `M${x} ${y - 5}h${width}v10h-${width}Z`).join(' ')} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${closingInk}-paper)`}>
          <path className={styles.base} d={route.path} vectorEffect="non-scaling-stroke" />
          <path className={styles.guide} d={route.guide} vectorEffect="non-scaling-stroke" />
          <path className={styles.turns} d={route.turns} vectorEffect="non-scaling-stroke" />
          <circle className={styles.endpoint} cx={route.start.x} cy={route.start.y} r={3} data-journey-origin />
          <path ref={ink} className={styles.progress} d={route.path} pathLength={1} vectorEffect="non-scaling-stroke" data-journey-progress />
          <path className={styles.tip} d={route.path} pathLength={1} vectorEffect="non-scaling-stroke" data-journey-tip />
        </g>
        <g className={styles.dots} data-journey-dots="page">
          <circle ref={pageDot} r={scrollLineDotRadius} data-journey-dot="lead" />
        </g>
      </>}
    </svg>
    {closing && createPortal(
      <svg className={styles.closing} viewBox={`0 0 ${route.width} ${closing.height}`}
        style={{
          top: closing.top,
          height: closing.height,
          '--ride-start': `${closing.rideStartScroll}px`,
          '--closing-end': `${closing.endScroll}px`,
        } as CSSProperties}
        aria-hidden="true" focusable="false" data-journey-closing>
        <defs>
          <radialGradient id={`${closingInk}-headlight`} cx=".25" cy=".5" r=".65">
            <stop stopColor="#fff2d2" stopOpacity=".62" />
            <stop offset=".48" stopColor="#fff2d2" stopOpacity=".24" />
            <stop offset="1" stopColor="#fff2d2" stopOpacity="0" />
          </radialGradient>
          <g id={`${closingInk}-rider`}>
            <ellipse className={styles.headlight} cx="18" cy="-4" rx="11" ry="3.7" fill={`url(#${closingInk}-headlight)`} data-ride-headlight />
            {/* The origin is the midpoint between the tire contact patches. */}
            <image href={portfolioPath('/images/footer-motorbike.webp')} x={-18.7} y={-12.5} width={36} height={16.2} className={styles.motorbikePhoto} />
            <circle className={styles.headlightCore} cx="13" cy="-4" r="1.7" data-journey-dot="lead" />
          </g>
          <clipPath id={`${closingInk}-visible-road`}>
            <path d={`M 0 0 H ${route.width} V ${closing.height} H 0 Z ${closing.roadOcclusion}`} clipRule="evenodd" />
          </clipPath>
        </defs>
        <path ref={wheelPath} className={styles.wheelStroke} d={closing.wheels}
          style={{ animationRange: `${closing.startScroll}px ${closing.wheelsEndScroll}px, ${rideRange}` }}
          pathLength={1} vectorEffect="non-scaling-stroke" data-ride-wheels />
        <path className={styles.wheelHubs} d={closing.wheelHubs}
          style={{ animationRange: `${closing.captionStartScroll}px ${closing.wheelsEndScroll}px, ${rideRange}` }}
          vectorEffect="non-scaling-stroke" />
        <path ref={approachPath} className={styles.approachStroke} d={closing.approach}
          style={{ animationRange: `${closing.wheelsEndScroll}px ${closing.rideStartScroll}px, ${rideRange}` }}
          pathLength={1} vectorEffect="non-scaling-stroke" />
        <g clipPath={`url(#${closingInk}-visible-road)`}>
          <path className={styles.roadTrail} d={closing.road} pathLength={1} vectorEffect="non-scaling-stroke" data-road-trail />
          <g className={styles.motorbike} style={{ offsetPath: `path("${closing.road}")` }} data-road-bike>
            <g className={styles.motorbikePerspective}>
              <use href={`#${closingInk}-rider`} className={styles.riderRight} data-road-rider="right" />
              <use href={`#${closingInk}-rider`} className={styles.riderLeft} data-road-rider="left" />
            </g>
          </g>
        </g>
        <g className={styles.dots} data-journey-dots="footer">
          <circle ref={footerDot} r={scrollLineDotRadius} data-journey-dot="lead" />
        </g>
      </svg>,
      closing.frame,
    )}
  </>);
}

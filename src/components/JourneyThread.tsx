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
  image: HTMLImageElement;
  cameraAt: (progress: number) => { scene: string; overlay: string; approach: string };
  top: number;
  height: number;
  wheels: string;
  wheelCenters: [Point, Point];
  wheelRadius: number;
  approach: string;
  road: string;
  roadScale: number;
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
  penLifts: string;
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
  // Always measure the fixed crop. The image itself may be mid-zoom on resize.
  const landscape = image.parentElement?.getBoundingClientRect();
  const { width: sourceWidth, height: sourceHeight } = LANDSCAPE_COORDINATES;
  if (!frame || !caption || !pass || !footer || !landscape?.width || !landscape.height || !image.naturalWidth) return null;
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
  const entrance = { x: 1124, y: 395.5 };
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

  // Keep the wheel and the first control point anchored. The rest of the
  // approach follows the same projection as the road and the two outcrops.
  const approachPath = (project: typeof point) => [
    `M ${frontWheel} ${wheelBottom}`,
    // Touch the saddle, turn back across the slope, then disappear before the cliff.
    `C ${frontWheel + exitLead} ${wheelBottom} ${project(ridgeEntryX, 254)} ${project(1037, 293)}`,
    `C ${project(1045, 298)} ${project(1056, 298)} ${project(1041, 301)}`,
    `C ${project(999, 309)} ${project(896, 298)} ${project(892, 331)}`,
    `C ${project(889, 353)} ${project(947, 345)} ${project(976, 347)}`,
  ].join(' ');
  const ease = (t: number) => {
    const v = Math.max(0, Math.min(1, t));
    return v * v * (3 - 2 * v);
  };
  const cameraAt = (progress: number) => {
    // Follow the next stretch of road across the hairpins in one sweep.
    // The wider shot returns before the final hold, in either scroll direction.
    const pan = ease((progress - .28) / .55);
    const focusX = cropX + (1136 - 212 * pan) * scale;
    const focusY = cropY + (427 + 132 * ease(progress)) * scale;
    const extra = (landscape.width <= 960 ? .08 : .15)
      * ease(progress / .42) * ease((1 - progress) / .44);
    const zoom = 1 + extra;
    const dx = -focusX * extra;
    const dy = -focusY * extra;
    // The photo starts below the caption, while the SVG starts at the rail.
    return {
      scene: `matrix(${zoom},0,0,${zoom},${dx},${dy + artTop * extra})`,
      overlay: `matrix(${zoom},0,0,${zoom},${dx},${dy})`,
      approach: approachPath((x, y) =>
        `${(cropX + x * scale) * zoom + dx} ${(cropY + y * scale) * zoom + dy}`),
    };
  };

  const silhouette = (vertices: [number, number][]) =>
    `M ${vertices.map(([x, y]) => point(x, y)).join(' L ')} Z`;

  return {
    frame, image, cameraAt,
    top: -leadHeight,
    height: frameBounds.height + leadHeight,
    wheels: [
      `M ${gutter} 0 V ${wheelBottom - entryTurn}`,
      `Q ${gutter} ${wheelBottom} ${gutter + entryTurn} ${wheelBottom} H ${rearWheel}`,
      wheel(rearWheel),
      `H ${frontWheel}`,
      wheel(frontWheel),
    ].join(' '),
    wheelCenters: [
      { x: rearWheel, y: wheelBottom - wheelRadius },
      { x: frontWheel, y: wheelBottom - wheelRadius },
    ],
    wheelRadius,
    approach: approachPath(point),
    roadScale: scale,
    road: [
      `M ${roadX} ${roadStart}`,
      `L ${entranceLine(1)}`,
      `C ${entranceLine(1.65)} ${point(1162, 399.3)} ${point(1170, 400.7)}`,
      `C ${point(1177, 401.925)} ${point(1182, 403.4)} ${point(1182, 406.4)}`,
      `C ${point(1182, 409.4)} ${point(1177, 410.9)} ${point(1170, 412.1)}`,
      `C ${point(1156, 414.5)} ${point(1143, 415.4)} ${point(1130, 419.6)}`,
      `C ${point(1118, 423.6)} ${point(1108, 428)} ${point(1108, 435)}`,
      `C ${point(1108, 442)} ${point(1124, 446)} ${point(1141, 452)}`,
      `C ${point(1149, 454.8)} ${point(1158, 456)} ${point(1166, 458.4)}`,
      `C ${point(1174, 460.8)} ${point(1179, 463)} ${point(1179, 468)}`,
      `C ${point(1179, 473)} ${point(1173, 476)} ${point(1164, 478)}`,
      `C ${point(1155, 480)} ${point(1134, 483.2)} ${point(1120, 486)}`,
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

// The two axle centres in the 36-unit artwork sit 13.5 units either side
// of the origin. Place both tyres on the road rather than rotating about
// a single point, which lets the front wheel swing over the verge.
const wheelbase = 27;

function prepareRide(road: SVGPathElement, roadScale: number, bikeSize: number) {
  const steps = 512;
  const length = road.getTotalLength();
  const points = Array.from({ length: steps + 1 }, (_, i) => road.getPointAtLength(length * i / steps));

  // Undo the foreshortening of the distant road when measuring wheel spacing.
  // The same distance along the ground spans fewer pixels toward the camera.
  const ground = [0];
  for (let i = 1; i <= steps; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    const depth = .52 + .25 * i / steps;
    ground.push(ground[i - 1] + Math.hypot(dx, dy / depth));
  }
  const tyre = (i: number, offset: number) => {
    const distance = ground[i] + offset;
    i = Math.min(steps - 1, i);
    // Extend the first and last tangent for the half-wheelbase beyond the trace.
    while (i > 0 && ground[i] > distance) i--;
    while (i < steps - 1 && ground[i + 1] < distance) i++;
    const t = (distance - ground[i]) / (ground[i + 1] - ground[i]);
    return {
      fraction: (i + t) / steps,
      x: points[i].x + t * (points[i + 1].x - points[i].x),
      y: points[i].y + t * (points[i + 1].y - points[i].y),
    };
  };
  const poses = points.map((_, i) => {
    const fraction = i / steps;
    // Limit the original size ramp to the pictured road on short screens.
    const perspective = fraction < .32 ? .52 + .24 * fraction / .32 : .76 + .24 * (fraction - .32) / .68;
    const size = Math.min(roadScale * (.56 + 1.15 * fraction), bikeSize * perspective);
    const rear = tyre(i, -wheelbase * size / 2);
    const front = tyre(i, wheelbase * size / 2);
    const angle = Math.atan2(front.y - rear.y, front.x - rear.x);
    return { rear, front, angle, width: size * (.68 + .32 * fraction) };
  });

  // Pace the ride by distance on the ground, with extra time for steering.
  // Even at the apex, where projected movement is tiny, rotation takes time.
  const timing = [0];
  for (let i = 1; i <= steps; i++) {
    const distance = (ground[i] - ground[i - 1]) / ground[steps];
    const turn = Math.abs(poses[i].angle - poses[i - 1].angle);
    timing.push(timing[i - 1] + distance + .04 * turn);
  }
  return (progress: number) => {
    const target = progress * timing[steps];
    const to = Math.max(1, timing.findIndex(t => t >= target));
    const from = to - 1;
    const mix = (target - timing[from]) / (timing[to] - timing[from]);
    const lerp = (a: number, b: number) => a + mix * (b - a);
    const a = poses[from];
    const b = poses[to];
    const x = lerp(a.rear.x, b.rear.x);
    const y = lerp(a.rear.y, b.rear.y);
    const dx = lerp(a.front.x, b.front.x) - x;
    const dy = lerp(a.front.y, b.front.y) - y;
    return {
      fraction: (from + mix) / steps,
      // The midpoint cuts inside the curve. Stop the ink at the rear tyre.
      trail: Math.max(0, lerp(a.rear.fraction, b.rear.fraction)),
      x: x + dx / 2, y: y + dy / 2,
      angle: Math.atan2(dy, dx) * 180 / Math.PI,
      scaleX: Math.hypot(dx, dy) / wheelbase,
      scaleY: lerp(a.width, b.width),
    };
  };
}

function drawChapterStory(
  chapter: 'experience' | 'approach' | 'capabilities' | 'about', gutter: number, top: number, width: number, milestones: number,
  penLifts: string[],
) {
  // Keep the drawing proportional on narrow screens. The two ends always
  // meet the vertical rail at the same heights, independent of the scale.
  const scale = Math.min(1, width / 320);
  const point = (x: number, y: number) =>
    `${+(gutter + x * scale).toFixed(2)} ${+(top + 38 + (y - 38) * scale).toFixed(2)}`;
  // The dot travels continuously. Lift the ink between separate glyphs
  // using the same clip as the sketch sheet, without adding scroll work.
  const lift = (left: number, right: number, y: number) => {
    penLifts.push(`M ${point(left, y - 1.5)} L ${point(right, y - 1.5)} ${point(right, y + 1.5)} ${point(left, y + 1.5)} Z`);
  };
  const line = (...points: [number, number][]) => 'L ' + points.map(([x, y]) => point(x, y)).join(' ');
  const bend = (x: number, y: number, endX: number, endY: number) => `Q ${point(x, y)} ${point(endX, endY)}`;
  const arc = (radius: number, x: number, y: number) => {
    const r = +(radius * scale).toFixed(2);
    return `A ${r} ${r} 0 0 1 ${point(x, y)}`;
  };
  // Trace the rim instead of cutting through the middle of an open dot.
  const eye = (x: number, y: number, r: number) => [
    arc(r, x + r, y), arc(r, x - r, y), arc(r, x + r, y),
  ];
  const entry = bend(0, 38, 16, 38);
  const exit = (x: number, y: number) => [
    `C ${point(x, 68)} ${point(x - 14, 74)} ${point(x - 36, 74)}`,
    line([12, 74]), `Q ${point(0, 74)} ${gutter} ${top + 82}`,
  ];

  if (chapter === 'experience') {
    // Each promotion raises the line one step. The current role gets the
    // largest marker, still open so the travelling dot stays distinct.
    const stride = 222 / Math.max(1, milestones - 1);
    const rise = 38 / Math.max(1, milestones - 1);
    const steps = Array.from({ length: milestones }, (_, i) => {
      const x = 38 + i * stride;
      const y = 55 - i * rise;
      const r = i === milestones - 1 ? 6 : 4;
      return [
        ...(i ? [
          line([x - .72 * stride, y + rise]),
          `C ${point(x - .5 * stride, y + rise)} ${point(x - .5 * stride, y)} ${point(x - .3 * stride, y)}`,
        ] : []),
        line([x - r, y]), ...eye(x, y, r),
      ];
    });
    return [
      bend(0, 55, 17, 55), ...steps.flat(),
      bend(301, 17, 301, 44), ...exit(301, 44),
    ];
  }

  if (chapter === 'approach') {
    lift(49, 55, 50);
    lift(70, 76, 26);
    const person = (x: number) => [
      bend(x - 15, 38, x, 38), line([x, 33]),
      arc(7, x, 19), arc(7, x, 33), line([x, 38]), bend(x + 15, 38, x + 15, 54),
    ];
    return [
      entry,
      // The slash joins the two chevrons. Split into two paths through
      // the system and bring them back together at the team.
      line([34, 38], [48, 26], [34, 38], [48, 50], [56, 50], [69, 26],
        [77, 26], [91, 38], [77, 50], [91, 38], [116, 38]),
      bend(123, 38, 123, 31), bend(123, 23, 131, 23),
      line([145, 23], [145, 15], [167, 15], [167, 31], [145, 31], [145, 23], [145, 15], [167, 15], [167, 23], [181, 23]),
      bend(189, 23, 189, 31), bend(189, 38, 196, 38),
      bend(189, 38, 189, 45), bend(189, 53, 181, 53),
      line([167, 53], [167, 61], [145, 61], [145, 45], [167, 45], [167, 53], [167, 61], [145, 61], [145, 53], [131, 53]),
      bend(123, 53, 123, 45), bend(123, 38, 116, 38),
      line([152, 38]), ...eye(156, 38, 4), line([220, 38]), bend(233, 38, 233, 54),
      ...person(248), ...person(278), ...exit(293, 54),
    ];
  }

  if (chapter === 'capabilities') {
    // Open jaw to box end, then turn the handle's centerline into a signal.
    const pins = (y: number, tip: number, xs: number[]) =>
      xs.map(x => line([x, y], [x, tip], [x, y]));
    return [
      entry, line([30, 38]),
      bend(28, 32, 32, 23), line([43, 33], [53, 30], [56, 20], [46, 10]),
      bend(68, 9, 71, 31), line([119, 31]),
      `C ${point(127, 14)} ${point(153, 20)} ${point(153, 38)}`,
      `C ${point(153, 56)} ${point(127, 62)} ${point(119, 45)}`,
      line([71, 45]), bend(47, 65, 30, 38), bend(47, 65, 71, 45),
      line([119, 45], [127, 43], [127, 33], [136, 28], [145, 33], [145, 43],
        [136, 48], [127, 43], [136, 48], [145, 43], [145, 38], [199, 38]),
      line([199, 29], [190, 29], [199, 29], [199, 25]), bend(199, 19, 205, 19),
      ...pins(19, 11, [216, 235, 254]),
      line([265, 19]), bend(271, 19, 271, 25),
      line([271, 29], [280, 29], [271, 29], [271, 47], [280, 47], [271, 47], [271, 51]),
      bend(271, 57, 265, 57), ...pins(57, 65, [254, 235, 216]),
      line([205, 57]), bend(199, 57, 199, 51),
      line([199, 47], [190, 47], [199, 47], [199, 38], [220, 38], [226, 32],
        [232, 48], [239, 27], [245, 41], [249, 38], [296, 38]),
      bend(304, 38, 304, 46), ...exit(304, 46),
    ];
  }

  // Center the tooth valleys on the axis of the shaft and the prompt.
  const teeth = Array.from({ length: 8 }, (_, i) => {
    const polar = (angle: number, radius: number): [number, number] => {
      const a = Math.PI + (45 * i + angle) * Math.PI / 180;
      return [70 + radius * Math.cos(a), 38 + radius * Math.sin(a)];
    };
    return line(polar(9, 18), polar(15, 24), polar(30, 24), polar(36, 18), polar(45, 18));
  });
  lift(178, 193, 28);
  lift(196, 211, 48);
  lift(238, 264, 48);
  return [
    entry, line([52, 38]), ...teeth, line([62, 38]), ...eye(70, 38, 8),
    line([137, 38], [130, 31], [137, 38], [130, 45], [137, 38], [177, 38], [177, 22]),
    bend(177, 15, 184, 15), line([258, 15]), bend(265, 15, 265, 22),
    line([265, 54]), bend(265, 61, 258, 61), line([184, 61]), bend(177, 61, 177, 54),
    line([177, 28], [194, 28], [205, 38], [194, 48], [265, 48], [265, 38], [291, 38]),
    bend(302, 38, 302, 49), ...exit(302, 49),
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
  const penLifts: string[] = [];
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
      // A loop in the flight trail leads into the folds of the paper plane.
      const x = gutter + (narrow ? 114 : 146);
      const y = top + depth - 40;
      add(`V ${y + 2}`);
      const drawingStart = path.length;
      path.push(
        `Q ${gutter} ${y + 24} ${gutter + 24} ${y + 24}`,
        `C ${x - 42} ${y + 24} ${x - 43} ${y - 1} ${x - 58} ${y + 3}`,
        `C ${x - 76} ${y + 7} ${x - 56} ${y + 39} ${x} ${y + 16}`,
        `L ${x + 52} ${y} ${x + 39} ${y + 32} ${x + 23} ${y + 25} ${x + 15} ${y + 31}`,
        `L ${x + 14} ${y + 21} ${x} ${y + 16} ${x + 14} ${y + 21} ${x + 52} ${y}`,
        `L ${x + 14} ${y + 21} ${x + 15} ${y + 31}`,
        `C ${x - 3} ${y + 40} ${x - 25} ${y + 40} ${x - 49} ${y + 40}`,
        `H ${gutter + 14} Q ${gutter} ${y + 40} ${gutter} ${y + 54}`,
      );
      recordDrawing(drawingStart, y + 24);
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
      path.push(...drawChapterStory(chapter.id, gutter, top, chapterBounds.width, milestoneCount, penLifts));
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
    width, height, path: path.join(' '), guide: guide.join(' '), turns: turns.join(' '), penLifts: penLifts.join(' '),
    drawings, sketches, start, careerRail,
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
  const roadLayer = useRef<SVGGElement>(null);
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
        // Use the spare room below the sticky header for the branches
        // and people, without starting before the signature is finished.
        const latest = center - clearance - 52;
        const travel = Math.min((a - last.fraction) * length / 4, (latest - last.scroll) * .6);
        last.drawing = true;
        start = Math.max(start, last.scroll + travel);
        end = Math.min(endScroll, latest, Math.max(end, start + Math.min(drawingScroll, 240)));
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
    if (wheels && closing && wheelLength) {
      // After the rear rim closes, only the line between wheels and one
      // circumference remain. Measure once per layout, never during a swipe.
      const [rear, front] = closing.wheelCenters;
      const remaining = front.x - rear.x + 2 * Math.PI * closing.wheelRadius;
      const span = closing.wheelsEndScroll - closing.startScroll;
      const rearEnd = closing.wheelsEndScroll - span * remaining / wheelLength;
      wheels.ownerSVGElement?.style.setProperty('--rear-complete', `${rearEnd}px`);
    }
    // Keep one owner for the changing curve. On rotation, measure the
    // newly framed connector, never the previous zoomed path.
    if (closing && approach) approach.setAttribute('d', closing.approach);
    const approachLength = approach?.getTotalLength() ?? 0;
    const layer = roadLayer.current;
    const road = layer?.querySelector<SVGPathElement>('[data-road-trail]');
    const bike = layer?.querySelector<SVGGElement>('[data-road-bike]');
    const bikeSize = route.width <= 780 ? .91 : 1.06;
    let rideAt: ReturnType<typeof prepareRide> | undefined;
    let rideProgress = -1;
    const moveRide = (progress: number) => {
      if (!closing || !layer || !approach || !road || !bike || progress === rideProgress) return;
      rideProgress = progress;
      if (progress === 0 || progress === 1) {
        closing.image.style.removeProperty('transform');
        layer.removeAttribute('transform');
        approach.setAttribute('d', closing.approach);
      }
      if (!progress) {
        road.style.removeProperty('stroke-dashoffset');
        bike.removeAttribute('transform');
        bike.style.removeProperty('opacity');
        return;
      }
      rideAt ??= prepareRide(road, closing.roadScale, bikeSize);
      const { x, y, angle, scaleX, scaleY, fraction, trail } = rideAt(progress);
      road.style.strokeDashoffset = String(1 - trail);
      bike.style.opacity = String(Math.min(1, fraction / .04));
      bike.setAttribute('transform', `translate(${x} ${y}) rotate(${angle}) scale(${scaleX} ${scaleY})`);
      if (progress === 1) return;
      const view = closing.cameraAt(fraction);
      closing.image.style.transform = view.scene;
      layer.setAttribute('transform', view.overlay);
      approach.setAttribute('d', view.approach);
    };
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
    let lastFrame = 0;
    let rideLead = 0;
    let lastScroll = -1;
    const update = (now = performance.now()) => {
      frame = 0;
      const scroll = window.scrollY;
      const active = motion.matches && nativeTimeline && closing && document.documentElement.dataset.motion !== 'reduced';
      const target = active ? clamp((scroll - closing.rideStartScroll) / (closing.endScroll - closing.rideStartScroll)) : 0;
      // Touch and wheel events can skip most of a bend. Ease one shared
      // playhead between inputs, without changing the page's native scroll.
      if (!active || rideProgress < 0 || scroll <= closing.startScroll) {
        rideLead = target;
        moveRide(target);
      } else if (target !== rideProgress || target !== rideLead) {
        const dt = lastFrame ? Math.min(32, now - lastFrame) : 16;
        const ease = 1 - Math.exp(-dt / 40);
        // Let a fast flick catch up gradually. The long straight after
        // the last turn can cover more ground without skipping a pose.
        const catchUp = clamp((Math.abs(target - rideLead) - .09) / .2);
        const straight = clamp((rideLead - .59) / .19);
        const limit = dt * (.00048 + .00032 * catchUp + .0008 * straight);
        rideLead += Math.max(-limit, Math.min(limit, (target - rideLead) * ease));
        const next = rideProgress + (rideLead - rideProgress) * ease;
        if (Math.abs(target - next) < .0001 && Math.abs(target - rideLead) < .0001) {
          rideLead = target;
          moveRide(target);
        } else {
          moveRide(next);
          frame = requestAnimationFrame(update);
        }
      }
      lastFrame = frame ? now : 0;
      if (scroll === lastScroll && frame) return;
      lastScroll = scroll;
      if (!motion.matches) return;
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
      if (scroll >= rideStartScroll) {
        footerMarker.style.opacity = '0';
        return;
      }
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
      moveRide(0);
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
  const approachSpan = closing ? closing.rideStartScroll - closing.wheelsEndScroll : 0;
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
              route.penLifts + ' ' + route.sketches.map(({ x, y, width }) => `M${x} ${y - 5}h${width}v10h-${width}Z`).join(' ')} />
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
          '--front-complete': `${closing.wheelsEndScroll}px`,
          '--spoke-span': `${approachSpan * .24}px`,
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
          <clipPath id={`${closingInk}-visible-road`}>
            <path d={`M 0 0 H ${route.width} V ${closing.height} H 0 Z ${closing.roadOcclusion}`} clipRule="evenodd" />
          </clipPath>
        </defs>
        <path ref={wheelPath} className={styles.wheelStroke} d={closing.wheels}
          style={{ animationRange: `${closing.startScroll}px ${closing.wheelsEndScroll}px, ${rideRange}` }}
          pathLength={1} vectorEffect="non-scaling-stroke" data-ride-wheels />
        {closing.wheelCenters.map(({ x, y }, index) => (
          <g key={index} transform={`translate(${x} ${y})`} className={styles.wheelDetail}
            data-wheel={index === 0 ? 'rear' : 'front'}>
            <circle className={styles.hub} r={2.5} />
            <g className={styles.spokes}>
              {Array.from({ length: 5 }, (_, i) => (
                <path key={i} transform={`rotate(${i * 72})`} pathLength={1}
                  d={`M 0 0 Q -1.75 ${-closing.wheelRadius / 2} 0 ${-closing.wheelRadius}`} />
              ))}
            </g>
          </g>
        ))}
        <path ref={approachPath} className={styles.approachStroke}
          style={{ animationRange: `${closing.wheelsEndScroll}px ${closing.rideStartScroll}px, ${rideRange}` }}
          pathLength={1} vectorEffect="non-scaling-stroke" />
        <g ref={roadLayer} clipPath={`url(#${closingInk}-visible-road)`}>
          {/* Scale the dash with the road. Non-scaling strokes fall behind the rider during zoom in WebKit. */}
          <path className={styles.roadTrail} d={closing.road} pathLength={1} data-road-trail />
          <g className={styles.motorbike} data-road-bike>
            <ellipse className={styles.headlight} cx="18" rx="11" ry="3.7" fill={`url(#${closingInk}-headlight)`} data-ride-headlight />
            <image href={portfolioPath('/images/footer-motorbike.webp')} x={-18.7} y={-8.1} width={36} height={16.2} className={styles.motorbikePhoto} data-road-rider />
            <circle className={styles.headlightCore} cx="13" r="1.7" data-journey-dot="lead" />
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

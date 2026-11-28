'use client';

import { portfolioPath } from '@/lib/portfolio-path';
import { type CSSProperties, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { journeyDots } from '@/lib/journeyDots';
import styles from './JourneyThread.module.css';

type Point = { x: number; y: number };
type Drawing = { before: string; after: string; y: number; rest?: string };
type ClosingRoute = {
  frame: HTMLElement;
  top: number;
  height: number;
  wheels: string;
  wheelHubs: string;
  hubs: [Point, Point];
  wheelRadius: number;
  approach: string;
  road: string;
  roadOcclusion: string;
  roadStart: number;
  roadEnd: number;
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
  drawings: Drawing[];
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
    hubs: [{ x: rearWheel, y: wheelBottom - wheelRadius }, { x: frontWheel, y: wheelBottom - wheelRadius }],
    wheelRadius,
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
    roadStart,
    roadEnd,
    startScroll,
    captionStartScroll,
    wheelsEndScroll,
    rideStartScroll,
    endScroll,
  };
}

function drawWorkStory(
  chapter: 'ai-work' | 'workflow-story', gutter: number, top: number, inputX: number, outputX: number,
) {
  const input = (x: number, y: number) => `${inputX + x} ${top + y}`;
  const output = (x: number, y: number) => `${outputX + x} ${top + y}`;
  const gap = (inputX + outputX) / 2;
  if (chapter === 'workflow-story') {
    const point = (x: number, y: number) => `${gap + x} ${top + y}`;
    return [
      `Q ${gutter} ${top + 27} ${gutter + 12} ${top + 27}`,
      // A meeting and a spreadsheet take separate routes into the shared request.
      `L ${input(-29, 27)} ${input(-29, 23)}`,
      `Q ${input(-29, 18)} ${input(-24, 18)}`,
      `L ${input(14, 18)} Q ${input(19, 18)} ${input(19, 23)}`,
      `L ${input(19, 31)} Q ${input(19, 36)} ${input(14, 36)}`,
      `L ${input(-12, 36)} ${input(-25, 41)} ${input(-22, 36)}`,
      `L ${input(-24, 36)} Q ${input(-29, 36)} ${input(-29, 31)} L ${input(-29, 27)}`,
      `L ${input(19, 27)} C ${point(-21, 27)} ${point(-20, 42)} ${point(3, 42)}`,
      `C ${point(-20, 42)} ${point(-21, 58)} ${input(19, 58)}`,
      `L ${input(19, 47)} ${input(-29, 47)} ${input(-29, 68)} ${input(19, 68)} ${input(19, 54)}`,
      `L ${input(-29, 54)} ${input(-29, 61)} ${input(3, 61)} ${input(3, 47)}`,
      `L ${input(-13, 47)} ${input(-13, 68)} ${input(19, 68)} ${input(19, 58)}`,
      `C ${point(-21, 58)} ${point(-20, 42)} ${point(3, 42)}`,
      `L ${output(-36, 42)} ${output(-36, 22)} ${output(39, 22)} ${output(39, 60)} ${output(-36, 60)}`,
      `L ${output(-36, 42)} ${output(-24, 42)} ${output(-17, 49)} ${output(-5, 34)}`,
      `L ${output(-17, 49)} ${output(-24, 42)} ${output(-36, 42)} ${output(-36, 60)}`,
      `C ${output(-44, 73)} ${output(-66, 77)} ${output(-91, 77)}`,
      `H ${gutter + 12}`, `Q ${gutter} ${top + 77} ${gutter} ${top + 85}`,
    ];
  }

  const outline = [
    // The first pass outlines a sheet with a folded corner, then a picture.
    `L ${input(-45, 18)} ${input(-24, 18)} ${input(-12, 29)} ${input(-12, 52)} ${input(-45, 52)} ${input(-45, 37)}`,
    `L ${input(-35, 37)} ${input(-23, 37)} ${input(-12, 37)} ${input(-12, 29)} ${input(-24, 29)} ${input(-24, 18)}`,
    `L ${input(-12, 29)} ${input(-12, 36)} ${input(2, 36)} ${input(2, 24)} ${input(45, 24)} ${input(45, 50)}`,
    `L ${input(2, 50)} ${input(14, 38)} ${input(23, 45)} ${input(33, 34)} ${input(45, 46)} ${input(45, 36)}`,
  ];
  const result = [
    `L ${output(-39, 27)} ${output(39, 27)} ${output(39, 36)} ${output(-39, 36)} ${output(-39, 45)} ${output(39, 45)}`,
    `L ${output(39, 54)} ${output(-11, 54)} ${output(-11, 18)} ${output(-11, 54)} ${output(-39, 54)}`,
  ];
  return [
    `Q ${gutter} ${top + 36} ${gutter + 13} ${top + 36}`, `L ${input(-45, 36)}`,
    ...outline,
    `L ${gap + 7} ${top + 36}`,
    `l -6 -5 6 5 -6 5 6 -5`,
    `L ${output(-39, 36)} ${output(-39, 18)} ${output(39, 18)} ${output(39, 54)} ${output(-39, 54)}`,
    ...result,
    `C ${output(-48, 69)} ${output(-66, 70)} ${output(-92, 70)}`,
    `H ${gutter + 12}`, `Q ${gutter} ${top + 70} ${gutter} ${top + 80}`,
  ];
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

function plotRoute(main: HTMLElement, chapters: HTMLElement[], landscape: HTMLImageElement | null): Route | null {
  const bounds = main.getBoundingClientRect();
  const width = main.clientWidth;
  const height = bounds.height;
  const opening = chapters[0]?.getBoundingClientRect();
  if (!opening || !width || !height) return null;

  const edge = opening.left - bounds.left;
  const gutter = Math.max(12, edge - 28);
  const narrow = width <= 800;
  const start = { x: edge + (narrow ? 18 : 48), y: 10 };
  const path = [`M ${start.x} ${start.y}`, `H ${gutter + 10}`, `Q ${gutter} 10 ${gutter} 20`];
  const guide = [...path];
  const drawings: Drawing[] = [];
  const add = (...commands: string[]) => {
    path.push(...commands);
    guide.push(...commands);
  };
  const recordDrawing = (start: number, y: number) => {
    drawings.push({ before: path.slice(0, start).join(' '), after: path.join(' '), y });
  };

  for (const chapter of chapters) {
    if (!chapter.id) continue;
    const chapterBounds = chapter.getBoundingClientRect();
    const top = Math.round(chapterBounds.top - bounds.top);

    // Give the three perspectives a shared resting point on the request's top rule.
    if (chapter.id === 'selected-work') {
      const card = chapter.querySelector<HTMLElement>('[data-journey-request]')?.getBoundingClientRect();
      if (!card) continue;
      const y = Math.round(card.top - bounds.top);
      const dock = Math.round(card.left - bounds.left + (narrow ? 53 : 72));
      add(`V ${y - 8}`);
      const drawingStart = path.length;
      path.push(`Q ${gutter} ${y} ${gutter + 10} ${y}`, `H ${dock}`);
      const rest = path.join(' ');
      path.push(`Q ${dock + 8} ${y} ${dock + 8} ${y + 4}`,
        `Q ${dock + 8} ${y + 8} ${dock} ${y + 8}`, `H ${gutter + 10}`,
        `Q ${gutter} ${y + 8} ${gutter} ${y + 18}`);
      drawings.push({ before: path.slice(0, drawingStart).join(' '), rest, after: path.join(' '), y });
      guide.push(`V ${y + 18}`);
      continue;
    }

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

    if (chapter.id === 'workshop') {
      const tread = narrow ? 20 : 35;
      const firstTread = top + depth - 12;
      const riser = Math.floor((depth - 18) / 4);
      const landing = gutter + 4 * tread;
      add(`V ${firstTread}`);
      const drawingStart = path.length;
      path.push(`h ${tread} v ${-riser} `.repeat(4), `h ${narrow ? 12 : 22}`,
        `L ${landing} ${firstTread - 4 * riser + 7}`, `L ${gutter + 12} ${top + depth - 3}`,
        `Q ${gutter} ${top + depth} ${gutter} ${top + depth + 6}`);
      recordDrawing(drawingStart, firstTread);
      guide.push(`M ${gutter} ${top + depth + 6}`);
      continue;
    }

    if (chapter.id === 'ai-work' || chapter.id === 'workflow-story') {
      const left = chapterBounds.left - bounds.left;
      const span = Math.min(chapterBounds.width, 360);
      const inputX = Math.round(left + span * .24);
      const outputX = Math.round(left + span * .76);
      add(`V ${top + 21}`);
      const drawingStart = path.length;
      path.push(...drawWorkStory(chapter.id, gutter, top, inputX, outputX));
      recordDrawing(drawingStart, top + 40);
      guide.push(`M ${gutter} ${top + (chapter.id === 'workflow-story' ? 85 : 80)}`);
      continue;
    }

    if (chapter.id === 'experience' || chapter.id === 'approach' || chapter.id === 'capabilities' || chapter.id === 'about') {
      const milestoneCount = chapter.id === 'experience' ? chapter.querySelectorAll('[data-role-link]').length : 0;
      add(`V ${top + 18}`);
      const drawingStart = path.length;
      path.push(...drawChapterStory(chapter.id, gutter, top, Math.min(chapterBounds.width, 350), milestoneCount));
      recordDrawing(drawingStart, top + 40);
      guide.push(`M ${gutter} ${top + 82}`);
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
    width, height, path: path.join(' '), guide: guide.join(' '), drawings, start,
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
  const pageDots = useRef<SVGGElement>(null);
  const footerDots = useRef<SVGGElement>(null);
  const wheelPath = useRef<SVGPathElement>(null);
  const approachPath = useRef<SVGPathElement>(null);
  const [route, setRoute] = useState<Route | null>(null);

  useEffect(() => {
    const main = element.current?.parentElement;
    if (!main) return;
    const chapters = Array.from(main.querySelectorAll<HTMLElement>(':scope > section, :scope > #selected-work'));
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
      delete main.dataset.journeyReady;
    };
  }, []);

  useLayoutEffect(() => {
    const svg = element.current;
    const path = ink.current;
    const measurePath = ruler.current;
    if (!svg || !path || !measurePath || !route || !CSS.supports('animation-timeline', 'scroll()')) return;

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
    const anchors = [{ fraction: 0, scroll: 0, drawing: false }];
    for (const { before, after, y, rest } of route.drawings) {
      const end = Math.min(endScroll, originOnPage + y - viewport * .36);
      const start = Math.max(anchors.at(-1)!.scroll + 1, end - drawingScroll);
      if (end <= start) continue;
      anchors.push({ fraction: fractionAt(before), scroll: start, drawing: true });
      if (rest) {
        const fraction = fractionAt(rest);
        anchors.push({ fraction, scroll: start + (end - start) * .47, drawing: true },
          { fraction, scroll: start + (end - start) * .69, drawing: true });
      }
      anchors.push({ fraction: after === route.path ? 1 : fractionAt(after), scroll: end, drawing: false });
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

    const markers = Array.from(pageDots.current?.children ?? []) as SVGCircleElement[];
    const closingMarkers = Array.from(footerDots.current?.children ?? []) as SVGCircleElement[];
    const wheels = wheelPath.current;
    const approach = approachPath.current;
    const closing = route.closing;
    const wheelLength = wheels?.getTotalLength() ?? 0;
    const approachLength = approach?.getTotalLength() ?? 0;
    const hasShapedTiming = CSS.supports('animation-timing-function', 'linear(0, 1)');
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (forced-colors: none)');
    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    const ease = (value: number) => value * value * (3 - 2 * value);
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
      const wheelDistance = closing
        ? clamp((scroll - closing.startScroll) / (closing.wheelsEndScroll - closing.startScroll)) * wheelLength
        : 0;
      if (scroll <= endScroll || !closing) {
        const position = clamp(scroll / endScroll) * 100;
        // Follow the same scroll-to-distance map as the ink.
        const next = stops.findIndex(stop => stop.position > position);
        const from = stops[next - 1];
        const to = stops[next];
        const fraction = !hasShapedTiming ? position / 100 : next < 0 ? 1
          : from.fraction + (to.fraction - from.fraction) * (position - from.position) / (to.position - from.position);
        markers.forEach((marker, index) => {
          const { trail, opacity } = journeyDots[index];
          const distance = fraction * length - trail;
          const point = distance < 0 ? { x: route.start.x - distance, y: route.start.y } : path.getPointAtLength(distance);
          put(marker, point, opacity);
        });
      } else {
        markers.forEach((marker, index) => {
          const { trail, opacity } = journeyDots[index];
          if (wheelDistance >= trail) {
            marker.style.opacity = '0';
            return;
          }
          // Keep each follower on the page until its own turn to cross the join.
          put(marker, path.getPointAtLength(Math.max(0, length + wheelDistance - trail)), opacity);
        });
      }
      if (!closing || !wheels || !approach) return;
      const { wheelsEndScroll, rideStartScroll, endScroll: closingEnd, hubs, wheelRadius } = closing;
      const rimLength = 2 * Math.PI * wheelRadius;
      const rearRimEnd = wheelLength - rimLength - (hubs[1].x - hubs[0].x);
      closingMarkers.forEach((marker, index) => {
        const { opacity, trail } = journeyDots[index];
        if (scroll <= endScroll || wheelDistance < trail) {
          marker.style.opacity = '0';
          return;
        }
        if (index === 2 && scroll >= wheelsEndScroll) {
          const progress = clamp((scroll - wheelsEndScroll) / (rideStartScroll - wheelsEndScroll) / .86);
          put(marker, approach.getPointAtLength(progress * approachLength), opacity * clamp((1 - progress) / .10));
          return;
        }
        const distance = wheelDistance - trail;
        const overlap = FOOTER_STROKE_OVERLAP * (1 - clamp(distance / 32));
        const position = wheels.getPointAtLength(distance + overlap);
        const hub = hubs[index];
        if (hub) {
          const rimEnd = index === 0 ? rearRimEnd : wheelLength;
          const settle = ease(clamp((wheelDistance - rimEnd + wheelRadius) / wheelRadius));
          const ride = clamp((scroll - rideStartScroll) / (closingEnd - rideStartScroll));
          put(marker, { x: position.x + (hub.x - position.x) * settle, y: position.y + (hub.y - position.y) * settle },
            opacity * (1 - .28 * ride));
        } else {
          put(marker, position, opacity);
        }
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    svg.dataset.hasDots = 'true';
    footerDots.current?.ownerSVGElement?.setAttribute('data-has-dots', 'true');
    update();
    motion.addEventListener('change', schedule);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', schedule);
      window.removeEventListener('scroll', schedule);
    };
  }, [route]);

  const closing = route?.closing;
  const rideRange = closing ? `${closing.rideStartScroll}px ${closing.endScroll}px` : '';
  return (<>
    <svg ref={element} className={styles.thread} viewBox={route ? `0 0 ${route.width} ${route.height}` : undefined}
      preserveAspectRatio="none" aria-hidden="true" focusable="false" data-journey-thread data-continues={closing ? 'true' : undefined}>
      {route && <>
        <defs><path ref={ruler} /></defs>
        <path className={styles.base} d={route.path} vectorEffect="non-scaling-stroke" />
        <path className={styles.guide} d={route.guide} vectorEffect="non-scaling-stroke" />
        <circle className={styles.endpoint} cx={route.start.x} cy={route.start.y} r={3} />
        <path ref={ink} className={styles.progress} d={route.path} pathLength={1} vectorEffect="non-scaling-stroke" data-journey-progress />
        <path className={styles.tip} d={route.path} pathLength={1} vectorEffect="non-scaling-stroke" data-journey-tip />
        <g ref={pageDots} className={styles.dots} data-journey-dots="page">
          {journeyDots.map(({ name, radius }) => <circle key={name} r={radius} data-journey-dot={name} />)}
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
          <linearGradient id={closingInk} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={0} y2={closing.roadEnd}>
            <stop offset={0} className={styles.closingStart} />
            <stop offset={Math.min(.60, closing.roadStart / closing.roadEnd)} className={styles.closingStart} />
            <stop offset={closing.roadStart / closing.roadEnd} className={styles.closingRoad} />
            <stop offset={1} className={styles.closingRoad} stopOpacity={.72} />
          </linearGradient>
          <radialGradient id={`${closingInk}-headlight`} cx=".25" cy=".5" r=".65">
            <stop stopColor="#fff2d2" stopOpacity=".62" />
            <stop offset=".48" stopColor="#fff2d2" stopOpacity=".24" />
            <stop offset="1" stopColor="#fff2d2" stopOpacity="0" />
          </radialGradient>
          <g id={`${closingInk}-rider`}>
            <ellipse className={styles.headlight} cx="18" cy="-4" rx="11" ry="3.7" fill={`url(#${closingInk}-headlight)`} data-ride-headlight />
            {/* The origin is the midpoint between the tire contact patches. */}
            <image href={portfolioPath('/images/footer-motorbike.webp')} x={-18.7} y={-12.5} width={36} height={16.2} className={styles.motorbikePhoto} />
            <circle className={styles.headlightCore} cx="13" cy="-4" r="1.7" data-journey-dot="people" />
          </g>
          <clipPath id={`${closingInk}-visible-road`}>
            <path d={`M 0 0 H ${route.width} V ${closing.height} H 0 Z ${closing.roadOcclusion}`} clipRule="evenodd" />
          </clipPath>
        </defs>
        <path ref={wheelPath} className={styles.wheelStroke} d={closing.wheels} stroke={`url(#${closingInk})`}
          style={{ animationRange: `${closing.startScroll}px ${closing.wheelsEndScroll}px, ${rideRange}` }}
          pathLength={1} vectorEffect="non-scaling-stroke" data-ride-wheels />
        <path className={styles.wheelHubs} d={closing.wheelHubs}
          style={{ animationRange: `${closing.captionStartScroll}px ${closing.wheelsEndScroll}px, ${rideRange}` }}
          vectorEffect="non-scaling-stroke" />
        <path ref={approachPath} className={styles.approachStroke} d={closing.approach} stroke={`url(#${closingInk})`}
          style={{ animationRange: `${closing.wheelsEndScroll}px ${closing.rideStartScroll}px, ${rideRange}` }}
          pathLength={1} vectorEffect="non-scaling-stroke" />
        <g clipPath={`url(#${closingInk}-visible-road)`}>
          <path className={styles.roadTrail} d={closing.road} stroke={`url(#${closingInk})`} pathLength={1} vectorEffect="non-scaling-stroke" data-road-trail />
          <g className={styles.motorbike} style={{ offsetPath: `path("${closing.road}")` }} data-road-bike>
            <g className={styles.motorbikePerspective}>
              <use href={`#${closingInk}-rider`} className={styles.riderRight} data-road-rider="right" />
              <use href={`#${closingInk}-rider`} className={styles.riderLeft} data-road-rider="left" />
            </g>
          </g>
        </g>
        <g ref={footerDots} className={styles.dots} data-journey-dots="footer">
          {journeyDots.map(({ name, radius }) => <circle key={name} r={radius} data-journey-dot={name} />)}
        </g>
      </svg>,
      closing.frame,
    )}
  </>);
}

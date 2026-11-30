import * as THREE from 'three';
import { workshopLearning, workshopLearningLanding } from '@/content/workshopLearning';
import { pulseForTouch } from '@/lib/haptics';
import { journeyDotRadius } from '@/lib/journeyDots';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export type CameraAction = 'left' | 'right' | 'up' | 'down' | 'in' | 'out' | 'reset';
export type EducationArea = 'college' | 'cdac';
export type CameraView = { rotation: number; tilt: number; zoom: number };
export type TourStop = { room: number; area?: EducationArea; stairs?: boolean; checkpoint?: true; exhibit?: number };
export type AtelierScene = { restoreView: (view: CameraView) => void; setTablePage: (page: number) => void; setReveal: (open: boolean) => void; setBoardStep: (step: number) => void; preview: (room: number, object?: number) => void; adjustView: (action: CameraAction) => void; select: (floor: number, area?: EducationArea) => void; inspect: (object: number) => void; followTour: (from: TourStop, to: TourStop, blend: number, focus: TourStop, progressInLeg: number) => void; endTour: () => void; dispose: () => void };

/** An original architectural metaphor, not a reconstruction of a workplace. */
export function createAtelierScene(host: HTMLElement, onSelect: (floor: number, area?: EducationArea) => void, onFailure: () => void, markers: (HTMLElement | null)[] = [], onInspect: (object: number) => void = () => {}, objectMarkers: (HTMLElement | null)[] = [], onViewChange: (view: CameraView) => void = () => {}, onBoardStep: (step: number) => void = () => {}, onObjectPreview: (object: number) => void = () => {}, onTablePage: (page: number) => void = () => {}, onBack: () => void = () => {}, onManualView: () => void = () => {}): AtelierScene {
  const fontFamily = getComputedStyle(host).fontFamily;
  const artworkType = {
    display: { size: 46, weight: 520 },
    heading: { size: 34, weight: 550 },
    body: { size: 24, weight: 400 },
    label: { size: 22, weight: 500 },
    caption: { size: 19, weight: 400 },
    eyebrow: { size: 18, weight: 500 },
    riser: { size: 96, weight: 600 },
  };
  function drawText(context: CanvasRenderingContext2D, value: string, x: number, y: number,
    role: keyof typeof artworkType, color: string, maxWidth: number, scale = 1) {
    const { size, weight } = artworkType[role];
    const fontSize = size * scale;
    context.font = `${weight} ${fontSize}px ${fontFamily}`;
    const width = context.measureText(value).width;
    if (width > maxWidth) context.font = `${weight} ${fontSize * maxWidth / width}px ${fontFamily}`;
    context.fillStyle = color;
    context.fillText(value, x, y);
  }
  const scene = new THREE.Scene();
  // A refused browser context is an expected availability state. Acquire it
  // before Three installs its creation-error logger; pass the same context on,
  // rather than probing with a second canvas or suppressing console errors.
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' });
  if (!context || context.isContextLost()) throw new Error('WebGL2 is unavailable');
  const renderer = new THREE.WebGLRenderer({ canvas, context, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);
  const camera = new THREE.OrthographicCamera(-5, 5, 5, -5, .1, 80);
  const world = new THREE.Group();
  scene.add(world);
  world.scale.setScalar(1);
  const resources: (THREE.BufferGeometry | THREE.Material | THREE.Texture)[] = [];
  const geometries = new Map<string, THREE.BufferGeometry>();
  const materials = new Map<string, THREE.MeshStandardMaterial>();
  function mat(color: string, metalness = 0, roughness = .75) {
    const key = `${color}/${metalness}/${roughness}`;
    if (!materials.has(key)) { const m = new THREE.MeshStandardMaterial({ color, metalness, roughness }); materials.set(key, m); resources.push(m); }
    return materials.get(key)!;
  }
  // Cool stone, ash and teal keep the individual exhibits distinct in both light states.
  const concrete = mat('#c5ced3'); const timber = mat('#414b53'); const woodLight = mat('#b0a28f');
  const dark = mat('#24313a'); const brass = mat('#95a8b2', .65, .35); const paper = mat('#f2f3ed');
  const green = mat('#4a7778'); const soil = mat('#222b2c');
  function box(parent: THREE.Object3D, size: number[], pos: number[], material: THREE.Material, round = .015) {
    const key = `b${size.join(',')},${round}`;
    if (!geometries.has(key)) {
      const g = round ? new RoundedBoxGeometry(size[0], size[1], size[2], 1, round) : new THREE.BoxGeometry(size[0], size[1], size[2]);
      geometries.set(key, g); resources.push(g);
    }
    const mesh = new THREE.Mesh(geometries.get(key), material);
    mesh.position.set(pos[0], pos[1], pos[2]); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
  }
  function cylinder(parent: THREE.Object3D, r: number, height: number, pos: number[], material: THREE.Material, top = r) {
    const key = `c${r},${height},${top}`;
    if (!geometries.has(key)) { const g = new THREE.CylinderGeometry(top, r, height, 16); geometries.set(key, g); resources.push(g); }
    const m = new THREE.Mesh(geometries.get(key), material); m.position.set(...pos as [number, number, number]); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  }
  function rod(parent: THREE.Object3D, a: number[], b: number[], radius = .015, material: THREE.Material = dark) {
    const start = new THREE.Vector3(...a as [number, number, number]), end = new THREE.Vector3(...b as [number, number, number]);
    const m = cylinder(parent, radius, start.distanceTo(end), start.clone().add(end).multiplyScalar(.5).toArray(), material);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.sub(start).normalize()); return m;
  }
  type Artwork = 'plan' | 'gear-poster' | 'study' | 'code' | 'system' | 'contract' | 'board' | 'review' | 'coordination' | 'learning' | 'assistants' | 'checkpoint';
  const boardSize = { width: 2.32, height: .98 };
  const futureMilestones = [
    { x: 74, y: 244, label: 'Reliable software' },
    { x: 225, y: 205, label: 'Practical AI' },
    { x: 376, y: 161, label: 'Mentorship' },
  ];
  const futureRoute = [[37, 253], ...futureMilestones.map(({ x, y }) => [x, y]), [466, 112]];
  function texture(kind: Artwork, boardStep = 2, surfaceAspect = 1.6) {
    // Draw at 2x for legible close inspection; all documents are illustrative.
    // Match each physical face, then fit document artwork uniformly so letters
    // and diagrams retain their proportions on every screen and sheet.
    const canvas = document.createElement('canvas'); canvas.height = 640;
    canvas.width = Math.round(canvas.height * (kind === 'board' ? boardSize.width / boardSize.height : surfaceAspect));
    const artworkWidth = canvas.width / 2;
    const c = canvas.getContext('2d')!; c.scale(2, 2);
    const screen = ['code', 'system', 'study', 'contract'].includes(kind);
    c.fillStyle = screen ? '#101d26' : kind === 'gear-poster' ? '#245465' : '#f1f4f2';
    c.fillRect(0, 0, artworkWidth, 320);
    if (kind !== 'board') {
      const fit = Math.min(artworkWidth / 512, 1);
      c.translate((artworkWidth - 512 * fit) / 2, (320 - 320 * fit) / 2);
      c.scale(fit, fit);
    }
    const ink = screen ? '#ecf2f2' : '#253d45', muted = screen ? '#9fbfbb' : '#536c73';
    function text(value: string, x: number, y: number, role: keyof typeof artworkType, color = ink,
      maxWidth = (kind === 'board' ? artworkWidth : 512) - x - 24) {
      drawText(c, value, x, y, role, color, maxWidth);
    }
    function line(x: number, y: number, endX: number, endY: number, color = muted) {
      c.strokeStyle = color; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(endX, endY); c.stroke();
    }
    function arrow(x: number, y: number, endX: number, endY: number) {
      line(x, y, endX, endY); const angle = Math.atan2(endY - y, endX - x);
      line(endX, endY, endX - 8 * Math.cos(angle - .5), endY - 8 * Math.sin(angle - .5));
      line(endX, endY, endX - 8 * Math.cos(angle + .5), endY - 8 * Math.sin(angle + .5));
    }
    if (kind === 'plan') {
      text('2013–2017', 24, 28, 'eyebrow', muted);
      text('Mechanical Engineering', 24, 64, 'heading');
      text('Bachelor of Engineering · 2013–2017', 24, 91, 'caption', muted);
      c.strokeStyle = muted; c.lineWidth = 2;
      c.strokeRect(62, 127, 226, 38); c.strokeRect(101, 99, 39, 94); c.strokeRect(209, 99, 39, 94);
      c.setLineDash([8, 5]); line(35, 146, 310, 146); c.setLineDash([]);
      [48, 24, 11].forEach(r => { c.beginPath(); c.arc(400, 146, r, 0, Math.PI * 2); c.stroke(); });
      line(338, 146, 462, 146); line(400, 84, 400, 208);
      line(62, 181, 62, 228); line(288, 181, 288, 228); arrow(175, 220, 62, 220); arrow(175, 220, 288, 220);
      text('Side view', 112, 258, 'caption'); text('End view', 357, 258, 'caption');
      text('Form · fit · function', 24, 299, 'caption', muted);
    } else if (kind === 'gear-poster') {
      const print = '#f1f4e7', rule = '#adcbd0', highlight = '#f5c985';
      c.strokeStyle = rule; c.lineWidth = 2; c.strokeRect(9, 9, 494, 302);
      text('MECHANISMS', 27, 40, 'eyebrow', rule);
      text('Gear trains', 26, 87, 'display', print);
      line(27, 105, 484, 105, rule);

      // Matching tooth pitch pairs a 12-tooth driver with an 18-tooth gear.
      function gear(x: number, teeth: number, pitch: number, rotation: number) {
        const y = 192;
        c.beginPath();
        for (let tooth = 0; tooth < teeth; tooth++) {
          const angle = rotation + tooth * Math.PI * 2 / teeth;
          for (const [offset, radius] of [[-.5, pitch - 6], [-.23, pitch + 6], [.23, pitch + 6], [.5, pitch - 6]]) {
            const theta = angle + offset * Math.PI * 2 / teeth;
            c.lineTo(x + radius * Math.cos(theta), y + radius * Math.sin(theta));
          }
        }
        c.closePath();
        c.strokeStyle = print; c.lineWidth = 2; c.stroke();
        for (const radius of [pitch - 14, 10]) {
          c.beginPath(); c.arc(x, y, radius, 0, Math.PI * 2); c.stroke();
        }
      }

      c.setLineDash([6, 4]); line(35, 192, 278, 192, rule); c.setLineDash([]);
      gear(86, 12, 38, 0);
      gear(181, 18, 57, Math.PI / 18);
      text('12 teeth', 47, 282, 'caption', highlight);
      text('18 teeth', 145, 282, 'caption', highlight);
    } else if (kind === 'study') {
      text('2018 · ADVANCED COMPUTING', 24, 37, 'eyebrow', muted);
      text('PG-DAC · SunBeam', 24, 80, 'heading');
      text('February–August 2018', 24, 114, 'caption', muted);
      text('Programming · Databases · Web', 24, 185, 'label');
      text('The bridge into my software career.', 24, 239, 'label');
      text('September 2018 → Relfor Labs', 24, 290, 'label', muted);
    } else if (kind === 'code') {
      text('SEPTEMBER 2018–MARCH 2019', 24, 38, 'caption', muted);
      text('Software Engineer', 24, 103, 'heading');
      text('Relfor Labs', 24, 147, 'body');
      text('My first role in software.', 24, 213, 'body');
      text('Advanced Computing → Software Engineer', 24, 278, 'eyebrow', muted);
    } else if (kind === 'system') {
      text('2022 · Senior Product Developer', 24, 47, 'heading');
      text('My current full-stack foundation', 24, 79, 'caption', muted);
      [['Interface', 'React', 'Next.js'], ['Services', 'Node.js', 'APIs'], ['Data', 'MySQL', 'MongoDB']].forEach(([label, first, second], i) => {
        const x = 24 + i * 166;
        text(label, x, 136, 'label');
        text(first, x, 158, 'caption', muted);
        text(second, x, 180, 'caption', muted);
        if (i < 2) arrow(x + 112, 129, x + 153, 129);
      });
      line(420, 184, 420, 220); line(420, 220, 76, 220); arrow(76, 220, 76, 184);
      text('From the interface to the database.', 24, 257, 'label', muted);
      text('Role: January 2022–February 2023', 24, 299, 'eyebrow', muted);
    } else if (kind === 'contract') {
      text('SEPTEMBER 2021–JANUARY 2022', 24, 38, 'caption', muted);
      text('Senior Software', 24, 101, 'heading'); text('Engineer', 24, 144, 'heading');
      text('Relfor Labs', 24, 200, 'body');
      text('Next: Senior Product Developer', 24, 278, 'label', muted);
    } else if (kind === 'board') {
      const inset = 32, column = (artworkWidth - inset * 2) / 3;
      text(['Before: scattered requests', 'A shared requirement', 'Everyone can see the work'][boardStep], inset, 48, 'heading');
      if (boardStep === 0) {
        [['Sales request', inset + 8, 114, -.035], ['Meeting notes', artworkWidth / 2 + 24, 126, .025], ['Excel tracker', artworkWidth / 3, 212, -.02]].forEach(([label, x, y, angle]) => {
          c.save(); c.translate(Number(x), Number(y)); c.rotate(Number(angle)); c.fillStyle = '#e0d4b8'; c.fillRect(-8, -31, 206, 49); text(String(label), 0, 0, 'label', ink, 188); c.restore();
        });
        text('What is planned? Who knows the deadline?', inset, 279, 'label', muted);
      } else if (boardStep === 1) {
        [['REQUIREMENT', 'What & why'], ['RESPONSIBILITY', 'Owner'], ['COMMITMENT', 'Deadline']].forEach(([label, value], i) => {
          text(label, inset, 96 + i * 67, 'eyebrow', muted); text(value, artworkWidth * .52, 98 + i * 67, 'body'); line(inset, 116 + i * 67, artworkWidth - inset, 116 + i * 67, '#c4bca8');
        });
        text('One place for sales and development.', inset, 279, 'label', muted);
      } else {
        ['Planned', 'In progress', 'Completed'].forEach((label, i) => {
          const x = inset + i * column; text(label, x, 112, 'body'); if (i < 2) arrow(x + 110, 151, x + column - 30, 151);
          c.fillStyle = '#81946d'; c.beginPath(); c.arc(x + 50, 151, 5, 0, Math.PI * 2); c.fill();
        });
        text('Requirements · Progress · Deadlines', inset, 232, 'body');
        text('A shared view, across teams.', inset, 279, 'label', muted);
      }
      text('Workflow illustration · no live company data', inset, 308, 'eyebrow', muted);
    } else if (kind === 'review') {
      text('APRIL 2019–SEPTEMBER 2021', 24, 40, 'caption', muted);
      text('Associate Product', 24, 103, 'heading'); text('Developer', 24, 147, 'heading');
      text('Relfor Labs', 24, 201, 'body');
      text('From software engineering', 24, 259, 'label');
      text('into product development.', 24, 290, 'label');
    } else if (kind === 'coordination') {
      text('2026 · Engineering Manager', 24, 47, 'heading');
      text('Sales / clients', 24, 106, 'body'); arrow(203, 100, 246, 100); text('Priorities', 266, 106, 'body');
      line(325, 117, 325, 155); line(86, 155, 420, 155);
      [['Design', 24], ['Develop', 192], ['Support', 365]].forEach(([label, x]) => { arrow(Number(x) + 55, 155, Number(x) + 55, 185); text(String(label), Number(x), 219, 'label'); });
      text('Decisions · ownership · feedback', 24, 285, 'body');
    } else if (kind === 'checkpoint') {
      const blueprint = '#203a48', grid = '#375866', mint = '#a8e2d3', chalk = '#f2f7f5';
      const sky = c.createLinearGradient(0, 320, 512, 0);
      sky.addColorStop(0, '#142b36');
      sky.addColorStop(1, blueprint);
      c.fillStyle = sky;
      c.fillRect(0, 0, 512, 320);
      c.strokeStyle = grid;
      c.lineWidth = 1;
      c.strokeRect(14, 14, 484, 292);
      for (let x = 37; x <= 477; x += 22) {
        c.beginPath(); c.moveTo(x, 146); c.lineTo(x, 289); c.stroke();
      }
      for (let y = 146; y <= 289; y += 22) {
        c.beginPath(); c.moveTo(37, y); c.lineTo(477, y); c.stroke();
      }
      // Survey rings sit behind the last waypoint, like a drafting target.
      const [endX, endY] = futureRoute[futureRoute.length - 1];
      for (const radius of [12, 22, 31]) {
        c.beginPath(); c.arc(endX, endY, radius, 0, Math.PI * 2); c.stroke();
      }
      text('THE NEXT CHAPTER', 37, 46, 'eyebrow', mint);
      text('Sky is the limit', 34, 97, 'display', chalk);
      text('Still learning. Still building.', 37, 128, 'caption', '#b2c8ce');
      c.strokeStyle = mint; c.lineWidth = 3; c.lineJoin = 'round'; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(...futureRoute[0] as [number, number]);
      futureRoute.slice(1).forEach(([x, y]) => c.lineTo(x, y));
      c.stroke();
      for (const { x, y, label } of futureMilestones) {
        c.fillStyle = blueprint;
        c.beginPath(); c.arc(x, y, 7, 0, Math.PI * 2); c.fill(); c.stroke();
        c.textAlign = 'center';
        text(label, Math.max(x, 107), y + 30, 'caption', chalk, 168);
      }
      c.fillStyle = mint;
      c.beginPath(); c.arc(endX, endY, 4, 0, Math.PI * 2); c.fill();
    } else if (kind === 'assistants') {
      text('AI, put to work', 24, 47, 'heading');
      text('Read', 24, 99, 'body'); text('Documents & images', 150, 99, 'body');
      text('Find', 24, 147, 'body'); text('Knowledge & answers', 150, 147, 'body');
      text('Create', 24, 195, 'body'); text('Content & visuals', 150, 195, 'body');
      text('Act', 24, 243, 'body'); text('Tools & workflows', 150, 243, 'body');
      text('Conversational chatbots · RAG · Tool calling', 24, 300, 'caption', muted);
    } else {
      text('From study to software', 24, 50, 'heading');
      text('2017', 24, 105, 'label', muted); text('Mechanical Engineering', 105, 105, 'body');
      text('2018', 24, 180, 'label', muted); text('Advanced Computing', 105, 180, 'body');
      text('2018', 24, 255, 'label', muted); text('Software Engineer', 105, 255, 'body');
    }
    const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); resources.push(tex); return tex;
  }
  function surfaceMaps(wood: boolean) {
    const width = wood ? 768 : 256;
    const height = 256;
    const colour = document.createElement('canvas');
    const relief = document.createElement('canvas');
    colour.width = relief.width = width;
    colour.height = relief.height = height;
    const paint = colour.getContext('2d')!;
    const bump = relief.getContext('2d')!;
    paint.fillStyle = wood ? '#c6b49e' : '#c0c9ce';
    paint.fillRect(0, 0, width, height);
    bump.fillStyle = '#808080';
    bump.fillRect(0, 0, width, height);
    let seed = wood ? 7829 : 3067;
    const sample = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    if (wood) {
      // Broad ribbons follow the board. Shorter pores give the varnish a finer relief than its colour.
      for (let i = 0; i < 210; i++) {
        const y = sample() * height;
        const bend = (sample() - .5) * 18;
        paint.strokeStyle = i % 3 ? 'rgba(87,56,35,.09)' : 'rgba(246,222,181,.14)';
        paint.lineWidth = .4 + sample() * 2.4;
        paint.beginPath();
        paint.moveTo(0, y);
        paint.bezierCurveTo(width * .25, y + bend, width * .7, y - bend * .6, width, y + bend * .3);
        paint.stroke();
      }
    }
    for (let i = 0; i < (wood ? 10500 : 7400); i++) {
      const x = Math.floor(sample() * width), y = Math.floor(sample() * height);
      const length = wood ? 2 + sample() * 13 : 1;
      const dark = sample() > .42;
      paint.fillStyle = dark ? 'rgba(36,31,27,.08)' : 'rgba(255,255,255,.07)';
      bump.fillStyle = dark ? 'rgba(15,15,15,.27)' : 'rgba(230,230,230,.19)';
      paint.fillRect(x, y, length, 1);
      bump.fillRect(x, y, length, 1);
    }
    const map = new THREE.CanvasTexture(colour);
    const bumpMap = new THREE.CanvasTexture(relief);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = bumpMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    resources.push(map, bumpMap);
    return { map, bumpMap };
  }
  const wallMaterial = new THREE.MeshStandardMaterial({ ...surfaceMaps(false), bumpScale: .012, roughness: .95 });
  const woodMaterial = new THREE.MeshStandardMaterial({ ...surfaceMaps(true), bumpScale: .008, roughness: .72 });
  const deskWood = woodMaterial.clone();
  deskWood.color.set('#e5cdb2');
  deskWood.roughness = .51;
  const floorWood = woodMaterial.clone();
  floorWood.map = woodMaterial.map!.clone();
  floorWood.bumpMap = woodMaterial.bumpMap!.clone();
  for (const map of [floorWood.map, floorWood.bumpMap]) {
    map.center.set(.5, .5);
    map.rotation = Math.PI / 2;
  }
  resources.push(wallMaterial, woodMaterial, deskWood, floorWood, floorWood.map, floorWood.bumpMap);
  // Each trace follows the actual diagram, in its own artwork coordinates.
  // It plays once after the camera arrives, then leaves the document still.
  const traces: { kind: Artwork; marker: THREE.Mesh; curves: THREE.CurvePath<THREE.Vector3>[] }[] = [];
  const tracePaths: Partial<Record<Artwork, number[][][]>> = {
    checkpoint: [futureRoute],
    system: [[[136, 129], [177, 129]], [[302, 129], [343, 129]], [[420, 184], [420, 220], [76, 220], [76, 184]]],
    coordination: [[[203, 100], [246, 100]], [[325, 117], [325, 155], [79, 155], [79, 185]], [[325, 117], [325, 155], [247, 155], [247, 185]], [[325, 117], [325, 155], [420, 155], [420, 185]]],
  };
  let boardMaterial: THREE.MeshStandardMaterial | undefined;
  const boardMaps = [texture('board', 0), texture('board', 1), texture('board', 2)];
  function art(parent: THREE.Object3D, kind: Artwork, w: number, h: number, pos: number[]) {
    const map = kind === 'board' ? boardMaps[2] : texture(kind, 2, w / h);
    const display = ['code', 'system', 'study', 'contract'].includes(kind);
    const material = new THREE.MeshStandardMaterial({
      map,
      roughness: display ? .96 : .85,
      emissiveMap: map,
      emissive: display ? '#ffffff' : '#000000',
      emissiveIntensity: display ? .72 : .65,
    });
    resources.push(material);
    const surface = box(parent, [w, h, .025], pos, material, 0);
    // Keep checkpoint lettering readable beneath the architectural shadows.
    if (kind === 'checkpoint') surface.receiveShadow = false;
    if (kind === 'board') { boardMaterial = material; surface.userData.artifact = true; }
    const points = tracePaths[kind];
    if (points) {
      surface.userData.artifact = true;
      const geometry = new THREE.CircleGeometry(Math.min(w / 95, h / 45), 16);
      const ink = new THREE.MeshBasicMaterial({ color: ['study', 'system', 'checkpoint'].includes(kind) ? '#b8e3d8' : '#416e70', transparent: true, opacity: 0, depthWrite: false });
      resources.push(geometry, ink);
      const marker = new THREE.Mesh(geometry, ink); marker.visible = false; surface.add(marker);
      const curves = points.map(segment => {
        const curve = new THREE.CurvePath<THREE.Vector3>();
        const fit = Math.min(w / 512, h / 320);
        const local = segment.map(([x, y]) => new THREE.Vector3((x - 256) * fit, (160 - y) * fit, .015));
        for (let i = 1; i < local.length; i++) curve.add(new THREE.LineCurve3(local[i - 1], local[i]));
        return curve;
      });
      traces.push({ kind, marker, curves });
    }
    return surface;
  }
  function plant(parent: THREE.Object3D, x: number, y: number, z: number, scale = 1, potted = true) {
    const p = new THREE.Group(); p.position.set(x, y, z); p.scale.setScalar(scale); parent.add(p);
    if (potted) { cylinder(p, .19, .32, [0, .16, 0], mat('#879b9a'), .24); cylinder(p, .21, .015, [0, .325, 0], soil); }
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4, height = .6 + (i % 4) * .14;
      rod(p, [0, .3, 0], [Math.cos(a) * .25, height, Math.sin(a) * .25], .008, green);
      if (!geometries.has('leaf')) { const geometry = new THREE.SphereGeometry(1, 8, 6); geometries.set('leaf', geometry); resources.push(geometry); }
      const leaf = new THREE.Mesh(geometries.get('leaf'), mat(i % 2 ? '#3f7161' : '#6b9e85'));
      leaf.position.set(Math.cos(a) * .32, height, Math.sin(a) * .32); leaf.scale.set(.09, .018, .22); leaf.rotation.set(.3 + i % 3 * .25, -a, .15); leaf.castShadow = true; p.add(leaf);
    }
  }
  function books(parent: THREE.Object3D, x: number, y: number, z: number, count: number) {
    for (let i = 0; i < count; i++) { box(parent, [.085, .24 + i % 3 * .04, .2], [x + i * .11, y + .13, z], mat(['#648784', '#bdc5c8', '#586876', '#d5d9d3'][i % 4])); }
  }
  function desk(parent: THREE.Object3D, x: number, z: number, width: number) {
    box(parent, [width, .095, .82], [x, .8725, z], deskWood, .028);
    box(parent, [width - .15, .066, .64], [x, .792, z], timber, .009);
    for (const side of [-1, 1]) {
      for (const end of [-1, 1]) {
        const legX = x + side * (width / 2 - .1);
        const legZ = z + end * .31;
        box(parent, [.059, .78, .059], [legX, .415, legZ], dark, .008);
        box(parent, [.066, .026, .066], [legX, .123, legZ], timber, .006);
      }
    }
  }
  function chair(parent: THREE.Object3D, x: number, z: number, rotation = 0) {
    const p = new THREE.Group(); p.position.set(x, 0, z); p.rotation.y = rotation; parent.add(p);
    const upholstery = mat('#477575', 0, .92);
    box(p, [.48, .067, .49], [0, .455, 0], dark, .027);
    box(p, [.465, .064, .46], [0, .496, -.012], upholstery, .03);
    box(p, [.48, .414, .066], [0, .733, .232], green, .028).rotation.x = .10;
    box(p, [.446, .368, .037], [0, .731, .2], upholstery, .018).rotation.x = .10;
    for (const side of [-1, 1]) rod(p, [side * .16, .47, .17], [side * .16, .61, .23], .014);
    [-1, 1].forEach(a => [-1, 1].forEach(b => rod(p, [a * .18, .43, b * .18], [a * .22, .02, b * .22], .018)));
  }
  function meetingChair(parent: THREE.Object3D, x: number, z: number, rotation: number) {
    const seat = new THREE.Group();
    seat.position.set(x, 0, z);
    seat.rotation.y = rotation;
    parent.add(seat);
    box(seat, [.47, .10, .46], [0, .49, 0], dark, .045);
    box(seat, [.49, .49, .08], [0, .77, .215], dark, .035);
    cylinder(seat, .033, .38, [0, .25, 0], brass);
    for (let i = 0; i < 4; i++) {
      const angle = i * Math.PI / 2 + Math.PI / 4;
      const foot = [Math.cos(angle) * .25, .045, Math.sin(angle) * .25];
      rod(seat, [0, .10, 0], foot, .021, dark);
    }
    for (const side of [-1, 1]) {
      rod(seat, [side * .235, .5, .05], [side * .257, .65, .05], .015, brass);
      box(seat, [.045, .035, .26], [side * .257, .67, .015], dark, .008);
    }
  }
  function monitor(parent: THREE.Object3D, x: number, z: number, kind: 'code' | 'system' | 'study' | 'contract', width = .95) {
    const powderCoat = mat('#36434c', .25, .47);
    box(parent, [.4, .032, .25], [x, .942, z], powderCoat, .013);
    box(parent, [.068, .255, .044], [x, 1.083, z - .025], powderCoat, .01).rotation.x = -.12;
    box(parent, [width, .65, .065], [x, 1.44, z], powderCoat, .025);
    box(parent, [width - .028, .613, .016], [x, 1.441, z + .035], dark, .008);
    art(parent, kind, width - .065, .56, [x, 1.45, z + .047]);
    box(parent, [.013, .007, .006], [x + width * .42, 1.15, z + .048], mat('#9dc5bd'), .002);

    const keycap = mat('#bfc9ca', 0, .83);
    const modifier = mat('#91a4aa', 0, .83);
    box(parent, [.526, .027, .19], [x - .045, .939, z + .35], powderCoat, .012);
    for (let row = 0; row < 3; row++) {
      for (let column = 0; column < 12; column++) {
        box(parent, [.033, .012, .027],
          [x - .045 + (column - 5.5) * .04, .957, z + .29 + row * .037], column === 0 || column === 11 ? modifier : keycap, .003);
      }
    }
    box(parent, [.203, .012, .027], [x - .066, .957, z + .402], keycap, .004);
    for (const offset of [-.188, -.144, .135, .18]) {
      box(parent, [.034, .012, .027], [x - .045 + offset, .957, z + .402], modifier, .003);
    }
    box(parent, [.13, .038, .2], [x + .31, .94, z + .35], powderCoat, .018);
    box(parent, [.025, .006, .037], [x + .31, .96, z + .299], dark, .003);
  }
  const lightMaterial = new THREE.MeshStandardMaterial({ color: '#f3ebdc', emissive: '#f3ebdc', emissiveIntensity: 2 }); resources.push(lightMaterial);
  function lamp(parent: THREE.Object3D, x: number, z: number, lift = 0) {
    rod(parent, [x, 2.28 + lift, z], [x, 1.99 + lift, z], .012, brass);
    box(parent, [1.5, .055, .16], [x, 1.97 + lift, z], brass); box(parent, [1.4, .015, .11], [x, 1.935 + lift, z], lightMaterial);
  }
  function taskLamp(parent: THREE.Object3D, x: number, z: number) {
    cylinder(parent, .13, .035, [x, .95, z], dark);
    rod(parent, [x, .97, z], [x + .08, 1.34, z], .018, brass);
    rod(parent, [x + .08, 1.34, z], [x - .12, 1.56, z], .018, brass);
    cylinder(parent, .16, .16, [x - .12, 1.5, z], dark, .07);
    cylinder(parent, .135, .012, [x - .12, 1.414, z], lightMaterial);
  }
  function pendant(parent: THREE.Object3D, x: number, z: number, height: number, emitter: THREE.Material = lightMaterial) {
    rod(parent, [x, 2.55, z], [x, height + .09, z], .009, dark);
    cylinder(parent, .31, .23, [x, height, z], mat('#344e59'), .09);
    cylinder(parent, .28, .018, [x, height - .122, z], emitter);
  }
  // Two levels: education below, a single continuous Relfor workplace above.
  const floors: THREE.Group[] = [];
  const roofs: THREE.Mesh[] = [];
  function chapterGroup(index: number, x: number, y: number, z: number) {
    const group = new THREE.Group(); group.position.set(x, y, z); group.userData.floor = index;
    world.add(group); floors.push(group); return group;
  }
  const foundation = chapterGroup(0, 0, 0, 0);
  box(foundation, [11.2, .22, 6.4], [0, -.18, .65], concrete, .045);
  // A tiled courtyard gives the lower level a distinct, open character.
  for (let x = 0; x < 14; x++) for (let z = 0; z < 8; z++) {
    box(foundation, [.76, .045, .76], [-5.02 + x * .78, -.045, -2.05 + z * .78], mat(['#939fa6', '#89959d', '#a4afb5'][(x + z * 3) % 3]), .008);
  }
  function roomShell(parent: THREE.Group, x: number, z: number, width: number, roof: boolean, stairwell = false, back = wallMaterial) {
    if (stairwell) {
      // A real opening, with a rear landing, keeps the stair out of the slab.
      [-1, 1].forEach(side => {
        box(parent, [1, .16, 3], [x + side * 1.25, .02, z], concrete);
        for (let i = 0; i < 3; i++) box(parent, [.31, .025, 2.88], [x + side * 1.25 + (i - 1) * .33, .115, z], floorWood, 0);
      });
      box(parent, [1.5, .16, .7], [x, .02, z - 1.15], concrete);
      box(parent, [1.5, .025, .68], [x, .115, z - 1.15], woodMaterial, 0);
    } else {
      box(parent, [width, .16, 3], [x, .02, z], concrete);
      for (let i = 0; i < 10; i++) box(parent, [width / 10 - .018, .025, 2.88], [x - width / 2 + width / 20 + i * width / 10, .115, z], floorWood, 0);
    }
    box(parent, [width, 2.42, .12], [x, 1.34, z - 1.44], back);
    [-1, 1].forEach(side => {
      box(parent, [.10, 2.5, .10], [x + side * (width / 2 - .07), 1.3, z - 1.4], dark);
    });
    // The front is an architectural cut, with no lintel crossing the exhibits.
    if (roof) {
      const roofMaterial = concrete.clone(); roofMaterial.transparent = true; resources.push(roofMaterial);
      // A cutaway roof keeps the architecture coherent while exposing each room.
      const mesh = box(parent, [width + .12, .13, 1.12], [x, 2.58, z - 1], roofMaterial, .025);
      mesh.userData.roof = true; roofs.push(mesh);
      // The timber soffit belongs to the roof and disappears with it in close-up.
      for (let slat = 0; slat < 12; slat++) box(mesh, [width / 12 - .014, .025, 1.05], [-width / 2 + (slat + .5) * width / 12, -.08, 0], floorWood, 0);

    }
  }
  // One connected foundation studio; its two study areas share the same rear wall.
  box(foundation, [3.6, 2.42, .12], [0, 1.34, -1.79], wallMaterial);
  box(foundation, [3.6, .16, 1], [0, .02, -1.3], concrete);
  // Only the outer piers remain at the cut edge; the interior stays open.
  [-5.25, 5.25].forEach(x => box(foundation, [.14, 2.64, .14], [x, 1.37, 1.05], concrete));
  // Give each study room an independently lit wall in its close-up view.
  const collegeWall = wallMaterial.clone();
  const cdacWall = wallMaterial.clone();
  resources.push(collegeWall, cdacWall);
  roomShell(foundation, -3.55, -.35, 3.5, false, false, collegeWall);
  roomShell(foundation, 3.55, -.35, 3.5, false, false, cdacWall);
  desk(foundation, -3.65, -.25, 2.2);
  const draft = new THREE.Group(); draft.position.set(-3.65, 1.13, -.3); draft.rotation.x = -.48; foundation.add(draft);
  box(draft, [1.65, .96, .05], [0, 0, 0], timber); art(draft, 'plan', 1.53, .84, [0, 0, .033]);
  chair(foundation, -3.65, .65);
  // Tools of study, kept small enough to reward looking closer.
  box(draft, [1.1, .035, .025], [0, -.29, .065], brass, 0);
  rod(draft, [.45, -.15, .07], [.58, .24, .07], .012, dark);
  box(foundation, [.32, .035, .24], [-4.5, .95, -.15], green);
  box(foundation, [.29, .025, .22], [-4.5, .973, -.15], paper);
  art(foundation, 'gear-poster', 1.1, .8, [-4.15, 1.75, -1.71]);
  box(foundation, [1, .06, .32], [-2.45, 1.42, -1.56], timber); books(foundation, -2.84, 1.46, -1.54, 7);
  desk(foundation, 3.45, -.55, 2.4); monitor(foundation, 3.3, -.73, 'study', 1.02); chair(foundation, 3.45, .45);
  books(foundation, 4.15, .94, -.5, 5);
  art(foundation, 'learning', .9, .65, [4.4, 1.8, -1.71]);
  const pendantHeight = 2.13;
  const pendantDepth = .10;
  const pendantX = draft.position.x + .42;
  const pendantEmitter = lightMaterial.clone();
  resources.push(pendantEmitter);
  pendant(foundation, pendantX, pendantDepth, pendantHeight, pendantEmitter);
  taskLamp(foundation, 4.38, -.8);
  // A hostel cot and travel trunk place the drafting work in student life.
  const bedX = -4.98;
  box(foundation, [.60, .07, 1.57], [bedX, .30, .33], dark);
  for (const x of [bedX - .235, bedX + .235]) {
    for (const z of [-.37, 1.02]) box(foundation, [.045, .17, .045], [x, .22, z], dark);
  }
  box(foundation, [.565, .13, 1.5], [bedX, .395, .33], paper, .04);
  const denim = mat('#536f86');
  box(foundation, [.58, .045, 1.04], [bedX, .473, .54], denim, .018);
  box(foundation, [.56, .033, .14], [bedX, .5, .065], mat('#a0bac7'), .01);
  box(foundation, [.39, .10, .26], [bedX, .499, -.25], paper, .04);
  box(foundation, [.46, .19, .35], [bedX, .22, .83], timber, .022);
  box(foundation, [.45, .025, .36], [bedX, .311, .83], denim);
  box(foundation, [.14, .025, .018], [bedX, .24, 1.014], brass, .004);

  // The shoulder bag hangs above the cot, clear of the drawing and desk.
  box(foundation, [.34, .42, .17], [-4.91, 1.45, -1.58], denim, .045);
  box(foundation, [.25, .17, .055], [-4.91, 1.38, -1.475], timber, .027);
  box(foundation, [.17, .015, .014], [-4.91, 1.42, -1.443], brass, .003);
  rod(foundation, [-4.98, 1.66, -1.59], [-4.91, 1.73, -1.64], .016, dark);
  rod(foundation, [-4.91, 1.73, -1.64], [-4.84, 1.66, -1.59], .016, dark);

  // CDAC is a dedicated study station: notes on cork and a workbook by the keyboard.
  const cork = mat('#848276');
  box(foundation, [.78, .54, .061], [2.44, 1.77, -1.692], timber);
  box(foundation, [.71, .47, .024], [2.44, 1.77, -1.652], cork);
  const studySheet = box(foundation, [.31, .34, .012], [2.34, 1.79, -1.631], paper, .004);
  studySheet.rotation.z = -.08;
  for (let i = 0; i < 4; i++) box(studySheet, [.19 - i % 2 * .045, .01, .004], [-.025, .06 - i * .05, .007], timber, 0);
  for (const [x, y, color] of [[2.61, 1.86, '#9fb8b5'], [2.58, 1.68, '#c9c9a8']] as const) {
    box(foundation, [.15, .13, .012], [x, y, -1.631], mat(color), .004).rotation.z = .14;
  }
  const workbook = new THREE.Group();
  workbook.position.set(3.95, .929, -.24);
  workbook.rotation.y = -.18;
  foundation.add(workbook);
  box(workbook, [.51, .021, .32], [0, .009, 0], denim, .01);
  for (const side of [-1, 1]) {
    box(workbook, [.23, .028, .294], [side * .121, .032, 0], paper, .008);
    for (let i = 0; i < 4; i++) box(workbook, [.16, .003, .006], [side * .124, .047, -.08 + .047 * i], concrete, 0);
  }
  rod(workbook, [.13, .055, .07], [.22, .055, -.09], .012, dark);
  // The shaft and two supports make the study drawing tangible.
  box(foundation, [.64, .56, .5], [-2.15, .3, .05], timber);
  box(foundation, [.7, .04, .34], [-2.15, .6, .05], timber);
  [-.2, .2].forEach(offset => {
    box(foundation, [.09, .18, .25], [-2.15 + offset, .7, .05], dark);
    const bearing = cylinder(foundation, .12, .07, [-2.15 + offset, .8, .05], brass);
    bearing.rotation.z = Math.PI / 2;
  });
  rod(foundation, [-2.53, .8, .05], [-1.77, .8, .05], .045, brass);
  const mechanism = new THREE.Group(); mechanism.userData.artifact = true;
  mechanism.position.set(-2.15, .8, .05); foundation.add(mechanism);
  const wheelGeometry = new THREE.TorusGeometry(.24, .026, 8, 28); resources.push(wheelGeometry);
  const wheel = new THREE.Mesh(wheelGeometry, brass); wheel.rotation.y = Math.PI / 2; mechanism.add(wheel);
  for (let spoke = 0; spoke < 6; spoke++) {
    const angle = spoke / 6 * Math.PI * 2;
    rod(mechanism, [0, 0, 0], [0, Math.cos(angle) * .23, Math.sin(angle) * .23], .012, brass);
  }
  // A lit tread sequence makes the C-DAC bridge visible rather than decorative.
  const stairStepCount = 14;
  const stairLights: THREE.MeshStandardMaterial[] = [];
  const stairLabels: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>[] = [];
  const stairPath = new THREE.Group(); stairPath.userData.artifact = true; foundation.add(stairPath);
  const stairDotGeometry = new THREE.SphereGeometry(1, 12, 8);
  resources.push(stairDotGeometry);
  const stairDotMaterial = new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, depthWrite: false });
  resources.push(stairDotMaterial);
  const stairDot = new THREE.Mesh(stairDotGeometry, stairDotMaterial);
  stairDot.scale.setScalar(journeyDotRadius * .016);
  stairDot.visible = false;
  stairPath.add(stairDot);
  const refreshStairDotColor = () => {
    const accent = getComputedStyle(host).getPropertyValue('--accent').trim();
    stairDotMaterial.color.set(accent || '#9edbd2');
  };
  refreshStairDotColor();
  for (let step = 0; step < stairStepCount; step++) {
    const tread = new THREE.MeshStandardMaterial({ color: '#759b98', emissive: '#9edbd2', emissiveIntensity: 0 });
    resources.push(tread); stairLights.push(tread);
    box(stairPath, [1.17, .018, .025], [0, .217 + step * .195, 2.83 - step * .28], tread, 0);
  }

  for (let step = 0; step < stairStepCount; step++) {
    box(foundation, [1.25, .12, .28], [0, .15 + step * .195, 2.7 - step * .28], woodLight);
    const landing = step === stairStepCount - 1;
    const caption = landing ? workshopLearningLanding : workshopLearning[step]?.label;
    if (!caption) continue;
    // Lettering belongs to each front riser, with the same aspect ratio as its
    // texture. The native companion list stays readable at phone widths.
    const canvas = document.createElement('canvas'); canvas.width = 1024; canvas.height = 112;
    const context = canvas.getContext('2d')!;
    context.fillStyle = landing ? '#294c4f' : '#263c43'; context.fillRect(0, 0, 1024, 112);
    context.textAlign = 'center'; context.textBaseline = 'middle';
    const labelCenter = step >= stairStepCount - 2 ? 407 : 512; // Clear the upper guardrail in the reading view.
    drawText(context, caption, labelCenter, 58, 'riser', landing ? '#d9f3df' : '#edf5f2', 936);
    const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const ink = new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true, opacity: 0, depthWrite: false });
    const geometry = new THREE.PlaneGeometry(1.05, 1.05 * 112 / 1024);
    const label = new THREE.Mesh(geometry, ink); label.position.set(0, .15 + step * .195, 2.844 - step * .28);
    label.visible = false; stairLabels.push(label);
    stairPath.add(label); resources.push(map, ink, geometry);
  }
  [-.67, .67].forEach(x => {
    rod(foundation, [x, .2, 2.85], [x, 2.8, -.95], .035, dark);
    rod(foundation, [x, .95, 2.85], [x, 3.55, -.95], .018, brass);
    [0, 4, 8, 13].forEach(step => rod(foundation, [x, .15 + step * .195, 2.7 - step * .28], [x, .9 + step * .195, 2.7 - step * .28], .014, dark));
  });
  box(foundation, [1.4, .12, .43], [0, 2.79, -1.1], woodLight);
  // Courtyard planter, a small tree and low garden edges frame the entrance.
  box(foundation, [1.55, .36, 1.1], [1.65, .15, 2.9], concrete, .03);
  box(foundation, [1.4, .035, .95], [1.65, .35, 2.9], soil);
  plant(foundation, 1.65, .35, 2.9, .82);
  plant(foundation, 4.85, .1, 2.45, .82);
  box(foundation, [3.2, .22, .48], [0, -.29, 4], concrete);
  box(foundation, [2.8, .13, .45], [0, -.39, 4.35], concrete);
  // Three rooms share one upper floor and a continuous front balcony.
  const roomLights: THREE.PointLight[] = [];
  const careerWalls: THREE.MeshStandardMaterial[] = [];
  const roomCenters = [-3.55, 0, 3.55];
  roomCenters.forEach((x, index) => {
    const room = chapterGroup(index + 1, x, 2.74, index === 2 ? 1.25 : -.35);
    if (index === 2) room.rotation.y = -Math.PI / 2;
    roomShell(room, 0, 0, 3.5, true, index === 1);
    if (index === 1) {
      [-1, 1].forEach(side => {
        box(room, [1.025, .12, .65], [side * 1.2625, .02, 1.8], concrete);
        rod(room, [side * .77, .83, -.72], [side * .77, .83, 1.65], .018, brass);
        [-.72, .5, 1.65].forEach(z => rod(room, [side * .77, .12, z], [side * .77, .83, z], .014, dark));
      });
    } else box(room, [3.55, .12, .65], [0, .02, 1.8], concrete);
    // Distinct backdrops separate chapters without inventing separate workplaces.
    const back = mat(['#52616e', '#526573', '#5a6b79'][index]).clone();
    resources.push(back);
    careerWalls.push(back);
    box(room, [3.25, 2.22, .025], [0, 1.34, -1.365], back);
    if (index === 2) pendant(room, .6, -.9, 2.4);
    else if (index === 1) lamp(room, 0, -.85);
    const warm = new THREE.PointLight('#e3f1ee', 3, 3.6, 2); warm.position.set(0, 2.15, .3); room.add(warm); roomLights.push(warm);
    // Short side panels leave open doorways between every career room.
    if (index < 2) {
      box(room, [.08, 2.4, .45], [1.76, 1.32, -1.18], wallMaterial);
    }
    // A narrow threshold inlay identifies each room without adding walls.
    const chapterMaterial = mat(['#52616e', '#526573', '#5a6b79'][index]);
    if (index !== 1) box(room, [3.25, .018, .12], [0, .093, 1.97], chapterMaterial, 0);
    else [-1, 1].forEach(side => box(room, [.95, .018, .12], [side * 1.2625, .093, 1.97], chapterMaterial, 0));
    if (index < 2) { books(room, -.85, 2.03, -1.2, 8); box(room, [1.3, .055, .3], [-.45, 2, -1.22], timber); }
  });
  const craft = floors[1];
  desk(craft, -.05, -.4, 2.65); monitor(craft, -.3, -.58, 'code', 1.25); chair(craft, -.15, .6);
  cylinder(craft, .065, .16, [.85, 1.01, -.2], paper); books(craft, -1.1, .94, -.38, 4);
  taskLamp(craft, -1.03, -.62);
  box(craft, [1.35, .008, .48], [-.3, .927, -.13], mat('#41666c'), .025);
  rod(craft, [-.3, 1.15, -.64], [-.3, .45, -.69], .009, dark);
  rod(craft, [-.3, .45, -.69], [.85, .45, -.69], .009, dark);
  plant(craft, -1.3, .12, .85, .7);
  // A real notebook gives the review story a distinct selectable object.
  box(craft, [.48, .025, .36], [.87, .94, .02], green);
  box(craft, [.44, .012, .32], [.87, .96, .02], paper);
  const reviewPage = art(craft, 'review', .44, .32, [.87, .978, .02]); reviewPage.rotation.x = -Math.PI / 2;
  rod(craft, [1.13, .97, -.08], [1.13, .97, .16], .009, brass);
  // A portrait editor and a tower distinguish the early developer's workstation.
  box(craft, [.26, .04, .19], [.67, .95, -.6], dark);
  rod(craft, [.67, .97, -.61], [.67, 1.43, -.61], .024, dark);
  const editor = new THREE.Group();
  editor.position.set(.69, 1.37, -.57);
  editor.rotation.y = -.16;
  craft.add(editor);
  box(editor, [.40, .69, .062], [0, 0, 0], dark);
  box(editor, [.352, .626, .009], [0, 0, .035], mat('#172b33'), .008);
  for (let i = 0; i < 9; i++) {
    const length = [.17, .11, .22, .14][i % 4];
    const indent = i % 3 * .025;
    box(editor, [length, .014, .005], [-.14 + indent + length / 2, .23 - i * .053, .042], i % 3 === 0 ? woodLight : mat('#77aaa3'), 0);
  }
  box(craft, [.34, .54, .43], [1, .4, -.37], dark, .018);
  box(craft, [.275, .36, .02], [1, .36, -.148], timber, .009);
  for (let i = 0; i < 4; i++) box(craft, [.19, .018, .01], [1, .25 + i * .052, -.132], dark, 0);
  box(craft, [.04, .025, .01], [.91, .626, -.147], mat('#92c7bb'), .004);
  const product = floors[2];
  [-1, 1].forEach(side => {
    desk(product, side * 1.23, -.4, .95);
    monitor(product, side * 1.23, -.58, side < 0 ? 'contract' : 'system', .83);
    chair(product, side * 1.23, .55);
  });
  // The senior desks face a shared system sketch over the rear landing.
  box(product, [1.32, .53, .038], [0, 1.48, -1.326], timber);
  box(product, [1.24, .45, .014], [0, 1.48, -1.298], mat('#9bafba'), .006);
  for (const x of [-.42, 0, .42]) box(product, [.22, .11, .018], [x, 1.54, -1.282], mat('#47646c'), .012);
  for (const x of [-.21, .21]) box(product, [.20, .014, .014], [x, 1.54, -1.275], timber, 0);
  box(product, [.64, .012, .014], [0, 1.39, -1.276], timber, 0);
  const leadership = floors[3];
  box(foundation, [.18, 2.76, .18], [4.95, 1.33, 2.92], concrete);
  box(foundation, [.18, 2.76, .18], [2.16, 1.33, 2.92], concrete);
  // A short landing joins the rear workbench to the turning shared room.
  box(world, [.35, .16, 2.2], [1.91, 2.76, .08], concrete);

  box(leadership, [2.9, .016, 2.25], [0, .14, .05], mat('#415a63'), .035);
  [-1.55, -1.4, 1.4, 1.55].forEach(x => box(leadership, [.06, 2.1, .07], [x, 1.35, -1.3], timber));
  desk(leadership, 0, .2, 2.2);
  meetingChair(leadership, -.6, 1, -.10);
  meetingChair(leadership, .6, 1, .10);
  meetingChair(leadership, .65, -.6, Math.PI);
  const cabinetZ = -1.13;
  box(leadership, [2.06, .42, .33], [0, .35, cabinetZ], timber, .018);
  box(leadership, [2.1, .04, .36], [0, .58, cabinetZ], woodMaterial, .008);
  for (const x of [-.69, 0, .69]) {
    box(leadership, [.66, .35, .021], [x, .36, -.953], concrete, .009);
    box(leadership, [.11, .018, .018], [x, .465, -.935], dark, .004);
  }
  box(leadership, [2.45, 1.1, .06], [0, 1.65, -1.35], timber);
  const boardSurface = art(leadership, 'board', boardSize.width, boardSize.height, [0, 1.65, -1.31]);
  // One reusable leaf lifts from the fixed top edge; the next page stays flat.
  // Keep the original texture aspect and reading surface unchanged at rest.
  const boardLeafHinge = new THREE.Group(); boardLeafHinge.userData.artifact = true;
  boardLeafHinge.position.copy(boardSurface.position).add(new THREE.Vector3(0, boardSize.height / 2, .018));
  leadership.add(boardLeafHinge);
  const boardLeafGeometry = new THREE.PlaneGeometry(boardSize.width, boardSize.height);
  const boardLeafMaterial = (boardSurface.material as THREE.MeshStandardMaterial).clone();
  boardLeafMaterial.transparent = true; boardLeafMaterial.depthWrite = false;
  resources.push(boardLeafGeometry, boardLeafMaterial);
  const boardLeaf = new THREE.Mesh(boardLeafGeometry, boardLeafMaterial);
  boardLeaf.position.y = -boardSize.height / 2; boardLeaf.visible = false; boardLeaf.castShadow = true;
  boardLeafHinge.add(boardLeaf);
  [-.86, .86].forEach(x => box(leadership, [.1, .045, .03], [x, 2.145, -1.285], brass, .006));
  // Complete the open rear corner above the meeting table. This checkpoint
  // faces the main courtyard view, beside the existing career rooms.
  const checkpoint = new THREE.Group();
  checkpoint.position.set(-3.04, 1.4, .125); checkpoint.rotation.y = Math.PI / 2;
  checkpoint.userData.artifact = true; leadership.add(checkpoint);
  box(checkpoint, [3.35, 2.42, .12], [0, -.06, 0], wallMaterial);
  // Keep the complete message left of the projecting corner roof in overview.
  box(checkpoint, [2.26, 1.435, .055], [-.45, .1, .084], dark);
  art(checkpoint, 'checkpoint', 2.2, 1.375, [-.45, .1, .115]);
  // A shallow rear landing supports the new wall and joins the existing slab.
  box(leadership, [1.3, .16, 3.35], [-2.4, .02, .125], concrete);
  const agenda = art(leadership, 'coordination', 1.12, .7, [-.4, .94, .2]); agenda.rotation.x = -Math.PI / 2; plant(leadership, .55, .93, .2, .35);
  box(leadership, [.34, .035, .26], [.66, .941, .47], denim, .009).rotation.y = .12;
  box(leadership, [.29, .012, .21], [.66, .964, .47], paper, .006).rotation.y = .12;
  const agendaMaterial = agenda.material as THREE.MeshStandardMaterial;
  const agendaMaps = [agendaMaterial.map!, texture('assistants', 2, 1.12 / .7)];
  let tablePage = 0;
  function showTablePage(page: number) {
    tablePage = page; agendaMaterial.map = agendaMaps[page]; agendaMaterial.emissiveMap = agendaMaps[page]; onTablePage(page);
  }
  // One roofline and repeated window framing reinforce the same workplace.
  [-5.32].forEach(x => {
    for (let i = 0; i < 3; i++) box(world, [.035, 2.36, .035], [x, 4.04, -1.55 + i * 1.16], dark, 0);
    [2.87, 5.17].forEach(y => box(world, [.04, .035, 2.9], [x, y, -.35], dark, 0));
  });
  // A curved plaster wing gives the open workshop a recognisable silhouette.
  // It sits outside the exhibits, preserving the cutaway and every camera target.
  const wingShape = new THREE.Shape();
  wingShape.moveTo(-1.95, -.05); wingShape.lineTo(-1.95, 5.48);
  wingShape.bezierCurveTo(-.9, 5.45, .9, 4.2, 1.3, 2.2);
  wingShape.quadraticCurveTo(1.55, 1.4, 1.55, -.05); wingShape.closePath();
  const niche = new THREE.Path();
  niche.moveTo(.25, .5); niche.lineTo(.75, .5); niche.lineTo(.75, 1.55);
  niche.absarc(.5, 1.55, .25, 0, Math.PI, false); niche.lineTo(.25, .5);
  wingShape.holes.push(niche);
  const windowBay = { x: -5.35, bottom: 1.23, top: 2.34, back: -1.09, front: .11 };
  const aperture = new THREE.Path();
  aperture.moveTo(windowBay.back, windowBay.bottom);
  aperture.lineTo(windowBay.back, windowBay.top);
  aperture.lineTo(windowBay.front, windowBay.top);
  aperture.lineTo(windowBay.front, windowBay.bottom);
  aperture.closePath();
  wingShape.holes.push(aperture);
  const wingGeometry = new THREE.ExtrudeGeometry(wingShape, { depth: .2, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: .025, bevelThickness: .025, curveSegments: 20 });
  resources.push(wingGeometry);
  const wing = new THREE.Mesh(wingGeometry, wallMaterial); wing.rotation.y = -Math.PI / 2;
  wing.position.x = windowBay.x; wing.castShadow = true; wing.receiveShadow = true; world.add(wing);
  const windowHeight = windowBay.top - windowBay.bottom;
  const windowWidth = windowBay.front - windowBay.back;
  const windowY = (windowBay.top + windowBay.bottom) / 2;
  const windowZ = (windowBay.front + windowBay.back) / 2;
  const frameX = windowBay.x - .055;
  for (const y of [windowBay.bottom, windowBay.top]) {
    box(foundation, [.14, .065, windowWidth + .065], [frameX, y, windowZ], timber);
  }
  for (const z of [windowBay.back, windowZ, windowBay.front]) {
    box(foundation, [.13, windowHeight, .055], [frameX, windowY, z], timber);
  }
  box(foundation, [.27, .06, windowWidth + .14], [frameX, windowBay.bottom - .035, windowZ], concrete);
  const glass = new THREE.MeshBasicMaterial({ color: '#243746', transparent: true, opacity: .65, depthWrite: false });
  resources.push(glass);
  // Seat the glass near the inner reveal so the cutaway camera can see the pane.
  const pane = box(world, [.012, windowHeight - .075, windowWidth - .065], [windowBay.x - .012, windowY, windowZ], glass, 0);
  pane.castShadow = false;
  pane.receiveShadow = false;
  // Small pools of warm light and a built-in bench make the courtyard a place.
  box(foundation, [1.9, .36, .46], [-4.05, .16, 2.72], wallMaterial, .06);
  box(foundation, [1.82, .06, .43], [-4.05, .37, 2.72], woodMaterial, .025);
  const globeGeometry = new THREE.SphereGeometry(.095, 12, 8); resources.push(globeGeometry);
  [-4.9, 4.9].forEach(x => {
    rod(foundation, [x, .1, 2.9], [x, .53, 2.9], .022, brass);
    const globe = new THREE.Mesh(globeGeometry, lightMaterial); globe.position.set(x, .58, 2.9); foundation.add(globe);
  });
  // An airy branching tree leaves the drafting bench and staircase unobstructed.
  rod(foundation, [1.65, .36, 2.9], [1.6, 1.2, 2.9], .035, timber);
  [[1.33, 1.57, 2.83], [1.99, 1.7, 2.95], [1.63, 1.9, 2.87]].forEach(([x, y, z]) => {
    rod(foundation, [1.6, .95, 2.9], [x, y, z], .017, timber);
    plant(foundation, x, y, z, .55, false);
  });
  // Roof planters stay attached to the roof during inspection.
  plant(roofs[2], 1.15, .06, 0, .65); plant(roofs[0], -1.1, .06, 0, .55);
  // Room-local anchors keep picking, labels and cameras attached to the architecture.
  function roomPoint(index: number, x: number, y: number, z: number) {
    const room = floors[index]; room.updateMatrix();
    return new THREE.Vector3(x, y, z).applyMatrix4(room.matrix);
  }
  const roomFrames = [
    // Keep the window, cot and drafting table together in frame.
    { target: new THREE.Vector3(-3.82, 1.27, -.22), offset: new THREE.Vector3(1.7, 1.7, 12), span: 2.88, width: 1.94, wall: collegeWall, color: '#526883', light: '#ffd3a6', intensity: 0, source: new THREE.Vector3(pendantX, pendantHeight - .14, pendantDepth) },
    { target: new THREE.Vector3(3.48, 1.24, -.35), offset: new THREE.Vector3(-1.1, 1.25, 12), span: 2.83, width: 1.84, wall: cdacWall, color: '#54796d', light: '#ffe5bb', intensity: 3.6, source: new THREE.Vector3(4.02, 1.6, -.5) },
    { target: roomPoint(1, 0, 1.28, -.18), offset: new THREE.Vector3(.7, 1.5, 12), span: 2.83, width: 1.88, wall: careerWalls[0], color: '#306165', light: '#a5e5df', intensity: 3.5, source: roomPoint(1, -.34, 1.8, -.48) },
    { target: roomPoint(2, 0, 1.2, -.24), offset: new THREE.Vector3(.1, 1.45, 12), span: 2.73, width: 1.91, wall: careerWalls[1], color: '#3b5070', light: '#b9d5ff', intensity: 4, source: roomPoint(2, .12, 1.85, -.65) },
    { target: roomPoint(3, .02, 1.26, -.20), offset: new THREE.Vector3(.4, 1.8, 12), span: 2.93, width: 1.82, wall: careerWalls[2], color: '#818f98', light: '#fff0dd', intensity: 2.5, source: roomPoint(3, .2, 1.97, -.7) },
  ].map(room => ({ ...room, baseColor: room.wall.color.clone(), roomColor: new THREE.Color(room.color), lampColor: new THREE.Color(room.light) }));
  const markerPoints = [new THREE.Vector3(-3.1, 1.8, 1.1), ...floors.slice(1).map((_, i) => roomPoint(i + 1, 0, i >= 1 ? 1.1 : 2.2, .75))];
  // Batch the static room furniture by material; raycasting still resolves its floor.
  floors.forEach(floor => {
    floor.updateWorldMatrix(true, true);
    const inverse = floor.matrixWorld.clone().invert();
    const batches = new Map<THREE.Material, { geometries: THREE.BufferGeometry[]; meshes: THREE.Mesh[] }>();
    floor.traverse(object => {
      if (!(object instanceof THREE.Mesh) || Array.isArray(object.material) || object.userData.roof || object.userData.artifact) return;
      for (let parent: THREE.Object3D | null = object.parent; parent && parent !== floor; parent = parent.parent) { if (parent.userData.roof || parent.userData.artifact) return; }
      const geometry = object.geometry.index ? object.geometry.toNonIndexed() : object.geometry.clone();
      geometry.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, object.matrixWorld));
      const batch = batches.get(object.material) ?? { geometries: [], meshes: [] };
      batch.geometries.push(geometry); batch.meshes.push(object); batches.set(object.material, batch);
    });
    batches.forEach((batch, material) => {
      const geometry = mergeGeometries(batch.geometries);
      if (geometry) {
        resources.push(geometry); const mesh = new THREE.Mesh(geometry, material); mesh.castShadow = true; mesh.receiveShadow = true;
        batch.meshes.forEach(mesh => mesh.removeFromParent()); floor.add(mesh);
      }
      batch.geometries.forEach(geometry => geometry.dispose());
    });
  });
  const objectRooms = [0, 0, 1, 1, 2, 2, 3, 3, 0, 3];
  const objectPoints = [
    new THREE.Vector3(-3.65, 1.2, -.25), new THREE.Vector3(3.3, 1.4, -.68),
    new THREE.Vector3(-3.85, 4.18, -.88), new THREE.Vector3(-2.68, 3.71, -.33),
    new THREE.Vector3(1.23, 4.18, -.88), new THREE.Vector3(-1.23, 4.18, -.88),
    roomPoint(3, 0, 1.65, -1.31), roomPoint(3, -.4, .94, .2),
    new THREE.Vector3(0, 1.5, .9), // C-DAC: the staircase from study to the career floor.
    roomPoint(3, -2.95, 1.5, .575),
  ];
  // Invisible interaction volumes are separate from the batched scene geometry.
  const pickMaterial = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }); resources.push(pickMaterial);
  const objectTargets = objectPoints.map((point, index) => {
    const target = box(world, [index === 9 ? 2.2 : index === 8 ? 1.2 : index === 6 ? 2.35 : .85, index === 9 ? 1.375 : index === 8 ? 2.5 : index === 3 || index === 7 ? .3 : .75, index === 9 ? .12 : index === 8 ? 2.7 : .65], point.toArray(), pickMaterial, 0);
    target.rotation.y = index === 9 ? 0 : floors[objectRooms[index]].rotation.y;
    target.castShadow = false; target.receiveShadow = false; target.userData.objectIndex = index; return target;
  });
  // The role screen reveals the current, confirmed software foundation.
  // These tools are not attributed to a particular historical role or product.
  const revealGroup = new THREE.Group(); revealGroup.position.set(1.23, 4.18, 2.25); world.add(revealGroup);
  const revealPanels = [
    ['01  Interface', 'React · Next.js', '#c9e5df'],
    ['02  Application', 'Node.js · APIs', '#d4e1eb'],
    ['03  Data', 'MySQL · MongoDB', '#b9d5e6'],
  ].map(([title, subtitle, color]) => {
    const panel = new THREE.Group(); revealGroup.add(panel);
    box(panel, [2.24, .65, .06], [0, 0, 0], mat('#263b46'), .035);
    const canvas = document.createElement('canvas'); canvas.width = 1320; canvas.height = 360;
    const context = canvas.getContext('2d')!;
    context.fillStyle = '#14252f'; context.fillRect(0, 0, 1320, 360);
    drawText(context, title, 70, 140, 'heading', color, 1180, 2.5);
    drawText(context, subtitle, 70, 252, 'body', '#dce8ea', 1180, 2.5);
    const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const faceMaterial = new THREE.MeshBasicMaterial({ map, toneMapped: false }); resources.push(map, faceMaterial);
    box(panel, [2.2, .6, .008], [0, 0, .035], faceMaterial, 0);
    return panel;
  });
  const requestMaterial = new THREE.MeshBasicMaterial({ color: '#b8e3d8' }); resources.push(requestMaterial);
  const requestGeometry = new THREE.SphereGeometry(.045, 12, 8); resources.push(requestGeometry);
  const requestDot = new THREE.Mesh(requestGeometry, requestMaterial); revealGroup.add(requestDot);
  rod(revealGroup, [-1.28, .87, .22], [-1.28, -.87, .22], .009, mat('#6c9998'));
  revealGroup.visible = false;
  const groundGeo = new THREE.PlaneGeometry(80, 80); resources.push(groundGeo);
  const groundMat = new THREE.ShadowMaterial({ opacity: .28 }); resources.push(groundMat);
  const ground = new THREE.Mesh(groundGeo, groundMat); ground.rotation.x = -Math.PI / 2; ground.position.y = -.47; ground.receiveShadow = true; scene.add(ground);
  const skyFill = new THREE.HemisphereLight('#e2edf4', '#586972', 1.45);
  scene.add(skyFill);
  const key = new THREE.DirectionalLight('#edf5ff', 2.2); key.position.set(-3, 11, 9); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.camera.left = -7; key.shadow.camera.right = 7; key.shadow.camera.top = 10; key.shadow.camera.bottom = -4; key.shadow.bias = -.001; key.shadow.normalBias = .035; scene.add(key);
  const rim = new THREE.DirectionalLight('#c3e3dd', 1.2); rim.position.set(7, 6, -3); scene.add(rim);
  // Both sources follow the model as it turns. Soft, short-range cones keep the light in this room.
  const daylight = new THREE.SpotLight('#d9efff', 0, 3.35, .53, .65);
  daylight.position.set(windowBay.x + .025, windowY + .16, windowBay.front - .14);
  daylight.target.position.set(draft.position.x + .18, 1.02, -.25);
  const deskLight = new THREE.SpotLight('#ffd3a6', 0, 1.85, .82, .56);
  deskLight.position.copy(roomFrames[0].source);
  deskLight.target.position.set(draft.position.x, 1.01, -.17);
  world.add(daylight, daylight.target, deskLight, deskLight.target);
  const dayGlass = new THREE.Color('#c2e2ef'), nightGlass = new THREE.Color('#233643');
  const daySky = new THREE.Color('#e8f0f3'), nightSky = new THREE.Color('#c1d2ec');
  const dayKey = new THREE.Color('#fff2de'), nightKey = new THREE.Color('#cfddf9');
  const dayRim = new THREE.Color('#d7eee7'), nightRim = new THREE.Color('#8eb3d3');
  const dayCollegeWall = new THREE.Color('#92a6b7');
  const collegeWallColor = new THREE.Color();
  const themeRoot = document.documentElement;
  let dayTarget = Number(themeRoot.dataset.theme === 'light');
  let day = dayTarget;
  const themeObserver = new MutationObserver(() => {
    dayTarget = Number(themeRoot.dataset.theme === 'light');
    refreshStairDotColor();
    schedule();
  });
  themeObserver.observe(themeRoot, { attributes: true, attributeFilter: ['data-theme', 'data-palette'] });
  // A small reading light identifies the actual object under the pointer or focus.
  // It has no shadow map and fades out for the undisturbed inspection artwork.
  let litRoom = -1;
  const roomLamp = new THREE.PointLight('#fff0dd', 0, 3, 2);
  world.add(roomLamp);
  const objectLight = new THREE.PointLight('#d9eceb', 0, 2.6, 2); scene.add(objectLight);
  const lightPoint = new THREE.Vector3(), lightDirection = new THREE.Vector3();

  let revealRequested = false, revealAmount = 0;
  let inspected = -1, previewRoom = -1, previewObject = -1, inspectionAge = 0;
  let boardStep = 2, boardManual = false, boardLeafTurning = false, boardLeafAge = 0;
  function settleBoardLeaf() {
    boardLeafTurning = false; boardLeafAge = 0; boardLeaf.visible = false;
    boardLeafHinge.rotation.x = 0; boardLeafMaterial.opacity = 1;
  }
  function showBoardStep(step: number, animate = true) {
    if (!boardMaterial || step === boardStep) return;
    // Rapid selections share the same outgoing leaf; the newest page wins
    // underneath it, without stacking sheets or restarting the movement.
    if (animate && inspected === 6 && !reduced) {
      if (!boardLeafTurning) {
        boardLeafMaterial.map = boardMaps[boardStep]; boardLeafMaterial.emissiveMap = boardMaps[boardStep];
        boardLeafMaterial.opacity = 1; boardLeafHinge.rotation.x = 0;
        boardLeafAge = 0; boardLeafTurning = true; boardLeaf.visible = true;
      }
    } else settleBoardLeaf();
    boardStep = step; boardMaterial.map = boardMaps[step]; boardMaterial.emissiveMap = boardMaps[step]; onBoardStep(step);
  }
  const objectArtwork: (Artwork | undefined)[] = ['plan', 'study', 'code', 'review', 'system', 'contract', 'board', 'coordination', undefined, 'checkpoint'];
  const cameraOffset = new THREE.Vector3(-3.8, 5.5, 16);
  const overviewFrame = { target: new THREE.Vector3(0, 2.5, .75), offset: cameraOffset.clone(), span: 8.2, width: 6.6 };
  const stairFrame = roomFrames.length + 1;
  const checkpointFrame = stairFrame + 1;
  const tourFrames = [overviewFrame, ...roomFrames.map(({ target, offset, span, width }, index) => {
    const floor = index < 2 ? 0 : index - 1;
    const viewOffset = offset.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), floors[floor].rotation.y);
    if (floor === 3) viewOffset.multiplyScalar(.32);
    return { target, offset: viewOffset, span, width };
  }),
  { target: objectPoints[8], offset: new THREE.Vector3(3, 3.5, 12), span: 4.4, width: 2.6 },
  { target: objectPoints[9].clone().add(new THREE.Vector3(0, .13, 0)), offset: new THREE.Vector3(0, .12, 1.6), span: 2.65, width: 1.55 },
  ];
  const tourFrameIndex = ({ room, area, stairs, checkpoint }: TourStop) => checkpoint ? checkpointFrame
    : stairs ? stairFrame : room < 0 ? 0 : room === 0 ? (area === 'cdac' ? 2 : 1) : room + 2;
  let tour: { from: number; to: number; blend: number; stairProgress: number; exhibit?: number } | null = null;
  const managementFrame = tourFrameIndex({ room: 3 });
  function tourWeight(frame: number) {
    if (!tour || reduced) return 0;
    if (tour.from === frame) return 1 - tour.blend;
    return tour.to === frame ? tour.blend : 0;
  }
  let educationArea: EducationArea = 'college';
  let selected = -1, active = true, visible = !document.hidden, disposed = false, raf = 0, lastTime = 0;
  let rotation = -.12, targetRotation = -.12, pointerX = 0;
  let tilt = 0, targetZoom = 1, zoom = 1;
  function reportView() { onViewChange({ rotation: targetRotation, tilt, zoom: targetZoom }); }
  function resetView() { targetRotation = inspected >= 0 ? 0 : -.12; tilt = 0; targetZoom = 1; pointerX = 0; reportView(); schedule(); }
  const target = new THREE.Vector3(0, 2.5, .4), aim = target.clone(); let span = 8.2; let horizontalSpan = 6.6; let aspect = 1; let width = 1, height = 1;
  let travel: {
    aim: THREE.Vector3; span: number; width: number; zoom: number; rotation: number;
    azimuth: number; elevation: number; radius: number; started?: number; duration: number; pullback: number;
  } | null = null;
  function startTravel() {
    const radius = cameraOffset.length();
    travel = {
      aim: aim.clone(), span, width: horizontalSpan, zoom, rotation, radius,
      azimuth: Math.atan2(cameraOffset.x, cameraOffset.z),
      elevation: Math.asin(cameraOffset.y / radius), duration: 0, pullback: 0,
    };
    markCameraMoving(true);
  }
  const verticalAxis = new THREE.Vector3(0, 1, 0);
  function markCameraMoving(moving: boolean) {
    const value = String(moving);
    if (host.dataset.cameraMoving !== value) host.dataset.cameraMoving = value;
  }
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = media.matches;
  function resize() {
    const nextWidth = host.clientWidth, nextHeight = host.clientHeight;
    if (!nextWidth || !nextHeight) return;
    // Supersample small canvases; cap the drawing buffer at two million pixels.
    const pixelRatio = Math.min(Math.max(window.devicePixelRatio, 2), 3, Math.sqrt(2_000_000 / (nextWidth * nextHeight)));
    if (width !== nextWidth || height !== nextHeight || renderer.getPixelRatio() !== pixelRatio) {
      renderer.setPixelRatio(pixelRatio);
      width = nextWidth; height = nextHeight;
      renderer.setSize(width, height, false);
    }
    aspect = width / height; project(); positionMarkers(); updateViewportActivity();
  }
  function project() {
    const half = Math.max(span / 2, horizontalSpan / aspect) / zoom;
    camera.left = -half * aspect; camera.right = half * aspect; camera.top = half; camera.bottom = -half; camera.updateProjectionMatrix();
  }
  // Marker layout must stay responsive even while offscreen rendering is paused.
  function positionMarkers() {
    const roomMarkers = markers.map((marker, index) => {
      if (!marker) return;
      const point = markerPoints[index].clone().applyMatrix4(world.matrixWorld).project(camera);
      const left = THREE.MathUtils.clamp((point.x + 1) / 2 * width, 36, width - 28);
      const top = (1 - point.y) / 2 * height;
      marker.dataset.labelSide = (point.x + 1) / 2 > .62 ? 'left' : 'right';
      marker.style.left = `${left}px`;
      marker.style.top = `${top}px`;
      return { left, top };
    });
    objectMarkers.forEach((marker, index) => {
      if (!marker) return;
      // Place controls below reading surfaces; the actual raycast target stays on the object.
      const labelPoint = objectPoints[index].clone();
      labelPoint.y -= [0.65, 0.6, 0.65, 0.28, 0.65, 0.65, 0.9, 0.32, 0, 0.95][index];
      const point = labelPoint.applyMatrix4(world.matrixWorld).project(camera);
      marker.dataset.offstage = String(selected >= 0 && (Math.abs(point.x) >= 1 || Math.abs(point.y) >= 1));
      marker.dataset.labelSide = (point.x + 1) / 2 > .62 ? 'left' : 'right';
      const left = THREE.MathUtils.clamp((point.x + 1) / 2 * width, 30, width - 45);
      let top = THREE.MathUtils.clamp((1 - point.y) / 2 * height, 65, height - 30);
      const roomMarker = roomMarkers[objectRooms[index]];
      // In overview, keep a 4px gap between the two 44px tap targets.
      const markerSpacing = 48;
      if (selected === -1 && marker.dataset.outlook === 'true' && roomMarker
        && Math.abs(left - roomMarker.left) < markerSpacing && Math.abs(top - roomMarker.top) < markerSpacing) {
        const above = roomMarker.top - markerSpacing;
        top = above >= 22 ? above : roomMarker.top + markerSpacing;
      }
      marker.style.left = `${left}px`;
      marker.style.top = `${top}px`;
    });
  }
  const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(host);
  const viewportMargin = 100;
  function updateViewportActivity() {
    if (disposed) return;
    // A viewport resize can leave the previous intersection entry stale.
    const bounds = host.getBoundingClientRect();
    const nearViewport = bounds.height > 0 && bounds.width > 0
      && bounds.bottom > -viewportMargin && bounds.top < window.innerHeight + viewportMargin;
    if (active && !nearViewport) {
      settleBoardLeaf();
      host.removeAttribute('data-stair-journey');
    }
    active = nearViewport;
    schedule();
  }
  const intersection = new IntersectionObserver(updateViewportActivity, { rootMargin: `${viewportMargin}px` });
  intersection.observe(host);
  function schedule() {
    // Read the current visibility when an input/resize resumes the scene too;
    // embedded previews can reveal a document before delivering its event.
    visible = !document.hidden;
    if (!disposed && active && visible && !raf) raf = requestAnimationFrame(frame);
  }
  function frame(time: number) {
    raf = 0; if (disposed || !active || !visible) return;
    // Give short journeys the display's normal frame cadence.
    const scrubbing = tour !== null && tour.blend > 0 && tour.blend < 1 && !reduced;
    if ((!travel && !scrubbing || reduced) && time - lastTime < 32) { schedule(); return; }
    const delta = Math.min((time - lastTime) / 1000, .08); lastTime = time;
    const ease = reduced ? 1 : 1 - Math.exp(-5 * delta);
    const overview = selected === -1;
    const roomIndex = overview ? -1 : selected === 0 ? Number(educationArea === 'cdac') : selected + 1;
    const roomFrame = roomFrames[roomIndex];
    const enteringRoom = !overview && inspected < 0;
    day = THREE.MathUtils.lerp(day, dayTarget, reduced ? 1 : 1 - Math.exp(-11 * delta));
    skyFill.color.lerpColors(nightSky, daySky, day);
    skyFill.intensity = THREE.MathUtils.lerp(1.08, 1.45, day);
    key.color.lerpColors(nightKey, dayKey, day);
    key.intensity = THREE.MathUtils.lerp(1.28, 2.44, day);
    rim.color.lerpColors(nightRim, dayRim, day);
    rim.intensity = THREE.MathUtils.lerp(.92, 1.15, day);
    daylight.intensity = 15 * day;
    deskLight.intensity = 4.7 * (1 - day);
    glass.color.copy(nightGlass).lerp(dayGlass, day);
    glass.opacity = THREE.MathUtils.lerp(.34, .82, day);
    pendantEmitter.emissiveIntensity = 1.25 * (1 - day);
    const revealing = inspected === 4 && revealRequested;
    revealAmount += ((revealing ? 1 : 0) - revealAmount) * ease;
    revealGroup.visible = inspected === 4 && revealAmount > .01;
    revealPanels.forEach((panel, index) => {
      panel.position.set(0, (1 - index) * .87 * revealAmount, (1 - index) * .18 * revealAmount);
      panel.scale.setScalar(.35 + .65 * revealAmount);
    });
    const inTransit = travel && !reduced;
    const nextRotation = targetRotation + (reduced || tour || inTransit || inspected >= 0 ? 0 : pointerX * .07);
    target.copy(revealing ? revealGroup.position : inspected === 0 ? (aspect < 1.7 ? objectPoints[0] : new THREE.Vector3(-2.95, 1.05, -.1)) : inspected >= 0 ? objectPoints[inspected] : overview ? overviewFrame.target : roomFrame.target);
    target.applyAxisAngle(verticalAxis, nextRotation);
    // The joined desktop layout needs the same legible close-ups as phones.
    const readingPlan = aspect < 1.7 && inspected === 0;
    const readingBoard = aspect < 1.7 && inspected === 6;
    const readingScreen = aspect < 1.7 && [1, 2, 4, 5].includes(inspected);
    const compactSeniorScreen = width <= 540 && (inspected === 4 || inspected === 5);
    const readingTable = aspect < 1.7 && inspected === 7;
    const readingNotebook = aspect < 1.7 && inspected === 3;
    const nextSpan = readingBoard ? 1.9 : readingPlan ? 1.6 : inspected === 9 ? 2.5 : revealing ? 3.35 : inspected === 8 ? 4.4 : readingNotebook ? .65 : readingTable ? 1.3 : readingScreen ? 1.4 : inspected >= 0 ? (inspected === 3 ? .9 : inspected === 7 ? 1.65 : inspected === 6 ? 2.7 : inspected === 0 ? 2.8 : 2.35) : overview ? 8.2 : roomFrame.span;
    const nextHorizontalSpan = readingBoard ? 1.3 : readingPlan ? .98 : inspected === 9 ? (aspect < 1.7 ? 1.23 : 1.5) : revealing ? 1.38 : inspected === 8 ? 2.6 : readingNotebook ? .38 : readingTable ? .8 : compactSeniorScreen ? .56 : readingScreen ? .72 : inspected >= 0 ? (inspected === 3 ? .55 : inspected === 7 ? 1.05 : inspected === 6 ? 1.6 : inspected === 0 ? 1.8 : 1.45) : overview ? 6.6 : roomFrame.width;
    const nextOffset = readingBoard ? new THREE.Vector3(0, .15, 4) : readingPlan ? new THREE.Vector3(0, 1, 2.1) : inspected === 9 ? new THREE.Vector3(0, .06, 5) : revealing ? new THREE.Vector3(.4, .35, 12) : inspected === 8 ? new THREE.Vector3(3, 3.5, 12) : overview ? new THREE.Vector3(-3.8, 5.5, 16) : inspected === 3 || inspected === 7 ? new THREE.Vector3(.05, 2.1, .85) : inspected >= 0 ? new THREE.Vector3(inspected === 4 ? -1 : inspected === 5 ? 1 : 0, .5, 12) : roomFrame.offset.clone();
    if (selected === 3 && inspected !== 7) nextOffset.multiplyScalar(.32);
    if (!overview && !revealing && inspected !== 8 && inspected !== 9) nextOffset.applyAxisAngle(verticalAxis, floors[selected].rotation.y);
    // Bound tilt above the surface; paper close-ups sit inside the front beam.
    const radius = nextOffset.length();
    const baseElevation = Math.asin(nextOffset.y / radius);
    // Map every control step into this view's safe range. Clamping only the
    // final angle creates dead clicks near screens and overhead paper views.
    const availableTilt = tilt < 0
      ? Math.min(.16, baseElevation - .02)
      : Math.min(.24, (inspected === 3 || inspected === 7 ? 1.4 : .85) - baseElevation);
    const elevation = baseElevation + tilt / (tilt < 0 ? .16 : .24) * availableTilt;
    const azimuth = Math.atan2(nextOffset.x, nextOffset.z);
    if (tour && !reduced) {
      const { from, to, blend } = tour;
      const start = tourFrames[from], end = tourFrames[to];
      const pullback = from && to ? Math.sin(Math.PI * blend) * Math.min(1.7, start.target.distanceTo(end.target) * .24) : 0;
      target.lerpVectors(start.target, end.target, blend).applyAxisAngle(verticalAxis, nextRotation);
      nextOffset.lerpVectors(start.offset, end.offset, blend);
      const response = 1 - Math.exp(-14 * delta);
      aim.lerp(target, response);
      cameraOffset.lerp(nextOffset, response);
      rotation += (nextRotation - rotation) * response;
      span += (THREE.MathUtils.lerp(start.span, end.span, blend) + pullback - span) * response;
      horizontalSpan += (THREE.MathUtils.lerp(start.width, end.width, blend) + pullback * .65 - horizontalSpan) * response;
      zoom += (1 - zoom) * response;
    } else if (travel && !reduced) {
      // Travel from the rendered frame, including when another stop interrupts.
      if (travel.started === undefined) {
        const distance = travel.aim.distanceTo(target);
        travel.started = time;
        travel.duration = THREE.MathUtils.clamp(420 + distance * 70, 420, 920);
        travel.pullback = travel.span < 5 && nextSpan < 5 ? THREE.MathUtils.clamp((distance - 1.5) * .45, 0, 2.3) : 0;
      }
      const t = Math.min(1, (time - travel.started) / travel.duration);
      const blend = t * t * (3 - 2 * t);
      const pullback = travel.pullback * 16 * t * t * (1 - t) * (1 - t);
      aim.lerpVectors(travel.aim, target, blend);
      rotation = THREE.MathUtils.lerp(travel.rotation, nextRotation, blend);
      span = THREE.MathUtils.lerp(travel.span, nextSpan, blend) + pullback;
      horizontalSpan = THREE.MathUtils.lerp(travel.width, nextHorizontalSpan, blend) + pullback * .65;
      zoom = THREE.MathUtils.lerp(travel.zoom, targetZoom, blend);
      const angleDelta = Math.atan2(Math.sin(azimuth - travel.azimuth), Math.cos(azimuth - travel.azimuth));
      const bearing = travel.azimuth + angleDelta * blend;
      const pitch = THREE.MathUtils.lerp(travel.elevation, elevation, blend);
      const distance = THREE.MathUtils.lerp(travel.radius, radius, blend);
      cameraOffset.set(Math.sin(bearing) * Math.cos(pitch) * distance, Math.sin(pitch) * distance, Math.cos(bearing) * Math.cos(pitch) * distance);
      if (t === 1) travel = null;
    } else {
      travel = null;
      rotation += (nextRotation - rotation) * ease;
      aim.lerp(target, ease);
      span += (nextSpan - span) * ease;
      horizontalSpan += (nextHorizontalSpan - horizontalSpan) * ease;
      zoom += (targetZoom - zoom) * ease;
      nextOffset.set(Math.sin(azimuth) * Math.cos(elevation) * radius, Math.sin(elevation) * radius, Math.cos(azimuth) * Math.cos(elevation) * radius);
      cameraOffset.lerp(nextOffset, ease);
    }
    world.rotation.y = rotation;
    camera.position.copy(aim).add(cameraOffset); camera.lookAt(aim);
    markCameraMoving(scrubbing || Boolean(travel) || aim.distanceTo(target) > .06 || (!inTransit && cameraOffset.distanceTo(nextOffset) > .06) || Math.abs(span - nextSpan) > .06 || Math.abs(horizontalSpan - nextHorizontalSpan) > .04 || Math.abs(zoom - targetZoom) > .02);
    const highlightedObject = previewObject >= 0 ? previewObject : tour?.exhibit;
    const exhibitLight = previewObject >= 0 ? 1.1 : .85 * THREE.MathUtils.smoothstep(
      tour && !reduced ? Math.max(tour.blend, 1 - tour.blend) : 0, .94, 1,
    );
    const showExhibitLight = inspected < 0 && highlightedObject !== undefined && highlightedObject !== 0 && exhibitLight > 0;
    if (showExhibitLight) {
      lightPoint.copy(objectPoints[highlightedObject]).applyAxisAngle(verticalAxis, rotation);
      lightDirection.copy(camera.position).sub(lightPoint).normalize().multiplyScalar(.75);
      objectLight.position.copy(lightPoint).add(lightDirection);
    }
    objectLight.intensity += ((showExhibitLight ? exhibitLight : 0) - objectLight.intensity) * ease;
    const roofEase = reduced ? 1 : 1 - Math.exp(-10 * delta);
    roofs.forEach((roof, index) => {
      const material = roof.material as THREE.MeshStandardMaterial;
      const opacity = selected === index + 1 ? 0 : 1;
      material.opacity += (opacity - material.opacity) * roofEase;
      material.depthWrite = material.opacity > .98;
      roof.visible = material.opacity > .015;
      roof.castShadow = material.opacity > .5;
    });
    roomLights.forEach((light, index) => {
      const focused = (previewRoom >= 0 ? previewRoom : selected) === index + 1;
      const practical = focused ? 5.3 : 3.4;
      light.intensity += (practical * THREE.MathUtils.lerp(1, .68, day) - light.intensity) * ease;
    });
    roomFrames.forEach((room, index) => {
      const focused = roomIndex === index && (enteringRoom || (index === 0 && inspected === 0));
      const activeColor = index === 0 ? collegeWallColor.copy(room.roomColor).lerp(dayCollegeWall, day) : room.roomColor;
      room.wall.color.lerp(focused ? activeColor : room.baseColor, ease);
    });
    // Fade the outgoing lamp before moving it to a different fixture.
    const useRoomLamp = enteringRoom && roomIndex > 0;
    if (useRoomLamp && litRoom !== roomIndex && (reduced || roomLamp.intensity < .12)) {
      litRoom = roomIndex;
      roomLamp.position.copy(roomFrame.source);
      roomLamp.color.copy(roomFrame.lampColor);
    }
    const lampTarget = useRoomLamp && litRoom === roomIndex ? roomFrame.intensity * THREE.MathUtils.lerp(1.13, .67, day) : 0;
    const lampEase = reduced ? 1 : 1 - Math.exp(-(lampTarget ? 8 : 18) * delta);
    roomLamp.intensity += (lampTarget - roomLamp.intensity) * lampEase;
    // As the manager's room settles, lift the actual board used in the case study.
    boardMaterial?.emissive.setScalar(.22 * THREE.MathUtils.smoothstep(tourWeight(managementFrame), .94, 1));
    inspectionAge += delta;
    // Each motion explains a specific object; nothing spins in the background.
    if (inspected === 0 && !reduced) mechanism.rotation.x += delta * .7;
    const inspectingStairs = inspected === 8;
    const stairProgress = reduced ? 0 : (tour?.stairProgress ?? 0);
    // Use scroll distance through the staircase stop, including the camera's rest.
    const revealedSteps = stairStepCount * THREE.MathUtils.clamp((stairProgress - .76) / .52, 0, 1);
    const stairVisibility = inspectingStairs ? 1 : 1 - THREE.MathUtils.smoothstep(stairProgress, 1.68, 1.94);
    const dotVisibility = THREE.MathUtils.smoothstep(stairProgress, .70, .79)
      * (1 - THREE.MathUtils.smoothstep(stairProgress, 1.38, 1.57));
    host.toggleAttribute('data-stair-journey', dotVisibility > .12);
    const step = THREE.MathUtils.clamp(revealedSteps - .65, 0, stairStepCount - 1);
    // Follow the tread edges, leaving the centered riser lettering readable.
    stairDot.position.set(.15, .275 + step * .195, 2.76 - step * .28);
    stairDotMaterial.opacity = dotVisibility;
    stairDot.visible = dotVisibility > 0;
    stairLights.forEach((material, index) => {
      // One shared timeline reveals each label with its tread, bottom to top.
      const progress = inspectingStairs
        ? reduced ? 1 : THREE.MathUtils.clamp((inspectionAge - .65 - index * .24) / .22, 0, 1)
        : THREE.MathUtils.clamp(revealedSteps - index, 0, 1);
      const opacity = progress * progress * (3 - 2 * progress) * stairVisibility;
      material.emissiveIntensity = opacity * 1.8;
      const label = stairLabels[index];
      if (label) { label.material.opacity = opacity; label.visible = opacity > 0; }
    });
    requestDot.visible = revealing && !reduced;
    if (requestDot.visible) { const progress = (inspectionAge % 3.6) / 3.6; requestDot.position.set(-1.28, .87 - (progress < .5 ? progress * 2 : 2 - progress * 2) * 1.74, .24); }
    if (inspected === 6 && !boardManual) showBoardStep(reduced ? 2 : Math.min(2, Math.max(0, Math.floor((inspectionAge - 1.2) / 2.8))));
    if (boardLeafTurning) {
      if (reduced || inspected !== 6) settleBoardLeaf();
      else {
        boardLeafAge += delta;
        const progress = Math.min(1, boardLeafAge / .7);
        const eased = progress * progress * (3 - 2 * progress);
        boardLeafHinge.rotation.x = -1.48 * eased;
        boardLeafMaterial.opacity = 1 - THREE.MathUtils.smoothstep(progress, .6, 1);
        if (progress === 1) settleBoardLeaf();
      }
    }
    traces.forEach(({ kind, marker, curves }) => {
      const elapsed = inspectionAge - 1.1;
      const segment = Math.floor(elapsed / 1.1);
      const progress = (elapsed % 1.1) / .85;
      marker.visible = !reduced && inspected >= 0 && objectArtwork[inspected] === kind && !(inspected === 7 && tablePage === 1) && segment >= 0 && segment < curves.length && progress <= 1;
      if (marker.visible) {
        marker.position.copy(curves[segment].getPoint(progress));
        (marker.material as THREE.MeshBasicMaterial).opacity = Math.min(1, progress * 12, (1 - progress) * 12);
      }
    });
    project(); renderer.render(scene, camera);
    positionMarkers();
    // Keep the WebGL surface composited while visible, even when the camera rests.
    // Reduced motion snaps camera changes; it does not remove the static scene.
    schedule();
  }
  const raycaster = new THREE.Raycaster(); const pointer = new THREE.Vector2();
  let down: { x: number; y: number; rotation: number; moved: boolean; rotating: boolean } | null = null;
  let pinch: { distance: number; zoom: number; engaged: boolean } | null = null;
  let lastPlainTap: { x: number; y: number; time: number } | undefined;
  function touchDistance(touches: TouchList) {
    return Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY);
  }
  function startPinch(event: TouchEvent) {
    if (event.targetTouches.length < 2) return;
    // Lifting either finger must not activate the object beneath it.
    down = null;
    lastPlainTap = undefined;
    pinch = event.targetTouches.length === 2
      ? { distance: Math.max(touchDistance(event.targetTouches), 1), zoom: targetZoom, engaged: false }
      : null;
  }
  function movePinch(event: TouchEvent) {
    if (!pinch || event.targetTouches.length !== 2 || !event.cancelable) return;
    event.preventDefault();
    const distance = touchDistance(event.targetTouches);
    if (!pinch.engaged) {
      if (Math.abs(distance - pinch.distance) < 6) return;
      pinch.engaged = true;
      onManualView();
      travel = null;
      pointerX = 0;
    }
    const nextZoom = THREE.MathUtils.clamp(Math.round(pinch.zoom * distance / pinch.distance * 100) / 100, .8, 2);
    if (nextZoom === targetZoom) return;
    targetZoom = nextZoom;
    reportView();
    schedule();
  }
  function finishPinch() { pinch = null; }
  function roomAt(clientX: number, clientY: number) {
    const r = host.getBoundingClientRect();
    pointer.set((clientX - r.left) / r.width * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(floors, true).find(hit => { for (let object: THREE.Object3D | null = hit.object; object; object = object.parent) { if (!object.visible) return false; } return true; });
    let object: THREE.Object3D | null = hit?.object ?? null;
    while (object && object.userData.floor === undefined) object = object.parent;
    const floor = object ? object.userData.floor as number : -1;
    const point = floor === 0 && hit ? world.worldToLocal(hit.point.clone()) : null;
    const area: EducationArea = point && point.x > 1.8 && point.y > .1 ? 'cdac' : 'college';
    const background = !hit && raycaster.intersectObject(wing, false).length === 0
      && (!revealGroup.visible || raycaster.intersectObject(revealGroup, true).length === 0);
    return { floor, area, background };
  }
  function boardAtPointer() {
    return inspected === 6 && raycaster.intersectObject(boardSurface, false).length > 0;
  }
  function tableAtPointer() {
    return inspected === 7 && raycaster.intersectObject(agenda, false).length > 0;
  }
  function objectAt() {
    if (inspected >= 0) return -1;
    const hit = raycaster.intersectObjects(objectTargets.filter((_, index) => (selected === 0 ? index === (educationArea === 'college' ? 0 : 1) : objectRooms[index] === selected || ([8, 9].includes(index) && selected === -1))), false)[0];
    return hit ? hit.object.userData.objectIndex as number : -1;
  }
  function hover(index: number, objectIndex = -1) {
    previewRoom = objectIndex >= 0 ? -1 : index;
    if (previewObject !== objectIndex) { previewObject = objectIndex; onObjectPreview(objectIndex); }
    objectMarkers.forEach((marker, i) => { if (marker) marker.dataset.hovered = String(i === objectIndex); });
    markers.forEach((marker, i) => { if (marker) marker.dataset.hovered = String(i === previewRoom); });
    host.style.cursor = down ? 'grabbing' : objectIndex >= 0 || (index >= 0 && index !== selected) ? 'pointer' : 'grab';
    host.removeAttribute('title');
  }
  function move(e: PointerEvent) {
    if (!e.isPrimary || (e.pointerType === 'touch' && pinch)) return;
    const rect = host.getBoundingClientRect(); pointerX = (e.clientX - rect.left) / rect.width - .5;
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) down.moved = true;
    if (down && Math.abs(e.clientX - down.x) > 6 && Math.abs(e.clientX - down.x) > Math.abs(e.clientY - down.y)) {
      if (!down.rotating) { down.rotating = true; onManualView(); }
      down.moved = true; travel = null;
      targetRotation = THREE.MathUtils.clamp(down.rotation + (e.clientX - down.x) * .003, -.65, .35); reportView();
    }
    if (e.pointerType === 'mouse') {
      const room = roomAt(e.clientX, e.clientY); hover(down ? -1 : room.floor, down ? -1 : objectAt());
      if (!down && (boardAtPointer() || tableAtPointer())) { host.style.cursor = 'pointer'; host.title = 'Turn the page'; }
      else if (!down && !travel && selected >= 0 && room.background) {
        host.style.cursor = 'pointer';
        host.title = inspected >= 0 ? 'Back to room' : 'Back to overview';
      }
    }
    schedule();
  }
  function press(e: PointerEvent) { if (e.isPrimary && e.button === 0) { down = { x: e.clientX, y: e.clientY, rotation: targetRotation, moved: false, rotating: false }; hover(-1); } }
  function release(e: PointerEvent) {
    if (!e.isPrimary || !down) return;
    const moved = down.moved || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8; down = null;
    const room = roomAt(e.clientX, e.clientY);
    hover(e.pointerType === 'mouse' ? room.floor : -1);
    const previousTap = lastPlainTap;
    lastPlainTap = undefined;
    if (moved || travel) return;
    if (tour) onManualView();
    if (boardAtPointer()) { pulseForTouch(e); boardManual = true; showBoardStep((boardStep + 1) % boardMaps.length); schedule(); return; }
    if (tableAtPointer()) { pulseForTouch(e); showTablePage((tablePage + 1) % agendaMaps.length); inspectionAge = 0; schedule(); return; }
    const object = objectAt();
    if (object >= 0) { pulseForTouch(e); onInspect(object); return; }
    if (room.background && selected >= 0) { onBack(); return; }
    if (room.floor >= 0 && room.floor !== selected) { pulseForTouch(e); onSelect(room.floor, room.area); return; }
    if (selected < 0) return;
    // Tight close-ups can fill the canvas. Two taps on non-interactive
    // scenery still back out once, without taking over any exhibit action.
    const time = performance.now();
    if (previousTap && time - previousTap.time < 350 && Math.hypot(e.clientX - previousTap.x, e.clientY - previousTap.y) < 24) onBack();
    else lastPlainTap = { x: e.clientX, y: e.clientY, time };
  }
  function leave() { pointerX = 0; down = null; lastPlainTap = undefined; hover(-1); schedule(); }
  function visibility() { visible = !document.hidden; if (!visible) settleBoardLeaf(); schedule(); }
  function motion() { reduced = media.matches; if (reduced) settleBoardLeaf(); schedule(); }
  function lost(e: Event) { e.preventDefault(); onFailure(); }
  host.addEventListener('pointermove', move); host.addEventListener('pointerdown', press); host.addEventListener('pointerup', release); host.addEventListener('pointerleave', leave); host.addEventListener('pointercancel', leave);
  host.addEventListener('touchstart', startPinch, { passive: true });
  host.addEventListener('touchmove', movePinch, { passive: false });
  host.addEventListener('touchend', finishPinch); host.addEventListener('touchcancel', finishPinch);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', visibility); media.addEventListener('change', motion); renderer.domElement.addEventListener('webglcontextlost', lost);
  resize(); schedule();
  return {
    followTour(from, to, blend, focus, progressInLeg) {
      if (!tour) {
        inspected = -1; revealRequested = false; revealAmount = 0;
        settleBoardLeaf(); showTablePage(0); showBoardStep(2, false); hover(-1);
        targetRotation = -.12; tilt = 0; targetZoom = 1;
      }
      const stairProgress = from.stairs ? 1 + progressInLeg : to.stairs ? progressInLeg : 0;
      tour = { from: tourFrameIndex(from), to: tourFrameIndex(to), blend, stairProgress, exhibit: focus.exhibit };
      selected = focus.room; educationArea = focus.area ?? 'college';
      travel = null; lastPlainTap = undefined; schedule();
    },
    endTour() {
      if (tour) {
        tour = null;
        host.removeAttribute('data-stair-journey');
        schedule();
      }
    },
    restoreView(view) {
      targetRotation = Number.isFinite(view.rotation) ? THREE.MathUtils.clamp(view.rotation, -.65, .35) : -.12;
      tilt = Number.isFinite(view.tilt) ? THREE.MathUtils.clamp(view.tilt, -.16, .24) : 0;
      targetZoom = Number.isFinite(view.zoom) ? THREE.MathUtils.clamp(view.zoom, .8, 2) : 1;
      pointerX = 0; markCameraMoving(true); reportView(); schedule();
    },
    setTablePage(page) { if (inspected !== 7 || (page !== 0 && page !== 1)) return; showTablePage(page); inspectionAge = 0; schedule(); },
    setReveal(open) { if (inspected !== 4) return; revealRequested = open; startTravel(); resetView(); },
    preview(room, object = -1) { hover(room, object); schedule(); },
    adjustView(action) {
      if (travel) startTravel();
      if (action === 'reset') { resetView(); return; }
      if (action === 'left' || action === 'right') targetRotation = THREE.MathUtils.clamp(targetRotation + (action === 'left' ? -.12 : .12), -.65, .35);
      if (action === 'up' || action === 'down') tilt = THREE.MathUtils.clamp(tilt + (action === 'up' ? .08 : -.08), -.16, .24);
      if (action === 'in' || action === 'out') targetZoom = THREE.MathUtils.clamp(Math.round((targetZoom + (action === 'in' ? .2 : -.2)) * 100) / 100, .8, 2);
      pointerX = 0; reportView(); schedule();
    },
    setBoardStep(step) { if (inspected !== 6 || !Number.isInteger(step) || step < 0 || step > 2) return; boardManual = true; showBoardStep(step); schedule(); },
    select(floor, area = 'college') { lastPlainTap = undefined; if (floor !== selected || area !== educationArea || inspected >= 0) startTravel(); educationArea = area; showTablePage(0); revealRequested = false; revealAmount = 0; settleBoardLeaf(); showBoardStep(2, false); selected = floor; inspected = -1; hover(-1); resetView(); },
    inspect(object) { if (object < 0 || object >= objectPoints.length || objectRooms[object] !== selected) return; lastPlainTap = undefined; startTravel(); showTablePage(0); revealRequested = false; revealAmount = 0; settleBoardLeaf(); inspected = object; inspectionAge = 0; boardManual = false; showBoardStep(object === 6 && !reduced ? 0 : 2, false); resetView(); },
    dispose() {
      disposed = true; cancelAnimationFrame(raf); resizeObserver.disconnect(); intersection.disconnect(); themeObserver.disconnect();
      host.removeAttribute('data-stair-journey');
      host.removeEventListener('pointermove', move); host.removeEventListener('pointerdown', press); host.removeEventListener('pointerup', release); host.removeEventListener('pointerleave', leave); host.removeEventListener('pointercancel', leave);
      host.removeEventListener('touchstart', startPinch); host.removeEventListener('touchmove', movePinch);
      host.removeEventListener('touchend', finishPinch); host.removeEventListener('touchcancel', finishPinch);
      window.removeEventListener('scroll', schedule); window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', visibility); media.removeEventListener('change', motion); renderer.domElement.removeEventListener('webglcontextlost', lost);
      resources.forEach(r => r.dispose()); key.shadow.map?.dispose(); renderer.dispose();
      // Removing a canvas does not release its WebGL context. Release the retired
      // renderer after its context-loss listener is detached (including Fast Refresh).
      if (!renderer.getContext().isContextLost()) renderer.forceContextLoss();
      renderer.domElement.remove(); host.style.removeProperty('cursor'); host.removeAttribute('title'); delete host.dataset.cameraMoving;
    },
  };
}

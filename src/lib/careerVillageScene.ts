import * as THREE from 'three';
import { journeyDots } from '@/lib/journeyDots';

export type VillageScene = { lookAt: (index: number) => void; dispose: () => void };

const homes = [
  { x: -7.2, z: 5.8, width: 3.5, depth: 2.8, height: 2.1, wall: '#8a8071', roof: '#9b644b' },
  { x: -6.1, z: -3.9, width: 3.2, depth: 3.0, height: 2.25, wall: '#867360', roof: '#b27354' },
  { x: 3.6, z: 3.1, width: 3.6, depth: 3.2, height: 2.85, wall: '#787b74', roof: '#555e64' },
  { x: 6.9, z: -6.1, width: 5.4, depth: 3.4, height: 2.35, wall: '#9e8d75', roof: '#82523d' },
];

const { clamp, lerp, smoothstep } = THREE.MathUtils;

function hillside(x: number, z: number) {
  const rolling = Math.sin(x * .22 - z * .28) * .85 + Math.sin(x * .52 + z * .23) * .29;
  const slopeDistance = Math.hypot((x - 2) * .82, z + 2);
  const ridge = 2.9 * Math.exp(-(slopeDistance ** 2) / 400);
  const shelves = 1.1 * (1 - smoothstep(slopeDistance, 8.6, 10.25))
    + 1.05 * (1 - smoothstep(slopeDistance, 13.45, 15.15));
  return ridge + shelves + rolling + .11 * x - .14 * z + Math.sin(x * 1.3 + z * .91) * .065;
}

function groundHeight(x: number, z: number) {
  let height = hillside(x, z);
  for (const home of homes) {
    const distance = Math.hypot((x - home.x) / (home.width * .5 + .9), (z - home.z) / (home.depth * .5 + 1.05));
    height = lerp(hillside(home.x, home.z), height, smoothstep(distance, .88, 1.5));
  }
  return height;
}

export function createVillageScene(
  host: HTMLElement, initial: number, onHome: (index: number) => void, onFailure: () => void,
): VillageScene {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!context || context.isContextLost()) throw new Error('WebGL2 is unavailable');

  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .94;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene();
  const fog = new THREE.FogExp2('#667f9c', .016);
  scene.fog = fog;
  const camera = new THREE.PerspectiveCamera(41, 1, .12, 175);
  const resources: { dispose: () => void }[] = [];
  const seed = { value: 1747 };
  const random = () => {
    seed.value = (Math.imul(seed.value, 1664525) + 1013904223) >>> 0;
    return seed.value / 2 ** 32;
  };
  const material = (color: string, map?: THREE.Texture) => {
    const result = new THREE.MeshStandardMaterial({
      color, map: map ?? null, bumpMap: map ?? null, bumpScale: .045, roughness: .91,
    });
    resources.push(result);
    return result;
  };
  const geometry = <T extends THREE.BufferGeometry>(shape: T) => {
    resources.push(shape);
    return shape;
  };
  const unit = geometry(new THREE.BoxGeometry());
  const box = (parent: THREE.Object3D, paint: THREE.Material, x: number, y: number, z: number,
    width: number, height: number, depth: number, casts = true) => {
    const part = new THREE.Mesh(unit, paint);
    part.position.set(x, y, z);
    part.scale.set(width, height, depth);
    part.castShadow = casts;
    part.receiveShadow = true;
    parent.add(part);
    return part;
  };

  const sky = new THREE.HemisphereLight('#a9c7f3', '#616c58', 1.9);
  const sun = new THREE.DirectionalLight('#c6d7ff', 1.32);
  sun.position.set(-22, 16, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, { left: -21, right: 21, top: 21, bottom: -21, near: 1, far: 65 });
  sun.shadow.bias = -.00028;
  sun.shadow.normalBias = .032;
  scene.add(sky, sun);

  // Quiet variation in the stone courses and roof tiles holds up on the close views.
  function masonry(tiles: boolean) {
    const image = document.createElement('canvas');
    image.width = image.height = 256;
    const ink = image.getContext('2d');
    if (!ink) return undefined;
    ink.fillStyle = tiles ? '#45403a' : '#4f4940';
    ink.fillRect(0, 0, 256, 256);
    const rows = tiles ? 12 : 8;
    const columns = tiles ? 10 : 6;
    const width = 256 / columns, height = 256 / rows;
    for (let row = 0; row < rows; row++) {
      for (let col = -1; col < columns; col++) {
        const x = (col + (row % 2) * .5) * width + 1;
        const y = row * height + 1;
        const shade = 119 + Math.floor(random() * 65);
        ink.fillStyle = `rgb(${shade} ${shade} ${shade - 6})`;
        ink.fillRect(x, y, width - 2, height - 3);
        ink.fillStyle = 'rgba(255,255,255,.19)';
        ink.fillRect(x + 1, y + 1, width - 3, 1);
      }
    }
    for (let grain = 0; grain < 3200; grain++) {
      ink.fillStyle = random() > .5 ? 'rgba(255,255,255,.16)' : 'rgba(8,14,11,.17)';
      ink.fillRect(random() * 256, random() * 256, 1 + random() * 2, 1);
    }
    const texture = new THREE.CanvasTexture(image);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    resources.push(texture);
    return texture;
  }
  const stoneMap = masonry(false);
  const tileMap = masonry(true);
  const darkStone = material('#6b7065', stoneMap);
  const timber = material('#544234');
  const warmTimber = material('#9c7754');
  const paper = material('#ddd1a2');
  const plaster = material('#b9ac8b');
  const noteInk = material('#736e56');
  const notebook = material('#6c7960');
  const frame = material('#373a40');
  const screen = material('#6fa4af');
  screen.emissive.set('#4c99ad');
  screen.emissiveIntensity = .8;
  const gravel = material('#8e775b');

  const ground = geometry(new THREE.PlaneGeometry(111, 106, 174, 162).rotateX(-Math.PI / 2));
  const positions = ground.getAttribute('position');
  const colors: number[] = [];
  const grass = new THREE.Color('#56633c');
  const meadow = new THREE.Color('#778050');
  const slate = new THREE.Color('#4c5550');
  const color = new THREE.Color();
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), z = positions.getZ(i);
    const y = groundHeight(x, z);
    positions.setY(i, y);
    const grain = .47 + .25 * Math.sin(x * 1.6 + z * .9) + .2 * random();
    const gradientX = groundHeight(x + .39, z) - groundHeight(x - .39, z);
    const gradientZ = groundHeight(x, z + .39) - groundHeight(x, z - .39);
    const steep = Math.hypot(gradientX, gradientZ) / .78;
    color.copy(grass).lerp(meadow, grain).lerp(slate, smoothstep(steep, .41, .86) * .94);
    colors.push(color.r, color.g, color.b);
  }
  ground.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  ground.computeVertexNormals();
  const turf = material('#ffffff');
  turf.vertexColors = true;
  const land = new THREE.Mesh(ground, turf);
  land.receiveShadow = true;
  scene.add(land);

  // Stepped plateau silhouettes give depth behind the inhabited ridge.
  const ridgePaint = material('#ffffff');
  ridgePaint.vertexColors = true;
  const rings = [[1.17, -.64], [1.06, -.22], [1.07, -.15], [.92, .19], [.92, .27], [.84, .48]];
  const sides = 20;
  const cliffPositions: number[] = [], cliffColors: number[] = [], cliffIndices: number[] = [];
  const cliffFace = new THREE.Color('#304950');
  const cliffTop = new THREE.Color('#557167');
  const crags = Array.from({ length: sides }, (_, i) =>
    1 + Math.sin(i * 1.73) * .12 + Math.cos(i * 2.59) * .09);
  rings.forEach(([radius, height], ring) => {
    for (let i = 0; i < sides; i++) {
      const angle = i / sides * Math.PI * 2;
      cliffPositions.push(Math.cos(angle) * radius * crags[i], height + .045 * Math.sin(angle * 5), Math.sin(angle) * radius * crags[i]);
      color.copy(cliffFace).lerp(cliffTop, (.78 + Math.sin(i * 3) * .15) * ring / (rings.length - 1));
      cliffColors.push(color.r, color.g, color.b);
      if (!ring) continue;
      const previous = (ring - 1) * sides + i;
      const previousNext = (ring - 1) * sides + (i + 1) % sides;
      cliffIndices.push(previous, previous + sides, previousNext, previousNext, previous + sides, previousNext + sides);
    }
  });
  const cap = cliffPositions.length / 3;
  cliffPositions.push(0, .49, 0);
  cliffColors.push(cliffTop.r, cliffTop.g, cliffTop.b);
  for (let i = 0; i < sides; i++) {
    const top = cap - sides;
    cliffIndices.push(cap, top + (i + 1) % sides, top + i);
  }
  const cliff = geometry(new THREE.BufferGeometry());
  cliff.setAttribute('position', new THREE.Float32BufferAttribute(cliffPositions, 3));
  cliff.setAttribute('color', new THREE.Float32BufferAttribute(cliffColors, 3));
  cliff.setIndex(cliffIndices);
  cliff.computeVertexNormals();
  for (let i = 0; i < 6; i++) {
    const plateau = new THREE.Mesh(cliff, ridgePaint);
    plateau.position.set(-40 + i * 17, 2.5 + (i % 3) * 1.9, -29 - (i % 2) * 9);
    plateau.scale.set(13 + random() * 10, 11 + random() * 6, 9 + random() * 5);
    plateau.rotation.y = i * .37;
    scene.add(plateau);
  }

  const pickable: THREE.Object3D[] = [];
  const practicals: {
    glass: THREE.MeshStandardMaterial; lamp: THREE.PointLight; roomLight: THREE.PointLight; glow?: THREE.SpriteMaterial;
    leftDoor: THREE.Group; rightDoor: THREE.Group; open: number; previous: number;
  }[] = [];
  const entranceBounds: THREE.Box3[] = [];
  const haloCanvas = document.createElement('canvas');
  haloCanvas.width = haloCanvas.height = 64;
  const haloInk = haloCanvas.getContext('2d');
  let halo: THREE.CanvasTexture | undefined;
  if (haloInk) {
    const gradient = haloInk.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255,255,255,.83)');
    gradient.addColorStop(.2, 'rgba(255,255,255,.32)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    haloInk.fillStyle = gradient;
    haloInk.fillRect(0, 0, 64, 64);
    halo = new THREE.CanvasTexture(haloCanvas);
    resources.push(halo);
  }
  const landing = homes.map(home => new THREE.Vector3(home.x, groundHeight(home.x, home.z) + .09, home.z + home.depth / 2 + 1.45));

  homes.forEach((home, index) => {
    const { x, z, width, depth, height } = home;
    const building = new THREE.Group();
    building.position.set(x, groundHeight(x, z) + .08, z);
    building.userData.chapter = index;
    scene.add(building);
    pickable.push(building);
    const wall = material(home.wall, stoneMap);
    const roof = material(home.roof, tileMap);
    const glass = material('#ecad58');
    glass.emissive.set('#ef9749');
    glass.emissiveIntensity = 1.03;
    box(building, darkStone, 0, -.18, .43, width + .85, .42, depth + 1.54);
    box(building, warmTimber, 0, .045, depth / 2 + .51, width, .16, 1.18);
    box(building, warmTimber, 0, .04, 0, width, .13, depth);
    const front = depth / 2;
    const clearWidth = width * .59;
    const clearHeight = Math.min(1.82, height - .28);
    const shoulder = (width - clearWidth) / 2;
    const jamb = (clearWidth + shoulder) / 2;
    const threshold = .11;
    // Split the shell around a real opening so the doors reveal geometry behind them.
    box(building, plaster, 0, height / 2, -front + .08, width, height, .16);
    for (const side of [-1, 1]) {
      box(building, wall, side * (width / 2 - .08), height / 2, 0, .16, height, depth);
      box(building, wall, side * jamb, height / 2, front - .07, shoulder, height, .17);
    }
    const lintelHeight = height - threshold - clearHeight;
    box(building, wall, 0, height - lintelHeight / 2, front - .07, clearWidth, lintelHeight, .17);
    box(building, timber, 0, threshold + clearHeight, front + .044, clearWidth + .22, .11, .16);
    for (const side of [-1, 1]) {
      box(building, timber, side * (clearWidth / 2 + .034), threshold + clearHeight / 2, front + .045, .11, clearHeight, .15);
    }
    const doorLeaves = [-1, 1].map(side => {
      const hinge = new THREE.Group();
      hinge.position.set(side * (clearWidth / 2 - .032), threshold, front + .089);
      hinge.name = side < 0 ? 'Left exhibit door' : 'Right exhibit door';
      building.add(hinge);
      const leafWidth = clearWidth / 2 - .045;
      const middle = -side * leafWidth / 2;
      box(hinge, timber, middle, clearHeight / 2, 0, leafWidth, clearHeight - .05, .097, false);
      box(hinge, warmTimber, middle, clearHeight * .3, .056, leafWidth * .77, clearHeight * .39, .025, false);
      box(hinge, glass, middle, clearHeight * .76, .054, leafWidth * .65, clearHeight * .23, .021, false);
      box(hinge, timber, middle, clearHeight * .76, .071, .042, clearHeight * .23, .02, false);
      box(hinge, noteInk, -side * (leafWidth - .095), clearHeight * .54, .078, .069, .045, .074, false);
      return hinge;
    });
    entranceBounds.push(new THREE.Box3(
      new THREE.Vector3(x - clearWidth * .67, building.position.y - .08, z + front - .48),
      new THREE.Vector3(x + clearWidth * .67, building.position.y + clearHeight + .39, z + front + .78),
    ));
    const rise = .65 + .1 * index;
    const run = width / 2 + .29;
    const slope = Math.atan(rise / run);
    const roofWidth = Math.hypot(rise, run);
    for (const direction of [-1, 1]) {
      const plane = box(building, roof, direction * run / 2, height + rise / 2, .28,
        roofWidth, .16, depth + 1.44);
      plane.rotation.z = -direction * slope;
    }
    box(building, timber, 0, height + rise, .28, .15, .13, depth + 1.5);
    const gable = new THREE.Shape().moveTo(-width / 2, 0).lineTo(0, rise).lineTo(width / 2, 0).closePath();
    const triangle = new THREE.Mesh(geometry(new THREE.ExtrudeGeometry(gable, { depth, bevelEnabled: false })), wall);
    triangle.position.set(0, height, -depth / 2);
    triangle.castShadow = true;
    building.add(triangle);
    for (const post of [-width / 2 + .15, width / 2 - .15]) {
      box(building, timber, post, height / 2, depth / 2 + .86, .105, height, .105);
    }
    for (const side of [-1, 1]) {
      const windowX = side * jamb;
      box(building, timber, windowX, 1.27, front + .03, shoulder * .65, .78, .10, false);
      box(building, glass, windowX, 1.27, front + .085, shoulder * .49, .64, .025, false);
      box(building, timber, windowX, 1.27, front + .11, .038, .64, .042, false);
    }
    box(building, glass, width / 2 + .016, 1.39, -.24, .036, .59, .73, false);
    box(building, timber, width / 2 + .042, 1.39, -.24, .038, .66, .05, false);
    const lamp = new THREE.PointLight('#ffb674', 9, 4.8, 2);
    lamp.position.set(-clearWidth / 2 - .20, 1.74, front + .35);
    building.add(lamp);
    const roomLight = new THREE.PointLight('#ffd6a0', .8, 4.8, 2);
    roomLight.position.set(.22, clearHeight - .07, front - .48);
    building.add(roomLight);
    let glow: THREE.SpriteMaterial | undefined;
    if (halo) {
      glow = new THREE.SpriteMaterial({ map: halo, color:'#f8b770', transparent:true, depthWrite:false,
        blending:THREE.AdditiveBlending, toneMapped:false, opacity:.48 });
      const bloom = new THREE.Sprite(glow);
      bloom.position.copy(lamp.position).add(building.position);
      bloom.scale.set(1.85, 1.85, 1);
      // Keep a billboard's bounds outside the house framing and picking.
      scene.add(bloom);
      resources.push(glow);
    }
    practicals.push({ glass, lamp, roomLight, glow, leftDoor: doorLeaves[0], rightDoor: doorLeaves[1], open: 0, previous: 0 });

    const displayX = index === 0 ? -.14 : 0;
    const displayZ = index === 3 ? .18 : front - 1.03;
    const tableWidth = index === 3 ? 1.64 : 1.36;
    box(building, warmTimber, displayX, .65, displayZ, tableWidth, .09, .52);
    for (const leg of [-1, 1]) {
      box(building, timber, displayX + leg * (tableWidth / 2 - .085), .34, displayZ, .07, .63, .41);
    }
    if (index === 0) {
      const drafting = new THREE.Group();
      drafting.position.set(displayX - .14, .87, displayZ + .035);
      drafting.rotation.x = .56;
      building.add(drafting);
      box(drafting, timber, 0, 0, 0, .91, .06, .53, false);
      box(drafting, paper, 0, .038, 0, .79, .012, .42, false);
      for (const edge of [-.13, .13]) {
        box(drafting, noteInk, -.08, .046, edge, .37, .009, .009, false);
        box(drafting, noteInk, -.08 + edge * 1.42, .046, 0, .009, .009, .26, false);
      }
      box(building, notebook, displayX + .46, .745, displayZ + .02, .27, .11, .34, false);
      box(building, paper, displayX + .46, .81, displayZ + .03, .22, .026, .3, false);
      const folioZ = -front + .17;
      box(building, timber, -.32, 1.27, folioZ, .91, .57, .028, false);
      box(building, paper, -.32, 1.27, folioZ + .02, .8, .47, .016, false);
      for (const rule of [-.12, 0, .12]) {
        box(building, noteInk, -.34, 1.27 + rule, folioZ + .031, .51, .018, .012, false);
      }
    } else if (index === 3) {
      const boardZ = -front + .18;
      box(building, frame, 0, 1.21, boardZ, 1.85, .72, .08, false);
      box(building, paper, 0, 1.21, boardZ + .05, 1.71, .60, .025, false);
      for (const column of [-.53, 0, .53]) {
        box(building, noteInk, column, 1.38, boardZ + .07, .32, .04, .018, false);
        box(building, notebook, column, 1.13 - column * .1, boardZ + .077, .24, .23, .024, false);
      }
      for (const side of [-1, 1]) {
        box(building, timber, side * .99, .26, displayZ + .30, .34, .44, .35, false);
        box(building, paper, side * .38, .71, displayZ + .05, .31, .019, .29, false);
      }
    } else {
      const offsets = index === 2 ? [-.27, .26] : [0];
      for (const offset of offsets) {
        box(building, frame, displayX + offset, .85, displayZ, .06, .34, .075, false);
        box(building, frame, displayX + offset, 1.04, displayZ, .51, .33, .073, false);
        box(building, screen, displayX + offset, 1.04, displayZ + .043, .45, .27, .016, false);
        for (let row = 0; row < 3; row++) {
          box(building, frame, displayX + offset - .06, 1.114 - row * .057, displayZ + .053, .21 - row * .039, .015, .008, false);
        }
      }
      if (index === 1) {
        box(building, notebook, .46, .733, displayZ + .05, .28, .09, .32, false);
        box(building, paper, .46, .783, displayZ + .07, .23, .023, .29, false);
      } else {
        const diagramZ = -front + .185;
        box(building, paper, 0, 1.43, diagramZ, 1.34, .43, .026, false);
        box(building, noteInk, 0, 1.43, diagramZ + .017, .92, .023, .016, false);
        for (const node of [-.44, 0, .44]) box(building, notebook, node, 1.43, diagramZ + .025, .18, .18, .029, false);
      }
    }
    for (let step = 0; step < 3; step++) {
      const front = depth / 2 + 1.18 + step * .15;
      const stepY = groundHeight(x, z + front) - building.position.y + .14 - step * .035;
      box(building, darkStone, 0, stepY, front, clearWidth * .86, .24, .21, false);
    }
  });

  const groundPoint = (x: number, z: number) => new THREE.Vector3(x, groundHeight(x, z) + .11, z);
  const trail = new THREE.CatmullRomCurve3([
    groundPoint(-13, 11), landing[0], groundPoint(-3.2, 3.6), groundPoint(-3.5, -.5), landing[1],
    groundPoint(-1, .3), groundPoint(.15, 5.4), landing[2], groundPoint(7.9, 2.7), landing[3],
  ]);
  const stops = [1 / 9, 4 / 9, 7 / 9, 1];
  const pathPoints: number[] = [];
  const pathIndices: number[] = [];
  for (let i = 0; i <= 170; i++) {
    const center = trail.getPoint(i / 170);
    const along = trail.getTangent(i / 170);
    const offset = .38 + Math.sin(i * .5) * .045;
    for (const sign of [-1, 1]) {
      const x = center.x + sign * along.z * offset, z = center.z - sign * along.x * offset;
      pathPoints.push(x, groundHeight(x, z) + .078, z);
    }
    if (i > 0) {
      const row = i * 2;
      pathIndices.push(row - 2, row, row - 1, row - 1, row, row + 1);
    }
  }
  const path = geometry(new THREE.BufferGeometry());
  path.setAttribute('position', new THREE.Float32BufferAttribute(pathPoints, 3));
  path.setIndex(pathIndices);
  path.computeVertexNormals();
  gravel.side = THREE.DoubleSide;
  const road = new THREE.Mesh(path, gravel);
  road.receiveShadow = true;
  scene.add(road);

  const transform = new THREE.Object3D();
  // Repeated details are instanced to keep the forest and basalt shelves inexpensive.
  const rock = geometry(new THREE.DodecahedronGeometry(1, 0));
  const rocks = new THREE.InstancedMesh(rock, darkStone, 190);
  const leaf = geometry(new THREE.IcosahedronGeometry(1, 1));
  const leafPaint = material('#ffffff');
  const foliage = new THREE.InstancedMesh(leaf, leafPaint, 126);
  const trunks = new THREE.InstancedMesh(unit, timber, 42);
  const olive = new THREE.Color('#586445');
  const green = new THREE.Color('#243d2d');
  function terracedEdge(i: number) {
    const home = homes[i % homes.length];
    const angle = i * 2.39996;
    const radius = 1.05 + random() * .35;
    return [home.x + Math.cos(angle) * (home.width / 2 + .95) * radius,
      home.z + Math.sin(angle) * (home.depth / 2 + 1.3) * radius];
  }
  for (let i = 0; i < rocks.count; i++) {
    const [x, z] = terracedEdge(i);
    transform.position.set(x, groundHeight(x, z) - .15, z);
    transform.scale.set(.27 + random() * .4, .27 + random() * .14, .20 + random() * .35);
    transform.rotation.set(.02, random() * 6.28, -.07);
    transform.updateMatrix();
    rocks.setMatrixAt(i, transform.matrix);
  }
  for (let i = 0; i < trunks.count; i++) {
    const angle = i * 2.39996;
    const size = .55 + random() * .71;
    const ring = 8.5 + random() * 12;
    const x = Math.cos(angle) * ring;
    let z = Math.sin(angle) * ring;
    if (homes.some(home => {
      const forward = z - home.z;
      return forward > 0 && forward < 13 && Math.abs(x - home.x - forward * .48) < home.width / 2 + .8;
    })) z = -Math.abs(z) - 9;
    const y = groundHeight(x, z);
    transform.position.set(x, y + size * .8, z);
    transform.scale.set(size * .15, size * 1.6, size * .13);
    transform.rotation.set(0, angle, .095);
    transform.updateMatrix();
    trunks.setMatrixAt(i, transform.matrix);
    for (let branch = 0; branch < 3; branch++) {
      transform.position.set(x + (branch - 1) * size * .49, y + size * (1.75 + branch * .18), z - branch * size * .18);
      transform.scale.set(size * .77, size * .61, size * .73);
      transform.updateMatrix();
      foliage.setMatrixAt(i * 3 + branch, transform.matrix);
      foliage.setColorAt(i * 3 + branch, color.copy(green).lerp(olive, random()));
    }
  }
  foliage.castShadow = true;
  foliage.receiveShadow = true;
  rocks.receiveShadow = true;
  scene.add(rocks, trunks, foliage);

  const motes = journeyDots.map(({ radius, opacity }) => {
    const paint = new THREE.MeshBasicMaterial({ color:'#fff1bf', transparent:true, opacity, toneMapped:false, depthWrite:false });
    resources.push(paint);
    const mote = new THREE.Mesh(geometry(new THREE.SphereGeometry(radius * .034, 12, 8)), paint);
    mote.visible = false;
    scene.add(mote);
    return mote;
  });

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const center = new THREE.Vector3();
  const from = new THREE.Vector3(), to = new THREE.Vector3();
  const gazeFrom = new THREE.Vector3(), gazeTo = new THREE.Vector3();
  const houseBounds = pickable.map(building => new THREE.Box3().setFromObject(building));
  const eye = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3();
  const corner = new THREE.Vector3();
  let index = initial;
  let fromIndex = -1;
  let fromFog = fog.density;
  let started = 0;
  let raf = 0;
  let disposed = false;
  let inView = true;

  function destination() {
    const narrow = camera.aspect < .88;
    const home = homes[index];
    if (home) {
      const y = groundHeight(home.x, home.z);
      const doorstep = home.z + home.depth / 2;
      gazeTo.set(home.x, y + 1.19, doorstep - .34);
      to.set(home.x + .56, y + 2.08, doorstep + (narrow ? 4.3 : 3.7));
    } else {
      gazeTo.set(.2, 3.28, -.65);
      to.set(narrow ? 11.2 : 16.7, narrow ? 22 : 16.6, narrow ? 42 : 24.5);
    }
    // Frame the whole village in the overview and the exhibit at each doorstep.
    eye.subVectors(to, gazeTo);
    let distance = eye.length();
    eye.normalize();
    right.set(0, 1, 0).cross(eye).normalize();
    up.crossVectors(eye, right);
    const slope = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const frame = home ? [entranceBounds[index]] : houseBounds;
    for (const { min, max } of frame) {
      for (const x of [min.x, max.x]) for (const y of [min.y, max.y]) for (const z of [min.z, max.z]) {
        corner.set(x, y, z).sub(gazeTo);
        const horizontal = Math.abs(corner.dot(right)) / (slope * camera.aspect * .89);
        const vertical = Math.abs(corner.dot(up)) / (slope * .82);
        distance = Math.max(distance, corner.dot(eye) + Math.max(horizontal, vertical));
      }
    }
    to.copy(gazeTo).addScaledVector(eye, distance);
  }

  function draw(time: number) {
    raf = 0;
    if (disposed || document.hidden || !inView) return;
    const duration = 1440;
    const amount = motion.matches || !started ? 1 : clamp((time - started) / duration, 0, 1);
    const ease = amount * amount * (3 - 2 * amount);
    camera.position.lerpVectors(from, to, ease);
    const lift = Math.sin(Math.PI * ease);
    camera.position.y += lift * 2.35;
    if (fromIndex >= 0) camera.position.z += lift * 3.65;
    center.lerpVectors(gazeFrom, gazeTo, ease);
    camera.lookAt(center);
    fog.density = lerp(fromFog, index >= 0 ? .009 : .016, ease);
    practicals.forEach((home, chapter) => {
      const selected = chapter === index;
      // Unlatch on approach and close the preceding exhibit as the camera leaves it.
      const progress = selected ? smoothstep(amount, .32, .88) : smoothstep(amount, 0, .46);
      home.open = lerp(home.previous, selected ? 1 : 0, progress);
      home.leftDoor.rotation.y = -1.98 * home.open;
      home.rightDoor.rotation.y = 1.98 * home.open;
      home.glass.emissiveIntensity = 1.03 + .48 * home.open;
      home.lamp.intensity = 9 + 2 * home.open;
      home.roomLight.intensity = .8 + 9.5 * home.open;
      if (home.glow) home.glow.opacity = .48 + .15 * home.open;
    });
    motes.forEach((mote, order) => {
      mote.visible = index >= 0 && !motion.matches && amount < .97;
      if (!mote.visible) return;
      const progress = smoothstep(amount - (2 - order) * .065, 0, .81);
      trail.getPoint(lerp(stops[fromIndex] ?? 0, stops[index], progress), mote.position);
      mote.position.y = groundHeight(mote.position.x, mote.position.z) + .42 + Math.sin(progress * Math.PI) * 1.14 + order * .11;
      mote.position.x += (order - 1) * .18 * (1 - progress);
      mote.material.opacity = journeyDots[order].opacity * (1 - smoothstep(amount, .79, .97));
    });
    renderer.render(scene, camera);
    if (amount < 1) schedule();
  }

  function schedule() {
    if (!raf && !disposed && inView && !document.hidden) raf = requestAnimationFrame(draw);
  }

  function resize() {
    if (disposed || !host.clientWidth || !host.clientHeight) return;
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, camera.aspect < .88 ? 1.4 : 1.65));
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    destination();
    started = 0;
    schedule();
  }
  const bounds = new ResizeObserver(resize);
  bounds.observe(host);
  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  });
  visibility.observe(host);
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let down: THREE.Vector2 | undefined;
  const press = (event: PointerEvent) => {
    if (event.isPrimary && event.button === 0) down = new THREE.Vector2(event.clientX, event.clientY);
  };
  const release = (event: PointerEvent) => {
    const origin = down;
    down = undefined;
    if (!origin || !event.isPrimary || origin.distanceTo(pointer.set(event.clientX, event.clientY)) > 7) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.set(2 * (event.clientX - rect.left) / rect.width - 1, 1 - 2 * (event.clientY - rect.top) / rect.height);
    ray.setFromCamera(pointer, camera);
    let hit: THREE.Object3D | null = ray.intersectObjects(pickable, true)[0]?.object ?? null;
    while (hit && hit.userData.chapter === undefined) hit = hit.parent;
    if (hit) onHome(hit.userData.chapter as number);
  };
  const cancel = () => { down = undefined; };
  const lost = (event: Event) => { event.preventDefault(); onFailure(); };
  canvas.addEventListener('pointerdown', press);
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', cancel);
  canvas.addEventListener('pointerleave', cancel);
  canvas.addEventListener('webglcontextlost', lost);
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', schedule);
  host.append(canvas);
  renderer.shadowMap.needsUpdate = true;
  resize();
  cancelAnimationFrame(raf);
  draw(performance.now());

  return {
    lookAt(next) {
      if (next === index) return;
      fromIndex = index;
      index = next;
      from.copy(camera.position);
      gazeFrom.copy(center);
      fromFog = fog.density;
      practicals.forEach(home => { home.previous = home.open; });
      destination();
      started = performance.now();
      schedule();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(raf);
      bounds.disconnect();
      visibility.disconnect();
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('pointerdown', press);
      canvas.removeEventListener('pointerup', release);
      canvas.removeEventListener('pointercancel', cancel);
      canvas.removeEventListener('pointerleave', cancel);
      document.removeEventListener('visibilitychange', schedule);
      motion.removeEventListener('change', schedule);
      resources.forEach(resource => resource.dispose());
      rocks.dispose();
      trunks.dispose();
      foliage.dispose();
      sun.shadow.dispose();
      renderer.dispose();
      if (!context.isContextLost()) renderer.forceContextLoss();
      canvas.remove();
    },
  };
}

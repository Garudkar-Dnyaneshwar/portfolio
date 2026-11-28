import {
  AmbientLight, BufferGeometry, CatmullRomCurve3, DirectionalLight,
  Float32BufferAttribute, Group, LineBasicMaterial, LineSegments, Mesh,
  MeshStandardMaterial, PerspectiveCamera, Scene, SphereGeometry, TubeGeometry,
  Vector3, WebGLRenderer,
} from 'three';
import { systemPathColors } from '@/content/systemStudy';

export type SceneSettings = { enabled: boolean };

// A public, abstract capability study. No external models, textures or product data.
export function createSystemScene(host: HTMLDivElement, initial: SceneSettings, onFailure: () => void) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setClearColor(0x141413, 0);
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.dataset.renderer = 'webgl2';
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, .1, 30);
  camera.zoom = 1.4;
  camera.position.set(4.4, 2.6, 6.1);
  camera.lookAt(0, 0, 0);
  const structure = new Group();
  scene.add(structure, new AmbientLight(0xfff7e9, 2.2));
  const light = new DirectionalLight(0xffffff, 3.1);
  light.position.set(2, 5, 4);
  scene.add(light);

  const lines: number[] = [];
  const segment = (a: number[], b: number[]) => lines.push(...a, ...b);
  for (const y of [-.9, 0, .9]) {
    for (const z of [-.9, 0, .9]) segment([-1.5, y, z], [1.5, y, z]);
  }
  for (const x of [-1.5, 0, 1.5]) {
    for (const z of [-.9, 0, .9]) segment([x, -.9, z], [x, .9, z]);
    for (const y of [-.9, 0, .9]) segment([x, y, -.9], [x, y, .9]);
  }
  const gridGeometry = new BufferGeometry();
  gridGeometry.setAttribute('position', new Float32BufferAttribute(lines, 3));
  const gridMaterial = new LineBasicMaterial({ color: 0xa29b8e, transparent: true, opacity: .3 });
  structure.add(new LineSegments(gridGeometry, gridMaterial));

  const jointGeometry = new SphereGeometry(.025, 8, 6);
  const jointMaterial = new MeshStandardMaterial({ color: 0xc9c2b6, roughness: .8 });
  for (const x of [-1.5, 0, 1.5]) for (const y of [-.9, 0, .9]) for (const z of [-.9, 0, .9]) {
    const joint = new Mesh(jointGeometry, jointMaterial);
    joint.position.set(x, y, z);
    structure.add(joint);
  }

  const palette = systemPathColors.map(color => Number.parseInt(color.slice(1), 16));
  const curves = palette.map((_, lane) => new CatmullRomCurve3(
    Array.from({ length: 33 }, (_, i) => {
      const t = i / 32;
      return new Vector3(-1.8 + t * 3.6, Math.sin(t * Math.PI * 2 + lane * 1.45) * .58,
        -.85 + lane * .56 + Math.sin(t * Math.PI * 2) * .13);
    }),
  ));
  const tubeGeometries = curves.map(curve => new TubeGeometry(curve, 72, .052, 8, false));
  const materials = palette.map(color => new MeshStandardMaterial({ color, roughness: .64, metalness: .18 }));
  tubeGeometries.forEach((geometry, i) => structure.add(new Mesh(geometry, materials[i])));
  const pulseGeometry = new SphereGeometry(.073, 12, 10);
  const pulseMaterials = palette.map(color => new MeshStandardMaterial({ color, roughness: .5, emissive: color, emissiveIntensity: .2 }));
  const pulses = curves.map((curve, i) => {
    const pulse = new Mesh(pulseGeometry, pulseMaterials[i]);
    pulse.position.copy(curve.getPoint(.2 + i * .15));
    structure.add(pulse);
    return pulse;
  });

  let settings = initial;
  let disposed = false;
  let visible = true;
  let elapsed = 0;
  let lastTime = 0;
  let frames = 0;
  let rotationX = 0;
  let rotationY = 0;
  let pointerX = 0;
  let pointerY = 0;
  const abort = new AbortController();

  const paint = () => {
    if (disposed) return;
    structure.rotation.set(rotationX, rotationY, 0);
    canvas.dataset.rotation = `${rotationX.toFixed(3)},${rotationY.toFixed(3)}`;
    renderer.render(scene, camera);
    frames++;
    canvas.dataset.frames = String(frames);
  };
  const animate = (time: number) => {
    if (time - lastTime < 32) return;
    elapsed += Math.min((time - (lastTime || time)) / 1000, .08);
    lastTime = time;
    rotationX += (pointerX - rotationX) * .085;
    rotationY += (pointerY - rotationY) * .085;
    curves.forEach((curve, i) => pulses[i].position.copy(curve.getPoint((elapsed * .085 + i * .22) % 1)));
    paint();
  };
  const syncLoop = () => {
    if (disposed) return;
    const running = settings.enabled && visible && !document.hidden;
    renderer.setAnimationLoop(running ? animate : null);
    lastTime = 0;
    if (!running) paint();
  };
  const resize = new ResizeObserver(() => {
    if (disposed) return;
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.zoom = Math.min(1.4, camera.aspect * 1.05);
    camera.updateProjectionMatrix();
    paint();
  });
  resize.observe(host);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncLoop();
  }, { rootMargin: '40px' });
  intersection.observe(host);
  document.addEventListener('visibilitychange', syncLoop, { signal: abort.signal });
  canvas.addEventListener('pointermove', (e) => {
    if (!settings.enabled || (e.pointerType !== 'mouse' && e.pointerType !== 'pen')) return;
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    pointerY = Math.max(-.5, Math.min(.5, (e.clientX - bounds.left) / bounds.width - .5)) * .9;
    pointerX = Math.max(-.5, Math.min(.5, (e.clientY - bounds.top) / bounds.height - .5)) * .45;
  }, { signal: abort.signal });
  canvas.addEventListener('pointerleave', () => { pointerX = 0; pointerY = 0; }, { signal: abort.signal });
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    renderer.setAnimationLoop(null);
    dispose();
    onFailure();
  }, { signal: abort.signal });

  function update(next: SceneSettings) {
    if (disposed) return;
    settings = next;
    if (!next.enabled) { pointerX = pointerY = rotationX = rotationY = 0; }
    syncLoop();
    paint();
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    renderer.setAnimationLoop(null);
    abort.abort();
    resize.disconnect();
    intersection.disconnect();
    [gridGeometry, jointGeometry, pulseGeometry, ...tubeGeometries].forEach(g => g.dispose());
    [gridMaterial, jointMaterial, ...materials, ...pulseMaterials].forEach(m => m.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  }
  update(initial);
  return { update, dispose };
}

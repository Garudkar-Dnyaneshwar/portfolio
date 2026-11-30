'use client';

import { LineArrow } from '@/components/LineArrow';
import { pulseForTouch } from '@/lib/haptics';
import { portfolioPath } from '@/lib/portfolio-path';
import { type CSSProperties, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { profile } from '@/content/profile';
import { workshopLearning, workshopLearningLanding } from '@/content/workshopLearning';
import type { AtelierScene, CameraAction, CameraView, EducationArea, TourStop } from '@/lib/atelierScene';
import styles from './VerticalAtelier.module.css';

const cameraControls: { action: CameraAction; label: string; path: string }[] = [
  { action: 'left', label: 'Rotate left', path: 'M15 5l-7 7 7 7' },
  { action: 'right', label: 'Rotate right', path: 'M9 5l7 7-7 7' },
  { action: 'up', label: 'Tilt up', path: 'M5 15l7-7 7 7' },
  { action: 'down', label: 'Tilt down', path: 'M5 9l7 7 7-7' },
  { action: 'out', label: 'Zoom out', path: 'M5 12h14' },
  { action: 'in', label: 'Zoom in', path: 'M5 12h14M12 5v14' },
  { action: 'reset', label: 'Reset camera view', path: 'M3 10a9 9 0 1 1 2.6 8.4M3 4v6h6' },
];

const chapters: { label: string; nav: string; number: string; title: string; period: string; description: string; object: string; link: string; action: string; years: string[] }[] = [
  { label: '2013–2018 · Education', nav: 'Education', number: '01', title: 'Mechanical Engineering → Advanced Computing', period: 'Ground floor · 2013–2018', description: 'Mechanical Engineering was my starting point. Advanced Computing at SunBeam was my route into software.', object: 'Mechanical Engineering & Advanced Computing', link: '#about', action: 'Education details', years: [] },
  { label: '2018–2021 · First software roles', nav: 'First roles', number: '02', title: 'Software Engineer → Associate Product Developer', period: 'Relfor Labs · September 2018–September 2021', description: '', object: 'My first software role & move into product development', link: '#role-2018', action: 'Role details', years: ['2018', '2019'] },
  { label: '2021–2023 · Senior roles', nav: 'Senior roles', number: '03', title: 'Senior Software Engineer → Senior Product Developer', period: 'Relfor Labs · September 2021–February 2023', description: '', object: 'Senior engineering & product development', link: '#role-2021', action: 'Role details', years: ['2021', '2022'] },
  { label: '2023–present · Lead & manager', nav: 'Lead & manager', number: '04', title: 'Project Lead → Engineering Manager', period: 'Relfor Labs · February 2023–present', description: 'Bringing development, design and support together with sales and clients. Explore a sample workflow and the kinds of AI work I do.', object: 'Sample workflow & applied AI', link: '#role-2023', action: 'Role details', years: ['2023', '2026'] },
];

const futureTitle = 'Sky is the limit';
const futureObject = 9;
const staircaseObject = 8;
const futureGoals = [
  { title: 'Build software people can rely on', detail: 'Take useful ideas from a real problem through design, delivery and support.' },
  { title: 'Put AI to work where it helps', detail: 'Use AI to simplify real workflows, then test whether it makes the work better.' },
  { title: 'Help engineers grow', detail: 'Share what I learn, mentor engineers and help teams take ownership of what they ship.' },
];

const objects = [
  { room: 0, label: 'Mechanical Engineering', title: '2013–2017 · Mechanical Engineering', text: 'Bachelor of Engineering.', detail: 'Shivnagar Vidya Prasarak Mandal’s College of Engineering · June 2013–June 2017.' },
  { room: 0, label: 'Advanced Computing', title: '2018 · Advanced Computing', text: 'Postgraduate Diploma (PG-DAC) at SunBeam, February–August 2018.', detail: 'Explore the staircase for the course foundations.' },
  { room: 1, label: 'Software Engineer', title: '2018 · Software Engineer', text: 'My first software role: Software Engineer at Relfor Labs. I joined in September 2018, following Advanced Computing at SunBeam.', detail: 'September 2018–March 2019 · Pune, India.' },
  { room: 1, label: 'Associate Product Developer', title: '2019 · Associate Product Developer', text: 'In April 2019, I moved from Software Engineer to Associate Product Developer at Relfor Labs.', detail: 'April 2019–September 2021 · The next chapter in the same company.' },
  { room: 2, label: 'Senior Product Developer', title: '2022 · Senior Product Developer', text: 'Senior Product Developer at Relfor Labs from January 2022 to February 2023. My product perspective connects the user interface, application logic and data.', detail: 'The reveal shows my current software foundation, not a dated project stack.' },
  { room: 2, label: 'Senior Software Engineer', title: '2021 · Senior Software Engineer', text: 'I became a Senior Software Engineer at Relfor Labs in September 2021, after my Associate Product Developer role.', detail: 'September 2021–January 2022 · Followed by Senior Product Developer.' },
  { room: 3, label: 'Sample request workflow', title: 'How a shared request works', text: 'This board follows a fictional request from a meeting through delivery.', detail: '' },
  { room: 3, label: 'Coordination & delivery', title: 'Development, design and support.', text: 'I connect requirements, priorities and delivery across development, design and support.', detail: '' },
  { room: 0, label: '2018 · Technologies I studied', title: '2018 · From studying to software', text: 'February–August: Advanced Computing at SunBeam. September: joined Relfor Labs as a Software Engineer.', detail: `The course steps are illustrative. The final step reads “${workshopLearningLanding}” and leads to my first software role.` },
  { room: 3, label: futureTitle, title: futureTitle, text: 'I want to keep building software that makes real work easier and help the people building it grow.', detail: '' },
];
const roomObjectIndexes = [[0, 1, staircaseObject], [2, 3], [5, 4], [6, 7, futureObject]];

const tablePages = [
  { label: 'Team coordination', text: 'Sales and client input becomes priorities for design, development and support.', detail: 'Requirements → priorities → delivery.' },
  { label: 'AI applications', text: 'Extract information. Retrieve knowledge. Create content. Connect tools.', detail: 'Conversational chatbots, Firebase-backed RAG, embeddings, and tool calling.' },
];

const boardSteps = [
  { label: 'Before', destination: portfolioPath('/work/internal-tools#case-gap'), action: 'See manual handoffs', text: 'The request starts in a meeting, and its deadline ends up in a spreadsheet.' },
  { label: 'Shared plan', destination: portfolioPath('/work/internal-tools#case-build'), action: 'See the shared workflow', text: 'Both teams can now find the request, deadline and status in one record.' },
  { label: 'Visible progress', destination: portfolioPath('/work/internal-tools#sample-request'), action: 'See how progress is shared', text: 'Both teams can see when the example request moves from planned to complete.' },
];

const educationRooms = {
  college: { title: 'College room', object: 0, description: 'A hostel-style room with a cot, drafting desk and mechanical study model.' },
  cdac: { title: 'CDAC study', object: 1, description: 'A study desk with course notes, an open workbook and a computer for practice.' },
} as const;

type JourneyStop = { label: string; room: number; area?: EducationArea };
const journeyStops: JourneyStop[] = [
  { label: 'Overview', room: -1 },
  { label: educationRooms.college.title, room: 0, area: 'college' },
  { label: educationRooms.cdac.title, room: 0, area: 'cdac' },
  ...chapters.slice(1).map((chapter, index) => ({ label: chapter.nav, room: index + 1 })),
];

const workflowLink = { destination: portfolioPath('/work/internal-tools'), action: 'See the workflow' };
const tourStops: (TourStop & { title: string; note: string; workflow?: true })[] = [
  { room: -1, title: 'The courtyard', note: 'Scroll to explore the rooms.' },
  { room: 0, area: 'college', exhibit: 0, title: 'College room', note: 'A hostel room and a drafting desk.' },
  { room: 0, area: 'cdac', exhibit: 1, title: 'CDAC study', note: 'Course notes and a computer for practice.' },
  { room: 0, area: 'cdac', stairs: true, title: 'The staircase', note: 'The course foundations lead upstairs to software.' },
  { room: 1, exhibit: 2, title: 'My first software roles', note: 'I joined Relfor Labs in September 2018.' },
  { room: 2, exhibit: 5, title: 'Senior roles', note: 'From senior software engineering to product development.' },
  { room: 3, title: 'Lead and manager', note: 'The board tracks requirements and progress.', workflow: true },
  { room: 3, checkpoint: true, title: futureTitle, note: 'Build reliable software. Apply AI with care. Help engineers grow.' },
  { room: -1, title: 'Back in the courtyard', note: 'Explore a room or follow the work.', workflow: true },
];

type WorldSelection = { room: number; object: number; revealed: boolean; tablePage: number; educationArea: EducationArea };
function viewKey({ room, object, educationArea }: Pick<WorldSelection, 'room' | 'object' | 'educationArea'>) {
  return room === 0 && object === -1 && educationArea === 'cdac' ? '0/-1/cdac' : `${room}/${object}`;
}
type WorldReturn = { entryKey: string; selection: WorldSelection; boardStep: number; views: [string, CameraView][]; tourOffset?: number };
function readWorldReturn(value: unknown): WorldReturn | null {
  if (!value || typeof value !== 'object') return null;
  const saved = value as Partial<WorldReturn>;
  const selection = saved.selection;
  if (typeof saved.entryKey !== 'string' || !saved.entryKey || saved.entryKey.length > 160) return null;
  if (!selection || !Number.isInteger(selection.room) || selection.room < -1 || selection.room >= chapters.length
    || !Number.isInteger(selection.object) || selection.object < -1 || selection.object >= objects.length
    || (selection.object >= 0 && objects[selection.object].room !== selection.room)
    || typeof selection.revealed !== 'boolean' || ![0, 1].includes(selection.tablePage)
    || !Number.isInteger(saved.boardStep) || ![0, 1, 2].includes(saved.boardStep!)) return null;
  const views: [string, CameraView][] = [];
  if (Array.isArray(saved.views)) for (const entry of saved.views.slice(0, 16)) {
    if (!Array.isArray(entry) || typeof entry[0] !== 'string' || !entry[1] || typeof entry[1] !== 'object') continue;
    const [room, object] = entry[0].split('/').map(Number);
    const key = viewKey({ room, object, educationArea: entry[0] === '0/-1/cdac' ? 'cdac' : 'college' });
    const view = entry[1];
    if (!Number.isInteger(room) || room < -1 || room >= chapters.length || !Number.isInteger(object) || object < -1 || object >= objects.length
      || (object >= 0 && objects[object].room !== room) || ![view.rotation, view.tilt, view.zoom].every(Number.isFinite)) continue;
    if (key !== entry[0]) continue;
    views.push([key, { rotation: view.rotation, tilt: view.tilt, zoom: view.zoom }]);
  }
  const tourOffset = typeof saved.tourOffset === 'number' && Number.isFinite(saved.tourOffset) && saved.tourOffset >= 0 ? saved.tourOffset : 0;
  return { entryKey: saved.entryKey, selection: { ...selection, educationArea: selection.object === 1 || (selection.room === 0 && selection.object !== 0 && selection.educationArea === 'cdac') ? 'cdac' : 'college' }, boardStep: saved.boardStep!, views, tourOffset };
}

const returnSnapshotKey = 'portfolio.world.return.v1';
function currentEntryKey() {
  return (window as unknown as { navigation?: { currentEntry?: { key?: string } } }).navigation?.currentEntry?.key ?? '';
}

function loadWorldReturn(): WorldReturn | null {
  try {
    const raw = sessionStorage.getItem(returnSnapshotKey);
    const saved = raw && raw.length < 20_000 ? readWorldReturn(JSON.parse(raw)) : null;
    return saved?.entryKey === currentEntryKey() ? saved : null;
  } catch { return null; }
}

export function VerticalAtelier() {
  const host = useRef<HTMLDivElement>(null);
  const tourTrack = useRef<HTMLDivElement>(null);
  const tourStage = useRef<HTMLDivElement>(null);
  const tourOffset = useRef(0);
  const tourEngaged = useRef(false);
  const followingRef = useRef(false);
  const [tourMode, setTourMode] = useState<'manual' | 'guided' | 'paused'>('manual');
  const following = tourMode === 'guided';
  const [tourAllowed, setTourAllowed] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);
  const openingFragment = useRef('');
  const worldEntry = useRef<HTMLDivElement>(null);
  const workshopTitle = useRef<HTMLHeadingElement>(null);
  const routeBar = useRef<HTMLDivElement>(null);
  const nextJourneyControl = useRef<HTMLElement | null>(null);
  const pendingJourneyFocus = useRef(false);
  const revealFrame = useRef(0);
  const scrollReturnUntil = useRef(0);
  const engine = useRef<AtelierScene | null>(null);
  const markers = useRef<(HTMLButtonElement | null)[]>([]);
  const selectionRef = useRef<WorldSelection>({ room: -1, object: -1, revealed: false, tablePage: 0, educationArea: 'college' });
  const restoredReturn = useRef(false);
  const boardStepRef = useRef(2);
  const returnBoardStep = useRef<number | undefined>(undefined);
  const objectMarkers = useRef<(HTMLButtonElement | null)[]>([]);
  const [view, setView] = useState<CameraView>({ rotation: -.12, tilt: 0, zoom: 1 });
  const savedViews = useRef(new Map<string, CameraView>());
  const sceneBack = useRef<HTMLButtonElement>(null);
  const pendingSceneFocus = useRef(false);
  const updateView = useCallback((next: CameraView) => {
    const current = selectionRef.current;
    savedViews.current.set(viewKey(current), next);
    setView(next);
  }, []);
  const [inspected, setInspected] = useState(-1);
  const [previewObject, setPreviewObject] = useState(-1);
  const [revealed, setRevealed] = useState(false);
  const [boardStep, setBoardStep] = useState(2);
  const updateBoardStep = useCallback((step: number) => { boardStepRef.current = step; setBoardStep(step); }, []);
  const [tablePage, setTablePage] = useState(0);
  const updateTablePage = useCallback((page: number) => { selectionRef.current.tablePage = page; setTablePage(page); }, []);
  const [cueRoom, setCueRoom] = useState(-1);
  const visitedRooms = useRef(new Set<number>());
  const invite = useCallback((index: number) => {
    setCueRoom(index >= 0 && !visitedRooms.current.has(index) ? index : -1);
    if (index >= 0) visitedRooms.current.add(index);
  }, []);
  const [educationArea, setEducationArea] = useState<EducationArea>('college');
  const [selected, setSelected] = useState(-1);
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const [rendererAttempt, setRendererAttempt] = useState(0);
  const [retryingRenderer, setRetryingRenderer] = useState(false);
  const [cameraExpanded, setCameraExpanded] = useState(false);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const pauseTour = useCallback(() => {
    if (!followingRef.current) return;
    const track = tourTrack.current, stage = tourStage.current;
    if (track && stage) {
      // Keep the stage where the visitor took over and release the unused runway.
      const consumed = stage.getBoundingClientRect().top - track.getBoundingClientRect().top;
      tourOffset.current = Math.max(0, Math.round(consumed));
      track.style.setProperty('--tour-consumed', `${tourOffset.current}px`);
    }
    followingRef.current = false;
    tourEngaged.current = false;
    engine.current?.endTour();
    setTourMode('paused');
  }, []);
  const resumeTour = useCallback(() => {
    followingRef.current = true;
    setView({ rotation: -.12, tilt: 0, zoom: 1 });
    setTourMode('guided');
  }, []);
  const applyReturn = useCallback((saved: WorldReturn) => {
    pauseTour();
    tourOffset.current = saved.tourOffset ?? 0;
    tourTrack.current?.style.setProperty('--tour-consumed', `${tourOffset.current}px`);
    scrollReturnUntil.current = 0;
    const selection = { ...saved.selection };
    const remembered = new Map(saved.views).get(viewKey(selection));
    selectionRef.current = { ...selection }; savedViews.current = new Map(saved.views);
    setEducationArea(selection.educationArea);
    setSelected(selection.room); setInspected(selection.object); setRevealed(selection.revealed); setTablePage(selection.tablePage);
    updateBoardStep(saved.boardStep); returnBoardStep.current = saved.boardStep;
    const scene = engine.current;
    if (scene) {
      scene.select(selection.room, selection.educationArea);
      if (selection.object >= 0) scene.inspect(selection.object);
      if (selection.revealed) scene.setReveal(true);
      if (selection.object === 7) scene.setTablePage(selection.tablePage);
      if (selection.object === 6) scene.setBoardStep(saved.boardStep);
      if (remembered) scene.restoreView(remembered);
      returnBoardStep.current = undefined;
    }
  }, [pauseTour, updateBoardStep]);
  const revealScene = useCallback((anchor: 'scene' | 'rooms' | 'route' = 'scene') => {
    scrollReturnUntil.current = 0;
    cancelAnimationFrame(revealFrame.current);
    // Measure after React places the new breadcrumb and story.
    revealFrame.current = requestAnimationFrame(() => {
      revealFrame.current = 0;
      const controls = (anchor === 'route' ? routeBar : worldEntry).current?.getBoundingClientRect();
      const scene = host.current?.getBoundingClientRect();
      if (!controls || !scene) return;
      const clearance = (document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0) + 16;
      const anchorTop = anchor === 'scene' ? scene.top : controls.top;
      const sceneShare = anchor === 'route' ? 1 : .72;
      const roomForScene = window.innerHeight - clearance - (scene.top - anchorTop);
      const visibleHeight = Math.min(scene.height * sceneShare, Math.max(scene.height * .5, roomForScene));
      if (anchorTop >= clearance - 2 && scene.top + visibleHeight <= window.innerHeight + 2) return;
      const top = window.scrollY + anchorTop - clearance;
      if (Math.abs(top - window.scrollY) <= 2) return;
      window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  }, []);
  useEffect(() => () => cancelAnimationFrame(revealFrame.current), []);
  const choose = useCallback((index: number, reveal = false, area?: EducationArea, guided = false, tap?: Event) => {
    if (!guided) pauseTour();
    scrollReturnUntil.current = 0;
    const current = selectionRef.current;
    const nextArea = area ?? (index === 0 && current.room === 0 ? current.educationArea : 'college');
    if (index === current.room && current.object === -1 && nextArea === current.educationArea) {
      if (reveal) revealScene('rooms');
      return;
    }
    if (tap) pulseForTouch(tap);
    const next: WorldSelection = { room: index, object: -1, revealed: false, tablePage: 0, educationArea: nextArea };
    const remembered = savedViews.current.get(viewKey(next));
    selectionRef.current = next;
    setEducationArea(nextArea);
    setSelected(index); setTablePage(0); setInspected(-1); setRevealed(false);
    if (guided) setCueRoom(-1);
    else {
      invite(index);
      engine.current?.select(index, nextArea);
      if (remembered) engine.current?.restoreView(remembered);
    }
    if (reveal) revealScene('rooms');
  }, [invite, pauseTour, revealScene]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 500px)');
    const sync = () => setTourAllowed(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const tourEnabled = tourAllowed && status === 'ready';
  useEffect(() => {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (navigation && navigation.type !== 'navigate') return;
    openingFragment.current = window.location.hash;
    if (!openingFragment.current) return;
    const cancel = () => { openingFragment.current = ''; };
    const input = ['pointerdown', 'wheel', 'touchstart', 'keydown', 'hashchange'];
    input.forEach(event => window.addEventListener(event, cancel, { passive: true, once: true }));
    return () => input.forEach(event => window.removeEventListener(event, cancel));
  }, []);
  useLayoutEffect(() => {
    const hash = openingFragment.current;
    if (!tourEnabled || !hash || hash !== window.location.hash) return;
    openingFragment.current = '';
    const target = document.getElementById(hash.slice(1));
    const workshop = tourTrack.current?.closest('section');
    // The live renderer adds scroll room after hydration. Reseat an untouched
    // initial deep link with the browser's own scroll margin and padding.
    if (target && workshop && !workshop.contains(target)
      && (workshop.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING)) {
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [tourEnabled]);
  useEffect(() => {
    const track = tourTrack.current, stage = tourStage.current;
    if (!tourEnabled || !following || !track || !stage) return;
    let pending = 0;
    let inset = 0;
    let travel = 0;
    let previous = -1;
    let currentStop = -1;
    const steps = tourStops.length - 1;
    const update = () => {
      pending = 0;
      if (!followingRef.current || !travel) return;
      const top = track.getBoundingClientRect().top;
      const progress = Math.min(steps, Math.max(0, (inset - top) * steps / travel));
      if (progress === previous) return;
      previous = progress;
      const segment = Math.min(steps - 1, Math.floor(progress));
      const progressInLeg = progress - segment;
      const from = tourStops[segment];
      const to = tourStops[segment + 1];
      // Arrive early at the staircase and leave later so its labels have a still frame.
      const departure = from.stairs ? .40 : .22;
      const arrival = to.stairs ? .70 : from.stairs ? .95 : .78;
      const phase = Math.min(1, Math.max(0, (progressInLeg - departure) / (arrival - departure)));
      const blend = phase * phase * (3 - 2 * phase);
      const stop = segment + Number(blend >= .5);
      tourEngaged.current = true;
      engine.current?.followTour(from, to, blend, tourStops[stop], progressInLeg);
      if (stop !== currentStop) {
        currentStop = stop;
        const { room, area } = tourStops[stop];
        choose(room, false, area, true);
        setTourIndex(stop);
      }
    };
    const schedule = () => { if (!pending) pending = requestAnimationFrame(update); };
    const measure = () => {
      inset = Number.parseFloat(getComputedStyle(stage).top) || 0;
      travel = track.offsetHeight - stage.offsetHeight;
      schedule();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(stage);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      cancelAnimationFrame(pending);
      tourEngaged.current = false;
      engine.current?.endTour();
    };
  }, [choose, following, tourEnabled]);
  const backFromCanvas = useCallback(() => {
    const { room, object } = selectionRef.current;
    if (room >= 0) choose(object >= 0 ? room : -1);
  }, [choose]);
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let touchY: number | undefined;
    const noteDirection = (up: boolean) => { scrollReturnUntil.current = up ? performance.now() + 900 : 0; };
    const wheel = (event: WheelEvent) => {
      if (!event.ctrlKey && Math.abs(event.deltaY) > Math.abs(event.deltaX)) noteDirection(event.deltaY < 0);
    };
    const touchStart = (event: TouchEvent) => { touchY = event.touches.length === 1 ? event.touches[0].clientY : undefined; };
    const touchMove = (event: TouchEvent) => {
      if (touchY === undefined || event.touches.length !== 1) { noteDirection(false); return; }
      const y = event.touches[0].clientY;
      if (Math.abs(y - touchY) > 8) { noteDirection(y > touchY); touchY = y; }
    };
    const keydown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowUp' || event.key === 'PageUp' || event.key === 'Home' || (event.key === ' ' && event.shiftKey)) noteDirection(true);
    };
    const clearIntent = () => { scrollReturnUntil.current = 0; };
    const scroll = () => {
      const scrollY = window.scrollY;
      const goingUp = scrollY < lastScrollY;
      lastScrollY = scrollY;
      if (tourEngaged.current || !goingUp || selectionRef.current.room < 0 || performance.now() > scrollReturnUntil.current) return;
      const titleBottom = workshopTitle.current?.getBoundingClientRect().bottom;
      const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
      // Wait for the introduction to reappear above the room controls.
      if (titleBottom !== undefined && titleBottom >= headerBottom + 24) choose(-1);
    };
    window.addEventListener('wheel', wheel, { passive: true });
    window.addEventListener('touchstart', touchStart, { passive: true });
    window.addEventListener('touchmove', touchMove, { passive: true });
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('keydown', keydown);
    window.addEventListener('pointerdown', clearIntent, { passive: true });
    window.addEventListener('popstate', clearIntent);
    return () => {
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('touchstart', touchStart);
      window.removeEventListener('touchmove', touchMove);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('keydown', keydown);
      window.removeEventListener('pointerdown', clearIntent);
      window.removeEventListener('popstate', clearIntent);
    };
  }, [choose]);
  const inspect = useCallback((index: number, reveal = true, tap?: Event) => {
    const room = objects[index]?.room;
    if (room === undefined) return;
    pauseTour();
    const previousRoom = selectionRef.current.room;
    const alreadyInspected = selectionRef.current.object === index;
    if (tap && !alreadyInspected) pulseForTouch(tap);
    const nextArea = index === 1 || (index === staircaseObject && previousRoom === 0 && selectionRef.current.educationArea === 'cdac') ? 'cdac' : 'college';
    const next: WorldSelection = { room, object: index, revealed: false, tablePage: 0, educationArea: nextArea };
    const remembered = savedViews.current.get(viewKey(next));
    // Set the complete destination before the engine reports its reset camera.
    // This preserves the room/Overview view that the reader is leaving.
    const previousArea = selectionRef.current.educationArea;
    selectionRef.current = next;
    setEducationArea(nextArea);
    setSelected(room); setTablePage(0); setInspected(index); setRevealed(false); setCueRoom(-1);
    if (previousRoom !== room || previousArea !== nextArea) engine.current?.select(room, nextArea);
    engine.current?.inspect(index);
    if (remembered) engine.current?.restoreView(remembered);
    if (reveal) {
      if (alreadyInspected) sceneBack.current?.focus({ preventScroll: true });
      else pendingSceneFocus.current = true;
      revealScene();
    }
  }, [pauseTour, revealScene]);
  useEffect(() => {
    if (!pendingSceneFocus.current) return;
    pendingSceneFocus.current = false;
    sceneBack.current?.focus({ preventScroll: true });
  }, [selected, inspected]);
  useEffect(() => {
    if (!pendingJourneyFocus.current) return;
    pendingJourneyFocus.current = false;
    const next = nextJourneyControl.current;
    const target = next?.getClientRects().length ? next : buttons.current[selected + 1];
    target?.focus({ preventScroll: true });
  }, [selected]);
  function returnToParent() {
    if (inspected >= 0) {
      pendingSceneFocus.current = true;
      choose(selected);
      revealScene();
    } else {
      pendingJourneyFocus.current = true;
      choose(-1);
      revealScene('route');
    }
  }
  const journeyIndex = journeyStops.findIndex(stop => stop.room === selected && (!stop.area || stop.area === educationArea));
  const previousStop = journeyStops[journeyIndex - 1];
  const nextStop = journeyStops[journeyIndex + 1];
  function goToStop(stop: JourneyStop) {
    // Keep focus on the route. At either end a control is replaced.
    pendingJourneyFocus.current = stop.room === -1 || stop.room === chapters.length - 1;
    choose(stop.room, false, stop.area);
    revealScene('route');
  }
  const visibleObjects = (selected < 0 ? [staircaseObject] : roomObjectIndexes[selected]).map(index => ({ ...objects[index], index }));
  const educationRoom = selected === 0 ? educationRooms[educationArea] : null;
  const roomObjects = selected < 0 ? [] : visibleObjects;
  // Stay with the work in this room; never skip its objects for the next job title.
  const nextObject = inspected >= 0 ? roomObjects[roomObjects.findIndex(object => object.index === inspected) + 1] : educationRoom ? roomObjects.find(object => object.index === educationRoom.object) : roomObjects[0];
  const exploreLabel = inspected === staircaseObject ? 'My first software role' : selected === -1 ? 'Explore 2013–2018' : nextObject ? `${inspected >= 0 ? 'Next:' : 'Explore'} ${nextObject.index === staircaseObject ? 'Course foundations' : nextObject.label}` : `Back to ${chapters[selected].nav}`;
  function exploreObject() {
    if (inspected === staircaseObject) { inspect(2); return; }
    if (selected === -1) { choose(0, true); buttons.current[1]?.focus({ preventScroll: true }); return; }
    if (nextObject) { inspect(nextObject.index); return; }
    choose(selected, true); buttons.current[selected + 1]?.focus({ preventScroll: true });
  }
  useEffect(() => {
    let exhibitReturn: { origin: string; scrollY: number; keyboard: boolean; guided: boolean; link: HTMLAnchorElement; saved: WorldReturn } | undefined;
    let exhibitReturnFrame = 0;
    function captureReturn(entryKey: string): WorldReturn {
      return { entryKey, selection: { ...selectionRef.current }, boardStep: boardStepRef.current, views: [...savedViews.current.entries()].slice(0, 16), tourOffset: tourOffset.current };
    }
    function rememberReturn() {
      // One bounded per-tab snapshot, tied to the browser-owned history slot.
      // Never rewrite Next's history state, the URL or native scroll position.
      try {
        if (tourEngaged.current) {
          if (loadWorldReturn()) sessionStorage.removeItem(returnSnapshotKey);
          return;
        }
        const entryKey = currentEntryKey();
        if (entryKey) sessionStorage.setItem(returnSnapshotKey, JSON.stringify(captureReturn(entryKey)));
      } catch { /* Storage/API support is optional; native navigation still works. */ }
    }
    function leavingPage(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
        || link.target === '_blank' || link.origin !== window.location.origin) return;
      if (link.pathname !== window.location.pathname) {
        rememberReturn();
      } else if (link.dataset.exhibitCase === 'true' && link.href !== window.location.href) {
        if (selectionRef.current.object === 6) engine.current?.setBoardStep(boardStepRef.current);
        exhibitReturn = {
          origin: window.location.href, scrollY: window.scrollY, keyboard: event.detail === 0,
          guided: tourEngaged.current, link, saved: captureReturn(currentEntryKey()),
        };
      }
    }
    function returnFromCase() {
      cancelAnimationFrame(exhibitReturnFrame);
      if (!exhibitReturn || window.location.href !== exhibitReturn.origin) return;
      const { origin, saved, scrollY, keyboard, guided, link } = exhibitReturn;
      if (saved.entryKey && saved.entryKey !== currentEntryKey()) return;
      const key = viewKey(saved.selection);
      const view = saved.views.find(([name]) => name === key)?.[1];
      const current = savedViews.current.get(key);
      if (guided) {
        if (!followingRef.current) resumeTour();
      } else if (viewKey(selectionRef.current) !== key || boardStepRef.current !== saved.boardStep
        || selectionRef.current.tablePage !== saved.selection.tablePage || current?.zoom !== view?.zoom
        || current?.rotation !== view?.rotation || current?.tilt !== view?.tilt) applyReturn(saved);
      exhibitReturnFrame = requestAnimationFrame(() => {
        if (window.location.href !== origin || (saved.entryKey && saved.entryKey !== currentEntryKey())) return;
        if (keyboard) {
          const returnLink = link.isConnected ? link : worldEntry.current?.querySelector<HTMLAnchorElement>(guided ? '[data-tour-work]' : '[data-exhibit-case=true]');
          returnLink?.focus({ preventScroll: true });
        }
        // Some fragment entries restore to the heading after a reload.
        // Correct that fallback only when native Back misses the exhibit offset.
        if (Math.abs(window.scrollY - scrollY) > 2) window.scrollTo({ top: scrollY, behavior: 'instant' });
      });
    }
    function showPage(event: PageTransitionEvent) {
      if (!event.persisted) return;
      const saved = loadWorldReturn();
      if (saved) applyReturn(saved);
    }
    document.addEventListener('click', leavingPage, true);
    window.addEventListener('pagehide', rememberReturn); window.addEventListener('pageshow', showPage);
    window.addEventListener('popstate', returnFromCase);
    return () => {
      document.removeEventListener('click', leavingPage, true);
      window.removeEventListener('pagehide', rememberReturn);
      window.removeEventListener('pageshow', showPage);
      window.removeEventListener('popstate', returnFromCase);
      cancelAnimationFrame(exhibitReturnFrame);
    };
  }, [applyReturn, resumeTour]);
  useEffect(() => {
    let cancelled = false;
    if (!restoredReturn.current) {
      restoredReturn.current = true;
      const saved = loadWorldReturn();
      if (saved) applyReturn(saved);
    }
    const container = host.current;
    if (!container) return;
    // Canvas textures keep the pixels they were first drawn with.
    Promise.all([import('@/lib/atelierScene'), document.fonts.ready]).then(([{ createAtelierScene }]) => {
      if (cancelled) return;
      try {
        const rememberedBoardStep = returnBoardStep.current ?? boardStepRef.current;
        engine.current = createAtelierScene(container, (index, area) => { choose(index, false, area); buttons.current[index + 1]?.focus({ preventScroll: true }); }, () => { engine.current?.dispose(); engine.current = null; setStatus('fallback'); }, markers.current, inspect, objectMarkers.current, updateView, updateBoardStep, setPreviewObject, updateTablePage, backFromCanvas, pauseTour);
        // Fast Refresh recreates the WebGL scene while preserving React state.
        // Restore the room, inspected object and reveal so the caption matches the canvas.
        const selection = { ...selectionRef.current };
        const remembered = savedViews.current.get(viewKey(selection));
        engine.current.select(selection.room, selection.educationArea);
        if (selection.object >= 0) engine.current.inspect(selection.object);
        if (selection.revealed) engine.current.setReveal(true);
        if (selection.object === 7) engine.current.setTablePage(selection.tablePage);
        if (selection.object === 6) engine.current.setBoardStep(rememberedBoardStep);
        returnBoardStep.current = undefined;
        if (remembered) engine.current.restoreView(remembered);
        setStatus('ready');
      } catch { setStatus('fallback'); }
    }).catch(() => { if (!cancelled) setStatus('fallback'); }).finally(() => { if (!cancelled) setRetryingRenderer(false); });
    return () => { cancelled = true; engine.current?.dispose(); engine.current = null; };
  }, [applyReturn, backFromCanvas, choose, inspect, pauseTour, updateView, updateTablePage, updateBoardStep, rendererAttempt]);
  const chapter = selected >= 0 ? chapters[selected] : null;
  const guided = tourEnabled && following;
  const tourStop = tourStops[tourIndex];
  const futureView = inspected === futureObject || (guided && tourStop.checkpoint);
  const storyKey = futureView ? 'future' : viewKey({ room: selected, object: inspected, educationArea });
  const storyTitle = futureView ? futureTitle : inspected >= 0 ? objects[inspected].title : educationRoom?.title ?? chapter?.title ?? 'Workshop overview';
  const storyKicker = futureView ? 'Future goals' : inspected === 7
    ? (tablePage === 1 ? 'Applied AI' : 'Team coordination')
    : chapter?.period;
  const storyIntro = futureView ? objects[futureObject].text : inspected >= 0 ? objects[inspected].text : educationRoom?.description ?? chapter?.description ?? 'Education downstairs. Software roles upstairs. Choose a room to explore.';
  const showTourWorkflow = guided && tourStop.workflow;
  const showRoomWorkflow = !guided && selected === 3 && inspected < 0;
  const still = inspected === 6 ? `board-${boardStep}` : inspected === 7 && tablePage === 1 ? 'table-ai'
    : inspected === 4 && revealed ? 'layers' : inspected >= 0 ? `object-${inspected}` : selected === 0 && educationArea === 'cdac' ? 'room-0-cdac' : selected >= 0 ? `room-${selected}` : 'overview';
  const stillLabel = inspected >= 0 ? objects[inspected].label : educationRoom?.title ?? chapter?.nav ?? 'the whole courtyard';
  const caseLink = inspected === 6 ? boardSteps[boardStep] : inspected === 7
    ? (tablePage === 0
      ? { destination: portfolioPath('/work/internal-tools#case-build'), action: 'See how teams coordinate' }
      : { destination: '#capabilities', action: 'See skills and tools' })
    : null;
  const storyLink = caseLink?.destination ?? (futureView ? '#contact' : inspected >= 2 && inspected <= 5
    ? `#role-${['2018', '2019', '2022', '2021'][inspected - 2]}` : chapter?.link ?? '#experience');
  const storyAction = caseLink?.action ?? (futureView ? 'Let’s connect' : chapter?.action ?? 'Read my experience');
  const boardControls = <div className={styles.boardStory}>
    <div role="group" aria-label="Requirements workflow stages">{boardSteps.map((step, i) => <button type="button" key={step.label} aria-pressed={boardStep === i} onClick={event => { if (boardStep !== i) pulseForTouch(event.nativeEvent); updateBoardStep(i); engine.current?.setBoardStep(i); if (event.detail > 0) revealScene(); }}>{step.label}</button>)}</div>
    <p>{boardSteps[boardStep].text}</p>
  </div>;
  return (
    <section id="workshop" className={`${styles.atelier} page-width`} aria-labelledby="workshop-title" onKeyDown={event => {
      if (event.key !== 'Escape' || selected === -1) return;
      event.preventDefault();
      returnToParent();
    }}>
      <header className={styles.intro} data-appear-group>
        <h2 id="workshop-title" ref={workshopTitle} data-appear="heading" data-draft>Step into my world.</h2>
        <p className={styles.summary} data-appear="copy" data-draft>From the drafting desk to software engineering.</p>
      </header>
      <div ref={worldEntry} className={styles.world}>
        <div className={styles.chapters} role="group" aria-label="Explore the rooms in my world" data-appear="fade" data-draft>
          {['Overview', ...chapters.map(c => c.nav)].map((label, i) => <button key={label} ref={el => { buttons.current[i] = el; }} type="button" aria-pressed={selected === i - 1} aria-controls="atelier-story" onMouseEnter={() => engine.current?.preview(i - 1)} onMouseLeave={() => engine.current?.preview(-1)} onFocus={() => engine.current?.preview(i - 1)} onBlur={() => engine.current?.preview(-1)} onClick={event => choose(i - 1, true, undefined, false, event.nativeEvent)} onKeyDown={event => {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
            event.preventDefault(); const count = chapters.length + 1; const next = event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : (i + (event.key === 'ArrowRight' ? 1 : count - 1)) % count;
            choose(next - 1); buttons.current[next]?.focus({ preventScroll: true });
          }}><span className={styles.chapterNumber} aria-hidden="true">{i === 0 ? <LineArrow direction="up-left" /> : `0${i}`}</span><span>{label}</span></button>)}
        </div>
        <div className={styles.explorer} data-state={inspected >= 0 ? 'object' : selected >= 0 ? 'room' : 'overview'} data-tour={tourEnabled} data-guided={guided}
          style={{ '--tour-legs': tourStops.length - 1 } as CSSProperties}
          onFocusCapture={event => {
            if (guided && event.target.matches(':is(button, a, summary):focus-visible') && !event.target.closest('[data-tour-controls]')) pauseTour();
          }}>
        <div ref={routeBar} className={styles.routeBar} data-appear="fade" data-draft>
        <nav className={styles.locationTrail} aria-label="Current place in my world">
          <button type="button" aria-current={selected === -1 ? 'location' : undefined} onClick={() => choose(-1)}>My world</button>
          {chapter && <><span aria-hidden="true" data-education-crumb={Boolean(educationRoom) && inspected < 0}>/</span><button type="button" data-education-crumb={Boolean(educationRoom) && inspected < 0} aria-current={inspected < 0 ? 'location' : undefined} onClick={() => choose(selected)}>{chapter.nav}</button></>}
          {inspected >= 0 && <><span aria-hidden="true">/</span><span aria-current="location">{objects[inspected].label}</span></>}
          {educationRoom && <div className={styles.educationRooms} role="group" aria-label="Education rooms">
            <button type="button" aria-pressed={educationArea === 'college' && inspected < 0} onClick={event => choose(0, true, 'college', false, event.nativeEvent)}>College room</button>
            <button type="button" aria-pressed={educationArea === 'cdac' && inspected < 0} onClick={event => choose(0, true, 'cdac', false, event.nativeEvent)}>CDAC study</button>
          </div>}
        </nav>
          <nav className={styles.journey} aria-label="Workshop journey">
            {previousStop && <button type="button" aria-label={`Previous: ${previousStop.label}`} onClick={() => goToStop(previousStop)}><span aria-hidden="true">←</span>{previousStop.label}</button>}
            {nextStop
              ? <button type="button" className={styles.journeyNext} ref={el => { nextJourneyControl.current = el; }} aria-label={`Next: ${nextStop.label}`} onClick={() => goToStop(nextStop)}>{nextStop.label}<span aria-hidden="true">→</span></button>
              : <a className={styles.journeyNext} ref={el => { nextJourneyControl.current = el; }} href="#experience">Experience <span aria-hidden="true"><LineArrow /></span></a>}
          </nav>
        </div>
        <div ref={tourTrack} className={styles.tourTrack}>
        <div ref={tourStage} className={styles.sceneWrap} data-focused={selected !== -1} data-inspected={inspected >= 0} data-camera-expanded={cameraExpanded}>
          <div className={styles.sceneStage} data-appear="fade" data-draft>
            <div ref={host} className={styles.scene} data-mode={status} aria-label={status === 'fallback' ? `Still view of ${stillLabel}. Use the room and object controls to explore.` : 'Interactive two-level courtyard representing my education and career. Mechanical foundations on the ground floor; the 2018 Advanced Computing staircase leads to three connected career rooms at Relfor Labs upstairs. Select a room using the controls above.'} role="img">
              {status === 'fallback' && <div className={styles.stillViews}>
                {/* Captured from this exact courtyard, not a substitute 3D renderer. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.darkStill} src={portfolioPath(`/images/world-stills/dark-${still}.webp`)} width="868" height="600" alt="" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.lightStill} src={portfolioPath(`/images/world-stills/light-${still}.webp`)} width="868" height="600" alt="" />
              </div>}
            </div>
            {status === 'loading' && <div className={styles.fallback}>
              <p>Opening the courtyard…</p>
              <span>You can already explore the rooms below.</span>
            </div>}
            <div className={styles.markers} hidden={status !== 'ready'}>
              {chapters.map((c, i) => <button key={c.label} ref={el => { markers.current[i] = el; }} type="button" aria-label={`Explore ${c.label.toLowerCase()} room`} aria-pressed={selected === i} onMouseEnter={() => engine.current?.preview(i)} onMouseLeave={() => engine.current?.preview(-1)} onFocus={() => engine.current?.preview(i)} onBlur={() => engine.current?.preview(-1)} onClick={event => { choose(i, false, undefined, false, event.nativeEvent); buttons.current[i + 1]?.focus({ preventScroll: true }); }}><span>{c.number}</span><strong>{c.label}</strong></button>)}
            </div>
            <div className={styles.objectMarkers} data-discover={cueRoom === selected && selected >= 0} hidden={status !== 'ready' || inspected >= 0 || futureView}>
              {objects.map((object, i) => <button key={object.label} ref={el => { objectMarkers.current[i] = el; }} hidden={educationRoom ? i !== educationRoom.object : object.room !== selected && !(selected === -1 && (i === staircaseObject || i === futureObject))} data-outlook={i === futureObject || undefined} type="button" aria-label={`Look closer: ${object.label}`} onMouseEnter={() => engine.current?.preview(selected, i)} onMouseLeave={() => engine.current?.preview(-1)} onFocus={() => engine.current?.preview(selected, i)} onBlur={() => engine.current?.preview(-1)} onClick={event => inspect(i, true, event.nativeEvent)}><span aria-hidden="true">{i === futureObject ? <LineArrow /> : '+'}</span><strong>{object.label}</strong></button>)}
            </div>
            {selected !== -1 && <button ref={sceneBack} className={styles.reset} type="button" onClick={returnToParent}>{inspected >= 0 ? '← Back to room' : '← Overview'}</button>}
          </div>
          {status === 'ready' && <button className={styles.cameraToggle} type="button" aria-expanded={cameraExpanded} aria-controls="workshop-camera-controls" onClick={() => { pauseTour(); setCameraExpanded(open => !open); }}>
            Camera controls
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
          </button>}
          <div id="workshop-camera-controls" className={styles.cameraControls} role="group" aria-label={status === 'fallback' ? 'Scene availability' : 'Scene camera controls'} hidden={status === 'loading'}>
            {status === 'fallback' ? <><span className={styles.availability}>3D unavailable · Still views</span><button className={styles.retry} type="button" disabled={retryingRenderer} aria-busy={retryingRenderer} onClick={() => { if (retryingRenderer) return; setRetryingRenderer(true); setRendererAttempt(attempt => attempt + 1); }}>{retryingRenderer ? 'Trying 3D…' : 'Try 3D again'}</button></> : cameraControls.map(({ action, label, path }) => {
              const disabled = (action === 'left' && view.rotation <= -.65) || (action === 'right' && view.rotation >= .35) || (action === 'up' && view.tilt >= .24) || (action === 'down' && view.tilt <= -.16) || (action === 'in' && view.zoom >= 2) || (action === 'out' && view.zoom <= .8);
              return <button key={action} type="button" aria-label={label} title={label} disabled={disabled} onClick={() => { pauseTour(); engine.current?.adjustView(action); }}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg></button>;
            })}
          </div>
          <div className={styles.sceneCaption} data-appear="fade" data-draft>
            <div className={styles.sceneLocation}>
              {status === 'ready' ? (
                inspected >= 0 ? <span>{inspected === 6 ? 'Tap board to turn' : inspected === 7 ? 'Tap page to turn' : objects[inspected].label}</span>
                  : previewObject >= 0 ? <span>Look closer: {objects[previewObject].label}</span>
                    : <><span className={styles.dragHint}>Drag to turn</span><span className={styles.touchHint}>Drag to turn · Pinch to zoom</span></>
              ) : <span>{status === 'loading' ? 'Opening my world' : 'Explore with the controls'}</span>}
            </div>
            <span>{status === 'ready' ? `${Math.round(view.zoom * 100)}%` : status === 'loading' ? '' : 'Still view'}</span>
          </div>
          <div className={styles.tourBar} aria-label="Workshop scroll tour" hidden={!tourEnabled} data-appear="fade" data-draft>
            <div className={styles.tourNote}>
              <p>{guided ? tourStop.title : 'Guided tour'}</p>
              <span>{guided ? tourStop.note : 'Scroll to follow the rooms in order.'}</span>
              <progress max={tourStops.length} value={tourIndex + 1} aria-label="Scroll tour progress" hidden={!guided} />
            </div>
            <div className={styles.tourActions} data-tour-controls data-workflow={showTourWorkflow}>
              <button type="button" onClick={guided ? pauseTour : resumeTour}>{guided ? 'Pause tour' : tourMode === 'paused' ? 'Resume tour' : 'Start scroll tour'}</button>
              {guided && tourStop.checkpoint
                ? <a href="#atelier-story" onClick={() => inspect(futureObject, false)}>Future goals <span aria-hidden="true"><LineArrow direction="down" /></span></a>
                : guided && tourStop.stairs
                ? <a href="#atelier-story" onClick={() => inspect(staircaseObject, false)}>Read stair labels <span aria-hidden="true"><LineArrow direction="down" /></span></a>
                : showTourWorkflow
                ? <a className={styles.tourWork} href={workflowLink.destination} data-exhibit-case="true" data-tour-work>{workflowLink.action}<span aria-hidden="true"><LineArrow /></span></a>
                : guided && <a className={styles.tourDetails} href="#atelier-story" onClick={pauseTour}>Room details</a>}
            </div>
          </div>
        </div>
        </div>
        <p className="sr-only" role="status" aria-live={guided ? 'off' : 'polite'} aria-atomic="true">{futureView ? futureTitle : inspected >= 0 ? `${objects[inspected].label}. ${objects[inspected].title}` : educationRoom ? educationRoom.title : chapter ? `${chapter.label}. ${chapter.period}.` : 'Overview of my world. Choose a room to explore.'}</p>
        <div id="atelier-story" tabIndex={-1} className={styles.story} data-inspected={inspected >= 0} data-future={futureView || undefined} data-appear="fade" data-draft>
          <div key={storyKey} className={styles.storyHeading}>{storyKicker && <p>{storyKicker}</p>}<h3>{storyTitle}</h3></div>
          <div className={styles.storyBody}>
            {storyIntro && <p key={storyKey}>{storyIntro}</p>}
            {!chapter && <button type="button" className={styles.futureEntry} onClick={event => inspect(futureObject, true, event.nativeEvent)}><span><small>Future goals</small><strong>{futureTitle}</strong></span><span aria-hidden="true"><LineArrow /></span></button>}
            {futureView && <ul className={styles.futureGoals} aria-label="Future goals">{futureGoals.map(({ title, detail }) => <li key={title}><strong>{title}</strong><p>{detail}</p></li>)}</ul>}
            {!chapter && <dl className={styles.floorGuide}><div><dt>2013–2017</dt><dd>Mechanical Engineering</dd></div><div><dt>2018</dt><dd>Advanced Computing · SunBeam</dd></div><div><dt>2018–present</dt><dd>Six roles at Relfor Labs</dd></div></dl>}
            {inspected < 0 && selected === 0 && <ul className={styles.roles}>{[...profile.education].reverse().map(item => <li key={item.subject}><span>{item.period}</span><strong>{item.subject}</strong></li>)}</ul>}
            {!futureView && inspected < 0 && chapter && chapter.years.length > 0 && <ul className={styles.roles}>{[...profile.experience].reverse().filter(role => chapter.years.includes(role.year)).map(role => <li key={role.year}><span>{role.from} — {role.to}</span><strong>{role.title}</strong></li>)}</ul>}
            {inspected >= 0 && inspected !== 7 && objects[inspected].detail && <p className={styles.objectDetail}>{objects[inspected].detail}</p>}
            {inspected === staircaseObject && <details className={styles.courseNotes} open><summary>Course foundations <span>{workshopLearning.length} subjects</span></summary><ol className={styles.learningSteps} aria-label="Advanced Computing course foundations">{workshopLearning.map((step, index) => <li key={step.label}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span>{step.subject}</span></li>)}</ol></details>}
          {inspected === 4 && <div className={styles.layerReveal}>
            <button type="button" aria-pressed={revealed} aria-controls="application-layer-notes" onClick={event => { const open = !revealed; selectionRef.current.revealed = open; setRevealed(open); engine.current?.setReveal(open); if (event.detail > 0) revealScene(); }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></svg>
              {revealed ? 'Close the layer view' : 'Explore my software foundation'}
            </button>
            <p id="application-layer-notes">{revealed ? 'React / Next.js → Node.js APIs → MySQL / MongoDB.' : 'Reveal the technologies I work across today.'}</p>
          </div>}
            {inspected === 6 && boardControls}
            {inspected === 7 && <div className={styles.tableStory}>
              <div role="group" aria-label="Table pages">{tablePages.map((page, i) => <button key={page.label} type="button" aria-pressed={tablePage === i} onClick={event => { if (tablePage !== i) pulseForTouch(event.nativeEvent); setTablePage(i); selectionRef.current.tablePage = i; engine.current?.setTablePage(i); if (event.detail > 0) revealScene(); }}>{page.label}</button>)}</div>
              <div className={styles.tablePages}>{tablePages.map((page, i) => <div key={page.label} aria-hidden={tablePage !== i} className={tablePage === i ? styles.activePage : undefined}><p>{page.text}</p><p className={styles.objectDetail}>{page.detail}</p></div>)}</div>
            </div>}
            {!futureView && <div className={styles.objectChoices} role="group" aria-label="Explore objects in this room">{visibleObjects.map((object) => <button type="button" key={object.label} aria-pressed={inspected === object.index} data-preview={previewObject === object.index && inspected < 0} onMouseEnter={() => engine.current?.preview(selected, object.index)} onMouseLeave={() => engine.current?.preview(-1)} onFocus={() => engine.current?.preview(selected, object.index)} onBlur={() => engine.current?.preview(-1)} onClick={event => inspect(object.index, true, event.nativeEvent)}><span aria-hidden="true">{inspected === object.index ? '●' : '+'}</span>{object.label}</button>)}</div>}
            <div className={styles.storyActions}>
            {(!futureView || inspected >= 0) && <button className={styles.nextChapter} data-course-next={inspected === staircaseObject || undefined} type="button" onClick={exploreObject}>
              <span>{exploreLabel}</span><span aria-hidden="true">{selected >= 0 && !nextObject ? <LineArrow direction="up-left" /> : '→'}</span>
            </button>}
            <a href={storyLink} data-exhibit-case={Boolean(caseLink) || futureView} data-tour-controls={futureView || undefined}>{storyAction} <span aria-hidden="true"><LineArrow /></span></a>
            {showRoomWorkflow && !futureView && <a href={workflowLink.destination} data-exhibit-case="true">{workflowLink.action} <span aria-hidden="true"><LineArrow /></span></a>}
            </div>
          </div>
        </div>
        </div>
        <p className={styles.metaphor} data-appear="copy" data-draft>A personal illustration, with example screens and documents.</p>
      </div>
    </section>
  );
}

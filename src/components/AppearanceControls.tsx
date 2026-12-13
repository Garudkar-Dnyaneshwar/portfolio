'use client';

import { useEffect, useRef, useState } from 'react';
import { defaultPalette, isPalette, palettes, rememberSettledPalette, tabPaletteKey, type Palette } from '@/lib/appearance';
import { openingMotion, playHomepageOpening } from '@/lib/homepageOpening';
import { DinosaurArtwork, DinosaurCompanion } from './DinosaurCompanion';
import styles from './AppearanceControls.module.css';

export function AppearanceControls({ companion = false }: { companion?: boolean }) {
  const [light, setLight] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [replayAvailable, setReplayAvailable] = useState(false);
  const [palette, setPalette] = useState<Palette>(defaultPalette);
  const picker = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const stopReplay = useRef<(() => void) | undefined>(undefined);

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: light)');
    const sync = () => {
      const root = document.documentElement;
      let saved: string | null = null;
      try {
        saved = localStorage.getItem('portfolio-theme');
        setPaused(localStorage.getItem('portfolio-character') === 'paused');
      } catch { /* Storage may be unavailable. */ }
      const next = saved === 'light' || saved === 'dark' ? saved : media.matches ? 'light' : 'dark';
      let savedPalette: string | null = null;
      try { savedPalette = sessionStorage.getItem(tabPaletteKey); } catch { /* Use the current document palette. */ }
      const currentPalette = root.dataset.palette;
      const edition = isPalette(savedPalette) ? savedPalette : isPalette(currentPalette) ? currentPalette : defaultPalette;
      if (root.dataset.theme !== next) root.dataset.theme = next;
      if (root.dataset.palette !== edition) root.dataset.palette = edition;
      setLight(next === 'light');
      setPalette(edition);
    };
    const dismiss = (event: Event) => {
      const details = picker.current;
      if (details?.open && event.target instanceof Node && !details.contains(event.target)) details.open = false;
    };
    sync();
    if (!document.documentElement.hasAttribute('data-homepage-opening')) rememberSettledPalette();
    setReady(true);
    media.addEventListener('change', sync);
    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', sync);
    // A WebKit tap on an option can blur the summary before the option gets its click.
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      media.removeEventListener('change', sync);
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', sync);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, []);

  useEffect(() => {
    if (!companion) return;
    const media = matchMedia(openingMotion);
    const sync = () => setReplayAvailable(media.matches && document.documentElement.dataset.motion !== 'reduced');
    sync();
    media.addEventListener('change', sync);
    return () => {
      media.removeEventListener('change', sync);
      stopReplay.current?.();
    };
  }, [companion]);

  const replayOpening = () => {
    if (!replayAvailable || stopReplay.current) return;
    if (picker.current) picker.current.open = false;
    trigger.current?.focus({ preventScroll: true });
    stopReplay.current = playHomepageOpening(() => { stopReplay.current = undefined; }, true);
  };

  const choosePalette = (choice: Palette) => {
    const root = document.documentElement;
    if (root.dataset.palette !== choice) root.dataset.palette = choice;
    setPalette(choice);
    try { sessionStorage.setItem(tabPaletteKey, choice); } catch { /* The picker still works for this document. */ }
  };

  const switchTheme = () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next; setLight(next === 'light');
    try { localStorage.setItem('portfolio-theme', next); } catch { /* Theme remains usable without persistence. */ }
  };
  const switchCharacter = () => {
    const next = !paused; setPaused(next);
    try { localStorage.setItem('portfolio-character', next ? 'paused' : 'running'); } catch { /* Optional preference. */ }
  };
  const paletteLabel = palettes.find(({ id }) => id === palette)?.label;

  return <>
    <div className={styles.controls} role="group" aria-label="Appearance">
      {companion && <button type="button" disabled={!ready} className={`${styles.control} ${styles.companionToggle}`} onClick={switchCharacter} aria-label={paused ? 'Resume dinosaur companion' : 'Pause dinosaur companion'} title={paused ? 'Resume dinosaur companion' : 'Pause dinosaur companion'}>
        <DinosaurArtwork icon paused={paused} />
      </button>}
      <details ref={picker} className={styles.picker} onKeyDown={event => {
        if (event.key !== 'Escape' || !event.currentTarget.open) return;
        event.stopPropagation();
        event.currentTarget.open = false;
        trigger.current?.focus();
      }}>
        <summary ref={trigger} className={styles.control} aria-label={`Color palette, ${paletteLabel}`} title={`Color palette · ${paletteLabel}`}>
          <span className={`${styles.swatch} ${styles.currentSwatch}`} data-swatch={palette} aria-hidden="true" />
        </summary>
        <div className={styles.paletteOptions} role="group" aria-label="Color palette" onKeyDown={event => {
          const direction = event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? -1
            : event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : 0;
          if (!direction) return;
          const options = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('button[aria-pressed]'));
          const current = options.findIndex(option => option === event.target);
          if (current < 0) return;
          event.preventDefault();
          const next = options[(current + direction + options.length) % options.length];
          next.focus();
          next.click();
        }}>
          {replayAvailable && <button type="button" className={styles.replayOpening}
            onClick={event => { if (event.nativeEvent.isTrusted) replayOpening(); }}>Replay opening</button>}
          {palettes.map(option => <button type="button" className={styles.paletteOption} key={option.id}
            disabled={!ready} aria-pressed={palette === option.id} onClick={() => choosePalette(option.id)}>
            <span className={styles.swatch} data-swatch={option.id} aria-hidden="true" />
            <span>{option.label}</span>
          </button>)}
        </div>
      </details>
      <button type="button" disabled={!ready} className={styles.control} onClick={switchTheme} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} title={light ? 'Switch to dark mode' : 'Switch to light mode'}>
        <svg className={styles.sun} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></svg>
        <svg className={styles.moon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" /></svg>
      </button>
    </div>
    {companion && ready && !paused && <DinosaurCompanion />}
  </>;
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { isPalette, lastPaletteKey, palettes, palettePreferenceKey, type Palette, type PalettePreference } from '@/lib/appearance';
import { DinosaurArtwork, DinosaurCompanion } from './DinosaurCompanion';
import styles from './AppearanceControls.module.css';

const paletteOptions = [{ id: 'auto', label: 'Rotate on new visits' }, ...palettes] as const;

export function AppearanceControls({ companion = false }: { companion?: boolean }) {
  const [light, setLight] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [palette, setPalette] = useState<Palette>('sage');
  const [preference, setPreference] = useState<PalettePreference>('auto');
  const paletteChoice = useRef<PalettePreference>('auto');
  const picker = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: light)');
    const sync = () => {
      const root = document.documentElement;
      let saved: string | null = null;
      try {
        saved = localStorage.getItem('portfolio-theme');
        setPaused(localStorage.getItem('portfolio-character') === 'paused');
        const pinned = localStorage.getItem(palettePreferenceKey);
        paletteChoice.current = isPalette(pinned) ? pinned : 'auto';
      } catch { /* Keep the current in-memory selection when storage is unavailable. */ }
      const next = saved === 'light' || saved === 'dark' ? saved : media.matches ? 'light' : 'dark';
      const visit = isPalette(root.dataset.visitPalette) ? root.dataset.visitPalette : 'sage';
      const edition = paletteChoice.current === 'auto' ? visit : paletteChoice.current;
      if (root.dataset.theme !== next) root.dataset.theme = next;
      if (root.dataset.palette !== edition) root.dataset.palette = edition;
      setLight(next === 'light');
      setPalette(edition);
      setPreference(paletteChoice.current);
    };
    const dismiss = (event: PointerEvent) => {
      const details = picker.current;
      if (details?.open && event.target instanceof Node && !details.contains(event.target)) details.open = false;
    };
    sync();
    setReady(true);
    media.addEventListener('change', sync);
    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', sync);
    document.addEventListener('pointerdown', dismiss);
    return () => {
      media.removeEventListener('change', sync);
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', sync);
      document.removeEventListener('pointerdown', dismiss);
    };
  }, []);

  const choosePalette = (choice: PalettePreference) => {
    const root = document.documentElement;
    const visit = isPalette(root.dataset.visitPalette) ? root.dataset.visitPalette : 'sage';
    const edition = choice === 'auto' ? visit : choice;
    paletteChoice.current = choice;
    if (root.dataset.palette !== edition) root.dataset.palette = edition;
    setPalette(edition);
    setPreference(choice);
    try {
      if (choice === 'auto') {
        localStorage.removeItem(palettePreferenceKey);
        localStorage.setItem(lastPaletteKey, visit);
      } else localStorage.setItem(palettePreferenceKey, choice);
    } catch { /* The picker still works for this document. */ }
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
      <details ref={picker} className={styles.picker} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }} onKeyDown={event => {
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
          const options = Array.from(event.currentTarget.querySelectorAll('button'));
          const current = options.findIndex(option => option === event.target);
          if (current < 0) return;
          event.preventDefault();
          const next = options[(current + direction + options.length) % options.length];
          next.focus();
          next.click();
        }}>
          {paletteOptions.map(option => <button type="button" className={styles.paletteOption} key={option.id}
            disabled={!ready} aria-pressed={preference === option.id} onClick={() => choosePalette(option.id)}>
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

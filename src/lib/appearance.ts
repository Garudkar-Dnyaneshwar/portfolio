export const palettes = [
  { id: 'sage', label: 'Sage' },
  { id: 'cobalt', label: 'Cobalt' },
  { id: 'copper', label: 'Copper' },
  { id: 'lilac', label: 'Lilac' },
  { id: 'blush', label: 'Blush' },
  { id: 'seafoam', label: 'Seafoam' },
  { id: 'butter', label: 'Butter' },
  { id: 'glacier', label: 'Glacier' },
  { id: 'electric-lime', label: 'Electric Lime' },
] as const;

export type Palette = typeof palettes[number]['id'];
export type PalettePreference = Palette | 'auto';

export const palettePreferenceKey = 'portfolio-palette';
export const lastPaletteKey = 'portfolio-last-palette';

export function isPalette(value: string | null | undefined): value is Palette {
  return palettes.some(({ id }) => id === value);
}

// Run with the initial document. Only an established tab visit advances the
// rotation, so an unavailable session store cannot cycle the palette on reload.
export const appearanceInit = `(() => {
  const root = document.documentElement;
  const palettes = ${JSON.stringify(palettes.map(({ id }) => id))};
  const visitKey = 'portfolio-visit-palette';
  const lastKey = ${JSON.stringify(lastPaletteKey)};
  const preferenceKey = ${JSON.stringify(palettePreferenceKey)};
  const read = (storage, key) => {
    try { return window[storage].getItem(key); } catch { return null; }
  };
  const mode = read('localStorage', 'portfolio-theme');
  root.dataset.theme = mode === 'light' || mode === 'dark'
    ? mode : matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

  const pinned = read('localStorage', preferenceKey);
  const preference = palettes.includes(pinned) ? pinned : 'auto';
  let visit = read('sessionStorage', visitKey);
  if (!palettes.includes(visit)) {
    const previous = read('localStorage', lastKey);
    if (palettes.includes(previous)) {
      const candidates = palettes.filter(palette => palette !== previous);
      visit = candidates[Math.floor(Math.random() * candidates.length)];
    } else {
      visit = palettes[0];
    }
    try {
      sessionStorage.setItem(visitKey, visit);
    } catch {
      visit = palettes[0];
    }
    if (preference === 'auto' && read('sessionStorage', visitKey) === visit) {
      try { localStorage.setItem(lastKey, visit); } catch {}
    }
  }
  root.dataset.visitPalette = visit;
  root.dataset.palette = preference === 'auto' ? visit : preference;
})();`;

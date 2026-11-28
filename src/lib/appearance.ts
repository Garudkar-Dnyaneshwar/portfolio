export const palettes = [
  { id: 'normal', label: 'Normal' },
  { id: 'riso', label: 'Riso' },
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

export const defaultPalette = 'normal';
const rotatingPalettes = palettes.filter(({ id }) => id !== 'normal').map(({ id }) => id);
const firstVisitPalette = rotatingPalettes[0];
export const palettePreferenceKey = 'portfolio-palette';
export const lastPaletteKey = 'portfolio-last-palette';

export function isPalette(value: string | null | undefined): value is Palette {
  return palettes.some(({ id }) => id === value);
}

export function readPalettePreference(value: string | null): PalettePreference {
  return value === 'auto' || isPalette(value) ? value : defaultPalette;
}

export function readVisitPalette(value: string | undefined): Palette {
  return isPalette(value) && value !== 'normal' ? value : firstVisitPalette;
}

// Run with the initial document. Only an established tab visit advances the
// rotation, so an unavailable session store cannot cycle the palette on reload.
export const appearanceInit = `(() => {
  const root = document.documentElement;
  const palettes = ${JSON.stringify(palettes.map(({ id }) => id))};
  const rotatingPalettes = ${JSON.stringify(rotatingPalettes)};
  const defaultPalette = ${JSON.stringify(defaultPalette)};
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
  const preference = pinned === 'auto' || palettes.includes(pinned) ? pinned : defaultPalette;
  let visit = read('sessionStorage', visitKey);
  if (!rotatingPalettes.includes(visit)) {
    const previous = read('localStorage', lastKey);
    if (rotatingPalettes.includes(previous)) {
      const candidates = rotatingPalettes.filter(palette => palette !== previous);
      visit = candidates[Math.floor(Math.random() * candidates.length)];
    } else {
      visit = rotatingPalettes[0];
    }
    try {
      sessionStorage.setItem(visitKey, visit);
    } catch {
      visit = rotatingPalettes[0];
    }
    if (preference === 'auto' && read('sessionStorage', visitKey) === visit) {
      try { localStorage.setItem(lastKey, visit); } catch {}
    }
  }
  root.dataset.visitPalette = visit;
  root.dataset.palette = preference === 'auto' ? visit : preference;
})();`;

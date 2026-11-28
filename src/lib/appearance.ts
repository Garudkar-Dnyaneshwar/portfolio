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
  { id: 'neon', label: 'Neon' },
  { id: 'glitch', label: 'Glitch' },
] as const;

export type Palette = typeof palettes[number]['id'];

export const defaultPalette = 'normal';
export const tabPaletteKey = 'portfolio-tab-palette';

export function isPalette(value: string | null | undefined): value is Palette {
  return palettes.some(({ id }) => id === value);
}

// Only a browser reload advances the palette. Other navigations reuse the tab's color.
export const appearanceInit = `(() => {
  const root = document.documentElement;
  const palettes = ${JSON.stringify(palettes.map(({ id }) => id))};
  const defaultPalette = ${JSON.stringify(defaultPalette)};
  const tabPaletteKey = ${JSON.stringify(tabPaletteKey)};
  const read = (storage, key) => {
    try { return window[storage].getItem(key); } catch { return null; }
  };
  const mode = read('localStorage', 'portfolio-theme');
  root.dataset.theme = mode === 'light' || mode === 'dark'
    ? mode : matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

  const saved = read('sessionStorage', tabPaletteKey);
  let palette = palettes.includes(saved) ? saved : defaultPalette;
  if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
    palette = palettes[(palettes.indexOf(palette) + 1) % palettes.length];
  }
  root.dataset.palette = palette;
  try { sessionStorage.setItem(tabPaletteKey, palette); } catch {}
})();`;

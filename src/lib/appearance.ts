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

export const defaultPalette: Palette = 'riso';
const openingPalettes = ['riso', 'neon', 'glitch'] as const satisfies readonly Palette[];
const lastPaletteKey = 'portfolio-last-palette';
const paletteQueueKey = 'portfolio-returning-palette-queue';
export const tabPaletteKey = 'portfolio-tab-palette';

export function isPalette(value: string | null | undefined): value is Palette {
  return palettes.some(({ id }) => id === value);
}

export function rememberSettledPalette() {
  const palette = document.documentElement.dataset.palette;
  if (!isPalette(palette)) return;
  try {
    if (localStorage.getItem(lastPaletteKey) !== palette) localStorage.setItem(lastPaletteKey, palette);
  } catch { /* Display the active palette even when storage is unavailable. */ }
}

// A browser's first entry uses the opening palettes. Links and history reuse the tab color.
export const appearanceInit = `(() => {
  const root = document.documentElement;
  const palettes = ${JSON.stringify(palettes.map(({ id }) => id))};
  const openingPalettes = ${JSON.stringify(openingPalettes)};
  const lastPaletteKey = ${JSON.stringify(lastPaletteKey)};
  const queueKey = ${JSON.stringify(paletteQueueKey)};
  const tabPaletteKey = ${JSON.stringify(tabPaletteKey)};
  const read = (storage, key) => {
    try { return window[storage].getItem(key); } catch { return null; }
  };
  const mode = read('localStorage', 'portfolio-theme');
  root.dataset.theme = mode === 'light' || mode === 'dark'
    ? mode : matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

  const saved = read('sessionStorage', tabPaletteKey);
  const last = read('localStorage', lastPaletteKey);
  const navigation = performance.getEntriesByType('navigation')[0]?.type;
  const sameSiteLink = navigation !== 'reload' && document.referrer.startsWith(location.origin + '/');
  const continuesVisit = palettes.includes(saved) && (sameSiteLink || navigation === 'back_forward');
  let palette = saved;
  if (!continuesVisit) {
    const returning = palettes.includes(last);
    const pool = returning ? palettes : openingPalettes;
    const previous = navigation === 'reload' && palettes.includes(saved) ? saved : last;
    const storedQueue = returning ? (read('localStorage', queueKey) ?? '').split(',') : [];
    let queue = [...new Set(storedQueue.filter(choice => pool.includes(choice)))];
    if (!queue.some(choice => choice !== previous)) queue = pool;
    const choices = queue.filter(choice => choice !== previous);
    palette = choices[Math.floor(Math.random() * choices.length)];
    if (returning) {
      try { localStorage.setItem(queueKey, queue.filter(choice => choice !== palette).join(',')); } catch {}
    }
  }
  root.dataset.palette = palette;
  try { sessionStorage.setItem(tabPaletteKey, palette); } catch {}
})();`;

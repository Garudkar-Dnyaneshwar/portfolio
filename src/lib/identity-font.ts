import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/** Bundled upright Inter; image generation never needs a network font request. */
export async function identityFont() {
  return readFile(join(process.cwd(), 'assets/fonts/Inter-SemiBold.ttf'));
}

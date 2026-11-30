/** The ambient name ripple's signed displacement around its traveling front. */
export function sampleRippleWave(offset: number, spread = 36, phaseLength = 14) {
  return Math.exp(-((offset / spread) ** 2)) * Math.cos(offset / phaseLength);
}

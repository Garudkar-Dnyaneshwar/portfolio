/** The ambient name ripple's signed displacement around its traveling front. */
export function sampleRippleWave(offset: number, spread = 36, phaseLength = 14) {
  return Math.exp(-((offset / spread) ** 2)) * Math.cos(offset / phaseLength);
}

export const tapRippleDuration = 900;
export const tapRippleSpeed = .35;
export const rippleSpringStiffness = .13;
export const rippleSpringDamping = .65;

/** The impulse that pushes the signature's dots outward on a tap. */
export function sampleTapRipple(distance: number, age: number) {
  return Math.exp(-(((distance - age * tapRippleSpeed) / 32) ** 2)) * Math.max(0, 1 - age / tapRippleDuration);
}

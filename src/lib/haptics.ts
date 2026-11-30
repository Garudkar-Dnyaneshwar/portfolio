const hapticMedia = '(any-pointer: coarse) and (prefers-reduced-motion: no-preference) and (forced-colors: none)';

export function hapticPreference() {
  return window.matchMedia(hapticMedia);
}

export function supportsHaptics() {
  return typeof navigator.vibrate === 'function' && hapticPreference().matches
    && document.documentElement.dataset.motion !== 'reduced';
}

export function playHaptic(kind: 'tap' | 'impact') {
  if (document.hidden || !navigator.userActivation?.hasBeenActive || !supportsHaptics()) return;
  navigator.vibrate(kind === 'impact' ? 24 : 12);
}

export function pulseForTouch(event: Event) {
  if (event.isTrusted && 'pointerType' in event && event.pointerType === 'touch') playHaptic('tap');
}

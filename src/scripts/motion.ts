/** Ease-out cubic, as specified for the stat counters. */
export function easeOutCubic(progress: number): number {
  const k = Math.min(1, Math.max(0, progress));
  return 1 - Math.pow(1 - k, 3);
}

/** Value displayed by a counter `elapsed` ms after it started, for a `duration` ms animation. */
export function counterValue(target: number, elapsed: number, duration: number): number {
  if (duration <= 0) return target;
  return Math.round(target * easeOutCubic(elapsed / duration));
}

export type Theme = 'dark' | 'light';

/** Theme stored by the visitor, dark when nothing valid is stored. */
export function resolveTheme(stored: string | null): Theme {
  return stored === 'light' ? 'light' : 'dark';
}

export const themeColors: Record<Theme, string> = { dark: '#08090a', light: '#fcfcfd' };

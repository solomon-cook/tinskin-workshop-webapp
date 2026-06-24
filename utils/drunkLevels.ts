export type DrunkState =
  | 'Sober'
  | 'Warming Up'
  | 'Merry'
  | 'Tipsy'
  | 'Drunk'
  | 'Very Drunk'
  | 'Wasted';

export function drunkState(level: number): DrunkState {
  if (level === 0) return 'Sober';
  if (level <= 2) return 'Warming Up';
  if (level <= 4) return 'Merry';
  if (level <= 6) return 'Tipsy';
  if (level <= 8) return 'Drunk';
  if (level === 9) return 'Very Drunk';
  return 'Wasted';
}

export function drunkEmoji(level: number): string {
  if (level === 0) return '🙂';
  if (level <= 2) return '😏';
  if (level <= 4) return '😄';
  if (level <= 6) return '🥴';
  if (level <= 8) return '🤪';
  if (level === 9) return '😵';
  return '😴';
}

export const STATE_COLOR: Record<DrunkState, string> = {
  Sober: '#3DDC97',
  'Warming Up': '#7FE0B0',
  Merry: '#FFB347',
  Tipsy: '#FF9A4D',
  Drunk: '#FF6B2B',
  'Very Drunk': '#FF4D4D',
  Wasted: '#A23BFF',
};

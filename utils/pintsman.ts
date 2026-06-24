export function pintsmanBadge(points: number): string {
  if (points >= 30) return 'Grand Pintsman';
  if (points >= 15) return 'Expert';
  if (points >= 5) return 'Journeyman';
  return 'Apprentice';
}

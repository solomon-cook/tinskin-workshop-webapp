import { VENUES } from '@/data/venues';
import { ItineraryStop } from '@/types/itinerary';
import { NightPreferences } from '@/types/preferences';
import { Venue, VenueTag } from '@/types/venue';

const NUM_VENUES_MAP: Record<NightPreferences['numVenues'], number> = {
  '2': 2,
  '3': 3,
  '4': 4,
  '5+': 5,
};

const TIMEFRAME_MINS: Record<NightPreferences['timeframe'], number> = {
  '2hrs': 120,
  '3hrs': 180,
  '4hrs': 240,
  'All night': 300,
};

const MAX_WALK_MINS: Record<NightPreferences['maxWalk'], number> = {
  '5': 5,
  '10': 10,
  '15': 15,
  Any: 999,
};

function haversineMins(a: Venue, b: Venue) {
  const R = 6371e3;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  const meters = R * c;
  const walkMetersPerMin = 80; // ~3mph
  return Math.max(1, Math.round(meters / walkMetersPerMin));
}

function vibeMatches(venue: Venue, prefs: NightPreferences) {
  const wants: VenueTag[] = [];
  if (prefs.food === 'Yes') wants.push('Food');
  if (prefs.liveMusic === 'Yes') wants.push('Live music');
  if (prefs.dancing === 'Yes') wants.push('Dancing');

  if (wants.length === 0) return true;
  return wants.some((tag) => venue.tags.includes(tag));
}

export function generateItinerary(
  startVenueId: string,
  prefs: NightPreferences
): { stops: ItineraryStop[]; venues: Venue[] } {
  const startVenue = VENUES.find((v) => v.id === startVenueId);
  if (!startVenue) return { stops: [], venues: [] };

  const targetCount = NUM_VENUES_MAP[prefs.numVenues];
  const totalMins = TIMEFRAME_MINS[prefs.timeframe];
  const maxWalk = MAX_WALK_MINS[prefs.maxWalk];

  const pool = VENUES.filter(
    (v) => v.id !== startVenueId && v.budgetTier === prefs.budget && vibeMatches(v, prefs)
  );
  const fallbackPool = VENUES.filter((v) => v.id !== startVenueId && vibeMatches(v, prefs));
  const candidates = pool.length >= targetCount - 1 ? pool : fallbackPool;

  // Greedy nearest-neighbour route building, respecting max walk where possible.
  const route: Venue[] = [startVenue];
  const remaining = [...candidates];

  while (route.length < targetCount && remaining.length > 0) {
    const last = route[route.length - 1];
    remaining.sort((a, b) => haversineMins(last, a) - haversineMins(last, b));
    const withinWalk = remaining.filter((v) => haversineMins(last, v) <= maxWalk);
    const next = (withinWalk.length > 0 ? withinWalk : remaining)[0];
    route.push(next);
    remaining.splice(remaining.indexOf(next), 1);
  }

  const perVenueMins = Math.min(90, Math.max(45, Math.round(totalMins / route.length)));

  const stops: ItineraryStop[] = [];
  let cursor = new Date();
  cursor.setSeconds(0, 0);

  for (let i = 0; i < route.length; i++) {
    const arrival = new Date(cursor);
    const departure = new Date(cursor.getTime() + perVenueMins * 60000);
    const next = route[i + 1];
    const walkMinsToNext = next ? haversineMins(route[i], next) : null;

    stops.push({
      venueId: route[i].id,
      arrival: arrival.toISOString(),
      departure: departure.toISOString(),
      walkMinsToNext,
      visited: false,
      delaysUsed: 0,
    });

    cursor = new Date(departure.getTime() + (walkMinsToNext ?? 0) * 60000);
  }

  return { stops, venues: route };
}

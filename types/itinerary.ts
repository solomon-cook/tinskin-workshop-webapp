export type ItineraryStop = {
  venueId: string;
  arrival: string;
  departure: string;
  walkMinsToNext: number | null;
  visited: boolean;
  delaysUsed: number;
};

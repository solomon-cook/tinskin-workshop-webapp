import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { DEFAULT_PREFERENCES, NightPreferences } from '@/types/preferences';
import { ItineraryStop } from '@/types/itinerary';
import { Member } from '@/types/member';
import { generateItinerary } from '@/utils/itineraryGen';
import { scheduleStopNotifications } from '@/utils/notifications';

type GolfScores = Record<string, Record<string, number>>; // memberId -> venueId -> sips

type NightState = {
  startVenueId: string | null;
  members: Member[];
  preferences: NightPreferences;
  itinerary: ItineraryStop[];
  currentStopIndex: number;
  golfScores: GolfScores;
  nightStartedAt: string | null;
  nightEndedAt: string | null;

  setStartVenue: (venueId: string) => void;
  setPreferences: (prefs: NightPreferences) => void;

  addMember: (name: string) => void;
  removeMember: (id: string) => void;
  setMemberPhoto: (id: string, uri: string) => void;
  renameMember: (id: string, name: string) => void;

  generateAndLockItinerary: () => void;
  reorderItinerary: (fromIndex: number, toIndex: number) => void;
  delayCurrentStop: (mins: number) => void;
  advanceToNextStop: () => void;
  markStopVisited: (index: number) => void;

  giveDrink: (memberId: string) => void;
  resetDrunkness: (memberId: string) => void;
  tapOutEarly: (memberId: string) => void;

  setGolfScore: (memberId: string, venueId: string, sips: number) => void;

  awardPoints: (memberId: string, points: number) => void;

  startNight: () => void;
  endNight: () => void;
  resetAll: () => void;
};

const initialState = {
  startVenueId: null,
  members: [] as Member[],
  preferences: DEFAULT_PREFERENCES,
  itinerary: [] as ItineraryStop[],
  currentStopIndex: 0,
  golfScores: {} as GolfScores,
  nightStartedAt: null,
  nightEndedAt: null,
};

export const useStore = create<NightState>()(
  persist(
    (set, get) => ({
      ...initialState,

      setStartVenue: (venueId) => set({ startVenueId: venueId }),
      setPreferences: (prefs) => set({ preferences: prefs }),

      addMember: (name) =>
        set((s) => ({
          members: [
            ...s.members,
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
              name,
              drunkness: 0,
              drinkCount: 0,
              pintsmanPoints: 0,
              tappedOutEarly: false,
            },
          ],
        })),

      removeMember: (id) => set((s) => ({ members: s.members.filter((m) => m.id !== id) })),

      setMemberPhoto: (id, uri) =>
        set((s) => ({
          members: s.members.map((m) => (m.id === id ? { ...m, photoUri: uri } : m)),
        })),

      renameMember: (id, name) =>
        set((s) => ({ members: s.members.map((m) => (m.id === id ? { ...m, name } : m)) })),

      generateAndLockItinerary: () => {
        const { startVenueId, preferences } = get();
        if (!startVenueId) return;
        const { stops } = generateItinerary(startVenueId, preferences);
        set({ itinerary: stops, currentStopIndex: 0 });
        scheduleStopNotifications(stops);
      },

      reorderItinerary: (fromIndex, toIndex) =>
        set((s) => {
          const next = [...s.itinerary];
          const [moved] = next.splice(fromIndex, 1);
          next.splice(toIndex, 0, moved);
          return { itinerary: next };
        }),

      delayCurrentStop: (mins) => {
        const s = get();
        const idx = s.currentStopIndex;
        const stop = s.itinerary[idx];
        if (!stop || stop.delaysUsed >= 2) return;
        const newDeparture = new Date(new Date(stop.departure).getTime() + mins * 60000).toISOString();
        const next = [...s.itinerary];
        next[idx] = { ...stop, departure: newDeparture, delaysUsed: stop.delaysUsed + 1 };
        set({ itinerary: next });
        scheduleStopNotifications(next);
      },

      advanceToNextStop: () =>
        set((s) => {
          const idx = s.currentStopIndex;
          const next = [...s.itinerary];
          if (next[idx]) next[idx] = { ...next[idx], visited: true };
          return {
            itinerary: next,
            currentStopIndex: Math.min(idx + 1, next.length - 1),
          };
        }),

      markStopVisited: (index) =>
        set((s) => {
          const next = [...s.itinerary];
          if (next[index]) next[index] = { ...next[index], visited: true };
          return { itinerary: next };
        }),

      giveDrink: (memberId) =>
        set((s) => ({
          members: s.members.map((m) =>
            m.id === memberId
              ? {
                  ...m,
                  drinkCount: m.drinkCount + 1,
                  drunkness: Math.min(10, m.drunkness + 1),
                }
              : m
          ),
        })),

      resetDrunkness: (memberId) =>
        set((s) => ({
          members: s.members.map((m) => (m.id === memberId ? { ...m, drunkness: 0 } : m)),
        })),

      tapOutEarly: (memberId) =>
        set((s) => ({
          members: s.members.map((m) =>
            m.id === memberId
              ? { ...m, tappedOutEarly: true, pintsmanPoints: m.pintsmanPoints - 5 }
              : m
          ),
        })),

      setGolfScore: (memberId, venueId, sips) =>
        set((s) => ({
          golfScores: {
            ...s.golfScores,
            [memberId]: { ...(s.golfScores[memberId] ?? {}), [venueId]: sips },
          },
        })),

      awardPoints: (memberId, points) =>
        set((s) => ({
          members: s.members.map((m) =>
            m.id === memberId ? { ...m, pintsmanPoints: m.pintsmanPoints + points } : m
          ),
        })),

      startNight: () => set({ nightStartedAt: new Date().toISOString() }),
      endNight: () => set({ nightEndedAt: new Date().toISOString() }),

      resetAll: () => set({ ...initialState }),
    }),
    {
      name: 'smelters-path-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

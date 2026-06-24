import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';

import { getVenueById } from '@/data/venues';
import { useStore } from '@/store/useStore';

function distanceMeters(lat1: number, lng1: number, lat2: number, lng2: number) {
  const R = 6371e3;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

const ARRIVAL_RADIUS_M = 80;

export function useArrivalWatcher() {
  const itinerary = useStore((s) => s.itinerary);
  const currentStopIndex = useStore((s) => s.currentStopIndex);
  const notifiedFor = useRef<string | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    let subscription: Location.LocationSubscription | null = null;

    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      subscription = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.Balanced, timeInterval: 15000, distanceInterval: 20 },
        (loc) => {
          const stop = itinerary[currentStopIndex];
          if (!stop || stop.visited) return;
          const venue = getVenueById(stop.venueId);
          if (!venue) return;

          const dist = distanceMeters(
            loc.coords.latitude,
            loc.coords.longitude,
            venue.lat,
            venue.lng
          );

          if (dist <= ARRIVAL_RADIUS_M && notifiedFor.current !== stop.venueId) {
            notifiedFor.current = stop.venueId;
            Notifications.scheduleNotificationAsync({
              content: {
                title: `Welcome to ${venue.name}! 🎉`,
                body: `You've got until ${new Date(stop.departure).toLocaleTimeString('en-GB', {
                  hour: '2-digit',
                  minute: '2-digit',
                })} here.`,
              },
              trigger: null,
            });
          }
        }
      );
    })();

    return () => subscription?.remove();
  }, [itinerary, currentStopIndex]);
}

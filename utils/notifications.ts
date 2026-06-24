import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { getVenueById } from '@/data/venues';
import { ItineraryStop } from '@/types/itinerary';

const SUPPORTED = Platform.OS !== 'web';

if (SUPPORTED) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

export async function requestNotificationPermissions() {
  if (!SUPPORTED) return false;
  const { status } = await Notifications.requestPermissionsAsync();
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  return status === 'granted';
}

let scheduledIds: string[] = [];

export async function cancelScheduledStopNotifications() {
  if (!SUPPORTED) return;
  await Promise.all(scheduledIds.map((id) => Notifications.cancelScheduledNotificationAsync(id)));
  scheduledIds = [];
}

export async function scheduleStopNotifications(itinerary: ItineraryStop[]) {
  if (!SUPPORTED) return;
  await cancelScheduledStopNotifications();
  const now = Date.now();

  for (let i = 0; i < itinerary.length; i++) {
    const stop = itinerary[i];
    const venue = getVenueById(stop.venueId);
    const next = itinerary[i + 1];
    const nextVenue = next ? getVenueById(next.venueId) : null;
    if (!venue) continue;

    const departureMs = new Date(stop.departure).getTime();
    const lastOrdersMs = departureMs - 10 * 60000;

    if (lastOrdersMs > now) {
      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Last orders! 🍺',
          body: `Sup up at ${venue.name}! ${nextVenue ? `Next stop ${nextVenue.name} in 10 mins.` : 'Final stop of the night.'}`,
        },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: new Date(lastOrdersMs) },
      });
      scheduledIds.push(id);
    }

    if (departureMs > now && nextVenue) {
      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Time to move!',
          body: `${nextVenue.name} is a ${stop.walkMinsToNext ?? '?'} min walk. Get your coats.`,
        },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: new Date(departureMs) },
      });
      scheduledIds.push(id);
    }
  }
}

import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_DEFAULT } from 'react-native-maps';

import GlassCard from '@/components/GlassCard';
import Screen from '@/components/Screen';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { getVenueById } from '@/data/venues';
import { useStore } from '@/store/useStore';

export default function MapScreen() {
  const itinerary = useStore((s) => s.itinerary);
  const currentStopIndex = useStore((s) => s.currentStopIndex);
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(
    null
  );

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;
      const loc = await Location.getCurrentPositionAsync({});
      setUserLocation({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
    })();
  }, []);

  const stops = itinerary
    .map((stop) => ({ stop, venue: getVenueById(stop.venueId) }))
    .filter((s) => s.venue);

  if (stops.length === 0) {
    return (
      <Screen style={styles.empty}>
        <Text style={styles.emptyText}>No route yet — finish onboarding to see your path.</Text>
      </Screen>
    );
  }

  const first = stops[0].venue!;
  const coords = stops.map((s) => ({ latitude: s.venue!.lat, longitude: s.venue!.lng }));

  return (
    <Screen>
      <MapView
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_DEFAULT}
        initialRegion={{
          latitude: first.lat,
          longitude: first.lng,
          latitudeDelta: 0.025,
          longitudeDelta: 0.025,
        }}
      >
        <Polyline coordinates={coords} strokeColor={Colors.forgeOrange} strokeWidth={4} />
        {stops.map((s, i) => (
          <Marker
            key={s.venue!.id}
            coordinate={{ latitude: s.venue!.lat, longitude: s.venue!.lng }}
            title={s.venue!.name}
            pinColor={i === currentStopIndex ? Colors.forgeOrange : Colors.steel}
          />
        ))}
        {userLocation && (
          <Marker coordinate={userLocation} title="You are here" pinColor={Colors.moltenAmber} />
        )}
      </MapView>

      <View style={styles.overlay}>
        <GlassCard style={styles.legend} intensity={60}>
          <Text style={styles.legendTitle}>The Path</Text>
          {stops.map((s, i) => (
            <View key={s.venue!.id} style={styles.legendRow}>
              <Text style={[styles.legendIndex, i === currentStopIndex && { color: Colors.forgeOrange }]}>
                {i + 1}
              </Text>
              <Text style={styles.legendName}>{s.venue!.name}</Text>
              {s.stop.walkMinsToNext != null && (
                <Text style={styles.legendWalk}>🚶 {s.stop.walkMinsToNext}m</Text>
              )}
            </View>
          ))}
        </GlassCard>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  empty: { alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
  emptyText: { ...Typography.body, color: Colors.steelLight, textAlign: 'center' },
  overlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: Spacing.lg },
  legend: { gap: Spacing.xs },
  legendTitle: { ...Typography.h3, marginBottom: Spacing.sm },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, paddingVertical: 4 },
  legendIndex: { color: Colors.steelLight, fontWeight: '800', width: 20 },
  legendName: { ...Typography.body, flex: 1 },
  legendWalk: { ...Typography.caption },
});

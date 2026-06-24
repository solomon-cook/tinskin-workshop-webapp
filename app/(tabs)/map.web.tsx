import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { StyleSheet, Text, View } from 'react-native';

import GlassCard from '@/components/GlassCard';
import Screen from '@/components/Screen';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { getVenueById } from '@/data/venues';
import { useStore } from '@/store/useStore';

export default function MapScreenWeb() {
  const itinerary = useStore((s) => s.itinerary);
  const currentStopIndex = useStore((s) => s.currentStopIndex);

  const stops = itinerary
    .map((stop) => ({ stop, venue: getVenueById(stop.venueId) }))
    .filter((s) => s.venue);

  return (
    <Screen style={styles.content}>
      <View style={styles.header}>
        <FontAwesome5 name="map-marked-alt" size={28} color={Colors.forgeOrange} />
        <Text style={styles.title}>The Path</Text>
        <Text style={styles.subtitle}>
          Live map view runs on iOS &amp; Android. Here&apos;s the route in order.
        </Text>
      </View>

      <View style={{ paddingHorizontal: Spacing.lg, gap: Spacing.sm }}>
        {stops.map((s, i) => (
          <GlassCard key={s.venue!.id} style={styles.row}>
            <Text style={[styles.index, i === currentStopIndex && { color: Colors.forgeOrange }]}>
              {i + 1}
            </Text>
            <Text style={styles.name}>{s.venue!.name}</Text>
            {s.stop.walkMinsToNext != null && (
              <Text style={styles.walk}>🚶 {s.stop.walkMinsToNext}m</Text>
            )}
          </GlassCard>
        ))}
        {stops.length === 0 && (
          <Text style={styles.subtitle}>No route yet — finish onboarding to see your path.</Text>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 70 },
  header: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg, gap: Spacing.sm },
  title: { ...Typography.h1, fontSize: 28 },
  subtitle: { ...Typography.body, color: Colors.steelLight },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  index: { color: Colors.steelLight, fontWeight: '800', width: 20 },
  name: { ...Typography.body, flex: 1, fontWeight: '700' },
  walk: { ...Typography.caption },
});

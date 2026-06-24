import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import ForgeButton from '@/components/ForgeButton';
import GlassCard from '@/components/GlassCard';
import Screen from '@/components/Screen';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { getVenueById } from '@/data/venues';
import { useStore } from '@/store/useStore';

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

export default function ItineraryScreen() {
  const itinerary = useStore((s) => s.itinerary);
  const currentStopIndex = useStore((s) => s.currentStopIndex);
  const advanceToNextStop = useStore((s) => s.advanceToNextStop);
  const delayCurrentStop = useStore((s) => s.delayCurrentStop);
  const endNight = useStore((s) => s.endNight);

  const isLast = currentStopIndex >= itinerary.length - 1;
  const currentStop = itinerary[currentStopIndex];

  const onEndNight = () => {
    endNight();
    router.push('/summary');
  };

  return (
    <Screen style={styles.content}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>THE PATH</Text>
        <Text style={styles.title}>Tonight's route</Text>
      </View>

      <FlatList
        data={itinerary}
        keyExtractor={(s) => s.venueId}
        contentContainerStyle={{ paddingHorizontal: Spacing.lg, paddingBottom: 160 }}
        renderItem={({ item, index }) => {
          const venue = getVenueById(item.venueId);
          const isCurrent = index === currentStopIndex;
          const isPast = index < currentStopIndex || item.visited;
          return (
            <Pressable onPress={() => venue && router.push(`/venue/${venue.id}`)}>
              <GlassCard
                style={[
                  styles.stopCard,
                  isCurrent && styles.stopCardActive,
                  isPast && styles.stopCardPast,
                ]}
              >
                <View style={styles.stopRow}>
                  <View style={[styles.stopDot, isCurrent && styles.stopDotActive]}>
                    <Text style={styles.stopIndex}>{index + 1}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.stopName}>{venue?.name}</Text>
                    <Text style={styles.stopTime}>
                      {formatTime(item.arrival)} – {formatTime(item.departure)}
                    </Text>
                  </View>
                  {isPast && <FontAwesome5 name="check-circle" size={18} color={Colors.success} />}
                </View>
                {item.walkMinsToNext != null && (
                  <Text style={styles.walkNote}>🚶 {item.walkMinsToNext} min walk to next stop</Text>
                )}
              </GlassCard>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <Text style={styles.empty}>No itinerary yet — complete onboarding first.</Text>
        }
      />

      {currentStop && (
        <View style={styles.footer}>
          <View style={styles.footerRow}>
            <ForgeButton
              title="Delay 15 min"
              variant="ghost"
              onPress={() => delayCurrentStop(15)}
              style={{ flex: 1 }}
              disabled={currentStop.delaysUsed >= 2}
            />
            <ForgeButton
              title={isLast ? 'End the night' : 'Move on'}
              onPress={isLast ? onEndNight : advanceToNextStop}
              style={{ flex: 1 }}
            />
          </View>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 70 },
  header: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  eyebrow: { ...Typography.label, marginBottom: Spacing.xs },
  title: { ...Typography.h1, fontSize: 28 },
  stopCard: { marginBottom: Spacing.md },
  stopCardActive: { borderColor: Colors.forgeOrange, borderWidth: 1.5 },
  stopCardPast: { opacity: 0.55 },
  stopRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  stopDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopDotActive: { backgroundColor: Colors.forgeOrange },
  stopIndex: { color: Colors.white, fontWeight: '800' },
  stopName: { ...Typography.h3 },
  stopTime: { ...Typography.caption, marginTop: 2 },
  walkNote: { ...Typography.caption, marginTop: Spacing.sm },
  empty: { ...Typography.body, color: Colors.steelLight, textAlign: 'center', marginTop: Spacing.xl },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: Spacing.lg },
  footerRow: { flexDirection: 'row', gap: Spacing.sm },
});

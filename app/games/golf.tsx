import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import GlassCard from '@/components/GlassCard';
import Screen from '@/components/Screen';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { getVenueById } from '@/data/venues';
import { useStore } from '@/store/useStore';

const PAR = 4;

export default function GolfScreen() {
  const members = useStore((s) => s.members);
  const itinerary = useStore((s) => s.itinerary);
  const golfScores = useStore((s) => s.golfScores);
  const setGolfScore = useStore((s) => s.setGolfScore);
  const currentStopIndex = useStore((s) => s.currentStopIndex);

  const currentVenueId = itinerary[currentStopIndex]?.venueId;
  const currentVenue = currentVenueId ? getVenueById(currentVenueId) : undefined;

  const totals = members
    .map((m) => {
      const scores = golfScores[m.id] ?? {};
      const total = itinerary.reduce((sum, stop) => sum + (scores[stop.venueId] ?? PAR), 0);
      return { member: m, total };
    })
    .sort((a, b) => a.total - b.total);

  const adjustScore = (memberId: string, delta: number) => {
    if (!currentVenueId) return;
    const current = golfScores[memberId]?.[currentVenueId] ?? PAR;
    setGolfScore(memberId, currentVenueId, Math.max(1, current + delta));
  };

  return (
    <Screen style={styles.content}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <FontAwesome5 name="arrow-left" size={16} color={Colors.white} />
        </Pressable>
        <Text style={styles.title}>Pub Golf</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl }}>
        <GlassCard style={styles.holeCard}>
          <Text style={styles.holeLabel}>HOLE {currentStopIndex + 1} · PAR {PAR}</Text>
          <Text style={styles.holeName}>{currentVenue?.name ?? 'No active venue'}</Text>
        </GlassCard>

        <Text style={styles.sectionTitle}>Sips this hole</Text>
        {members.map((m) => {
          const sips = currentVenueId ? golfScores[m.id]?.[currentVenueId] ?? PAR : PAR;
          const diff = sips - PAR;
          return (
            <GlassCard key={m.id} style={styles.memberRow}>
              <Text style={styles.memberName}>{m.name}</Text>
              <View style={styles.counter}>
                <Pressable onPress={() => adjustScore(m.id, -1)} style={styles.counterBtn}>
                  <FontAwesome5 name="minus" size={12} color={Colors.white} />
                </Pressable>
                <Text style={styles.counterValue}>{sips}</Text>
                <Pressable onPress={() => adjustScore(m.id, 1)} style={styles.counterBtn}>
                  <FontAwesome5 name="plus" size={12} color={Colors.white} />
                </Pressable>
              </View>
              <Text style={[styles.diff, { color: diff <= 0 ? Colors.success : Colors.danger }]}>
                {diff === 0 ? 'E' : diff > 0 ? `+${diff}` : diff}
              </Text>
            </GlassCard>
          );
        })}

        <Text style={styles.sectionTitle}>Leaderboard</Text>
        {totals.map((t, i) => (
          <View key={t.member.id} style={styles.leaderRow}>
            <Text style={styles.leaderRank}>{i + 1}</Text>
            <Text style={styles.leaderName}>{t.member.name}</Text>
            <Text style={styles.leaderTotal}>{t.total}</Text>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 60 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { ...Typography.h2 },
  holeCard: { marginBottom: Spacing.lg },
  holeLabel: { ...Typography.label, marginBottom: 4 },
  holeName: { ...Typography.h2 },
  sectionTitle: { ...Typography.h3, marginBottom: Spacing.sm, marginTop: Spacing.sm },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  memberName: { ...Typography.body, flex: 1, fontWeight: '700' },
  counter: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  counterBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterValue: { color: Colors.white, fontWeight: '800', width: 24, textAlign: 'center' },
  diff: { fontWeight: '800', width: 32, textAlign: 'right' },
  leaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.glassBorder,
  },
  leaderRank: { color: Colors.moltenAmber, fontWeight: '800', width: 20 },
  leaderName: { ...Typography.body, flex: 1 },
  leaderTotal: { color: Colors.white, fontWeight: '800' },
});

import { useEffect, useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import DrunkAvatar from '@/components/DrunkAvatar';
import GlassCard from '@/components/GlassCard';
import Screen from '@/components/Screen';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { getVenueById } from '@/data/venues';
import { useArrivalWatcher } from '@/hooks/useArrivalWatcher';
import { useStore } from '@/store/useStore';
import { drunkEmoji, drunkState, STATE_COLOR } from '@/utils/drunkLevels';
import { requestNotificationPermissions } from '@/utils/notifications';
import { pintsmanBadge } from '@/utils/pintsman';

function useCountdown(targetIso: string | undefined) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!targetIso) return null;
  const diffMs = new Date(targetIso).getTime() - now;
  const sign = diffMs < 0 ? -1 : 1;
  const abs = Math.abs(diffMs);
  const mins = Math.floor(abs / 60000);
  const secs = Math.floor((abs % 60000) / 1000);
  return { mins, secs, isPast: sign < 0 };
}

export default function HomeScreen() {
  const members = useStore((s) => s.members);
  const itinerary = useStore((s) => s.itinerary);
  const currentStopIndex = useStore((s) => s.currentStopIndex);
  const giveDrink = useStore((s) => s.giveDrink);

  useEffect(() => {
    requestNotificationPermissions();
  }, []);
  useArrivalWatcher();

  const currentStop = itinerary[currentStopIndex];
  const currentVenue = currentStop ? getVenueById(currentStop.venueId) : undefined;
  const countdown = useCountdown(currentStop?.departure);

  const [activeMember, setActiveMember] = useState<string | null>(null);
  const [bouncing, setBouncing] = useState<string | null>(null);

  const onGiveDrink = (id: string) => {
    giveDrink(id);
    setBouncing(id);
    setTimeout(() => setBouncing(null), 450);
    setActiveMember(null);
  };

  const selected = useMemo(() => members.find((m) => m.id === activeMember), [activeMember, members]);

  return (
    <Screen style={styles.content}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>RIGHT NOW</Text>
        <Text style={styles.venueName}>{currentVenue?.name ?? 'No venue yet'}</Text>
        {countdown && (
          <Text style={[styles.countdown, countdown.isPast && { color: Colors.danger }]}>
            {countdown.isPast ? 'Sup up! Overdue by ' : 'Sup up in '}
            {countdown.mins}m {countdown.secs.toString().padStart(2, '0')}s
          </Text>
        )}
      </View>

      <FlatList
        data={members}
        keyExtractor={(m) => m.id}
        numColumns={2}
        contentContainerStyle={{ paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl }}
        columnWrapperStyle={{ gap: Spacing.md }}
        ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
        renderItem={({ item }) => (
          <Pressable style={{ flex: 1 }} onPress={() => setActiveMember(item.id)}>
            <GlassCard style={styles.memberCard}>
              <DrunkAvatar
                drunkness={item.drunkness}
                photoUri={item.photoUri}
                bounce={bouncing === item.id}
              />
              <Text style={styles.memberName}>{item.name}</Text>
              <View style={styles.statusRow}>
                <View style={[styles.dot, { backgroundColor: STATE_COLOR[drunkState(item.drunkness)] }]} />
                <Text style={styles.statusText}>
                  {drunkState(item.drunkness)} {drunkEmoji(item.drunkness)}
                </Text>
              </View>
              <View style={styles.footerRow}>
                <Text style={styles.drinkBadge}>🍺 {item.drinkCount}</Text>
                <Text style={styles.badgeText}>{pintsmanBadge(item.pintsmanPoints)}</Text>
              </View>
            </GlassCard>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No one's set up yet — head back to onboarding.</Text>
        }
      />

      <Modal visible={!!selected} transparent animationType="fade" onRequestClose={() => setActiveMember(null)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setActiveMember(null)}>
          <GlassCard style={styles.modalCard} intensity={70}>
            <Text style={styles.modalName}>{selected?.name}</Text>
            <Pressable style={styles.modalBtn} onPress={() => selected && onGiveDrink(selected.id)}>
              <Text style={styles.modalBtnText}>Give Drink 🍺</Text>
            </Pressable>
            <Pressable
              style={[styles.modalBtn, styles.modalBtnGhost]}
              onPress={() => setActiveMember(null)}
            >
              <Text style={styles.modalBtnGhostText}>View Stats</Text>
            </Pressable>
            {selected && (
              <View style={{ marginTop: Spacing.md }}>
                <Text style={styles.statLine}>Drinks: {selected.drinkCount}</Text>
                <Text style={styles.statLine}>Drunkness: {selected.drunkness}/10</Text>
                <Text style={styles.statLine}>Pintsman points: {selected.pintsmanPoints}</Text>
              </View>
            )}
          </GlassCard>
        </Pressable>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 70 },
  header: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  eyebrow: { ...Typography.label, marginBottom: Spacing.xs },
  venueName: { ...Typography.h1, fontSize: 28, marginBottom: 4 },
  countdown: { ...Typography.body, color: Colors.moltenAmber, fontWeight: '700' },
  memberCard: { alignItems: 'center', paddingVertical: Spacing.md },
  memberName: { ...Typography.h3, marginTop: Spacing.xs },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  dot: { width: 7, height: 7, borderRadius: 4 },
  statusText: { ...Typography.caption },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: Spacing.sm },
  drinkBadge: { color: Colors.white, fontWeight: '700', fontSize: 13 },
  badgeText: { color: Colors.moltenAmber, fontWeight: '700', fontSize: 11 },
  empty: { ...Typography.body, color: Colors.steelLight, textAlign: 'center', marginTop: Spacing.xl },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  modalCard: { width: '100%' },
  modalName: { ...Typography.h2, marginBottom: Spacing.md, textAlign: 'center' },
  modalBtn: {
    backgroundColor: Colors.forgeOrange,
    borderRadius: Radii.pill,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  modalBtnText: { color: Colors.charcoalDeep, fontWeight: '800', fontSize: 16 },
  modalBtnGhost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: Colors.glassBorder },
  modalBtnGhostText: { color: Colors.white, fontWeight: '700' },
  statLine: { color: Colors.steelLight, fontSize: 13, marginBottom: 2, textAlign: 'center' },
});

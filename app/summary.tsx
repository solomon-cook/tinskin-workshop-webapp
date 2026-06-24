import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import * as Sharing from 'expo-sharing';
import { useRef, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { captureRef } from 'react-native-view-shot';

import DrunkAvatar from '@/components/DrunkAvatar';
import ForgeButton from '@/components/ForgeButton';
import GlassCard from '@/components/GlassCard';
import Screen from '@/components/Screen';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { getVenueById } from '@/data/venues';
import { useStore } from '@/store/useStore';
import { drunkEmoji, drunkState } from '@/utils/drunkLevels';
import { pintsmanBadge } from '@/utils/pintsman';

const PAR = 4;

export default function SummaryScreen() {
  const members = useStore((s) => s.members);
  const itinerary = useStore((s) => s.itinerary);
  const golfScores = useStore((s) => s.golfScores);
  const nightStartedAt = useStore((s) => s.nightStartedAt);
  const nightEndedAt = useStore((s) => s.nightEndedAt);
  const resetAll = useStore((s) => s.resetAll);

  const [groupPhoto, setGroupPhoto] = useState<string | null>(null);
  const captureViewRef = useRef<View>(null);

  const visitedStops = itinerary.filter((s) => s.visited);
  const totalDistanceM = itinerary.reduce((sum, s) => sum + (s.walkMinsToNext ?? 0) * 80, 0);
  const totalDistanceKm = (totalDistanceM / 1000).toFixed(1);

  const startedMs = nightStartedAt ? new Date(nightStartedAt).getTime() : null;
  const endedMs = nightEndedAt ? new Date(nightEndedAt).getTime() : Date.now();
  const totalMins = startedMs ? Math.round((endedMs - startedMs) / 60000) : 0;
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;

  const golfTotals = members
    .map((m) => {
      const scores = golfScores[m.id] ?? {};
      const total = itinerary.reduce((sum, stop) => sum + (scores[stop.venueId] ?? PAR), 0);
      return { member: m, total };
    })
    .sort((a, b) => a.total - b.total);
  const golfWinner = golfTotals[0];

  const pintsmanRanked = [...members].sort((a, b) => b.pintsmanPoints - a.pintsmanPoints);

  const onTakeGroupPhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return;
    const result = await ImagePicker.launchCameraAsync({ quality: 0.7, allowsEditing: true });
    if (!result.canceled && result.assets[0]) {
      setGroupPhoto(result.assets[0].uri);
    }
  };

  const onShare = async () => {
    if (!captureViewRef.current) return;
    const uri = await captureRef(captureViewRef, { format: 'png', quality: 0.9 });
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri);
    }
  };

  const onNewNight = () => {
    resetAll();
    router.replace('/');
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <View ref={captureViewRef} collapsable={false} style={styles.captureWrap}>
          <Text style={styles.eyebrow}>NIGHT COMPLETE</Text>
          <Text style={styles.title}>That's the path{'\n'}forged. 🔥</Text>

          <GlassCard style={styles.statsCard}>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Venues visited</Text>
              <Text style={styles.statValue}>{visitedStops.length} / {itinerary.length}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Distance walked</Text>
              <Text style={styles.statValue}>{totalDistanceKm} km</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Time on the town</Text>
              <Text style={styles.statValue}>{hours}h {mins}m</Text>
            </View>
            {golfWinner && (
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>Pub golf winner</Text>
                <Text style={styles.statValue}>{golfWinner.member.name} ({golfWinner.total})</Text>
              </View>
            )}
          </GlassCard>

          <Text style={styles.sectionTitle}>Hall of Shame</Text>
          <View style={styles.shameGrid}>
            {members.map((m) => (
              <View key={m.id} style={styles.shameItem}>
                <DrunkAvatar drunkness={m.drunkness} photoUri={m.photoUri} />
                <Text style={styles.shameName}>{m.name}</Text>
                <Text style={styles.shameState}>
                  {drunkState(m.drunkness)} {drunkEmoji(m.drunkness)}
                </Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Pintsman Proficiency</Text>
          {pintsmanRanked.map((m, i) => (
            <View key={m.id} style={styles.rankRow}>
              <Text style={styles.rankIndex}>{i + 1}</Text>
              <Text style={styles.rankName}>{m.name}</Text>
              <Text style={styles.rankBadge}>{pintsmanBadge(m.pintsmanPoints)}</Text>
              <Text style={styles.rankPoints}>{m.pintsmanPoints} pts</Text>
            </View>
          ))}

          {groupPhoto && <Image source={{ uri: groupPhoto }} style={styles.groupPhoto} />}
        </View>

        <Pressable style={styles.photoBtn} onPress={onTakeGroupPhoto}>
          <FontAwesome5 name="camera" size={16} color={Colors.white} />
          <Text style={styles.photoBtnText}>{groupPhoto ? 'Retake group photo' : 'Take group photo'}</Text>
        </Pressable>

        <ForgeButton title="Share summary card" onPress={onShare} style={{ marginBottom: Spacing.sm }} />
        <ForgeButton title="Start a new night" variant="ghost" onPress={onNewNight} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 70, paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  captureWrap: { paddingBottom: Spacing.lg },
  eyebrow: { ...Typography.label, marginBottom: Spacing.xs },
  title: { ...Typography.h1, marginBottom: Spacing.lg },
  statsCard: { gap: Spacing.sm, marginBottom: Spacing.lg },
  statRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statLabel: { ...Typography.caption },
  statValue: { color: Colors.white, fontWeight: '800' },
  sectionTitle: { ...Typography.h3, marginBottom: Spacing.sm, marginTop: Spacing.sm },
  shameGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md, marginBottom: Spacing.lg },
  shameItem: { alignItems: 'center', width: 100 },
  shameName: { ...Typography.body, fontWeight: '700', marginTop: 4 },
  shameState: { ...Typography.caption },
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.glassBorder,
  },
  rankIndex: { color: Colors.moltenAmber, fontWeight: '800', width: 20 },
  rankName: { ...Typography.body, flex: 1, fontWeight: '700' },
  rankBadge: { color: Colors.forgeOrange, fontWeight: '700', fontSize: 12 },
  rankPoints: { color: Colors.steelLight, fontSize: 12, width: 50, textAlign: 'right' },
  groupPhoto: { width: '100%', height: 220, borderRadius: Radii.lg, marginTop: Spacing.lg },
  photoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: 14,
    borderRadius: Radii.pill,
    backgroundColor: Colors.glass,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    marginBottom: Spacing.md,
  },
  photoBtnText: { color: Colors.white, fontWeight: '700' },
});

import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import ForgeButton from '@/components/ForgeButton';
import GlassCard from '@/components/GlassCard';
import Screen from '@/components/Screen';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { TRIVIA } from '@/data/trivia';
import { useStore } from '@/store/useStore';

function shuffled<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function TriviaScreen() {
  const members = useStore((s) => s.members);
  const giveDrink = useStore((s) => s.giveDrink);
  const [deck] = useState(() => shuffled(TRIVIA));
  const [qIndex, setQIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [buzzedId, setBuzzedId] = useState<string | null>(null);

  const question = deck[qIndex % deck.length];
  const buzzedMember = useMemo(() => members.find((m) => m.id === buzzedId), [buzzedId, members]);

  const onBuzz = (id: string) => {
    if (buzzedId) return;
    setBuzzedId(id);
    setRevealed(true);
  };

  const onNext = () => {
    setQIndex((i) => i + 1);
    setRevealed(false);
    setBuzzedId(null);
  };

  const onWrong = () => {
    if (buzzedId) giveDrink(buzzedId);
    onNext();
  };

  const onAssign = (targetId: string) => {
    giveDrink(targetId);
    onNext();
  };

  return (
    <Screen style={styles.content}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <FontAwesome5 name="arrow-left" size={16} color={Colors.white} />
        </Pressable>
        <Text style={styles.title}>Kelham Crawl Trivia</Text>
      </View>

      <GlassCard style={styles.questionCard} intensity={60}>
        <Text style={styles.qLabel}>QUESTION {(qIndex % deck.length) + 1}</Text>
        <Text style={styles.qText}>{question.q}</Text>
        {revealed && <Text style={styles.aText}>{question.a}</Text>}
      </GlassCard>

      {!buzzedId ? (
        <>
          <Text style={styles.sectionTitle}>Tap to buzz in</Text>
          <View style={styles.buzzGrid}>
            {members.map((m) => (
              <Pressable key={m.id} onPress={() => onBuzz(m.id)} style={styles.buzzChip}>
                <Text style={styles.buzzText}>{m.name}</Text>
              </Pressable>
            ))}
          </View>
        </>
      ) : (
        <View style={{ paddingHorizontal: Spacing.lg, gap: Spacing.sm }}>
          <Text style={styles.buzzedNote}>{buzzedMember?.name} buzzed in!</Text>
          <Text style={styles.sectionTitle}>Right — assign a drink to:</Text>
          <View style={styles.buzzGrid}>
            {members
              .filter((m) => m.id !== buzzedId)
              .map((m) => (
                <Pressable key={m.id} onPress={() => onAssign(m.id)} style={styles.buzzChip}>
                  <Text style={styles.buzzText}>{m.name}</Text>
                </Pressable>
              ))}
          </View>
          <ForgeButton title="Wrong — they drink" variant="ghost" onPress={onWrong} />
        </View>
      )}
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
  questionCard: { marginHorizontal: Spacing.lg, marginBottom: Spacing.lg, gap: Spacing.sm },
  qLabel: { ...Typography.label },
  qText: { ...Typography.h3, lineHeight: 24 },
  aText: { ...Typography.body, color: Colors.success, fontWeight: '700' },
  sectionTitle: { ...Typography.h3, paddingHorizontal: Spacing.lg, marginBottom: Spacing.sm },
  buzzGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  buzzChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    borderRadius: Radii.pill,
    backgroundColor: Colors.glass,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  buzzText: { color: Colors.white, fontWeight: '700' },
  buzzedNote: { ...Typography.h3, textAlign: 'center' },
});

import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import GlassCard from '@/components/GlassCard';
import OptionPicker from '@/components/OptionPicker';
import Screen from '@/components/Screen';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { getPairingFor } from '@/data/pairings';

const DRINK_OPTIONS = ['Pints', 'Shots', 'Cocktails', 'Wine', 'Soft drinks', 'Mixed'];

export default function PairingScreen() {
  const [drink, setDrink] = useState('Pints');
  const pairing = getPairingFor(drink);

  return (
    <Screen style={styles.content}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <FontAwesome5 name="arrow-left" size={16} color={Colors.white} />
        </Pressable>
        <Text style={styles.title}>Drink & Game Pairing</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl, gap: Spacing.lg }}>
        <OptionPicker label="What's the group drinking?" options={DRINK_OPTIONS} value={drink} onChange={setDrink} />

        <GlassCard style={styles.resultCard} intensity={60}>
          <Text style={styles.recommendLabel}>RECOMMENDED GAME</Text>
          <Text style={styles.gameName}>{pairing.game}</Text>
          <Text style={styles.rules}>{pairing.rules}</Text>
        </GlassCard>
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
  resultCard: { gap: Spacing.sm },
  recommendLabel: { ...Typography.label },
  gameName: { ...Typography.h1, fontSize: 26 },
  rules: { ...Typography.body, color: Colors.steelLight, lineHeight: 22 },
});

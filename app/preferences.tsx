import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

import ForgeButton from '@/components/ForgeButton';
import Screen from '@/components/Screen';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { useStore } from '@/store/useStore';
import { DEFAULT_PREFERENCES, NightPreferences } from '@/types/preferences';
import OptionPicker from '@/components/OptionPicker';

export default function PreferencesScreen() {
  const setPreferences = useStore((s) => s.setPreferences);
  const generateAndLockItinerary = useStore((s) => s.generateAndLockItinerary);
  const startNight = useStore((s) => s.startNight);

  const [prefs, setPrefs] = useState<NightPreferences>(DEFAULT_PREFERENCES);

  const update = <K extends keyof NightPreferences>(key: K, value: NightPreferences[K]) =>
    setPrefs((p) => ({ ...p, [key]: value }));

  const onFinish = () => {
    setPreferences(prefs);
    generateAndLockItinerary();
    startNight();
    router.replace('/(tabs)/home');
  };

  return (
    <Screen style={styles.content}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>STEP 3 OF 3</Text>
        <Text style={styles.title}>Read these out{'\n'}to the group</Text>
        <Text style={styles.subtitle}>Get the room's consensus on each one.</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 140, paddingHorizontal: Spacing.lg, gap: Spacing.lg }}>
        <OptionPicker
          label="Budget per person"
          options={['Low', 'Medium', 'High']}
          value={prefs.budget}
          onChange={(v) => update('budget', v as NightPreferences['budget'])}
        />
        <OptionPicker
          label="How many venues?"
          options={['2', '3', '4', '5+']}
          value={prefs.numVenues}
          onChange={(v) => update('numVenues', v as NightPreferences['numVenues'])}
        />
        <OptionPicker
          label="Timeframe for the night"
          options={['2hrs', '3hrs', '4hrs', 'All night']}
          value={prefs.timeframe}
          onChange={(v) => update('timeframe', v as NightPreferences['timeframe'])}
        />
        <OptionPicker
          label="Food?"
          options={['Yes', 'No', 'Maybe']}
          value={prefs.food}
          onChange={(v) => update('food', v as NightPreferences['food'])}
        />
        <OptionPicker
          label="Live music?"
          options={['Yes', 'No', "Doesn't matter"]}
          value={prefs.liveMusic}
          onChange={(v) => update('liveMusic', v as NightPreferences['liveMusic'])}
        />
        <OptionPicker
          label="Dancing?"
          options={['Yes', 'No', "Doesn't matter"]}
          value={prefs.dancing}
          onChange={(v) => update('dancing', v as NightPreferences['dancing'])}
        />
        <OptionPicker
          label="Drinking games?"
          options={['Yes', 'No', 'Maybe']}
          value={prefs.drinkingGames}
          onChange={(v) => update('drinkingGames', v as NightPreferences['drinkingGames'])}
        />
        <OptionPicker
          label="Vibe of the night"
          options={['Calm & chatty', 'Mixed', 'Full send']}
          value={prefs.vibe}
          onChange={(v) => update('vibe', v as NightPreferences['vibe'])}
        />
        <OptionPicker
          label="Max walk between venues"
          options={['5', '10', '15', 'Any']}
          value={prefs.maxWalk}
          onChange={(v) => update('maxWalk', v as NightPreferences['maxWalk'])}
        />
      </ScrollView>

      <View style={styles.footer}>
        <ForgeButton title="Forge the path 🔥" onPress={onFinish} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 70 },
  header: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  eyebrow: { ...Typography.label, marginBottom: Spacing.sm },
  title: { ...Typography.h1, marginBottom: Spacing.sm },
  subtitle: { ...Typography.body, color: Colors.steelLight },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
});

import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

import ForgeButton from '@/components/ForgeButton';
import GlassCard from '@/components/GlassCard';
import Screen from '@/components/Screen';
import { VENUES } from '@/data/venues';
import { useStore } from '@/store/useStore';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';

export default function StartScreen() {
  const setStartVenue = useStore((s) => s.setStartVenue);
  const [selected, setSelected] = useState<string | null>(null);

  const onContinue = () => {
    if (!selected) return;
    setStartVenue(selected);
    router.push('/group-setup');
  };

  return (
    <Screen style={styles.content}>
      <View style={styles.header}>
        <Text style={styles.brand}>
          THE SMELTERS{'\n'}
          <Text style={styles.brandAccent}>PATH</Text>
        </Text>
        <Text style={styles.title}>Where's the night{'\n'}starting?</Text>
        <Text style={styles.subtitle}>Pick the pub you're stood in right now, Sheffield.</Text>
      </View>

      <FlatList
        data={VENUES}
        keyExtractor={(v) => v.id}
        contentContainerStyle={{ paddingBottom: 140, paddingHorizontal: Spacing.lg }}
        renderItem={({ item }) => {
          const isSelected = selected === item.id;
          return (
            <Pressable onPress={() => setSelected(item.id)} style={{ marginBottom: Spacing.md }}>
              <GlassCard
                style={isSelected ? styles.cardSelected : undefined}
              >
                <View style={styles.row}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.venueName}>{item.name}</Text>
                    <Text style={styles.venueMeta}>
                      {item.priceTier} · {item.tags.slice(0, 2).join(' · ')}
                    </Text>
                  </View>
                  {isSelected && (
                    <FontAwesome5 name="check-circle" size={22} color={Colors.forgeOrange} />
                  )}
                </View>
              </GlassCard>
            </Pressable>
          );
        }}
      />

      <View style={styles.footer}>
        <ForgeButton title="Start the night" onPress={onContinue} disabled={!selected} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 70 },
  header: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  brand: {
    fontSize: 38,
    fontWeight: '900',
    color: Colors.white,
    lineHeight: 40,
    letterSpacing: 0.5,
    marginBottom: Spacing.md,
  },
  brandAccent: { color: Colors.forgeOrange },
  title: { ...Typography.h2, marginBottom: Spacing.sm },
  subtitle: { ...Typography.body, color: Colors.steelLight },
  row: { flexDirection: 'row', alignItems: 'center' },
  venueName: { ...Typography.h3, marginBottom: 4 },
  venueMeta: { ...Typography.caption },
  cardSelected: { borderColor: Colors.forgeOrange, borderWidth: 1.5 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
});

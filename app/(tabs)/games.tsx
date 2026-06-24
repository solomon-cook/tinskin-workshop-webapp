import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import GlassCard from '@/components/GlassCard';
import Screen from '@/components/Screen';
import { Colors, Spacing, Typography } from '@/constants/theme';

const GAMES = [
  {
    id: 'roulette',
    title: 'Drinks Roulette',
    desc: 'Spin the wheel. Face your forfeit.',
    icon: 'dharmachakra' as const,
    route: '/games/roulette' as const,
  },
  {
    id: 'golf',
    title: 'Pub Golf',
    desc: 'Each venue is a hole. Lowest sips wins.',
    icon: 'golf-ball' as const,
    route: '/games/golf' as const,
  },
  {
    id: 'pairing',
    title: 'Drink & Game Pairing',
    desc: "Tell us what you're drinking, we'll sort the game.",
    icon: 'cocktail' as const,
    route: '/games/pairing' as const,
  },
  {
    id: 'trivia',
    title: 'Kelham Crawl Trivia',
    desc: 'Sheffield knowledge. Buzz in or drink up.',
    icon: 'brain' as const,
    route: '/games/trivia' as const,
  },
];

export default function GamesHub() {
  return (
    <Screen style={styles.content}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>GAMES</Text>
        <Text style={styles.title}>Pick your poison</Text>
      </View>

      <View style={{ paddingHorizontal: Spacing.lg, gap: Spacing.md }}>
        {GAMES.map((g) => (
          <Pressable key={g.id} onPress={() => router.push(g.route)}>
            <GlassCard style={styles.gameCard}>
              <View style={styles.iconWrap}>
                <FontAwesome5 name={g.icon} size={22} color={Colors.forgeOrange} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.gameTitle}>{g.title}</Text>
                <Text style={styles.gameDesc}>{g.desc}</Text>
              </View>
              <FontAwesome5 name="chevron-right" size={16} color={Colors.steelLight} />
            </GlassCard>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 70 },
  header: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  eyebrow: { ...Typography.label, marginBottom: Spacing.xs },
  title: { ...Typography.h1, fontSize: 28 },
  gameCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gameTitle: { ...Typography.h3 },
  gameDesc: { ...Typography.caption, marginTop: 2 },
});

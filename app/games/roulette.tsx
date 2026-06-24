import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Canvas, Group, Path, Skia } from '@shopify/react-native-skia';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import GlassCard from '@/components/GlassCard';
import Screen from '@/components/Screen';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { FORFEITS, type ForfeitOption } from '@/data/forfeits';

const SEGMENTS = FORFEITS.length;
const SEGMENT_ANGLE = 360 / SEGMENTS;
const SEGMENT_COLORS = [Colors.forgeOrange, Colors.moltenAmber, Colors.steel, Colors.charcoalDeep];

export default function RouletteScreen() {
  const { width } = useWindowDimensions();
  const wheelSize = Math.min(Math.max(width - Spacing.xl * 2, 180), 320);
  const rotation = useSharedValue(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<ForfeitOption | null>(null);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const onSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    const extraSpins = 5 + Math.floor(Math.random() * 3);
    const landingSegment = Math.floor(Math.random() * SEGMENTS);
    const finalAngle =
      rotation.value -
      (rotation.value % 360) +
      extraSpins * 360 +
      (360 - landingSegment * SEGMENT_ANGLE - SEGMENT_ANGLE / 2);

    rotation.value = withTiming(
      finalAngle,
      { duration: 3200, easing: Easing.out(Easing.cubic) },
      () => {}
    );

    setTimeout(() => {
      setSpinning(false);
      setResult(FORFEITS[landingSegment]);
    }, 3250);
  };

  const wheelPath = (index: number) => {
    const path = Skia.Path.Make();
    const r = wheelSize / 2;
    const start = (index * SEGMENT_ANGLE - 90) * (Math.PI / 180);
    path.moveTo(r, r);
    path.lineTo(r + r * Math.cos(start), r + r * Math.sin(start));
    path.arcToOval(
      { x: 0, y: 0, width: wheelSize, height: wheelSize },
      index * SEGMENT_ANGLE - 90,
      SEGMENT_ANGLE,
      false
    );
    path.lineTo(r, r);
    path.close();
    return path;
  };

  return (
    <Screen>
      <View style={styles.page}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          contentInsetAdjustmentBehavior="automatic"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Pressable onPress={() => router.back()} style={styles.backBtn}>
              <FontAwesome5 name="arrow-left" size={16} color={Colors.white} />
            </Pressable>
            <Text style={styles.title}>Drinks Roulette</Text>
          </View>

          <View style={styles.wheelWrap}>
            <Animated.View style={[{ width: wheelSize, height: wheelSize }, animatedStyle]}>
              <Canvas style={{ width: wheelSize, height: wheelSize }}>
                <Group>
                  {FORFEITS.map((_, i) => (
                    <Path key={i} path={wheelPath(i)} color={SEGMENT_COLORS[i % SEGMENT_COLORS.length]} />
                  ))}
                </Group>
              </Canvas>
            </Animated.View>
            <View style={styles.pointer}>
              <FontAwesome5 name="caret-down" size={32} color={Colors.white} />
            </View>
          </View>

          <View style={styles.labelsWrap}>
            {FORFEITS.map((forfeit) => (
              <Text key={forfeit.title} style={styles.labelChip}>
                {forfeit.title}
              </Text>
            ))}
          </View>

          {result && (
            <GlassCard style={styles.resultCard} intensity={70}>
              <Text selectable style={styles.resultLabel}>
                Result
              </Text>
              <Text selectable style={styles.resultText}>
                {result.title}
              </Text>
              <Text selectable style={styles.resultDescription}>
                {result.description}
              </Text>
            </GlassCard>
          )}

          <View style={styles.optionsList}>
            <Text style={styles.sectionTitle}>What each option means</Text>
            {FORFEITS.map((forfeit, index) => (
              <View key={forfeit.title} style={styles.optionRow}>
                <View
                  style={[
                    styles.optionMarker,
                    { backgroundColor: SEGMENT_COLORS[index % SEGMENT_COLORS.length] },
                  ]}
                />
                <View style={styles.optionCopy}>
                  <Text selectable style={styles.optionTitle}>
                    {forfeit.title}
                  </Text>
                  <Text selectable style={styles.optionDescription}>
                    {forfeit.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Pressable onPress={onSpin} disabled={spinning} style={[styles.spinBtn, spinning && { opacity: 0.5 }]}>
            <Text style={styles.spinBtnText}>
              {spinning ? 'Spinning...' : result ? 'Spin again' : 'Spin the wheel'}
            </Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, width: '100%' },
  scroll: { flex: 1, width: '100%' },
  content: { paddingTop: 60, paddingBottom: Spacing.lg, alignItems: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    width: '100%',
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
  wheelWrap: { alignItems: 'center', justifyContent: 'center', marginVertical: Spacing.lg },
  pointer: { position: 'absolute', top: -18 },
  labelsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  labelChip: {
    color: Colors.steelLight,
    fontSize: 11,
    backgroundColor: Colors.glass,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  resultCard: { marginHorizontal: Spacing.lg, marginBottom: Spacing.lg, alignSelf: 'stretch' },
  resultLabel: { ...Typography.label, textAlign: 'center', marginBottom: Spacing.xs },
  resultText: { ...Typography.h2, textAlign: 'center', marginBottom: Spacing.xs },
  resultDescription: { ...Typography.body, textAlign: 'center', color: Colors.steelLight },
  optionsList: {
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  sectionTitle: { ...Typography.h3, marginBottom: Spacing.xs },
  optionRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    padding: Spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    backgroundColor: Colors.glass,
  },
  optionMarker: {
    width: 10,
    borderRadius: 5,
    alignSelf: 'stretch',
  },
  optionCopy: { flex: 1, gap: Spacing.xs },
  optionTitle: { ...Typography.body, fontWeight: '800' },
  optionDescription: { ...Typography.caption, lineHeight: 18 },
  footer: {
    width: '100%',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.glassBorder,
    backgroundColor: 'rgba(16,16,18,0.96)',
  },
  spinBtn: {
    backgroundColor: Colors.forgeOrange,
    paddingHorizontal: Spacing.xl,
    paddingVertical: 16,
    borderRadius: 999,
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    alignItems: 'center',
  },
  spinBtnText: { color: Colors.charcoalDeep, fontWeight: '800', fontSize: 16 },
});

import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Canvas, Group, Path, Skia } from '@shopify/react-native-skia';
import { router } from 'expo-router';
import { useState } from 'react';
import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import GlassCard from '@/components/GlassCard';
import Screen from '@/components/Screen';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { FORFEITS } from '@/data/forfeits';

const SIZE = Math.min(Dimensions.get('window').width - 64, 320);
const SEGMENTS = FORFEITS.length;
const SEGMENT_ANGLE = 360 / SEGMENTS;
const SEGMENT_COLORS = [Colors.forgeOrange, Colors.moltenAmber, Colors.steel, Colors.charcoalDeep];

export default function RouletteScreen() {
  const rotation = useSharedValue(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);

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
    const r = SIZE / 2;
    const start = (index * SEGMENT_ANGLE - 90) * (Math.PI / 180);
    const end = ((index + 1) * SEGMENT_ANGLE - 90) * (Math.PI / 180);
    path.moveTo(r, r);
    path.lineTo(r + r * Math.cos(start), r + r * Math.sin(start));
    path.arcToOval({ x: 0, y: 0, width: SIZE, height: SIZE }, (index * SEGMENT_ANGLE - 90), SEGMENT_ANGLE, false);
    path.lineTo(r, r);
    path.close();
    return path;
  };

  return (
    <Screen style={styles.content}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <FontAwesome5 name="arrow-left" size={16} color={Colors.white} />
        </Pressable>
        <Text style={styles.title}>Drinks Roulette</Text>
      </View>

      <View style={styles.wheelWrap}>
        <Animated.View style={[{ width: SIZE, height: SIZE }, animatedStyle]}>
          <Canvas style={{ width: SIZE, height: SIZE }}>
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
        {FORFEITS.map((f) => (
          <Text key={f} style={styles.labelChip}>
            {f}
          </Text>
        ))}
      </View>

      {result && (
        <GlassCard style={styles.resultCard} intensity={70}>
          <Text style={styles.resultText}>{result} 🎯</Text>
        </GlassCard>
      )}

      <Pressable onPress={onSpin} disabled={spinning} style={[styles.spinBtn, spinning && { opacity: 0.5 }]}>
        <Text style={styles.spinBtnText}>{spinning ? 'Spinning...' : 'Spin the wheel'}</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 60, alignItems: 'center' },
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
  resultText: { ...Typography.h2, textAlign: 'center' },
  spinBtn: {
    backgroundColor: Colors.forgeOrange,
    paddingHorizontal: Spacing.xl,
    paddingVertical: 16,
    borderRadius: 999,
    marginBottom: Spacing.xl,
  },
  spinBtnText: { color: Colors.charcoalDeep, fontWeight: '800', fontSize: 16 },
});

import { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';

import { Colors } from '@/constants/theme';
import { drunkEmoji } from '@/utils/drunkLevels';

const SIZE = 110;

type Props = {
  drunkness: number;
  photoUri?: string;
  bounce?: boolean;
};

export default function DrunkAvatar({ drunkness, photoUri, bounce }: Props) {
  const bounceVal = useSharedValue(0);
  const sway = useSharedValue(0);

  useEffect(() => {
    if (bounce) {
      bounceVal.value = withSequence(
        withTiming(1, { duration: 150, easing: Easing.out(Easing.quad) }),
        withTiming(0, { duration: 250, easing: Easing.in(Easing.quad) })
      );
    }
  }, [bounce]);

  useEffect(() => {
    const amplitude = 4 + drunkness * 2.2;
    const duration = Math.max(500, 1400 - drunkness * 90);
    sway.value = withRepeat(
      withSequence(
        withTiming(amplitude, { duration, easing: Easing.inOut(Easing.sin) }),
        withTiming(-amplitude, { duration, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
  }, [drunkness]);

  const leanBase = useDerivedValue(() => (drunkness >= 9 ? 14 : drunkness >= 7 ? 8 : 0));

  const wrapStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${sway.value + leanBase.value}deg` },
      { translateY: -bounceVal.value * 10 },
      { scale: 1 + bounceVal.value * 0.08 },
    ],
  }));

  return (
    <View style={{ width: SIZE, height: SIZE + 26, alignItems: 'center' }}>
      <Animated.View style={[styles.body, wrapStyle]}>
        <View style={styles.arms}>
          <View style={styles.arm} />
          <View style={styles.armSpacer} />
          <View style={styles.arm} />
        </View>
        <View style={styles.torso} />
        <View style={styles.legs}>
          <View style={styles.leg} />
          <View style={styles.leg} />
        </View>
        <View style={styles.head}>
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={styles.headImg} />
          ) : (
            <Text style={styles.headEmoji}>{drunkEmoji(drunkness)}</Text>
          )}
        </View>
      </Animated.View>

      {drunkness >= 9 && <Text style={styles.decoration}>{drunkness === 10 ? '💤' : '✨'}</Text>}
      {drunkness >= 7 && drunkness < 9 && <Text style={styles.decorationSmall}>🥴</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  body: { width: SIZE, height: SIZE, alignItems: 'center', position: 'relative' },
  arms: {
    position: 'absolute',
    top: 14,
    width: SIZE,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  arm: { width: 12, height: 30, borderRadius: 6, backgroundColor: Colors.steel },
  armSpacer: { width: 48 },
  torso: {
    position: 'absolute',
    top: 10,
    width: 48,
    height: 44,
    borderRadius: 16,
    backgroundColor: Colors.charcoalDeep,
    borderWidth: 2,
    borderColor: Colors.forgeOrange,
  },
  legs: {
    position: 'absolute',
    top: 48,
    flexDirection: 'row',
    gap: 6,
  },
  leg: { width: 14, height: 22, borderRadius: 6, backgroundColor: Colors.steel },
  head: {
    position: 'absolute',
    top: -18,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.moltenAmber,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  headImg: { width: 52, height: 52, borderRadius: 26 },
  headEmoji: { fontSize: 26 },
  decoration: { position: 'absolute', top: -10, right: 4, fontSize: 18 },
  decorationSmall: { position: 'absolute', top: -6, right: 8, fontSize: 14 },
});

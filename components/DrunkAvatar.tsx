import {
  Canvas,
  Circle,
  Group,
  Image as SkiaImage,
  Path,
  RoundedRect,
  Skia,
  useImage,
} from '@shopify/react-native-skia';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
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

const SIZE = 110;

type Props = {
  drunkness: number;
  photoUri?: string;
  bounce?: boolean;
};

export default function DrunkAvatar({ drunkness, photoUri, bounce }: Props) {
  const image = useImage(photoUri ?? null);
  const level = useSharedValue(drunkness);
  const bounceVal = useSharedValue(0);
  const sway = useSharedValue(0);

  useEffect(() => {
    level.value = withTiming(drunkness, { duration: 500 });
  }, [drunkness]);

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

  const grinWidth = 8 + Math.min(drunkness, 6) * 2.2;
  const eyeOpen = drunkness >= 9 ? 0.3 : drunkness >= 7 ? 0.55 : drunkness >= 5 ? 0.7 : 1;
  const cx = SIZE / 2;
  const headCy = 34;
  const headR = 26;

  const mouthPath = Skia.Path.Make();
  mouthPath.moveTo(cx - grinWidth / 2, headCy + 12);
  mouthPath.quadTo(cx, headCy + 12 + grinWidth * 0.5, cx + grinWidth / 2, headCy + 12);

  return (
    <View style={{ width: SIZE, height: SIZE + 26, alignItems: 'center' }}>
      <Animated.View style={wrapStyle}>
        <Canvas style={{ width: SIZE, height: SIZE }}>
          {/* legs */}
          <RoundedRect x={cx - 20} y={86} width={14} height={22} r={6} color={Colors.steel} />
          <RoundedRect x={cx + 6} y={86} width={14} height={22} r={6} color={Colors.steel} />
          {/* torso */}
          <RoundedRect x={cx - 24} y={48} width={48} height={44} r={16} color={Colors.charcoalDeep} />
          <RoundedRect
            x={cx - 24}
            y={48}
            width={48}
            height={44}
            r={16}
            color={Colors.forgeOrange}
            style="stroke"
            strokeWidth={2}
          />
          {/* arms */}
          <RoundedRect x={cx - 36} y={52} width={12} height={30} r={6} color={Colors.steel} />
          <RoundedRect x={cx + 24} y={52} width={12} height={30} r={6} color={Colors.steel} />
          {/* head */}
          <Group>
            <Circle cx={cx} cy={headCy} r={headR} color={Colors.moltenAmber} />
            {image ? (
              <Group
                clip={{ x: cx - headR + 3, y: headCy - headR + 3, width: (headR - 3) * 2, height: (headR - 3) * 2, rx: headR }}
              >
                <SkiaImage
                  image={image}
                  x={cx - headR + 3}
                  y={headCy - headR + 3}
                  width={(headR - 3) * 2}
                  height={(headR - 3) * 2}
                  fit="cover"
                />
              </Group>
            ) : (
              <Group>
                <Circle cx={cx - 9} cy={headCy - 4} r={3.2 * eyeOpen} color={Colors.charcoalDeep} />
                <Circle cx={cx + 9} cy={headCy - 4} r={3.2 * eyeOpen} color={Colors.charcoalDeep} />
                <Path path={mouthPath} color={Colors.charcoalDeep} style="stroke" strokeWidth={2.5} />
              </Group>
            )}
          </Group>
        </Canvas>
      </Animated.View>

      {drunkness >= 9 && <Text style={styles.decoration}>{drunkness === 10 ? '💤' : '✨'}</Text>}
      {drunkness >= 7 && drunkness < 9 && <Text style={styles.decorationSmall}>🥴</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  decoration: { position: 'absolute', top: -10, right: 4, fontSize: 18 },
  decorationSmall: { position: 'absolute', top: -6, right: 8, fontSize: 14 },
});

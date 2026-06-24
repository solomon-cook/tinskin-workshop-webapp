import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { Colors, Radii } from '@/constants/theme';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'ghost';
  disabled?: boolean;
  style?: ViewStyle;
};

export default function ForgeButton({ title, onPress, variant = 'primary', disabled, style }: Props) {
  if (variant === 'ghost') {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={[styles.ghost, disabled && styles.disabled, style]}
      >
        <Text style={styles.ghostText}>{title}</Text>
      </Pressable>
    );
  }
  return (
    <Pressable onPress={onPress} disabled={disabled} style={[styles.wrap, style, disabled && styles.disabled]}>
      <LinearGradient
        colors={[Colors.forgeOrange, Colors.moltenAmber]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <Text style={styles.text}>{title}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { borderRadius: Radii.pill, overflow: 'hidden' },
  gradient: { paddingVertical: 16, alignItems: 'center', justifyContent: 'center' },
  text: { color: Colors.charcoalDeep, fontWeight: '800', fontSize: 16 },
  ghost: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.pill,
    borderWidth: 1.5,
    borderColor: Colors.glassBorder,
  },
  ghostText: { color: Colors.white, fontWeight: '700', fontSize: 16 },
  disabled: { opacity: 0.4 },
});

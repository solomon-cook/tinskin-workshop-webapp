import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Colors } from '@/constants/theme';

export default function Screen({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[Colors.charcoalDeep, Colors.charcoal, '#241712']}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.content, style]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.charcoal },
  content: { flex: 1 },
});

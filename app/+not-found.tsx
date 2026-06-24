import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import Screen from '@/components/Screen';
import { Colors, Spacing, Typography } from '@/constants/theme';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!', headerShown: false }} />
      <Screen style={styles.container}>
        <Text style={styles.title}>This screen doesn't exist.</Text>
        <Link href="/" style={styles.link}>
          <Text style={styles.linkText}>Go to home screen!</Text>
        </Link>
      </Screen>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  title: { ...Typography.h3, textAlign: 'center' },
  link: { marginTop: Spacing.md, paddingVertical: Spacing.md },
  linkText: { color: Colors.forgeOrange, fontWeight: '700', fontSize: 15 },
});

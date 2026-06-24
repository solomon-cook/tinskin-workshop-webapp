import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

export {
  ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
  initialRouteName: 'index',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#1A1A1A' } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="group-setup" />
        <Stack.Screen name="preferences" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="venue/[id]" options={{ presentation: 'card' }} />
        <Stack.Screen name="games/roulette" options={{ presentation: 'card' }} />
        <Stack.Screen name="games/golf" options={{ presentation: 'card' }} />
        <Stack.Screen name="games/pairing" options={{ presentation: 'card' }} />
        <Stack.Screen name="games/trivia" options={{ presentation: 'card' }} />
        <Stack.Screen name="summary" options={{ presentation: 'card' }} />
      </Stack>
    </GestureHandlerRootView>
  );
}

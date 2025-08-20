import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import "nativewind";
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import "../styles.css";

import { useColorScheme } from '@/hooks/useColorScheme';
import FeedList from '@/components/FeedList';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <FeedList />
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

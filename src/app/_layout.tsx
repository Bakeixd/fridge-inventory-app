import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppDataProvider } from '@/hooks/use-app-data';
import { AppErrorBoundary } from '@/components/error-boundary';

export default function RootLayout() {
  return <AppErrorBoundary><SafeAreaProvider><AppDataProvider><StatusBar style="dark" /><Stack screenOptions={{ headerShown: false }} /></AppDataProvider></SafeAreaProvider></AppErrorBoundary>;
}

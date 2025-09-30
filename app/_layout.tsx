import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useState, useEffect } from 'react';

import { useColorScheme } from '@/hooks/use-color-scheme';
import SplashScreen from '@/components/SplashScreen';
import LoginScreen from '@/components/LoginScreen';
import HomeScreen from '@/components/HomeScreen';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [isLoading, setIsLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [showHome, setShowHome] = useState(false);

  useEffect(() => {
    // Simuleer app loading tijd
    const timer = setTimeout(() => {
      setIsLoading(false);
      setShowLogin(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <SplashScreen onFinish={() => setIsLoading(false)} />;
  }

  if (showLogin) {
    return (
      <LoginScreen 
        onAppleLogin={() => {
          // TODO: Implementeer Apple login
          console.log('Apple login');
        }}
        onGoogleLogin={() => {
          // TODO: Implementeer Google login
          console.log('Google login');
        }}
        onPhoneLogin={() => {
          // Ga naar home pagina
          setShowLogin(false);
          setShowHome(true);
        }}
      />
    );
  }

  if (showHome) {
    return <HomeScreen />;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

import { Redirect, Stack } from 'expo-router';
import { useEffect, useRef } from 'react';

import { useAuth } from '@/auth/useAuth';
import { useEnergyStore } from '@/state/useEnergyStore';

export default function AppLayout() {
  const { status, user } = useAuth();
  const seed = useEnergyStore((s) => s.seed);
  const seeded = useRef(false);

  // Seed optimistic energy once from the authenticated user.
  useEffect(() => {
    if (user && !seeded.current) {
      seed(user.energy);
      seeded.current = true;
    }
  }, [user, seed]);

  if (status === 'unauthenticated') return <Redirect href="/login" />;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="matching" options={{ gestureEnabled: false }} />
      <Stack.Screen name="chat" />
    </Stack>
  );
}

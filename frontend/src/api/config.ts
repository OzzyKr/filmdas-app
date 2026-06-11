import { Platform } from 'react-native';

const DEFAULT_PORT = 3000;

// Simulators/emulators reach the dev host differently:
// - iOS simulator + web: localhost
// - Android emulator: 10.0.2.2 maps to the host loopback
// A physical device on Expo Go needs the host LAN IP via EXPO_PUBLIC_API_URL.
function defaultBaseUrl(): string {
  if (Platform.OS === 'android') return `http://10.0.2.2:${DEFAULT_PORT}`;
  return `http://localhost:${DEFAULT_PORT}`;
}

export const API_BASE_URL = (
  process.env.EXPO_PUBLIC_API_URL ?? defaultBaseUrl()
).replace(/\/$/, '');

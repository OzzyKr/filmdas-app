import * as SecureStore from 'expo-secure-store';

// Session token persisted in the Keychain (iOS) / Keystore (Android).
const KEY = 'filmdas.session.token';

export const tokenStore = {
  async get(): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(KEY);
    } catch {
      return null;
    }
  },

  async set(token: string): Promise<void> {
    await SecureStore.setItemAsync(KEY, token);
  },

  async clear(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(KEY);
    } catch {
      // Already absent — nothing to do.
    }
  },
};

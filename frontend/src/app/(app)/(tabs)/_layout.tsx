import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Curtain } from '@/components/Curtain';
import { BottomNav } from '@/components/chrome/BottomNav';
import { TopBar } from '@/components/chrome/TopBar';
import { colors } from '@/theme/tokens';

// Home + Watching share the curtain backdrop, the TopBar, and the custom
// text-label BottomNav. Profile / Matching / Chat live outside this group
// and render no chrome.
export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Curtain />
      <View style={{ paddingTop: insets.top }}>
        <TopBar />
      </View>
      <Tabs
        tabBar={(props) => <BottomNav {...props} />}
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: 'transparent' },
        }}
      >
        <Tabs.Screen name="home" />
        <Tabs.Screen name="watching" />
      </Tabs>
    </View>
  );
}

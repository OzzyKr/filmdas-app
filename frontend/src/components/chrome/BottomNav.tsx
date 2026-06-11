import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

const LABELS: Record<string, string> = {
  home: 'Home',
  watching: 'What people are watching',
};

// The prototype's NavBar: two left-aligned text labels (not a native tab bar),
// active one gets a curtain-red underline.
export function BottomNav({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + 12 }]}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const label = LABELS[route.name] ?? route.name;
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            onPress={onPress}
            style={[
              styles.item,
              route.name === 'home' ? styles.fixed : styles.flexible,
              { borderBottomColor: focused ? colors.red : 'transparent' },
            ]}
          >
            <Text
              style={[
                styles.label,
                {
                  color: focused ? colors.redGlow : colors.mute,
                  fontFamily: focused ? fonts.semibold : fonts.regular,
                },
              ]}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    gap: 6,
    paddingTop: 12,
    paddingHorizontal: 18,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  item: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderBottomWidth: 2,
  },
  fixed: { flexGrow: 0 },
  flexible: { flex: 1 },
  label: {
    fontSize: 14,
    letterSpacing: 0.2,
  },
});

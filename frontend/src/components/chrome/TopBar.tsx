import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Bolt } from '@/components/Bolt';
import { useEnergyStore } from '@/state/useEnergyStore';
import { colors, radii } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

// The user's own avatar hue (warm red-orange) — from frontend/design-prototype/app.jsx.
const PROFILE_HUE = 14;

export function TopBar() {
  const router = useRouter();
  const energy = useEnergyStore((s) => s.energy);
  const max = useEnergyStore((s) => s.max);

  return (
    <View style={styles.bar}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Profile"
        onPress={() => router.push('/profile')}
      >
        <Avatar name="You" hue={PROFILE_HUE} size={40} ring />
      </Pressable>
      <View style={styles.energy}>
        <Bolt size={13} color={colors.redGlow} />
        <Text style={styles.count}>{energy}</Text>
        <Text style={styles.max}>/ {max}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 14,
    paddingBottom: 8,
    paddingHorizontal: 18,
  },
  energy: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 6,
    paddingLeft: 10,
    paddingRight: 12,
    borderWidth: 1,
    borderColor: colors.red,
    borderRadius: radii.card,
  },
  count: {
    fontFamily: fonts.semibold,
    fontSize: 20,
    color: colors.redGlow,
    fontVariant: ['tabular-nums'],
  },
  max: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.redGlow,
    opacity: 0.55,
  },
});

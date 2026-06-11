import { useId, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';

import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';
import { oklchToHex } from '@/utils/oklch';

type Props = {
  name?: string;
  hue?: number;
  size?: number;
  ring?: boolean;
};

// Generated gradient avatar — hue drives the jewel tone, initial drawn on top.
// Ported from frontend/design-prototype/screens.jsx (radial oklch gradient).
export function Avatar({ name, hue = 10, size = 36, ring = false }: Props) {
  const initial = (name || '?').slice(0, 1).toUpperCase();
  // react-native-svg resolves gradient ids globally, so a shared literal id
  // makes every Avatar reuse one gradient. useId() keeps each instance unique;
  // strip colons (invalid in SVG ids on web / react-native-web).
  const gradientId = `avatar-${useId().replace(/:/g, '')}`;
  const { light, dark } = useMemo(
    () => ({
      light: oklchToHex(0.55, 0.16, hue),
      dark: oklchToHex(0.32, 0.13, hue),
    }),
    [hue],
  );

  const circle = (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={gradientId} cx="35%" cy="30%" r="90%">
            <Stop offset="0" stopColor={light} />
            <Stop offset="1" stopColor={dark} />
          </RadialGradient>
        </Defs>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={size / 2}
          fill={`url(#${gradientId})`}
        />
      </Svg>
      <View style={[StyleSheet.absoluteFill, styles.center]}>
        <Text
          style={{
            color: colors.ink,
            fontFamily: fonts.semibold,
            fontSize: Math.round(size * 0.42),
            letterSpacing: 0.5,
          }}
        >
          {initial}
        </Text>
      </View>
    </View>
  );

  if (!ring) return circle;
  return <View style={styles.ring}>{circle}</View>;
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  ring: {
    padding: 2,
    borderWidth: 1,
    borderColor: colors.red,
    borderRadius: 9999,
    backgroundColor: colors.bg,
  },
});

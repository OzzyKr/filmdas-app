import { useId, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import type { Movie } from '@/services/types';
import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';
import { posterHue } from '@/utils/hash';
import { oklchToHex } from '@/utils/oklch';

const W = 108;
const H = 162;

type Props = {
  movie: Movie;
  onRemove?: () => void;
};

// Stylised stand-in poster — a hue-from-title gradient until real artwork
// (TMDB) is wired. Ported from frontend/design-prototype/screens.jsx.
export function Poster({ movie, onRemove }: Props) {
  // Unique per instance — react-native-svg gradient ids are global, so a shared
  // literal id would make every poster in the fan render the same hue.
  const gradientId = `poster-${useId().replace(/:/g, '')}`;
  const stops = useMemo(() => {
    const hue = posterHue(movie.title);
    return {
      a: oklchToHex(0.32, 0.09, hue),
      b: oklchToHex(0.18, 0.06, hue),
      c: oklchToHex(0.12, 0.04, hue),
    };
  }, [movie.title]);

  const titleSize =
    movie.title.length > 18 ? 14 : movie.title.length > 12 ? 17 : 20;
  const surname = movie.director.split(' ').slice(-1)[0] ?? '';

  return (
    <View style={styles.card}>
      <Svg style={StyleSheet.absoluteFill} width={W} height={H}>
        <Defs>
          <LinearGradient id={gradientId} x1="0" y1="0" x2="0.4" y2="1">
            <Stop offset="0" stopColor={stops.a} />
            <Stop offset="0.6" stopColor={stops.b} />
            <Stop offset="1" stopColor={stops.c} />
          </LinearGradient>
        </Defs>
        <Rect width={W} height={H} fill={`url(#${gradientId})`} />
      </Svg>

      <Text style={styles.director} numberOfLines={1}>
        {surname}
      </Text>
      <Text style={[styles.title, { fontSize: titleSize }]}>{movie.title}</Text>
      <Text style={styles.year}>{movie.year}</Text>

      {onRemove ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Remove ${movie.title}`}
          onPress={onRemove}
          hitSlop={8}
          style={styles.remove}
        >
          <Text style={styles.removeMark}>×</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: W,
    height: H,
    paddingVertical: 12,
    paddingHorizontal: 11,
    justifyContent: 'space-between',
    borderWidth: 0.5,
    borderColor: colors.faint,
  },
  director: {
    fontFamily: fonts.regular,
    fontSize: 10,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: colors.ink,
    opacity: 0.55,
  },
  title: {
    fontFamily: fonts.bold,
    lineHeight: 21,
    letterSpacing: -0.2,
    color: colors.ink,
  },
  year: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.ink,
    opacity: 0.6,
    fontVariant: ['tabular-nums'],
  },
  remove: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeMark: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 16,
    color: colors.redGlow,
  },
});

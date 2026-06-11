import { StyleSheet, Text, View } from 'react-native';

import type { Movie } from '@/services/types';
import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

import { GhostPoster } from './GhostPoster';
import { Poster } from './Poster';

const POSTER_HALF_WIDTH = 54;

type Props = {
  chips: Movie[];
  onRemove: (id: string) => void;
};

// Empty = three dashed ghosts; 1-2 = inline tilt; 3+ = fanned deck stacked
// from a shared bottom-centre pivot. Ported from PosterRow in
// frontend/design-prototype/screens.jsx.
export function PosterDeck({ chips, onRemove }: Props) {
  if (chips.length === 0) {
    const tilts = [-6, 3, -2];
    return (
      <View style={[styles.row, styles.ghostRow]}>
        {[1, 2, 3].map((n, i) => (
          <View
            key={n}
            style={{
              transform: [{ rotate: `${tilts[i]}deg` }],
              transformOrigin: 'bottom center',
            }}
          >
            <GhostPoster label={n} />
          </View>
        ))}
      </View>
    );
  }

  if (chips.length <= 2) {
    const tilts = chips.length === 1 ? [0] : [-5, 5];
    return (
      <View style={[styles.row, styles.inlineRow]}>
        {chips.map((m, i) => (
          <View
            key={m.id}
            style={{
              transform: [{ rotate: `${tilts[i]}deg` }],
              transformOrigin: 'bottom center',
            }}
          >
            <Poster movie={m} onRemove={() => onRemove(m.id)} />
          </View>
        ))}
      </View>
    );
  }

  // 3+ — fan the most recent 5; older overflow shows as a "+N" badge.
  const visible = chips.slice(-5);
  const hidden = chips.length - visible.length;
  const n = visible.length;
  const maxAngle = Math.min(10 + n * 3, 24);

  return (
    <View style={styles.fan}>
      {visible.map((m, i) => {
        const t = n === 1 ? 0 : (i / (n - 1) - 0.5) * 2;
        const angle = t * maxAngle;
        const lift = (1 - Math.abs(t)) * 6;
        return (
          <View
            key={m.id}
            style={{
              position: 'absolute',
              left: '50%',
              bottom: 0,
              zIndex: i + 1,
              transform: [
                { translateX: -POSTER_HALF_WIDTH },
                { translateY: -lift },
                { rotate: `${angle}deg` },
              ],
              transformOrigin: '50% 110%',
            }}
          >
            <Poster movie={m} onRemove={() => onRemove(m.id)} />
          </View>
        );
      })}
      {hidden > 0 ? (
        <View style={styles.overflow}>
          <Text style={styles.overflowText}>+{hidden}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 190,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingBottom: 6,
  },
  ghostRow: { gap: 8 },
  inlineRow: { gap: 18 },
  fan: {
    height: 190,
    paddingBottom: 6,
  },
  overflow: {
    position: 'absolute',
    right: 10,
    top: 8,
    zIndex: 99,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: colors.red,
    backgroundColor: colors.bg,
  },
  overflowText: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.redGlow,
  },
});

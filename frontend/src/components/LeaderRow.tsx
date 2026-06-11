import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { LeaderboardEntry } from '@/services/types';
import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

import { AvatarCluster } from './AvatarCluster';

type Props = {
  entry: LeaderboardEntry;
  rank: number;
  added: boolean;
  onAdd: () => void;
};

// One ranked row of the "What people are watching" leaderboard.
export function LeaderRow({ entry, rank, added, onAdd }: Props) {
  const top3 = rank <= 3;
  return (
    <View style={styles.row}>
      <Text
        style={[styles.rank, { color: top3 ? colors.redGlow : colors.mute }]}
      >
        {String(rank).padStart(2, '0')}
      </Text>

      <View style={styles.middle}>
        <Text style={styles.title} numberOfLines={1}>
          {entry.movie.title}
        </Text>
        <View style={styles.meta}>
          <AvatarCluster people={entry.people} />
          <Text style={styles.count}>{entry.onlineCount} online</Text>
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          added
            ? `${entry.movie.title} already added`
            : `Add ${entry.movie.title}`
        }
        disabled={added}
        onPress={onAdd}
        style={[styles.add, { borderColor: added ? colors.line : colors.red }]}
      >
        <Text
          style={[
            styles.addMark,
            { color: added ? colors.mute : colors.redGlow },
          ]}
        >
          {added ? '✓' : '+'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  rank: {
    width: 28,
    fontFamily: fonts.semibold,
    fontSize: 20,
    letterSpacing: -1,
    fontVariant: ['tabular-nums'],
  },
  middle: { flex: 1, minWidth: 0 },
  title: {
    fontFamily: fonts.medium,
    fontSize: 17,
    color: colors.ink,
    marginBottom: 6,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  count: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.mute,
  },
  add: {
    width: 36,
    height: 36,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addMark: {
    fontFamily: fonts.regular,
    fontSize: 22,
    lineHeight: 26,
  },
});

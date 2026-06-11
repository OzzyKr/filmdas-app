import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { LeaderRow } from '@/components/LeaderRow';
import { movieService } from '@/services';
import type { LeaderboardEntry } from '@/services/types';
import { useChipsStore } from '@/state/useChipsStore';
import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

export function WatchingScreen() {
  const router = useRouter();
  const chips = useChipsStore((s) => s.chips);
  const add = useChipsStore((s) => s.add);

  const { data: leaderboard = [] } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: () => movieService.leaderboard(),
  });

  const totalOnline = leaderboard.reduce((sum, e) => sum + e.onlineCount, 0);

  // Matches the prototype: adding from the leaderboard jumps back to Home.
  const onAdd = (entry: LeaderboardEntry) => {
    add(entry.movie);
    router.navigate('/home');
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>What people are{'\n'}watching</Text>
        <Text style={styles.subtitle}>
          {totalOnline} strangers online · live
        </Text>
      </View>

      {leaderboard.map((entry, i) => (
        <LeaderRow
          key={entry.movie.id}
          entry={entry}
          rank={i + 1}
          added={chips.some((c) => c.id === entry.movie.id)}
          onAdd={() => onAdd(entry)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 8,
    paddingBottom: 20,
  },
  header: {
    paddingTop: 10,
    paddingBottom: 18,
    paddingHorizontal: 24,
  },
  title: {
    fontFamily: fonts.medium,
    fontSize: 26,
    lineHeight: 30,
    letterSpacing: -0.2,
    color: colors.ink,
  },
  subtitle: {
    marginTop: 8,
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.mute,
  },
});

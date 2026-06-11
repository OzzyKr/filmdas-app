import { StyleSheet, View } from 'react-native';

import type { Person } from '@/services/types';

import { Avatar } from './Avatar';

// Overlapping pile of avatars — leaderboard rows in frontend/design-prototype/screens.jsx.
export function AvatarCluster({
  people,
  size = 20,
  max = 4,
}: {
  people: Person[];
  size?: number;
  max?: number;
}) {
  return (
    <View style={styles.row}>
      {people.slice(0, max).map((person, i) => (
        <View key={person.id} style={{ marginLeft: i === 0 ? 0 : -8 }}>
          <Avatar name={person.name} hue={person.hue} size={size} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
});

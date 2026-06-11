import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

// Dashed empty-slot placeholder shown on the Home screen before any movies
// are added. Ported from frontend/design-prototype/screens.jsx.
export function GhostPoster({ label }: { label: number | string }) {
  return (
    <View style={styles.ghost}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ghost: {
    width: 108,
    height: 162,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: fonts.regular,
    fontSize: 32,
    color: colors.ghost,
  },
});

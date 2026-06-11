import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

// Uppercase-label section wrapper — Profile screen in frontend/design-prototype.
export function Section({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.root}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { marginTop: 10 },
  label: {
    paddingTop: 10,
    paddingBottom: 8,
    paddingHorizontal: 24,
    fontFamily: fonts.regular,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.mute,
  },
});

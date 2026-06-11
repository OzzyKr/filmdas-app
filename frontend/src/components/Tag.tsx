import { StyleSheet, Text, View } from 'react-native';

import { colors, radii } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

// Bordered taste chip — Profile "Taste" section in frontend/design-prototype/screens.jsx.
export function Tag({ label }: { label: string }) {
  return (
    <View style={styles.tag}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.red,
    borderRadius: radii.none,
  },
  text: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.ink,
  },
});

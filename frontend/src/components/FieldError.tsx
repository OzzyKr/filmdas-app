import { StyleSheet, Text } from 'react-native';

import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

// Inline validation message rendered under an auth field.
export function FieldError({ message }: { message?: string | null }) {
  if (!message) return null;
  return <Text style={styles.text}>{message}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.redGlow,
    marginTop: 6,
  },
});

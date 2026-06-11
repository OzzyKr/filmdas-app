import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

// Bordered, non-field error message for auth forms.
export function Banner({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <View style={styles.box}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderColor: colors.red,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  text: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.redGlow,
  },
});

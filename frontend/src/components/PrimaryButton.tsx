import type { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type ViewStyle,
} from 'react-native';

import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

type Props = {
  label?: string;
  children?: ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
};

// The big sharp-cornered action button (DISCUSS! / auth submit).
// Active = solid curtain-red; disabled = transparent with a faint outline.
export function PrimaryButton({
  label,
  children,
  onPress,
  disabled = false,
  loading = false,
  style,
}: Props) {
  const inactive = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={inactive}
      onPress={onPress}
      style={[styles.base, inactive ? styles.inactive : styles.active, style]}
    >
      {loading ? (
        <ActivityIndicator color={colors.mute} />
      ) : (
        (children ?? (
          <Text
            style={[styles.label, inactive && styles.labelInactive]}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {label}
          </Text>
        ))
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: '100%',
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: { backgroundColor: colors.red },
  inactive: { borderWidth: 1, borderColor: colors.line },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 24,
    letterSpacing: 2,
    color: colors.white,
  },
  labelInactive: { color: colors.mute },
});

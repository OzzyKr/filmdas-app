import { forwardRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';

import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

type Props = TextInputProps & {
  label?: string;
};

// Underline-style input — the focus state turns the rule curtain-red,
// matching the Home search field in frontend/design-prototype/screens.jsx.
export const TextField = forwardRef<TextInput, Props>(function TextField(
  { label, style, onFocus, onBlur, ...rest },
  ref,
) {
  const [focused, setFocused] = useState(false);
  return (
    <View>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View
        style={[
          styles.underline,
          { borderBottomColor: focused ? colors.red : colors.line },
        ]}
      >
        <TextInput
          ref={ref}
          placeholderTextColor={colors.mute}
          selectionColor={colors.redGlow}
          style={[styles.input, style]}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  label: {
    fontFamily: fonts.regular,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.mute,
    marginBottom: 8,
  },
  underline: {
    borderBottomWidth: 1,
    paddingVertical: 8,
  },
  input: {
    fontFamily: fonts.regular,
    fontSize: 18,
    color: colors.ink,
    paddingVertical: 4,
  },
});

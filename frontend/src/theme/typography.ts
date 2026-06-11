import type { TextStyle } from 'react-native';

import { colors } from './tokens';

// Work Sans family — these strings match the names exported by
// @expo-google-fonts/work-sans once loaded by ThemeProvider.
export const fonts = {
  regular: 'WorkSans_400Regular',
  medium: 'WorkSans_500Medium',
  semibold: 'WorkSans_600SemiBold',
  bold: 'WorkSans_700Bold',
} as const;

// Named text presets distilled from frontend/design-prototype/screens.jsx.
// RN lineHeight is absolute px (the prototype's CSS multipliers are resolved here).
export const textStyles = {
  // "What did you watch lately?" / "What people are watching"
  h1: {
    fontFamily: fonts.medium,
    fontSize: 26,
    lineHeight: 30,
    letterSpacing: -0.2,
    color: colors.ink,
  },
  // Profile name
  display: {
    fontFamily: fonts.medium,
    fontSize: 30,
    color: colors.ink,
  },
  // DISCUSS! button
  action: {
    fontFamily: fonts.semibold,
    fontSize: 24,
    letterSpacing: 2,
    color: colors.white,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.ink,
  },
  bodyMedium: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.ink,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.ink,
  },
  bodyMute: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.mute,
  },
  caption: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.mute,
  },
  // uppercase section / page eyebrow
  eyebrow: {
    fontFamily: fonts.regular,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.mute,
  },
} satisfies Record<string, TextStyle>;

export type TypePreset = keyof typeof textStyles;

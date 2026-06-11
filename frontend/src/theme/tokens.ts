// Design tokens — typed port of the CSS custom properties in
// frontend/design-prototype/app.jsx. Accent is locked to the "Curtain" tint.

export const colors = {
  bg: '#0a0606',
  bg2: '#130a0c',
  shellTop: '#0d0708',
  ink: '#f4eee8',
  mute: 'rgba(244,238,232,0.55)',
  line: 'rgba(244,238,232,0.10)',
  faint: 'rgba(244,238,232,0.08)',
  ghost: 'rgba(244,238,232,0.18)',
  red: '#C8102E',
  redDeep: '#5a0a17',
  redGlow: '#ff3a4c',
  white: '#ffffff',
} as const;

// The prototype is deliberately sharp-cornered (cinema aesthetic).
export const radii = {
  none: 0,
  sharp: 2,
  card: 4,
  round: 9999,
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
} as const;

export type Colors = typeof colors;

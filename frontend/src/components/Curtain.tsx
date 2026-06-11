import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, {
  Defs,
  Line,
  LinearGradient,
  Pattern,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

import { colors } from '@/theme/tokens';

// Cinematic backdrop ported from .phone-shell + .curtain in
// frontend/design-prototype/app.jsx: a top-down base gradient, a radial red glow
// at the top, and a faint vertical pinstripe texture.
export function Curtain() {
  // Unique ids per instance — two Curtains can be mounted at once during a
  // route transition, and react-native-svg resolves these ids globally.
  const uid = useId().replace(/:/g, '');
  const baseId = `curtain-base-${uid}`;
  const glowId = `curtain-glow-${uid}`;
  const stripesId = `curtain-stripes-${uid}`;
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id={baseId} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.shellTop} />
            <Stop offset="0.6" stopColor={colors.bg} />
            <Stop offset="1" stopColor={colors.bg} />
          </LinearGradient>
          <RadialGradient id={glowId} cx="50%" cy="0%" rx="60%" ry="40%">
            <Stop offset="0" stopColor={colors.redDeep} stopOpacity={1} />
            <Stop offset="0.55" stopColor={colors.redDeep} stopOpacity={0} />
          </RadialGradient>
          <Pattern
            id={stripesId}
            width={14}
            height={14}
            patternUnits="userSpaceOnUse"
          >
            <Line
              x1={0}
              y1={0}
              x2={0}
              y2={14}
              stroke={colors.white}
              strokeOpacity={0.012}
              strokeWidth={1}
            />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${baseId})`} />
        <Rect width="100%" height="100%" fill={`url(#${glowId})`} />
        <Rect
          width="100%"
          height="100%"
          fill={`url(#${stripesId})`}
          opacity={0.6}
        />
      </Svg>
    </View>
  );
}

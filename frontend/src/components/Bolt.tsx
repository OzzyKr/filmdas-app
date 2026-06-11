import Svg, { Path } from 'react-native-svg';

import { colors } from '@/theme/tokens';

// Energy lightning glyph — ported verbatim from frontend/design-prototype/screens.jsx.
export function Bolt({
  size = 11,
  color = colors.redGlow,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size * 1.4} viewBox="0 0 10 14" fill="none">
      <Path d="M6 0L0 8h3.5L3 14l6.5-8H6L6 0z" fill={color} />
    </Svg>
  );
}

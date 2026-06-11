import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/theme/tokens';

import { Curtain } from './Curtain';

type Props = {
  children: ReactNode;
  // Safe-area padding is applied by default; screens that manage their own
  // edges (e.g. Chat's keyboard composer) can opt out.
  top?: boolean;
  bottom?: boolean;
  style?: ViewStyle;
};

export function ScreenContainer({
  children,
  top = true,
  bottom = true,
  style,
}: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <Curtain />
      <View
        style={[
          styles.content,
          {
            paddingTop: top ? insets.top : 0,
            paddingBottom: bottom ? insets.bottom : 0,
          },
          style,
        ]}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { flex: 1 },
});

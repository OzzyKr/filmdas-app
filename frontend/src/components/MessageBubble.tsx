import { StyleSheet, Text, View } from 'react-native';

import type { ChatMessage } from '@/services/types';
import { colors, radii } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

// Chat bubble — own messages are red and right-aligned, the partner's are
// faint grey and left-aligned. Ported from frontend/design-prototype/screens.jsx.
export function MessageBubble({ message }: { message: ChatMessage }) {
  const mine = message.who === 'me';
  return (
    <View style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
      <Text style={[styles.text, { color: mine ? colors.white : colors.ink }]}>
        {message.text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '78%',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: radii.sharp,
  },
  mine: {
    alignSelf: 'flex-end',
    backgroundColor: colors.red,
  },
  theirs: {
    alignSelf: 'flex-start',
    backgroundColor: colors.faint,
  },
  text: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 22,
  },
});

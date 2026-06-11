import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { MessageBubble } from '@/components/MessageBubble';
import { ScreenContainer } from '@/components/ScreenContainer';
import { chatService } from '@/services';
import type {
  ChatConnection,
  ChatMessage,
  MatchPartner,
} from '@/services/types';
import { useChipsStore } from '@/state/useChipsStore';
import { useMatchStore } from '@/state/useMatchStore';
import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

export function ChatScreen() {
  const partner = useMatchStore((s) => s.partner);
  const router = useRouter();

  useEffect(() => {
    if (!partner) router.replace('/home');
  }, [partner, router]);

  if (!partner) return <ScreenContainer>{null}</ScreenContainer>;
  return <ChatView partner={partner} />;
}

function ChatView({ partner }: { partner: MatchPartner }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const clearChips = useChipsStore((s) => s.clear);
  const setPartner = useMatchStore((s) => s.setPartner);

  const connRef = useRef<ChatConnection | null>(null);
  const scrollRef = useRef<ScrollView>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const conn = chatService.open(partner);
    connRef.current = conn;
    conn.history().then(setMessages);
    const unsubscribe = conn.onMessage((m) =>
      setMessages((prev) => [...prev, m]),
    );
    // Leaving Chat always returns Home — reset the match flow (covers both
    // the back button and the iOS swipe-back gesture).
    return () => {
      unsubscribe();
      conn.close();
      connRef.current = null;
      clearChips();
      setPartner(null);
    };
  }, [partner, clearChips, setPartner]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { id: `me-${Date.now()}`, who: 'me', text },
    ]);
    setDraft('');
    connRef.current?.send(text);
  };

  const canSend = draft.trim().length > 0;

  return (
    <ScreenContainer bottom={false}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            hitSlop={8}
            onPress={() => router.replace('/home')}
          >
            <Text style={styles.back}>‹</Text>
          </Pressable>
          <Avatar name={partner.name} hue={partner.hue} size={38} />
          <View style={styles.headerText}>
            <Text style={styles.name}>
              {partner.name}
              <Text style={styles.city}> · {partner.city}</Text>
            </Text>
            <View style={styles.statusRow}>
              <View style={styles.dot} />
              <Text style={styles.status}>both watched {partner.movie}</Text>
            </View>
          </View>
        </View>

        <ScrollView
          ref={scrollRef}
          style={styles.flex}
          contentContainerStyle={styles.messages}
          onContentSizeChange={() =>
            scrollRef.current?.scrollToEnd({ animated: true })
          }
        >
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}
        </ScrollView>

        <View style={[styles.composer, { paddingBottom: insets.bottom + 12 }]}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={send}
            placeholder="type a message…"
            placeholderTextColor={colors.mute}
            selectionColor={colors.redGlow}
            style={styles.input}
            returnKeyType="send"
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Send"
            disabled={!canSend}
            onPress={send}
            style={[
              styles.send,
              canSend ? styles.sendActive : styles.sendInactive,
            ]}
          >
            <Text
              style={[
                styles.sendLabel,
                { color: canSend ? colors.white : colors.mute },
              ]}
            >
              SEND
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 12,
    paddingBottom: 14,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  back: {
    fontFamily: fonts.regular,
    fontSize: 30,
    color: colors.mute,
    paddingRight: 4,
    marginTop: -4,
  },
  headerText: { flex: 1, minWidth: 0 },
  name: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: colors.ink,
  },
  city: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.mute,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.redGlow,
  },
  status: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.redGlow,
  },
  messages: {
    padding: 18,
    gap: 10,
  },
  composer: {
    flexDirection: 'row',
    gap: 10,
    paddingTop: 12,
    paddingHorizontal: 18,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.line,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.ink,
  },
  send: {
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendActive: { backgroundColor: colors.red },
  sendInactive: { borderWidth: 1, borderColor: colors.line },
  sendLabel: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    letterSpacing: 1,
  },
});

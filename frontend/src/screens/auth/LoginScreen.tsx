import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  type TextInput,
  View,
} from 'react-native';

import { Banner } from '@/components/Banner';
import { FieldError } from '@/components/FieldError';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScreenContainer } from '@/components/ScreenContainer';
import { TextField } from '@/components/TextField';
import { mapAuthError } from '@/auth/authErrors';
import { useAuth } from '@/auth/useAuth';
import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

export function LoginScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ email?: string }>();
  const { login } = useAuth();
  const passwordRef = useRef<TextInput>(null);

  const [email, setEmail] = useState(
    typeof params.email === 'string' ? params.email : '',
  );
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});

  const canSubmit = email.trim().length > 0 && password.length > 0;

  const onSubmit = async () => {
    if (!canSubmit || submitting) return;
    setBanner(null);
    setFields({});
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      router.replace('/home');
    } catch (err) {
      const result = mapAuthError(err);
      setBanner(result.banner);
      setFields(result.fields);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.wordmark}>filmdas</Text>
            <Text style={styles.tagline}>find someone who saw it too</Text>
          </View>

          <View style={styles.form}>
            <Banner message={banner} />

            <View>
              <TextField
                label="Email"
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                textContentType="emailAddress"
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
              />
              <FieldError message={fields.email} />
            </View>

            <View>
              <TextField
                ref={passwordRef}
                label="Password"
                value={password}
                onChangeText={setPassword}
                placeholder="your password"
                secureTextEntry
                autoCapitalize="none"
                textContentType="password"
                returnKeyType="go"
                onSubmitEditing={onSubmit}
              />
              <FieldError message={fields.password} />
            </View>
          </View>

          <PrimaryButton
            label="LOG IN"
            onPress={onSubmit}
            disabled={!canSubmit}
            loading={submitting}
          />

          <Pressable
            style={styles.switch}
            onPress={() => router.replace('/signup')}
          >
            {/* one nested Text — sibling Texts in a row get clipped on Android */}
            <Text style={styles.switchMute}>
              new here? <Text style={styles.switchLink}>create an account</Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
    gap: 28,
  },
  header: { gap: 8 },
  wordmark: {
    fontFamily: fonts.medium,
    fontSize: 40,
    color: colors.ink,
    letterSpacing: -0.5,
  },
  tagline: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.mute,
  },
  form: { gap: 18 },
  switch: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  switchMute: { fontFamily: fonts.regular, fontSize: 13, color: colors.mute },
  switchLink: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.redGlow,
  },
});

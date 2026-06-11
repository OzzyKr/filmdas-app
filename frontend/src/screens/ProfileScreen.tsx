import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { ScreenContainer } from '@/components/ScreenContainer';
import { Section } from '@/components/Section';
import { Tag } from '@/components/Tag';
import { useAuth } from '@/auth/useAuth';
import { DISCUSSION_HISTORY, TASTE_TAGS } from '@/mock/mockProfile';
import { useEnergyStore } from '@/state/useEnergyStore';
import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';
import { formatJoinDate } from '@/utils/format';

const PROFILE_HUE = 14;

export function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const energy = useEnergyStore((s) => s.energy);

  if (!user) return <ScreenContainer>{null}</ScreenContainer>;

  return (
    <ScreenContainer>
      <ScrollView>
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            hitSlop={8}
            onPress={() => router.back()}
          >
            <Text style={styles.back}>‹</Text>
          </Pressable>
          <Text style={styles.eyebrow}>Profile</Text>
        </View>

        <View style={styles.identity}>
          <Avatar name={user.name} hue={PROFILE_HUE} size={88} />
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.joined}>
            {formatJoinDate(user.createdAt)} · {energy} energy left today
          </Text>
        </View>

        <Section label="Taste">
          <View style={styles.tags}>
            {TASTE_TAGS.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </View>
        </Section>

        <Section label="Recent discussions">
          <View>
            {DISCUSSION_HISTORY.map((h) => (
              <View
                key={`${h.partnerName}-${h.movie}`}
                style={styles.historyRow}
              >
                <Avatar name={h.partnerName} hue={h.hue} size={32} />
                <View style={styles.historyText}>
                  <Text style={styles.historyName}>
                    {h.partnerName}
                    <Text style={styles.historyCity}> · {h.city}</Text>
                  </Text>
                  <Text style={styles.historyMovie}>on {h.movie}</Text>
                </View>
                <Text style={styles.historyWhen}>{h.when}</Text>
              </View>
            ))}
          </View>
        </Section>

        <Section label="Account">
          <Pressable
            accessibilityRole="button"
            onPress={() => logout()}
            style={styles.logoutRow}
          >
            <Text style={styles.logout}>log out</Text>
          </Pressable>
        </Section>

        <View style={styles.spacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
    paddingHorizontal: 18,
  },
  back: {
    fontFamily: fonts.regular,
    fontSize: 34,
    color: colors.mute,
    paddingRight: 8,
    marginTop: -6,
  },
  eyebrow: {
    fontFamily: fonts.regular,
    fontSize: 13,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.mute,
  },
  identity: {
    paddingTop: 20,
    paddingBottom: 24,
    paddingHorizontal: 24,
  },
  name: {
    marginTop: 18,
    marginBottom: 4,
    fontFamily: fonts.medium,
    fontSize: 30,
    color: colors.ink,
  },
  joined: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.mute,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    paddingTop: 4,
    paddingBottom: 18,
    paddingHorizontal: 24,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  historyText: { flex: 1, minWidth: 0 },
  historyName: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.ink,
  },
  historyCity: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.mute,
  },
  historyMovie: {
    marginTop: 2,
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.mute,
  },
  historyWhen: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.mute,
  },
  logoutRow: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  logout: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.redGlow,
  },
  spacer: { height: 40 },
});

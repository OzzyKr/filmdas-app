import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { ScreenContainer } from '@/components/ScreenContainer';
import { matchService } from '@/services';
import type { MatchPartner, MatchPhase } from '@/services/types';
import { useChipsStore } from '@/state/useChipsStore';
import { useEnergyStore } from '@/state/useEnergyStore';
import { useMatchStore } from '@/state/useMatchStore';
import { colors } from '@/theme/tokens';
import { fonts } from '@/theme/typography';

const RING_BOX = 140;

// One expanding ring of the radar pulse — ported from the @keyframes pulse
// in frontend/design-prototype/screens.jsx (scale 0.4 -> 1.4, fading out).
function PulseRing({ delay }: { delay: number }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, { duration: 2000, easing: Easing.out(Easing.ease) }),
        -1,
        false,
      ),
    );
  }, [delay, progress]);

  const style = useAnimatedStyle(() => ({
    transform: [
      { scale: interpolate(progress.value, [0, 0.8, 1], [0.4, 1.4, 1.4]) },
    ],
    opacity: interpolate(progress.value, [0, 0.8, 1], [0.9, 0, 0]),
  }));

  return <Animated.View style={[styles.ring, style]} />;
}

export function MatchingScreen() {
  const router = useRouter();
  const chips = useChipsStore((s) => s.chips);
  const setPartner = useMatchStore((s) => s.setPartner);
  const spend = useEnergyStore((s) => s.spend);

  const [phase, setPhase] = useState<MatchPhase>('searching');
  const [preview, setPreview] = useState<MatchPartner | null>(null);

  useEffect(() => {
    let done = false;
    const titles = useChipsStore.getState().chips.map((c) => c.title);
    if (titles.length === 0) {
      router.back();
      return;
    }

    matchService
      .findMatch(titles, (nextPhase, partner) => {
        if (done) return;
        setPhase(nextPhase);
        if (partner) setPreview(partner);
      })
      .then((matched) => {
        if (done) return;
        setPartner(matched);
        spend();
        router.replace('/chat');
      })
      .catch(() => {
        // real matchmaking can fail (timeout, disconnect) — bail back home
        if (!done) router.back();
      });

    return () => {
      done = true;
      matchService.cancel();
    };
  }, [router, setPartner, spend]);

  const searching = phase === 'searching';
  const firstTitle = chips[0]?.title ?? 'a film';

  return (
    <ScreenContainer>
      <View style={styles.center}>
        <View style={styles.rings}>
          <PulseRing delay={0} />
          <PulseRing delay={600} />
          <PulseRing delay={1200} />
          <View style={styles.core}>
            {!searching && preview ? (
              <Text style={styles.coreInitial}>{preview.name.slice(0, 1)}</Text>
            ) : null}
          </View>
        </View>

        <View style={styles.textBlock}>
          <Text style={styles.headline}>
            {searching
              ? 'looking for a stranger…'
              : `say hi to ${preview?.name ?? ''}`}
          </Text>
          <Text style={styles.sub}>
            {searching
              ? `someone who watched ${
                  chips.length > 1 ? 'one of these' : firstTitle
                }`
              : `also watched ${preview?.movie ?? ''} — ${preview?.city ?? ''}`}
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 30,
  },
  rings: {
    width: RING_BOX,
    height: RING_BOX,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    width: RING_BOX,
    height: RING_BOX,
    borderRadius: RING_BOX / 2,
    borderWidth: 1,
    borderColor: colors.red,
  },
  core: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coreInitial: {
    fontFamily: fonts.semibold,
    fontSize: 22,
    color: colors.white,
  },
  textBlock: {
    alignItems: 'center',
    gap: 6,
  },
  headline: {
    fontFamily: fonts.medium,
    fontSize: 22,
    color: colors.ink,
    textAlign: 'center',
  },
  sub: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.mute,
    textAlign: 'center',
  },
});

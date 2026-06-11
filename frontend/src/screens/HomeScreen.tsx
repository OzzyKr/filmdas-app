import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { PosterDeck } from '@/components/PosterDeck';
import { PrimaryButton } from '@/components/PrimaryButton';
import { movieService } from '@/services';
import type { Movie } from '@/services/types';
import { useChipsStore } from '@/state/useChipsStore';
import { useEnergyStore } from '@/state/useEnergyStore';
import { colors } from '@/theme/tokens';
import { fonts, textStyles } from '@/theme/typography';

export function HomeScreen() {
  const router = useRouter();
  const inputRef = useRef<TextInput>(null);

  const chips = useChipsStore((s) => s.chips);
  const add = useChipsStore((s) => s.add);
  const remove = useChipsStore((s) => s.remove);
  const energy = useEnergyStore((s) => s.energy);

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [focused, setFocused] = useState(false);

  // Async autocomplete against the movie service (mock in M1).
  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setResults([]);
      return;
    }
    let active = true;
    movieService
      .search(q)
      .then((r) => {
        if (active) setResults(r);
      })
      .catch(() => {
        if (active) setResults([]);
      });
    return () => {
      active = false;
    };
  }, [query]);

  const suggestions = useMemo(
    () => results.filter((m) => !chips.some((c) => c.id === m.id)).slice(0, 5),
    [results, chips],
  );

  const onAdd = (movie: Movie) => {
    add(movie);
    setQuery('');
    inputRef.current?.focus();
  };

  const canGo = chips.length > 0 && energy > 0;
  const showDropdown = focused && suggestions.length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <PosterDeck chips={chips} onRemove={remove} />

      <View style={styles.middle}>
        <Text style={styles.headline}>What did you watch lately?</Text>

        <View
          style={[
            styles.inputBox,
            { borderBottomColor: focused ? colors.red : colors.line },
          ]}
        >
          <TextInput
            ref={inputRef}
            value={query}
            onChangeText={setQuery}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            onSubmitEditing={() => {
              if (suggestions[0]) onAdd(suggestions[0]);
            }}
            onKeyPress={(e) => {
              if (
                e.nativeEvent.key === 'Backspace' &&
                !query &&
                chips.length > 0
              ) {
                remove(chips[chips.length - 1].id);
              }
            }}
            placeholder={
              chips.length ? 'add another movie…' : 'type a movie title'
            }
            placeholderTextColor={colors.mute}
            selectionColor={colors.redGlow}
            style={styles.input}
            returnKeyType="done"
          />

          {showDropdown ? (
            <View style={styles.dropdown}>
              {suggestions.map((m) => (
                <Pressable
                  key={m.id}
                  style={styles.suggestion}
                  onPress={() => onAdd(m)}
                >
                  <Text style={styles.suggestionTitle}>{m.title}</Text>
                  <Text style={styles.suggestionMeta}>
                    · {m.director}, {m.year}
                  </Text>
                </Pressable>
              ))}
            </View>
          ) : null}
        </View>

        <Text style={styles.hint}>
          {chips.length === 0
            ? 'add one or more — we’ll find someone who saw them too'
            : `${chips.length} added · we’ll pick one for the match`}
        </Text>
      </View>

      <View style={styles.footer}>
        <PrimaryButton
          onPress={() => router.push('/matching')}
          disabled={!canGo}
        >
          <Text
            style={[
              styles.discuss,
              { color: canGo ? colors.white : colors.mute },
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            DISCUSS
            <Text
              style={{
                color: canGo ? 'rgba(255,255,255,0.6)' : colors.mute,
              }}
            >
              !
            </Text>
          </Text>
        </PrimaryButton>
        {!canGo && energy <= 0 ? (
          <Text style={styles.energyNote}>
            no energy left for today
          </Text>
        ) : null}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  middle: {
    flex: 1,
    justifyContent: 'center',
    gap: 18,
  },
  headline: {
    ...textStyles.h1,
    textAlign: 'center',
  },
  inputBox: {
    borderTopWidth: 1,
    borderTopColor: colors.line,
    borderBottomWidth: 1,
    paddingVertical: 12,
  },
  input: {
    fontFamily: fonts.regular,
    fontSize: 18,
    color: colors.ink,
    textAlign: 'center',
    paddingVertical: 4,
  },
  dropdown: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '100%',
    marginTop: 1,
    backgroundColor: colors.bg2,
    borderWidth: 1,
    borderColor: colors.red,
    zIndex: 10,
  },
  suggestion: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  suggestionTitle: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: colors.ink,
  },
  suggestionMeta: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.mute,
  },
  hint: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.mute,
    textAlign: 'center',
  },
  footer: {
    marginBottom: 4,
  },
  discuss: {
    fontFamily: fonts.semibold,
    fontSize: 24,
    letterSpacing: 2,
  },
  energyNote: {
    marginTop: 8,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.mute,
  },
});

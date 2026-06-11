import {
  useFonts,
  WorkSans_400Regular,
  WorkSans_500Medium,
  WorkSans_600SemiBold,
  WorkSans_700Bold,
} from '@expo-google-fonts/work-sans';

// Work Sans is the prototype's only typeface. RN needs a distinct family
// per weight; ThemeProvider/_layout gate render on this until it resolves.
export function useAppFonts(): boolean {
  const [loaded] = useFonts({
    WorkSans_400Regular,
    WorkSans_500Medium,
    WorkSans_600SemiBold,
    WorkSans_700Bold,
  });
  return loaded;
}

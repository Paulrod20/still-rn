const palette = {
  forest: '#344D40',
  sage: '#9EAF96',
  softSage: '#CBD4C0',
  ivory: '#F4F1E8',
  linen: '#E5E8DC',
  gold: '#DCCBA3',
  mutedText: '#68766A',
  hillDeep: '#657F69',
} as const;

const darkBackground = '#192820';
const darkMutedText = '#B8C6B7';

const lightColors = {
  background: palette.ivory,
  surface: palette.linen,
  text: palette.forest,
  // Darker than the reference swatch so small text is readable on ivory and linen.
  textMuted: '#5C695E',
  primary: palette.forest,
  onPrimary: palette.ivory,
  onPrimaryMuted: palette.softSage,
  border: palette.softSage,
};

export type ThemeColors = Record<keyof typeof lightColors, string>;
export type ThemeMode = 'light' | 'dark';

export const themes = {
  light: {
    colors: lightColors,
    landscape: {
      sun: palette.gold,
      backHill: palette.softSage,
      middleHill: palette.sage,
      frontHill: palette.hillDeep,
    },
    glass: {
      blurTint: 'light',
      tint: `${palette.ivory}AA`,
      fallback: `${palette.ivory}F5`,
      highlight: '#FFFFFFCC',
      selection: palette.softSage,
      shadow: `${palette.forest}29`,
    },
  },
  dark: {
    colors: {
      background: darkBackground,
      surface: '#24382E',
      text: palette.ivory,
      textMuted: darkMutedText,
      primary: palette.forest,
      onPrimary: palette.ivory,
      onPrimaryMuted: darkMutedText,
      border: '#536E5F',
    } satisfies ThemeColors,
    landscape: {
      sun: palette.gold,
      backHill: '#56745F',
      middleHill: '#435E4F',
      frontHill: '#2C4739',
    },
    glass: {
      blurTint: 'dark',
      tint: `${darkBackground}C7`,
      fallback: `${darkBackground}F5`,
      highlight: `${palette.ivory}33`,
      selection: '#3B5847',
      shadow: '#00000055',
    },
  },
} as const;

export const palette = {
  forest: '#344D40',
  sage: '#9EAF96',
  softSage: '#CBD4C0',
  ivory: '#F4F1E8',
  linen: '#E5E8DC',
  gold: '#DCCBA3',
  mutedText: '#68766A',
  hillDeep: '#657F69',
} as const;

export const colors = {
  background: palette.ivory,
  surface: palette.linen,
  text: palette.forest,
  // Darker than the reference swatch so small text is readable on ivory and linen.
  textMuted: '#5C695E',
  primary: palette.forest,
  onPrimary: palette.ivory,
  border: palette.softSage,
} as const;

export const glassColors = {
  tint: `${palette.ivory}AA`,
  fallback: `${palette.ivory}F5`,
  highlight: '#FFFFFFCC',
  selection: palette.softSage,
  shadow: `${palette.forest}29`,
} as const;

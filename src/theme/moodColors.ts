import type { CheckInChoice } from '@/content/checkIn';

import type { ThemeMode } from './colors';

export const moodColors: Record<ThemeMode, Record<CheckInChoice, string>> = {
  light: {
    anxious: '#DAD4E4',
    overwhelmed: '#E8D2B6',
    'distant-from-god': '#C9D8E0',
    ashamed: '#E8CDD1',
    'needing-encouragement': '#CBDDC4',
  },
  dark: {
    anxious: '#544962',
    overwhelmed: '#654D36',
    'distant-from-god': '#385565',
    ashamed: '#66464D',
    'needing-encouragement': '#3D5A49',
  },
};

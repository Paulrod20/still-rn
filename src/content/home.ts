export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export const homeCopy = {
  wordmark: 'still.',
  headline: 'There is grace for today.',
  greetings: {
    morning: {
      label: 'Good morning',
      supporting: "Whatever today holds, you don't have to carry it alone.",
    },
    afternoon: {
      label: 'Good afternoon',
      supporting: "Whatever you're carrying, you don't have to carry it alone.",
    },
    evening: {
      label: 'Good evening',
      supporting: "You can lay the weight of today down in God's hands.",
    },
    night: {
      label: 'Quiet night',
      supporting: 'Even in the late hours, God is near and awake with you.',
    },
  } satisfies Record<TimeOfDay, { label: string; supporting: string }>,
  checkIn: {
    title: 'How is your heart today?',
    supporting: 'Meet God right where you are.',
    action: 'Find a moment of peace',
  },
  savedCheckIn: {
    title: 'Your check-in today',
    action: 'Revisit your check-in',
  },
} as const;

export const checkInCopy = {
  title: 'How is your heart today?',
  instruction: 'Choose what feels closest right now.',
  back: 'Back',
  backLabel: 'Back to Home',
  choices: [
    { id: 'anxious', label: 'Anxious' },
    { id: 'overwhelmed', label: 'Overwhelmed' },
    { id: 'distant-from-god', label: 'Distant from God' },
    { id: 'ashamed', label: 'Ashamed' },
    { id: 'needing-encouragement', label: 'Needing encouragement' },
  ],
} as const;

export type CheckInChoice = (typeof checkInCopy.choices)[number]['id'];

export const overwhelmedCopy = {
  backLabel: 'Back to mood choices',
  title: 'One thing at a time',
  encouragement: 'When everything feels like too much, you can bring it to God a little at a time. You can start with whatever feels heaviest right now.',
  verse: {
    text: 'casting all your worries on him, because he cares for you.',
    reference: '1 Peter 5:7',
    translation: 'World English Bible',
  },
  prayer: {
    show: 'Read a short prayer',
    hide: 'Hide prayer',
    text: 'God, I feel like I’m carrying too much. Help me bring You what I can’t hold on my own, and give me grace for the next small step. Amen.',
  },
} as const;

export const saveTodayCopy = {
  action: 'Save for today',
  saving: 'Saving…',
  saved: 'Saved for today',
  error: 'Your check-in could not be saved. Please try again.',
  change: 'Change mood',
} as const;

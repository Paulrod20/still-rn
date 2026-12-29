export const checkInCopy = {
  title: 'How is your heart today?',
  instruction: 'Choose what feels closest right now.',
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

export function supportsBreathingPause(choice: string | undefined) {
  return choice === 'anxious' || choice === 'overwhelmed';
}

export const responseCopy = {
  backLabel: 'Back to mood choices',
  translation: 'World English Bible',
  showPrayer: 'Read a short prayer',
  hidePrayer: 'Hide prayer',
  breathe: 'Take a breathing pause',
} as const;

type CheckInResponse = {
  title: string;
  encouragement: string;
  verse: { text: string; reference: string };
  prayer: string;
};

export const checkInResponses: Record<CheckInChoice, CheckInResponse> = {
  anxious: {
    title: 'God meets you in your fear',
    encouragement: 'You can trust God and still feel afraid. You can tell Him what is worrying you, even if you only have a few words.',
    verse: {
      text: 'When I am afraid, I will put my trust in you.',
      reference: 'Psalm 56:3',
    },
    prayer: 'God, You know what I’m afraid of. Help me tell You honestly what I’m feeling, and give me grace for this moment. Amen.',
  },
  overwhelmed: {
    title: 'One thing at a time',
    encouragement: 'When everything feels like too much, you can bring it to God a little at a time. You can start with whatever feels heaviest right now.',
    verse: {
      text: 'casting all your worries on him, because he cares for you.',
      reference: '1 Peter 5:7',
    },
    prayer: 'God, I feel like I’m carrying too much. Help me bring You what I can’t hold on my own, and give me grace for the next small step. Amen.',
  },
  'distant-from-god': {
    title: 'You can start where you are',
    encouragement: 'When God feels far away, it can be hard to find words. A prayer can begin with something as honest as “God, I feel far from You.”',
    verse: {
      text: 'Yahweh is near to all those who call on him, to all who call on him in truth.',
      reference: 'Psalm 145:18',
    },
    prayer: 'God, I feel far from You today. Here I am, with the words I have. Help me notice Your care in the ordinary parts of this day. Amen.',
  },
  ashamed: {
    title: 'There is mercy for you',
    encouragement: 'You can bring what you regret to God. There is room to receive His mercy and take a step toward making things right.',
    verse: {
      text: 'As far as the east is from the west, so far has he removed our transgressions from us.',
      reference: 'Psalm 103:12',
    },
    prayer: 'God, You know what I’m carrying. Help me receive Your forgiveness and give me courage to make things right where I can. Amen.',
  },
  'needing-encouragement': {
    title: 'Strength for today',
    encouragement: 'If your strength feels small today, you can ask God for help with the part of the day that’s ahead of you.',
    verse: {
      text: 'God is our refuge and strength, a very present help in trouble.',
      reference: 'Psalm 46:1',
    },
    prayer: 'God, thank You for being near. Give me the strength I need today and help me notice the good I might otherwise miss. Amen.',
  },
};

export const saveTodayCopy = {
  action: 'Save for today',
  saving: 'Saving…',
  saved: 'Saved for today',
  home: 'Back to Home',
  error: 'Your check-in could not be saved. Please try again.',
  change: 'Change mood',
} as const;

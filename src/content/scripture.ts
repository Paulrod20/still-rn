export const scriptureCopy = {
  title: 'Scripture',
  subtitle: 'Short Bible readings and reflections',
  featured: 'Featured devotional',
  more: 'More devotionals',
  preview: 'Devotional preview',
  reflect: 'Take a moment to reflect',
  prayer: 'Read a short prayer',
} as const;

export type Devotional = {
  id: string;
  title: string;
  summary: string;
  verse: { text: string; reference: string; translation: string };
  reflection: string;
  question: string;
  prayer: string;
};

export const featuredDevotional: Devotional = {
  id: 'when-today-feels-heavy',
  title: 'When today feels heavy',
  summary: "A reflection on bringing what's weighing on you to God.",
  verse: {
    text: 'Come to me, all you who labor and are heavily burdened, and I will give you rest.',
    reference: 'Matthew 11:28',
    translation: 'World English Bible',
  },
  reflection: 'Jesus invites tired and burdened people to come to him. In the verses that follow, he asks them to learn from him and describes himself as gentle and humble. You can come to him with whatever is weighing on you today.',
  question: 'What is one thing you’re carrying that you’d like to bring to Jesus today?',
  prayer: 'Jesus, You know what feels heavy today. Help me bring it to You honestly and receive the gentleness You offer. Amen.',
};

export const moreDevotionals: readonly Devotional[] = [
  {
    id: 'when-your-thoughts-wont-slow-down',
    title: 'When your thoughts won’t slow down',
    summary: 'A short reading for when your mind keeps circling the same worries.',
    verse: {
      text: 'In the multitude of my thoughts within me, your comforts delight my soul.',
      reference: 'Psalm 94:19',
      translation: 'World English Bible',
    },
    reflection: 'The psalmist describes feeling as if his foot is slipping, then remembers that God’s loving kindness held him up. He can name his crowded thoughts and God’s comfort in the same prayer. You can bring one of those thoughts to God, even while the others are still there.',
    question: 'What is one thought you keep returning to that you could name in prayer?',
    prayer: 'God, my mind feels crowded right now. Help me tell You what keeps coming back and make room for Your comfort. Amen.',
  },
  {
    id: 'when-you-feel-alone',
    title: 'When you feel alone',
    summary: 'A reflection on God’s nearness in a lonely moment.',
    verse: {
      text: 'Yahweh is near to those who have a broken heart, and saves those who have a crushed spirit.',
      reference: 'Psalm 34:18',
      translation: 'World English Bible',
    },
    reflection: 'In this psalm, someone cries out in distress and is heard. The promise of God’s nearness is spoken to people whose hearts are already hurting. It gives you room to tell God what feels lonely, even if today still feels quiet.',
    question: 'What would you want God to hear about this lonely moment?',
    prayer: 'God, I feel alone today. Hear me in the quiet, and give me courage to receive care when it comes. Amen.',
  },
];

export const devotionals = [featuredDevotional, ...moreDevotionals];

export const scriptureCopy = {
  title: 'Scripture',
  subtitle: 'Short Bible readings and reflections',
  featured: 'Today’s reading',
  more: 'More devotionals',
  preview: 'Today’s reading',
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

export const devotionals: readonly Devotional[] = [
  {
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
  },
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
  {
    id: 'when-tomorrow-feels-uncertain',
    title: 'When tomorrow feels uncertain',
    summary: 'A quiet reminder that you only have to walk through today.',
    verse: {
      text: 'Therefore don’t be anxious for tomorrow, for tomorrow will be anxious for itself. Each day’s own evil is sufficient.',
      reference: 'Matthew 6:34',
      translation: 'World English Bible',
    },
    reflection: 'Jesus does not pretend that days are easy; he acknowledges that today already has enough weight of its own. Instead of asking you to solve next week right now, he invites you to trust God with the hours right in front of you.',
    question: 'What worry about tomorrow can you set down, just for today?',
    prayer: 'God, my mind keeps jumping ahead to what might go wrong. Help me stay present with You in this day and trust You with tomorrow. Amen.',
  },
  {
    id: 'when-sleep-wont-come',
    title: 'When sleep won’t come',
    summary: 'A gentle Scripture for restless nights and tired minds.',
    verse: {
      text: 'In peace I will both lay myself down and sleep, for you, Yahweh alone, make me live in safety.',
      reference: 'Psalm 4:8',
      translation: 'World English Bible',
    },
    reflection: 'David wrote this psalm in the middle of real distress, not after everything was resolved. Peace at night did not come from having every answer, but from remembering who was keeping watch while he rested.',
    question: 'What is one thing you can hand over to God’s watch tonight?',
    prayer: 'God, my body is tired and my mind is still awake. Watch over what I cannot fix tonight, and grant me quiet rest. Amen.',
  },
  {
    id: 'when-you-have-no-words',
    title: 'When you have no words to pray',
    summary: 'Comfort for the moments when prayer feels out of reach.',
    verse: {
      text: 'In the same way, the Spirit also helps our weaknesses, for we don’t know how to pray as we ought. But the Spirit himself makes intercession for us with groanings which can’t be uttered.',
      reference: 'Romans 8:26',
      translation: 'World English Bible',
    },
    reflection: 'Not knowing what to say to God is not a failure of faith—Paul names it as part of being human. When all you have is a sigh or silence, the Spirit meets you in that weakness and carries your heart before God.',
    question: 'What would it feel like to sit quietly with God for a minute without trying to find the right words?',
    prayer: 'God, I don’t know what to say right now. Thank You that You understand what I cannot put into words. Amen.',
  },
  {
    id: 'when-you-need-steady-ground',
    title: 'When you need steady ground',
    summary: 'A reflection on Psalm 46 and being still in God’s presence.',
    verse: {
      text: 'Be still, and know that I am God.',
      reference: 'Psalm 46:10',
      translation: 'World English Bible',
    },
    reflection: 'Psalm 46 is full of shaking mountains and roaring waters. In the middle of all that noise, God’s invitation to be still is not a demand to hide your fear—it is an invitation to let go of striving and remember that He is steady when everything else feels unsteady.',
    question: 'Where in your life do you feel the urge to hold everything together on your own?',
    prayer: 'God, everything around me feels loud and unsteady. Help me release my grip for a moment and remember that You are God. Amen.',
  },
];

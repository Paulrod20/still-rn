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
  anotherReflection: 'Read another reflection',
  breathe: 'Take a breathing pause',
} as const;

export type CheckInResponse = {
  title: string;
  encouragement: string;
  verse: { text: string; reference: string };
  prayer: string;
};

export const checkInResponsePools: Record<CheckInChoice, readonly CheckInResponse[]> = {
  anxious: [
    {
      title: 'God meets you in your fear',
      encouragement: 'You can trust God and still feel afraid. You can tell Him what is worrying you, even if you only have a few words.',
      verse: {
        text: 'When I am afraid, I will put my trust in you.',
        reference: 'Psalm 56:3',
      },
      prayer: 'God, You know what I’m afraid of. Help me tell You honestly what I’m feeling, and give me grace for this moment. Amen.',
    },
    {
      title: 'You do not have to be brave alone',
      encouragement: 'Anxiety can make everything feel urgent and fragile. You are not weak for feeling afraid—God promises His presence right inside the fear.',
      verse: {
        text: 'Don’t you be afraid, for I am with you. Don’t be dismayed, for I am your God. I will strengthen you. Yes, I will help you.',
        reference: 'Isaiah 41:10',
      },
      prayer: 'God, my heart is racing and I feel uneasy. Stay close to me right now and steady me with Your presence. Amen.',
    },
    {
      title: 'Bring your worries as they are',
      encouragement: 'You do not need to calm down first before praying. God welcomes unfinished, anxious prayers and offers His peace to guard your heart.',
      verse: {
        text: 'In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God.',
        reference: 'Philippians 4:6',
      },
      prayer: 'God, I bring You the worries I can’t stop turning over in my mind. Guard my heart and give me peace for the next hour. Amen.',
    },
  ],
  overwhelmed: [
    {
      title: 'One thing at a time',
      encouragement: 'When everything feels like too much, you can bring it to God a little at a time. You can start with whatever feels heaviest right now.',
      verse: {
        text: 'casting all your worries on him, because he cares for you.',
        reference: '1 Peter 5:7',
      },
      prayer: 'God, I feel like I’m carrying too much. Help me bring You what I can’t hold on my own, and give me grace for the next small step. Amen.',
    },
    {
      title: 'A rock higher than you',
      encouragement: 'You don’t have to pretend you have enough strength for everything today. When your heart feels faint, it is honest to ask God to carry what you cannot.',
      verse: {
        text: 'From the end of the earth, I will call to you, when my heart is overwhelmed. Lead me to the rock that is higher than I.',
        reference: 'Psalm 61:2',
      },
      prayer: 'God, my heart feels overwhelmed right now. Lead me to steady ground and help me breathe without rushing. Amen.',
    },
    {
      title: 'Grace for tired hands',
      encouragement: 'Jesus does not measure your worth by how much you can hold together. He invites weary people to rest in His gentleness.',
      verse: {
        text: 'Come to me, all you who labor and are heavily burdened, and I will give you rest.',
        reference: 'Matthew 11:28',
      },
      prayer: 'Jesus, I am tired of trying to carry everything. Help me pause and receive Your rest today. Amen.',
    },
  ],
  'distant-from-god': [
    {
      title: 'You can start where you are',
      encouragement: 'When God feels far away, it can be hard to find words. A prayer can begin with something as honest as “God, I feel far from You.”',
      verse: {
        text: 'Yahweh is near to all those who call on him, to all who call on him in truth.',
        reference: 'Psalm 145:18',
      },
      prayer: 'God, I feel far from You today. Here I am, with the words I have. Help me notice Your care in the ordinary parts of this day. Amen.',
    },
    {
      title: 'Nowhere outside His reach',
      encouragement: 'Feeling distant from God is not the same as being abandoned by Him. Even when your faith feels quiet or numb, God has not walked away.',
      verse: {
        text: 'If I take the wings of the dawn, and settle in the uttermost parts of the sea; even there your hand will lead me, and your right hand will hold me.',
        reference: 'Psalm 139:9-10',
      },
      prayer: 'God, even when I can’t feel You near, thank You that You still see me and hold me. Meet me right where I am. Amen.',
    },
    {
      title: 'He hears quiet honesty',
      encouragement: 'You don’t have to force warm feelings to approach God. Showing up honestly—even with doubt or dryness—is already a step toward Him.',
      verse: {
        text: 'Draw near to God, and he will draw near to you.',
        reference: 'James 4:8',
      },
      prayer: 'God, I don’t feel much right now, but I still want to turn toward You. Draw near to me in Your quiet way. Amen.',
    },
  ],
  ashamed: [
    {
      title: 'There is mercy for you',
      encouragement: 'You can bring what you regret to God. There is room to receive His mercy and take a step toward making things right.',
      verse: {
        text: 'As far as the east is from the west, so far has he removed our transgressions from us.',
        reference: 'Psalm 103:12',
      },
      prayer: 'God, You know what I’m carrying. Help me receive Your forgiveness and give me courage to make things right where I can. Amen.',
    },
    {
      title: 'No condemnation in Christ',
      encouragement: 'Shame tells you to hide from God, while grace invites you to come into the light. In Christ, your worst moments do not get the final word.',
      verse: {
        text: 'There is therefore now no condemnation to those who are in Christ Jesus.',
        reference: 'Romans 8:1',
      },
      prayer: 'Jesus, I feel weighed down by shame today. Remind me of Your mercy and help me walk forward in grace, not hiding. Amen.',
    },
    {
      title: 'Compassion that does not run out',
      encouragement: 'God is not surprised by your weakness. His mercies are not yesterday’s leftovers—they are fresh for you today.',
      verse: {
        text: 'It is because of Yahweh’s loving kindnesses that we are not consumed, because his compassion doesn’t fail. They are new every morning.',
        reference: 'Lamentations 3:22-23',
      },
      prayer: 'God, thank You that Your compassion does not run out. Help me receive Your mercy today and begin again. Amen.',
    },
  ],
  'needing-encouragement': [
    {
      title: 'Strength for today',
      encouragement: 'If your strength feels small today, you can ask God for help with the part of the day that’s ahead of you.',
      verse: {
        text: 'God is our refuge and strength, a very present help in trouble.',
        reference: 'Psalm 46:1',
      },
      prayer: 'God, thank You for being near. Give me the strength I need today and help me notice the good I might otherwise miss. Amen.',
    },
    {
      title: 'Renewal for the weary',
      encouragement: 'Running low on energy does not mean you are failing. God notices tired hearts and renews strength gently, not harshly.',
      verse: {
        text: 'He gives power to the weak. He increases the strength of him who has no might.',
        reference: 'Isaiah 40:29',
      },
      prayer: 'God, I feel worn down today. Renew my strength for what is ahead, and help me move at a pace of grace. Amen.',
    },
    {
      title: 'You are carried',
      encouragement: 'Even when progress feels slow, God is still at work in your life. You don’t have to finish the whole journey today—just take the next faithful step.',
      verse: {
        text: 'Yahweh is my shepherd; I shall lack nothing. He makes me lie down in green pastures. He leads me beside still waters.',
        reference: 'Psalm 23:1-2',
      },
      prayer: 'Lord, thank You for leading me with patience. Refresh my heart today and remind me that I am cared for. Amen.',
    },
  ],
};

export const saveTodayCopy = {
  action: 'Save for today',
  saving: 'Saving…',
  saved: 'Saved for today',
  home: 'Back to Home',
  error: 'Your check-in could not be saved. Please try again.',
  change: 'Change mood',
} as const;

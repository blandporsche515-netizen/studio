
export type Course = {
  id: string;
  title: string;
  description: string;
  image: string;
  totalWeeks: number;
  weeks: {
    week: number;
    title: string;
    description: string;
    audioUrl: string;
    workbookUrl: string;
    prompts: string[];
  }[];
};

const foundationWeeks = [
  {
    week: 1,
    title: 'Wake Up to Your Truth',
    description: 'Stop lying to yourself — the healing starts where honesty begins.',
    audioUrl: '/audio/placeholder.mp3',
    workbookUrl: '/workbooks/placeholder.pdf',
    prompts: [
      'List 5 areas in your life where you have been avoiding truth.',
      'What truth are you ready to face?',
    ],
  },
  {
    week: 2,
    title: 'Master Your Mindset',
    description: 'Your thoughts dictate your reality; reprogram what no longer serves you.',
    audioUrl: '/audio/placeholder.mp3',
    workbookUrl: '/workbooks/placeholder.pdf',
    prompts: [
      'Identify 3 recurring negative thoughts.',
      'Rewrite them as empowering statements.',
    ],
  },
  {
    week: 3,
    title: 'Own Your Emotions',
    description: 'Emotions are signals, not shackles — feel, process, and grow.',
    audioUrl: '/audio/placeholder.mp3',
    workbookUrl: '/workbooks/placeholder.pdf',
    prompts: [
      'Which emotion comes up the most? Why?',
      'How can you respond instead of react?',
    ],
  },
  {
    week: 4,
    title: 'Set Boundaries Like a Boss',
    description: 'Protect your energy. If it drains you, it’s out.',
    audioUrl: '/audio/placeholder.mp3',
    workbookUrl: '/workbooks/placeholder.pdf',
    prompts: [
      'Write down one boundary you’ve been avoiding.',
      'List the action steps to enforce it.',
    ],
  },
  {
    week: 5,
    title: 'Declutter Your Life',
    description: 'Clear space, clear mind — physical and mental detox.',
    audioUrl: '/audio/placeholder.mp3',
    workbookUrl: '/workbooks/placeholder.pdf',
    prompts: [
      'Identify 3 possessions or habits weighing you down.',
      'Plan a removal/replacement strategy.',
    ],
  },
  {
    week: 6,
    title: 'Build Powerful Routines',
    description: 'Your daily rituals are the architecture of your life.',
    audioUrl: '/audio/placeholder.mp3',
    workbookUrl: '/workbooks/placeholder.pdf',
    prompts: [
      'List current routines that empower you.',
      'Replace one unhelpful habit with a positive one.',
    ],
  },
  {
    week: 7,
    title: 'Invest in Yourself',
    description: 'Education, health, relationships — your ROI is infinite.',
    audioUrl: '/audio/placeholder.mp3',
    workbookUrl: '/workbooks/placeholder.pdf',
    prompts: [
      'What’s your biggest self-investment this month?',
      'Schedule one activity for growth every day.',
    ],
  },
  {
    week: 8,
    title: 'Connect With Your Crew',
    description: 'Your circle elevates you — choose loyalty, not noise.',
    audioUrl: '/audio/placeholder.mp3',
    workbookUrl: '/workbooks/placeholder.pdf',
    prompts: [
      'List people who inspire and drain you.',
      'Plan to strengthen bonds with top 3 influencers.',
    ],
  },
  {
    week: 9,
    title: 'Discipline Over Motivation',
    description: 'Motivation fades, discipline lasts — build habits that stick.',
    audioUrl: '/audio/placeholder.mp3',
    workbookUrl: '/workbooks/placeholder.pdf',
    prompts: [
      'Which task have you been procrastinating?',
      'Break it down into 3 actionable steps today.',
    ],
  },
  {
    week: 10,
    title: 'Your Legacy Starts Now',
    description: 'The work isn’t over — what you build today echoes tomorrow.',
    audioUrl: '/audio/placeholder.mp3',
    workbookUrl: '/workbooks/placeholder.pdf',
    prompts: [
      'Write 3 things you want to be remembered for.',
      'List 2 actions to start building your legacy immediately.',
    ],
  },
];

export const courses: Course[] = [
  {
    id: 'foundation',
    title: '10-Week Foundation',
    description: 'Master the core principles of discipline, mindset, and self-mastery to build an unbreakable foundation for success.',
    image: 'course-foundation',
    totalWeeks: 10,
    weeks: foundationWeeks,
  },
  {
    id: 'deep-dive',
    title: '52-Week Deep Dive',
    description: 'A year-long intensive program to cultivate lasting discipline, build a powerful legacy, and achieve your ultimate potential.',
    image: 'course-deep-dive',
    totalWeeks: 52,
    weeks: [
        ...foundationWeeks,
        // Weeks 11-52 would be populated here
        {
            week: 11,
            title: "Gratitude as a Game-Changer",
            description: "What you appreciate multiplies — start a daily gratitude practice.",
            audioUrl: "/audio/placeholder.mp3",
            workbookUrl: "/workbooks/placeholder.pdf",
            prompts: ["List 5 things you’re thankful for today.", "Notice how this shifts your mood and focus."]
        },
        {
            week: 12,
            title: "Own Your Finances",
            description: "Money talks. Make sure you’re fluent in your own future.",
            audioUrl: "/audio/placeholder.mp3",
            workbookUrl: "/workbooks/placeholder.pdf",
            prompts: ["Track your spending this week.", "List 3 ways to increase income or reduce waste."]
        },
        {
            week: 13,
            title: "Mindful Living",
            description: "Every action matters. Live conscious, not automatic.",
            audioUrl: "/audio/placeholder.mp3",
            workbookUrl: "/workbooks/placeholder.pdf",
            prompts: ["Notice 3 moments of mindless behavior today.", "Replace them with mindful alternatives."]
        }
    ],
  },
];

export const challenges = [
  {
    id: 'digital-detox',
    title: '7-Day Digital Detox',
    description: 'Disconnect from the noise and reconnect with yourself. No social media for a week.',
  },
  {
    id: 'cold-shower',
    title: '30-Day Cold Shower',
    description: 'Build mental fortitude and resilience by starting your day with a cold shower.',
  },
  {
    id: 'meditation',
    title: '21-Day Meditation',
    description: 'Cultivate mindfulness and inner peace through a consistent daily meditation practice.',
  },
  {
    id: 'gratitude-journal',
    title: '30-Day Gratitude Journal',
    description: 'Rewire your brain for positivity by journaling three things you are grateful for each day.',
  },
];

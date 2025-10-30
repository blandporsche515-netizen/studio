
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
      },
      {
        week: 14,
        title: "Self-Care Isn’t Selfish",
        description: "Refuel to perform. Body, mind, and spirit need attention.",
        audioUrl: "/audio/placeholder.mp3",
        workbookUrl: "/workbooks/placeholder.pdf",
        prompts: ["List 3 self-care actions to implement this week.", "Schedule them in your calendar."]
      },
      {
        week: 15,
        title: "Learn to Say No",
        description: "No is a complete sentence. Protect your energy.",
        audioUrl: "/audio/placeholder.mp3",
        workbookUrl: "/workbooks/placeholder.pdf",
        prompts: ["Identify one thing to say no to this week.", "Plan how to assertively communicate it."]
      },
      {
        week: 16,
        title: "Time is Your Asset",
        description: "You cannot buy more. Spend wisely.",
        audioUrl: "/audio/placeholder.mp3",
        workbookUrl: "/workbooks/placeholder.pdf",
        prompts: ["Track how you spend your time today.", "Find 1 area to reclaim for growth."]
      },
      {
        week: 17,
        title: "Authentic Communication",
        description: "Speak truth with respect — your voice matters.",
        audioUrl: "/audio/placeholder.mp3",
        workbookUrl: "/workbooks/placeholder.pdf",
        prompts: ["Notice 1 conversation where you held back.", "Plan how to express authentically next time."]
      },
      {
        week: 18,
        title: "Handle Conflict with Grace",
        description: "Conflict is inevitable — how you respond defines you.",
        audioUrl: "/audio/placeholder.mp3",
        workbookUrl: "/workbooks/placeholder.pdf",
        prompts: ["Recall a recent conflict.", "List ways you could have handled it better."]
      },
      {
        week: 19,
        title: "Forgive and Move Forward",
        description: "Holding grudges holds you back — forgiveness frees you.",
        audioUrl: "/audio/placeholder.mp3",
        workbookUrl: "/workbooks/placeholder.pdf",
        prompts: ["Write down one person or event to forgive.", "Reflect on the freedom you’ll gain."]
      },
      {
        week: 20,
        title: "Celebrate Small Wins",
        description: "Every step forward counts — honor your progress.",
        audioUrl: "/audio/placeholder.mp3",
        workbookUrl: "/workbooks/placeholder.pdf",
        prompts: ["List 3 achievements this week.", "Reward yourself intentionally."]
      },
      {
        week: 21,
        title: 'Build Emotional Resilience',
        description: 'Bounce back stronger — adversity is your gym.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: [
          'Identify a past setback you overcame.',
          'List strategies that helped you recover.',
        ],
      },
      {
        week: 22,
        title: 'Vision Board Your Life',
        description: 'See it, believe it, achieve it.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: [
          'Create a simple vision board for this year.',
          'Highlight 3 goals that excite you the most.',
        ],
      },
      {
        week: 23,
        title: 'Morning Ritual Mastery',
        description: 'Own your mornings, own your life.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: [
          'Design a 30-minute morning routine.',
          'Commit to practicing it every day this week.',
        ],
      },
      {
        week: 24,
        title: 'Evening Reflection',
        description: 'Your nights define your next day — review and reset.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: ['Write down 3 lessons learned today.', 'Plan one improvement for tomorrow.'],
      },
      {
        week: 25,
        title: 'Digital Detox',
        description: 'Control tech, don’t let it control you.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: [
          'Identify one app you can limit this week.',
          'Track how much time you spend online daily.',
        ],
      },
      {
        week: 26,
        title: 'Gracious Networking',
        description: 'Your circle determines your altitude — network with purpose.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: [
          'List 3 people to connect with this week.',
          'Write down how you’ll add value to them.',
        ],
      },
      {
        week: 27,
        title: 'The Art of Listening',
        description: 'Listening is leadership — hear to understand, not reply.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: [
          'Practice active listening in one conversation daily.',
          'Reflect on how it changes your interactions.',
        ],
      },
      {
        week: 28,
        title: 'Self-Discipline Challenge',
        description: 'Consistency beats motivation every time.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: ['Pick one habit to do daily without fail.', 'Track completion and reflect on results.'],
      },
      {
        week: 29,
        title: 'Gratitude Letters',
        description: 'Express thanks — it strengthens connections and mindset.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: [
          'Write one gratitude letter to someone this week.',
          'Notice how it impacts your relationship.',
        ],
      },
      {
        week: 30,
        title: 'Financial Vision',
        description: 'Money isn’t the goal — freedom is.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: ['Write down your income goals for the next year.', 'Plan 2 actionable steps to reach them.'],
      },
      {
        week: 31,
        title: 'Mastering Priorities',
        description: 'Focus on what moves the needle, not what’s urgent.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: [
          'List 3 tasks that will impact your life the most.',
          'Schedule time to complete them first.',
        ],
      },
      {
        week: 32,
        title: 'Energy Audit',
        description: 'Track what drains or fuels you.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: ['Notice energy highs and lows daily.', 'Adjust schedule to maximize productive energy.'],
      },
      {
        week: 33,
        title: 'Body in Motion',
        description: 'Your health dictates your performance — move daily.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: ['Plan 3 workouts for the week.', 'Record progress and energy levels.'],
      },
      {
        week: 34,
        title: 'Mindful Eating',
        description: 'Fuel your body, feed your mind.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: ['Track your meals this week.', 'Notice how food affects mood and energy.'],
      },
      {
        week: 35,
        title: 'Eliminate Energy Vampires',
        description: 'People who drain you are slowing your rise.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: [
          'Identify one person or habit that drains you.',
          'Set boundaries or distance to protect your energy.',
        ],
      },
      {
        week: 36,
        title: 'Deep Work Mastery',
        description: 'Focus without distraction is your superpower.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: ['Pick one important project.', 'Block 2–3 hours daily to work deeply on it.'],
      },
      {
        week: 37,
        title: 'Confidence Blueprint',
        description: 'Confidence isn’t born, it’s built.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: [
          'List 3 achievements that make you proud.',
          'Use them as reminders when self-doubt creeps in.',
        ],
      },
      {
        week: 38,
        title: 'Strategic Goal-Setting',
        description: 'Big dreams need clear, measurable steps.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: ['Set 1 major goal for the next 90 days.', 'Break it down into weekly milestones.'],
      },
      {
        week: 39,
        title: 'Stress Management Techniques',
        description: 'Stress is inevitable, mastery is optional.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: ['Identify your top stressors.', 'Apply one technique daily to reduce stress.'],
      },
      {
        week: 40,
        title: 'Celebrate Progress',
        description: 'Reflection + celebration = motivation + momentum.',
        audioUrl: '/audio/placeholder.mp3',
        workbookUrl: '/workbooks/placeholder.pdf',
        prompts: ['List 5 achievements from the past month.', 'Reward yourself for your progress.'],
      },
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

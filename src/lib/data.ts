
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
  }[];
};

export const courses: Course[] = [
  {
    id: 'foundation',
    title: '10-Week Foundation',
    description: 'Build the essential groundwork for personal and professional mastery.',
    image: 'course-foundation',
    totalWeeks: 10,
    weeks: Array.from({ length: 10 }, (_, i) => ({
      week: i + 1,
      title: `Week ${i + 1}: The Pillar of Self`,
      description: `An introduction to the core principles of self-awareness and personal accountability. This week sets the stage for your transformative journey.`,
      audioUrl: '/audio/placeholder.mp3',
      workbookUrl: '/workbooks/placeholder.pdf',
    })),
  },
  {
    id: 'deep-dive',
    title: '52-Week Deep Dive',
    description: 'A year-long intensive to cultivate discipline, legacy, and leadership.',
    image: 'course-deep-dive',
    totalWeeks: 52,
    weeks: Array.from({ length: 52 }, (_, i) => ({
      week: i + 1,
      title: `Week ${i + 1}: Advanced Principles`,
      description: `Explore advanced concepts in leadership, financial literacy, and community building to solidify your legacy.`,
      audioUrl: '/audio/placeholder.mp3',
      workbookUrl: '/workbooks/placeholder.pdf',
    })),
  },
];

export const challenges = [
  {
    id: 1,
    title: 'Digital Detox',
    description: 'Spend 24 hours completely disconnected from all digital devices to foster presence and mental clarity.',
  },
  {
    id: 2,
    title: 'Mindful Morning',
    description: 'Start each day this week with 15 minutes of meditation or journaling before checking any notifications.',
  },
  {
    id: 3,
    title: 'Community Service',
    description: 'Dedicate at least 3 hours this week to serving your local community in a meaningful way.',
  },
  {
    id: 4,
    title: 'Physical Endurance',
    description: 'Complete a physical challenge that pushes your limits, such as a 10k run or a rigorous new workout routine.',
  },
];

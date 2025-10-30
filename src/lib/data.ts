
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
    title: "Wake Up to Your Truth",
    description: "Stop lying to yourself — the healing starts where honesty begins.",
    audioUrl: "/audio/placeholder.mp3",
    workbookUrl: "/workbooks/placeholder.pdf",
    prompts: [
      "List 5 areas in your life where you have been avoiding truth.",
      "What truth are you ready to face?"
    ]
  },
  {
    week: 2,
    title: "Master Your Mindset",
    description: "Your thoughts dictate your reality; reprogram what no longer serves you.",
    audioUrl: "/audio/placeholder.mp3",
    workbookUrl: "/workbooks/placeholder.pdf",
    prompts: [
      "Identify 3 recurring negative thoughts.",
      "Rewrite them as empowering statements."
    ]
  },
  {
    week: 3,
    title: "Own Your Emotions",
    description: "Emotions are signals, not shackles — feel, process, and grow.",
    audioUrl: "/audio/placeholder.mp3",
    workbookUrl: "/workbooks/placeholder.pdf",
    prompts: [
      "Which emotion comes up the most? Why?",
      "How can you respond instead of react?"
    ]
  },
  {
    week: 4,
    title: "Set Boundaries Like a Boss",
    description: "Protect your energy. If it drains you, it’s out.",
    audioUrl: "/audio/placeholder.mp3",
    workbookUrl: "/workbooks/placeholder.pdf",
    prompts: [
      "Write down one boundary you’ve been avoiding.",
      "List the action steps to enforce it."
    ]
  },
  {
    week: 5,
    title: "Declutter Your Life",
    description: "Clear space, clear mind — physical and mental detox.",
    audioUrl: "/audio/placeholder.mp3",
    workbookUrl: "/workbooks/placeholder.pdf",
    prompts: [
      "Identify 3 possessions or habits weighing you down.",
      "Plan a removal/replacement strategy."
    ]
  },
  {
    week: 6,
    title: "Build Powerful Routines",
    description: "Your daily rituals are the architecture of your life.",
    audioUrl: "/audio/placeholder.mp3",
    workbookUrl: "/workbooks/placeholder.pdf",
    prompts: [
      "List current routines that empower you.",
      "Replace one unhelpful habit with a positive one."
    ]
  },
  {
    week: 7,
    title: "Invest in Yourself",
    description: "Education, health, relationships — your ROI is infinite.",
    audioUrl: "/audio/placeholder.mp3",
    workbookUrl: "/workbooks/placeholder.pdf",
    prompts
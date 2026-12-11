export const journey = {
  cover: {
    description: "A little road trip through my life, the things I've learned, and the person I'm becoming.",
    author: "A journey by Job Tantay",
  },
  opening: {
    label: "Mile 00 / The Departure",
    title: "Driving Through",
    year: "2026",
    subtitle: "A personal journey through mental health, stress, wellness, and growth.",
    body: "This little car represents my journey through 2026. As we travel along this road, I will share the things I have learned about mental health, the challenges I have carried, and the parts of my life I want to understand better.",
  },
  firstMile: {
    label: "Mile 01 / The First Stretch",
    title: "My Thoughts on Mental Health Stigma",
    body: "As I start down this road, I want to notice the assumptions I’ve picked up about mental health. What makes it hard to talk about how we’re doing, and what might make those conversations easier?",
  },
};

type Reflection = {
  id: string;
  distance: number;
  title: string;
  body: string;
  label?: string;
  position: "left" | "right" | "center";
};

type Milestone = {
  id: string;
  reflections: readonly Reflection[];
};

// Temporary prompts and example labels; replace these with the author's own reflections.
export const roadsideMessages = [
  { id: "get-over-it", text: "Just get over it" },
  { id: "handle-it", text: "Handle it yourself" },
  { id: "only-sadness", text: "It’s only sadness" },
] as const;

export const stressors = [
  { id: "academics", label: "Academic requirements" },
  { id: "internship", label: "Internship responsibilities" },
  { id: "projects", label: "Programming projects" },
  { id: "finances", label: "Financial responsibilities" },
  { id: "commitments", label: "Personal commitments" },
  { id: "future", label: "Expectations about the future" },
] as const;

export const wellnessStop = {
  sign: "The Well Stop",
  wheelLabel: "Wellness Wheel",
  prompt: "Where am I doing well? Where could I use more care? This space will hold my own ratings from 1 to 10 and three areas I want to focus on.",
};

export const milestones = [
  {
    id: "stigma",
    reflections: [
      {
        id: "assumptions",
        distance: 1410,
        position: "left",
        label: "Unlearning stigma",
        title: "Who put these signs here?",
        body: "What had I heard about mental health before this class? Which of those messages did I take for granted, and what helped me question them?",
      },
      {
        id: "right-to-care",
        distance: 2070,
        position: "right",
        title: "A kinder direction",
        body: "What did I find useful about learning to recognize stigma? How can that change the way I understand myself and others, and how can I speak up for everyone’s right to mental health care?",
      },
    ],
  },
  {
    id: "stress",
    reflections: [
      {
        id: "what-i-carry",
        distance: 2700,
        position: "left",
        label: "Stress capacity & stress load",
        title: "What goes on the roof?",
        body: "The luggage stands for demands I might be carrying. Capacity is how much I can manage at a given time. Which demands would I pack for this semester, and when did that load feel heavier?",
      },
      {
        id: "support",
        distance: 3520,
        position: "right",
        label: "The diathesis–stress model",
        title: "The grade beneath the wheels",
        body: "The climb stands for an underlying vulnerability that can interact with stress. It isn’t a diagnosis or a measurement. Where might rest, coping strategies, or support from others help me handle the load?",
      },
    ],
  },
  {
    id: "wellness",
    reflections: [
      {
        id: "service-stop",
        distance: 4240,
        position: "left",
        label: "A stop for wellness",
        title: "Pull in for a check-in",
        body: "A journey needs a place for upkeep. What parts of my life have been getting regular care, and which ones might need attention before I carry on?",
      },
      {
        id: "wellness-wheel",
        distance: 4395,
        position: "right",
        title: wellnessStop.wheelLabel,
        body: wellnessStop.prompt,
      },
    ],
  },
  {
    id: "arrival",
    reflections: [
      {
        id: "looking-back",
        distance: 5520,
        position: "center",
        label: "Final thoughts on MH–TBCY",
        title: "One last look in the mirror",
        body: "What have I taken away from this class? What did I enjoy, and what would have helped me learn or reflect more fully?",
      },
      {
        id: "carry-forward",
        distance: 6200,
        position: "center",
        label: "A note for 2027",
        title: "What will I carry forward?",
        body: "The road out of 2026 ends here. What do I want to keep practicing when the next year begins?",
      },
    ],
  },
] satisfies readonly Milestone[];

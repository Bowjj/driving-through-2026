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
    paragraphs: [
      "2026 has been a year full of surprises. There were situations I never prepared for and experiences that taught me unexpected lessons.",
      "This little car represents my journey throughout the year, carrying my experiences, responsibilities, struggles, and learnings.",
    ],
    bridge: "Life doesn't always go according to plan, but we still have to move forward.",
  },
  firstMile: {
    label: "Mile 01 / The First Stretch",
    title: "My Thoughts on Mental Health Stigma",
    body: "Before taking this class, I already understood that mental health could affect our daily lives. I thought our environment was one of the main reasons behind mental health struggles.",
  },
};

type Reflection = {
  id: string;
  distance: number;
  title: string;
  paragraphs?: string[];
  label?: string;
  quiet?: boolean;
  position: "left" | "right" | "center";
};

type Milestone = { id: string; reflections: readonly Reflection[] };

export const roadsideMessages = {
  assumptions: [
    { id: "get-over-it", text: "Just get over it" },
    { id: "handle-it", text: "Handle it yourself" },
    { id: "only-sadness", text: "It’s only sadness" },
  ],
  understanding: ["Listen first", "Ask, don’t assume", "Care is for everyone"],
} as const;

export const stressModel = {
  luggage: [
    { id: "first", label: "Internship responsibilities", loadAt: 2240 },
    { id: "second", label: "Employment uncertainty", loadAt: 2620 },
    { id: "third", label: "Future expectations", loadAt: 2870 },
  ],
  explanation: "The Diathesis–Stress Model describes how underlying vulnerabilities can interact with life stressors. Protective factors can help people cope.",
  capacity: "My current ability to handle stress. It can change with my circumstances.",
  road: "Unfamiliar situations outside my comfort zone.",
  susceptibility: "I tend to become irritated under pressure. This is an observation about how I react, not a diagnosis or a confirmed biological predisposition.",
  protection: "Physical activities and my willingness to learn from experiences help me cope.",
};

export const classQuote = "Ayawg patambal kay gasto ra.";

export const arrival = {
  next: "Next destination: 2027.",
  thanks: "Thank you for coming along on my journey.",
  sources: "Reflections informed by MH-TBCY class discussions. Design inspired by The Pudding’s emotion-wheel story.",
};

export const milestones: readonly Milestone[] = [
  {
    id: "stigma",
    reflections: [
      {
        id: "assumptions", distance: 1310, position: "left",
        label: "Unlearning stigma", title: "More than meets the eye",
        paragraphs: ["Throughout our discussions, I learned that mental health is influenced by different biological, psychological, and social factors. There is more to it than what we usually see or assume."],
      },
      {
        id: "listening", distance: 1640, position: "right",
        title: "Listen before judging",
        paragraphs: ["Understanding stigma taught me the importance of listening before judging. Public stigma can discourage people from seeking help, while self-stigma can make people feel ashamed of their own struggles."],
      },
      {
        id: "self-kindness", distance: 1840, position: "left", quiet: true,
        title: "Being kinder to myself",
        paragraphs: ["I want to apply this to myself by not being too harsh whenever things go wrong and learning to look at the brighter side without ignoring my feelings."],
      },
      {
        id: "right-to-care", distance: 2110, position: "right",
        title: "Care is for everyone",
        paragraphs: ["Everyone deserves access to mental health support regardless of their background or financial situation. I can help reduce stigma by listening, being understanding, and encouraging people to seek help without making them feel ashamed."],
      },
    ],
  },
  {
    id: "stress",
    reflections: [
      {
        id: "what-i-carry", distance: 2500, position: "left",
        label: "Stress capacity & stress load", title: "What goes on the roof?",
        paragraphs: [
          "My internship and uncertainty about life after graduation have been my biggest sources of stress this year.",
          "Being outside my comfort zone introduced me to a new learning curve. Sometimes, I wonder whether I will find a job after graduation or whether I am on the right path.",
        ],
      },
      {
        id: "learning-curve", distance: 2830, position: "right", quiet: true,
        title: "A lesson in every experience",
        paragraphs: ["However, one thing I am confident about is that every experience comes with a lesson that will help me develop myself."],
      },
      {
        id: "stress-model", distance: 3180, position: "left",
        label: "Reading the road", title: "The Diathesis–Stress Model",
        paragraphs: [stressModel.explanation],
      },
      {
        id: "support", distance: 3760, position: "right",
        title: "Finding a calmer stretch",
        paragraphs: [
          "I think I have been handling stress fairly well through physical activities. However, I still need to improve how I work under pressure because I tend to become easily irritated.",
          "I want to learn how to handle stressful situations calmly rather than reacting immediately.",
        ],
      },
    ],
  },
  {
    id: "wellness",
    reflections: [
      { id: "wellness-wheel", distance: 4370, position: "left", title: "My Wellness Wheel" },
      { id: "emotional-focus", distance: 4560, position: "right", label: "What I want to work on", title: "Emotional" },
      { id: "spiritual-focus", distance: 4670, position: "left", title: "Spiritual" },
      { id: "intellectual-focus", distance: 4780, position: "right", title: "Intellectual" },
      {
        id: "wellness-balance", distance: 4900, position: "left", quiet: true,
        title: "A balance that works for me",
        paragraphs: ["Overall, I feel that I have already found a balance that works for me. The main thing I want to improve is how I manage my emotions and respond to stress."],
      },
    ],
  },
  {
    id: "class-reflection",
    reflections: [
      {
        id: "looking-back", distance: 5080, position: "left",
        label: "Final thoughts on MH-TBCY", title: "One discussion stayed with me",
        paragraphs: [
          "What I enjoyed most was understanding the different factors that affect mental health and how Filipinos commonly perceive it.",
          "One discussion that stood out to me was when we talked about Filipino parents saying,",
        ],
      },
      {
        id: "family", distance: 5260, position: "right", quiet: true,
        title: "Closer to home",
        paragraphs: [
          "I found it funny because it was such a familiar example. At the same time, it made me realize the importance of mental health education.",
          "I'm glad that I learned about these topics because I now feel more prepared to understand and approach these situations within my own family.",
        ],
      },
      {
        id: "class-takeaway", distance: 5470, position: "left",
        title: "More understanding",
        paragraphs: [
          "My biggest takeaway is learning to become more understanding of myself and others.",
          "I appreciated how the class connected mental health concepts to real-life situations. More relatable examples and practical activities could make these discussions even more engaging.",
        ],
      },
    ],
  },
  {
    id: "arrival",
    reflections: [
      {
        id: "year-in-the-mirror", distance: 5640, position: "center",
        label: "The road ahead", title: "A year full of surprises",
        paragraphs: [
          "Looking back at 2026, I encountered many unexpected situations. I lost my motorcycle, had a big fight with my mom, and experienced problems I wasn't used to dealing with.",
          "Despite everything, I am still happy with how this year turned out.",
        ],
      },
      {
        id: "carry-forward", distance: 5870, position: "center", quiet: true,
        title: "What I want to carry into 2027",
        paragraphs: [
          "That is why I chose a road trip to represent my reflection. Life is full of surprises. Even when the road becomes difficult, we still have to move forward.",
          "As I enter the next chapter of my life in 2027, I hope to become more genuine, sincere, realistic, and capable of handling myself calmly.",
        ],
      },
      { id: "overlook", distance: 6200, position: "center", title: "The road continues." },
    ],
  },
];

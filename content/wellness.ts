export const wellnessStop = {
  sign: "The Well Stop",
  instruction: "Choose a slice of the roadside wheel or pick a dimension below.",
};

export const wellnessDimensions = [
  { id: "physical", name: "Physical", rating: 10, color: "#9eac8d", good: "Physical activities help me manage stress.", improve: "Maintain my consistency." },
  { id: "emotional", name: "Emotional", rating: 6, color: "#c68b72", good: "I recognize how I react to stressful situations.", improve: "Handle pressure and irritation more calmly." },
  { id: "intellectual", name: "Intellectual", rating: 8, color: "#b8c7c8", good: "My internship and programming experiences help me learn.", improve: "Become more curious and actively seek knowledge." },
  { id: "social", name: "Social", rating: 10, color: "#d5bf85", good: "I am satisfied with my relationships.", improve: "Continue nurturing meaningful connections." },
  { id: "spiritual", name: "Spiritual", rating: 7, color: "#b8a2a0", good: "I value my relationship with God.", improve: "Develop a stronger spiritual connection." },
  { id: "financial", name: "Financial", rating: 8, color: "#b6b58b", good: "I am learning to manage my money responsibly.", improve: "Maintain discipline and prepare for my future." },
  { id: "occupational", name: "Occupational", rating: 8, color: "#d3aa83", good: "My internship provides valuable experience.", improve: "Build confidence and improve under pressure." },
  { id: "environmental", name: "Environmental", rating: 9, color: "#94a99d", good: "I am comfortable with my surroundings.", improve: "Maintain a healthy environment for work and rest." },
] as const;

export type WellnessId = typeof wellnessDimensions[number]["id"];

export const wellnessFocus = {
  emotional: "I want to improve how I handle situations and respond to pressure. I want to practice pausing before reacting and become more patient with myself.",
  spiritual: "I want to strengthen my connection with God and make more intentional time for prayer and reflection.",
  intellectual: "I want to expand my knowledge, seek more information, and remain curious. I can learn independently while also asking for guidance from people with more experience.",
};

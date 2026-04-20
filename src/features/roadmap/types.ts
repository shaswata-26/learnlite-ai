export type DailyPlanItem = {
  day: number;
  topic: string;
  goal: string;
  estimatedMinutes: number;
  status: "pending" | "completed";
};

export type LearningPath = {
  _id: string;
  userId: string;
  subject: string;
  classLevel: string;
  preferredLanguage: string;
  level: "beginner" | "intermediate" | "advanced";
  weakTopics: string[];
  strongTopics: string[];
  recommendedTopics: string[];
  dailyPlan: DailyPlanItem[];
  studyTips: string[];
};

export type GenerateRoadmapPayload = {
  subject: string;
};

export type GenerateRoadmapResponse = {
  roadmap: LearningPath;
};
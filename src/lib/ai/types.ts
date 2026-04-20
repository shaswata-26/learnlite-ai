export type QuizAnalysisResult = {
  level: "beginner" | "intermediate" | "advanced";
  weakTopics: string[];
  strongTopics: string[];
  summary: string;
};

export type RoadmapGenerationResult = {
  subject: string;
  level: "beginner" | "intermediate" | "advanced";
  recommendedTopics: string[];
  dailyPlan: {
    day: number;
    topic: string;
    goal: string;
    estimatedMinutes: number;
  }[];
  studyTips: string[];
};

export type LessonGenerationResult = {
  title: string;
  explanation: string;
  keyPoints: string[];
  practiceQuestions: string[];
  recap: string;
};

export type PracticeGenerationResult = {
  topic: string;
  questions: {
    question: string;
    answer: string;
  }[];
};
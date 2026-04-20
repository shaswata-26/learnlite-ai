export type QuizQuestion = {
  _id?: string;
  question: string;
  options: string[];
  correctAnswer: string;
  difficulty: "easy" | "medium" | "hard";
  topic: string;
};

export type Quiz = {
  _id: string;
  title: string;
  subject: string;
  classLevel: string;
  questions: QuizQuestion[];
};

export type StartQuizResponse = {
  quiz: Quiz;
};

export type SubmitQuizPayload = {
  quizId: string;
  subject: string;
  answers: {
    questionIndex: number;
    selectedAnswer: string;
  }[];
};

export type QuizAnalysisResult = {
  level: "beginner" | "intermediate" | "advanced";
  weakTopics: string[];
  strongTopics: string[];
  summary: string;
};

export type QuizAttempt = {
  _id: string;
  userId: string;
  quizId: string;
  subject: string;
  score: number;
  totalQuestions: number;
  weakTopics: string[];
  strongTopics: string[];
  level: "beginner" | "intermediate" | "advanced";
  summary: string;
};

export type SubmitQuizResponse = {
  attempt: QuizAttempt;
};
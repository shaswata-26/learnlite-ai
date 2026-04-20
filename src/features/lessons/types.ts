export type GenerateLessonPayload = {
  subject: string;
  topic: string;
};

export type Lesson = {
  title: string;
  explanation: string;
  keyPoints: string[];
  practiceQuestions: string[];
  recap: string;
};

export type GenerateLessonResponse = {
  lesson: Lesson;
};
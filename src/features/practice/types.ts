export type GeneratePracticePayload = {
  subject: string;
  topic: string;
};

export type PracticeQuestion = {
  question: string;
  answer: string;
};

export type PracticeSet = {
  topic: string;
  questions: PracticeQuestion[];
};

export type GeneratePracticeResponse = {
  practice: PracticeSet;
};
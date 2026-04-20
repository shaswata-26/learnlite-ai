import { z } from "zod";

export const submitQuizSchema = z.object({
  quizId: z.string().min(1, "Quiz ID is required"),
  subject: z.string().min(1, "Subject is required"),
  answers: z
    .array(
      z.object({
        questionIndex: z.number(),
        selectedAnswer: z.string().min(1, "Answer is required"),
      })
    )
    .min(1, "At least one answer is required"),
});
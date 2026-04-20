import { connectToDatabase } from "@/src/lib/db/db";
import { errorResponse, successResponse } from "@/src/lib/utils/response";
import { getCurrentUserFromCookie } from "@/src/lib/auth/current-user";
import { submitQuizSchema } from "@/src/features/quiz/validations";
import QuizModel from "@/src/models/Quiz";
import QuizAttemptModel from "@/src/models/QuizAttempt";
import { analyzeQuizWithGemini } from "@/src/lib/ai/service";
import type { QuizAnalysisResult } from "@/src/lib/ai/types";

export async function POST(req: Request) {
  try {
    await connectToDatabase();

    const decoded = await getCurrentUserFromCookie();
    if (!decoded) {
      return errorResponse("Unauthorized", 401);
    }

    const body = await req.json();
    const parsed = submitQuizSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message || "Invalid input", 400);
    }

    const { quizId, subject, answers } = parsed.data;

    const quiz = await QuizModel.findById(quizId);
    if (!quiz) {
      return errorResponse("Quiz not found", 404);
    }

    const evaluatedAnswers = answers.map((answer) => {
      const question = quiz.questions[answer.questionIndex];

      if (!question) {
        return {
          questionIndex: answer.questionIndex,
          selectedAnswer: answer.selectedAnswer,
          correctAnswer: "",
          topic: "Unknown",
          isCorrect: false,
        };
      }

      return {
        questionIndex: answer.questionIndex,
        selectedAnswer: answer.selectedAnswer,
        correctAnswer: question.correctAnswer,
        topic: question.topic,
        isCorrect: answer.selectedAnswer === question.correctAnswer,
      };
    });

    const score = evaluatedAnswers.filter((item) => item.isCorrect).length;
    const totalQuestions = quiz.questions.length;

    const topicMap = new Map<string, { topic: string; correct: number; total: number }>();

    evaluatedAnswers.forEach((answer) => {
      const existing = topicMap.get(answer.topic) || {
        topic: answer.topic,
        correct: 0,
        total: 0,
      };

      existing.total += 1;
      if (answer.isCorrect) {
        existing.correct += 1;
      }

      topicMap.set(answer.topic, existing);
    });

    const topicBreakdown = Array.from(topicMap.values());

    let analysis: QuizAnalysisResult = {
      level: "beginner",
      weakTopics: topicBreakdown
        .filter((item) => item.correct < item.total)
        .map((item) => item.topic),
      strongTopics: topicBreakdown
        .filter((item) => item.correct === item.total)
        .map((item) => item.topic),
      summary: "The student has completed the diagnostic quiz.",
    };

    try {
      const aiAnalysis = await analyzeQuizWithGemini({
        subject,
        classLevel: quiz.classLevel,
        score,
        totalQuestions,
        topicBreakdown,
      });

      analysis = aiAnalysis;
    } catch (aiError) {
      console.error("Gemini analysis fallback used:", aiError);

      const percentage = (score / totalQuestions) * 100;

      analysis.level =
        percentage >= 80
          ? "advanced"
          : percentage >= 50
          ? "intermediate"
          : "beginner";

      analysis.summary = `The student scored ${score} out of ${totalQuestions} and needs improvement in weaker topics.`;
    }

    const attempt = await QuizAttemptModel.create({
      userId: decoded.userId,
      quizId,
      subject,
      score,
      totalQuestions,
      answers: evaluatedAnswers,
      weakTopics: analysis.weakTopics,
      strongTopics: analysis.strongTopics,
      level: analysis.level,
      summary: analysis.summary,
    });

    return successResponse(
      {
        attempt,
      },
      "Quiz submitted successfully"
    );
  } catch (error) {
    console.error("Submit quiz error:", error);
    return errorResponse("Failed to submit quiz", 500);
  }
}
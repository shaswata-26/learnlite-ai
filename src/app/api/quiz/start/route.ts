import { connectToDatabase } from "@/src/lib/db/db";
import { errorResponse, successResponse } from "@/src/lib/utils/response";
import { getCurrentUserFromCookie } from "@/src/lib/auth/current-user";
import QuizModel from "@/src/models/Quiz";
import { defaultQuizzes } from "@/src/lib/seed/quizzes";

function normalizeClassLevel(value: string) {
  const trimmed = value.trim();

  if (trimmed === "10") return "Class 10";
  if (trimmed.toLowerCase() === "class 10") return "Class 10";

  return trimmed;
}

export async function GET(req: Request) {
  try {
    await connectToDatabase();

    const decoded = await getCurrentUserFromCookie();
    if (!decoded) {
      return errorResponse("Unauthorized", 401);
    }

    const { searchParams } = new URL(req.url);
    const subject = searchParams.get("subject") || "Mathematics";
    const rawClassLevel = searchParams.get("classLevel") || "Class 10";
    const classLevel = normalizeClassLevel(rawClassLevel);

    let quiz = await QuizModel.findOne({ subject, classLevel });

    if (!quiz) {
      const matchingSeed = defaultQuizzes.find(
        (item) => item.subject === subject && item.classLevel === classLevel
      );

      if (matchingSeed) {
        quiz = await QuizModel.create(matchingSeed);
      }
    }

    if (!quiz) {
      return errorResponse("Quiz not found for this subject and level", 404);
    }

    return successResponse(
      { quiz },
      "Quiz started successfully"
    );
  } catch (error) {
    console.error("Start quiz error:", error);
    return errorResponse("Failed to start quiz", 500);
  }
}
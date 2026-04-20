import { connectToDatabase } from "@/src/lib/db/db";
import { getCurrentUserFromCookie } from "@/src/lib/auth/current-user";
import { errorResponse, successResponse } from "@/src/lib/utils/response";
import StudentProfileModel from "@/src/models/StudentProfile";
import QuizAttemptModel from "@/src/models/QuizAttempt";
import { generateLessonWithGemini } from "@/src/lib/ai/service";

export async function POST(req: Request) {
  try {
    await connectToDatabase();

    const decoded = await getCurrentUserFromCookie();
    if (!decoded) {
      return errorResponse("Unauthorized", 401);
    }

    const body = await req.json();
    const { subject, topic } = body as { subject: string; topic: string };

    if (!subject || !topic) {
      return errorResponse("subject and topic are required", 400);
    }

    const profile = await StudentProfileModel.findOne({
      userId: decoded.userId,
    });

    if (!profile) {
      return errorResponse("Student profile not found", 404);
    }

    const latestAttempt = await QuizAttemptModel.findOne({
      userId: decoded.userId,
      subject,
    }).sort({ createdAt: -1 });

    const level = latestAttempt?.level || "beginner";

    let lesson = {
      title: `Introduction to ${topic}`,
      explanation: `${topic} is an important concept in ${subject}. Start by understanding the basics and then practice simple examples.`,
      keyPoints: [
        `${topic} is a core concept in ${subject}`,
        `Learn the basic rules of ${topic}`,
        `Practice simple examples first`,
      ],
      practiceQuestions: [
        `What do you understand about ${topic}?`,
        `Solve one beginner-level example of ${topic}.`,
        `Why is ${topic} important in ${subject}?`,
      ],
      recap: `${topic} becomes easier when you learn the basics and practice regularly.`,
    };

    try {
      lesson = await generateLessonWithGemini({
        subject,
        topic,
        classLevel: profile.classLevel,
        preferredLanguage: profile.preferredLanguage,
        level,
      });
    } catch (aiError) {
      console.error("Gemini lesson fallback used:", aiError);
    }

    return successResponse(
      {
        lesson,
      },
      "Lesson generated successfully"
    );
  } catch (error) {
    console.error("Generate lesson error:", error);
    return errorResponse("Failed to generate lesson", 500);
  }
}
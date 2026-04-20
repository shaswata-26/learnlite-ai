import { connectToDatabase } from "@/src/lib/db/db";
import { getCurrentUserFromCookie } from "@/src/lib/auth/current-user";
import { errorResponse, successResponse } from "@/src/lib/utils/response";
import StudentProfileModel from "@/src/models/StudentProfile";
import QuizAttemptModel from "@/src/models/QuizAttempt";
import { generatePracticeWithGemini } from "@/src/lib/ai/service";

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

    let practice = {
      topic,
      questions: [
        {
          question: `What is one important concept in ${topic}?`,
          answer: `A basic idea of ${topic}`,
        },
        {
          question: `Why is ${topic} useful in ${subject}?`,
          answer: `${topic} helps solve subject-related problems`,
        },
        {
          question: `Give one beginner example related to ${topic}.`,
          answer: `A simple practice example of ${topic}`,
        },
        {
          question: `What should a student revise in ${topic}?`,
          answer: `Core rules and simple examples`,
        },
        {
          question: `How can you improve in ${topic}?`,
          answer: `Practice regularly and review mistakes`,
        },
      ],
    };

    try {
      practice = await generatePracticeWithGemini({
        subject,
        topic,
        classLevel: profile.classLevel,
        preferredLanguage: profile.preferredLanguage,
        level,
      });
    } catch (aiError) {
      console.error("Gemini practice fallback used:", aiError);
    }

    return successResponse(
      {
        practice,
      },
      "Practice generated successfully"
    );
  } catch (error) {
    console.error("Generate practice error:", error);
    return errorResponse("Failed to generate practice", 500);
  }
}
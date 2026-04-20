import { connectToDatabase } from "@/src/lib/db/db";
import { getCurrentUserFromCookie } from "@/src/lib/auth/current-user";
import { errorResponse, successResponse } from "@/src/lib/utils/response";
import { generateRoadmapSchema } from "@/src/features/roadmap/validations";
import StudentProfileModel from "@/src/models/StudentProfile";
import QuizAttemptModel from "@/src/models/QuizAttempt";
import LearningPathModel from "@/src/models/LearningPath";
import ProgressModel from "@/src/models/Progress";
import { generateRoadmapWithGemini } from "@/src/lib/ai/service";

export async function POST(req: Request) {
  try {
    await connectToDatabase();

    const decoded = await getCurrentUserFromCookie();
    if (!decoded) {
      return errorResponse("Unauthorized", 401);
    }

    const body = await req.json();
    const parsed = generateRoadmapSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message || "Invalid input", 400);
    }

    const { subject } = parsed.data;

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

    if (!latestAttempt) {
      return errorResponse("Please complete the diagnostic quiz first", 400);
    }

    let roadmapData = {
      subject,
      level: latestAttempt.level,
      recommendedTopics:
        latestAttempt.weakTopics.length > 0
          ? latestAttempt.weakTopics
          : latestAttempt.strongTopics.slice(0, 3),
      dailyPlan: Array.from({ length: 7 }).map((_, index) => ({
        day: index + 1,
        topic:
          latestAttempt.weakTopics[index % Math.max(latestAttempt.weakTopics.length, 1)] ||
          subject,
        goal: `Practice and improve ${subject} concepts`,
        estimatedMinutes: profile.dailyStudyMinutes,
      })),
      studyTips: [
        "Revise weak topics daily",
        "Practice a few questions after every lesson",
        "Track mistakes and revisit them",
      ],
    };

    try {
      const aiRoadmap = await generateRoadmapWithGemini({
        subject,
        classLevel: profile.classLevel,
        preferredLanguage: profile.preferredLanguage,
        dailyStudyMinutes: profile.dailyStudyMinutes,
        level: latestAttempt.level,
        weakTopics: latestAttempt.weakTopics,
        strongTopics: latestAttempt.strongTopics,
      });

      roadmapData = aiRoadmap;
    } catch (aiError) {
      console.error("Gemini roadmap fallback used:", aiError);
    }

    const savedRoadmap = await LearningPathModel.findOneAndUpdate(
      {
        userId: decoded.userId,
        subject,
      },
      {
        userId: decoded.userId,
        subject,
        classLevel: profile.classLevel,
        preferredLanguage: profile.preferredLanguage,
        level: roadmapData.level,
        weakTopics: latestAttempt.weakTopics,
        strongTopics: latestAttempt.strongTopics,
        recommendedTopics: roadmapData.recommendedTopics,
        dailyPlan: roadmapData.dailyPlan.map((item) => ({
          ...item,
          status: "pending",
        })),
        studyTips: roadmapData.studyTips,
      },
      {
        new: true,
        upsert: true,
      }
    );

    const totalDays = savedRoadmap.dailyPlan.length;
    const completedDays = savedRoadmap.dailyPlan.filter(
      (item) => item.status === "completed"
    ).length;
    const pendingDays = totalDays - completedDays;
    const completionPercentage =
      totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;

    await ProgressModel.findOneAndUpdate(
      {
        userId: decoded.userId,
        roadmapId: savedRoadmap._id,
      },
      {
        userId: decoded.userId,
        roadmapId: savedRoadmap._id,
        totalDays,
        completedDays,
        pendingDays,
        completionPercentage,
      },
      {
        new: true,
        upsert: true,
      }
    );

    return successResponse(
      {
        roadmap: savedRoadmap,
      },
      "Roadmap generated successfully",
      201
    );
  } catch (error) {
    console.error("Generate roadmap error:", error);
    return errorResponse("Failed to generate roadmap", 500);
  }
}
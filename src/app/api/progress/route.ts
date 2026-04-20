import { connectToDatabase } from "@/src/lib/db/db";
import { getCurrentUserFromCookie } from "@/src/lib/auth/current-user";
import { errorResponse, successResponse } from "@/src/lib/utils/response";
import LearningPathModel from "@/src/models/LearningPath";
import ProgressModel from "@/src/models/Progress";

export async function GET(req: Request) {
  try {
    await connectToDatabase();

    const decoded = await getCurrentUserFromCookie();
    if (!decoded) {
      return errorResponse("Unauthorized", 401);
    }

    const { searchParams } = new URL(req.url);
    const subject = searchParams.get("subject") || "Mathematics";

    const roadmap = await LearningPathModel.findOne({
      userId: decoded.userId,
      subject,
    });

    if (!roadmap) {
      return errorResponse("Roadmap not found", 404);
    }

    let progress = await ProgressModel.findOne({
      userId: decoded.userId,
      roadmapId: roadmap._id,
    });

    if (!progress) {
      const totalDays = roadmap.dailyPlan.length;
      const completedDays = roadmap.dailyPlan.filter(
        (item) => item.status === "completed"
      ).length;
      const pendingDays = totalDays - completedDays;
      const completionPercentage =
        totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;

      progress = await ProgressModel.create({
        userId: decoded.userId,
        roadmapId: roadmap._id,
        totalDays,
        completedDays,
        pendingDays,
        completionPercentage,
      });
    }

    return successResponse(
      {
        progress,
      },
      "Progress fetched successfully"
    );
  } catch (error) {
    console.error("Get progress error:", error);
    return errorResponse("Failed to fetch progress", 500);
  }
}

export async function PATCH(req: Request) {
  try {
    await connectToDatabase();

    const decoded = await getCurrentUserFromCookie();
    if (!decoded) {
      return errorResponse("Unauthorized", 401);
    }

    const body = await req.json();
    const { roadmapId, day, status } = body as {
      roadmapId: string;
      day: number;
      status: "pending" | "completed";
    };

    if (!roadmapId || !day || !status) {
      return errorResponse("roadmapId, day and status are required", 400);
    }

    const roadmap = await LearningPathModel.findOne({
      _id: roadmapId,
      userId: decoded.userId,
    });

    if (!roadmap) {
      return errorResponse("Roadmap not found", 404);
    }

    const planItem = roadmap.dailyPlan.find((item) => item.day === day);

    if (!planItem) {
      return errorResponse("Day not found in roadmap", 404);
    }

    planItem.status = status;

    await roadmap.save();

    const totalDays = roadmap.dailyPlan.length;
    const completedDays = roadmap.dailyPlan.filter(
      (item) => item.status === "completed"
    ).length;
    const pendingDays = totalDays - completedDays;
    const completionPercentage =
      totalDays > 0 ? Math.round((completedDays / totalDays) * 100) : 0;

    const progress = await ProgressModel.findOneAndUpdate(
      {
        userId: decoded.userId,
        roadmapId: roadmap._id,
      },
      {
        userId: decoded.userId,
        roadmapId: roadmap._id,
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
        roadmap,
        progress,
      },
      "Progress updated successfully"
    );
  } catch (error) {
    console.error("Update progress error:", error);
    return errorResponse("Failed to update progress", 500);
  }
}
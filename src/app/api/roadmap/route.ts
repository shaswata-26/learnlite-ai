import { connectToDatabase } from "@/src/lib/db/db";
import { getCurrentUserFromCookie } from "@/src/lib/auth/current-user";
import { errorResponse, successResponse } from "@/src/lib/utils/response";
import LearningPathModel from "@/src/models/LearningPath";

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

    return successResponse(
      {
        roadmap,
      },
      "Roadmap fetched successfully"
    );
  } catch (error) {
    console.error("Get roadmap error:", error);
    return errorResponse("Failed to fetch roadmap", 500);
  }
}
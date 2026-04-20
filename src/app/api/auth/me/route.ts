import { connectToDatabase } from "@/src/lib/db/db";
import { getCurrentUserFromCookie } from "@/src/lib/auth/current-user";
import { errorResponse, successResponse } from "@/src/lib/utils/response";
import UserModel from "@/src/models/User";

export async function GET() {
  try {
    await connectToDatabase();

    const decoded = await getCurrentUserFromCookie();
    if (!decoded) {
      return errorResponse("Unauthorized", 401);
    }

    const user = await UserModel.findById(decoded.userId).select("-password");
    if (!user) {
      return errorResponse("User not found", 404);
    }

    return successResponse({ user }, "Current user fetched");
  } catch (error) {
    console.error("Me error:", error);
    return errorResponse("Failed to fetch current user", 500);
  }
}
import { connectToDatabase } from "@/src/lib/db/db";
import { getCurrentUserFromCookie } from "@/src/lib/auth/current-user";
import { errorResponse, successResponse } from "@/src/lib/utils/response";
import StudentProfileModel from "@/src/models/StudentProfile";
import { studentProfileSchema } from "@/src/features/profile/validations";

export async function GET() {
  try {
    await connectToDatabase();

    const decoded = await getCurrentUserFromCookie();
    if (!decoded) {
      return errorResponse("Unauthorized", 401);
    }

    const profile = await StudentProfileModel.findOne({
      userId: decoded.userId,
    });

    return successResponse({ profile }, "Profile fetched");
  } catch (error) {
    console.error("Get profile error:", error);
    return errorResponse("Failed to fetch profile", 500);
  }
}

export async function POST(req: Request) {
  try {
    await connectToDatabase();

    const decoded = await getCurrentUserFromCookie();
    if (!decoded) {
      return errorResponse("Unauthorized", 401);
    }

    const body = await req.json();
    const parsed = studentProfileSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message || "Invalid input", 400);
    }

    const profile = await StudentProfileModel.findOneAndUpdate(
      { userId: decoded.userId },
      { ...parsed.data, userId: decoded.userId },
      { new: true, upsert: true }
    );

    return successResponse({ profile }, "Profile saved successfully", 201);
  } catch (error) {
    console.error("Save profile error:", error);
    return errorResponse("Failed to save profile", 500);
  }
}
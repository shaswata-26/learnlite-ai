import { clearAuthCookie } from "@/src/lib/auth/session";
import { successResponse } from "@/src/lib/utils/response";

export async function POST() {
  await clearAuthCookie();
  return successResponse(null, "Logout successful");
}
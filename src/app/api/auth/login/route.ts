import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/src/lib/db/db";
import { errorResponse, successResponse } from "@/src/lib/utils/response";
import UserModel from "@/src/models/User";
import { loginSchema } from "@/src/features/auth/validations";
import { setAuthCookie } from "@/src/lib/auth/session";

export async function POST(req: Request) {
  try {
    await connectToDatabase();

    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message || "Invalid input", 400);
    }

    const { email, password } = parsed.data;

    const user = await UserModel.findOne({ email });
    if (!user) {
      return errorResponse("Invalid email or password", 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return errorResponse("Invalid email or password", 401);
    }

    await setAuthCookie({
      userId: user._id.toString(),
      email: user.email,
    });

    return successResponse(
      {
        user: {
          _id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      "Login successful"
    );
  } catch (error) {
    console.error("Login error:", error);
    return errorResponse("Failed to login", 500);
  }
}
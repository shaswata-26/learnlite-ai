import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/src/lib/db/db";
import { errorResponse, successResponse } from "@/src/lib/utils/response";
import UserModel from "@/src/models/User";
import { registerSchema } from "@/src/features/auth/validations";
import { setAuthCookie } from "@/src/lib/auth/session";

export async function POST(req: Request) {
  try {
    await connectToDatabase();

    const body = await req.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message || "Invalid input", 400);
    }

    const { name, email, password } = parsed.data;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return errorResponse("User already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await UserModel.create({
      name,
      email,
      password: hashedPassword,
      role: "student",
    });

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
      "Registration successful",
      201
    );
  } catch (error) {
    console.error("Register error:", error);
    return errorResponse("Failed to register user", 500);
  }
}
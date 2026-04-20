import { errorResponse, successResponse } from "@/src/lib/utils/response";
import { analyzeQuizWithGemini } from "@/src/lib/ai/service";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const result = await analyzeQuizWithGemini(body);

    return successResponse(
      {
        analysis: result,
      },
      "Quiz analyzed successfully"
    );
  } catch (error) {
    console.error("Analyze quiz AI error:", error);
    return errorResponse("Failed to analyze quiz", 500);
  }
}
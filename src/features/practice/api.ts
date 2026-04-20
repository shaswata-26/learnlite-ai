import type {
  GeneratePracticePayload,
  GeneratePracticeResponse,
} from "./types";

export async function generatePractice(payload: GeneratePracticePayload) {
  const res = await fetch("/api/practice/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to generate practice");
  }

  return data as {
    success: boolean;
    message: string;
    data: GeneratePracticeResponse;
  };
}
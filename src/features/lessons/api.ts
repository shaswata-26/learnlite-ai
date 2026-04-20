import type { GenerateLessonPayload, GenerateLessonResponse } from "./types";

export async function generateLesson(payload: GenerateLessonPayload) {
  const res = await fetch("/api/lessons/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to generate lesson");
  }

  return data as {
    success: boolean;
    message: string;
    data: GenerateLessonResponse;
  };
}
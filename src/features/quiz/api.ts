import type {
  StartQuizResponse,
  SubmitQuizPayload,
  SubmitQuizResponse,
} from "./types";

export async function startQuiz(subject = "Mathematics", classLevel = "Class 10") {
  const res = await fetch(
    `/api/quiz/start?subject=${encodeURIComponent(subject)}&classLevel=${encodeURIComponent(classLevel)}`
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(
      data.message || `Failed to start ${subject} quiz for ${classLevel}`
    );
  }

  return data as {
    success: boolean;
    message: string;
    data: StartQuizResponse;
  };
}

export async function submitQuiz(payload: SubmitQuizPayload) {
  const res = await fetch("/api/quiz/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to submit quiz");
  }

  return data as {
    success: boolean;
    message: string;
    data: SubmitQuizResponse;
  };
}
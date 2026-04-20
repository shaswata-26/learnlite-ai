import type { UpdateProgressPayload } from "./types";

export async function getProgress(subject = "Mathematics") {
  const res = await fetch(`/api/progress?subject=${encodeURIComponent(subject)}`);

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch progress");
  }

  return data;
}

export async function updateProgress(payload: UpdateProgressPayload) {
  const res = await fetch("/api/progress", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update progress");
  }

  return data;
}
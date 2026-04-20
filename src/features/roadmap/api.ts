import type { GenerateRoadmapResponse } from "./types";

export async function generateRoadmap(subject = "Mathematics") {
  const res = await fetch("/api/roadmap/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ subject }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to generate roadmap");
  }

  return data as {
    success: boolean;
    message: string;
    data: GenerateRoadmapResponse;
  };
}

export async function getRoadmap(subject = "Mathematics") {
  const res = await fetch(`/api/roadmap?subject=${encodeURIComponent(subject)}`);

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch roadmap");
  }

  return data as {
    success: boolean;
    message: string;
    data: GenerateRoadmapResponse;
  };
}
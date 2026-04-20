import type { StudentProfilePayload } from "./types";

export async function saveProfile(payload: StudentProfilePayload) {
  const res = await fetch("/api/profile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to save profile");
  }

  return data;
}

export async function getProfile() {
  const res = await fetch("/api/profile", {
    credentials: "include",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch profile");
  }

  return data;
}
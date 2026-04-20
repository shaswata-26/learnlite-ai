import type {
  ApiResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from "@/src/features/auth/types";

export async function registerUser(
  payload: RegisterPayload
): Promise<ApiResponse<{ user: AuthUser }>> {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data: ApiResponse<{ user: AuthUser }> = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
}

export async function loginUser(
  payload: LoginPayload
): Promise<ApiResponse<{ user: AuthUser }>> {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data: ApiResponse<{ user: AuthUser }> = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
}

export async function getCurrentUser(): Promise<ApiResponse<{ user: AuthUser }>> {
  const res = await fetch("/api/auth/me", {
    method: "GET",
    credentials: "include",
  });

  const data: ApiResponse<{ user: AuthUser }> = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch current user");
  }

  return data;
}

export async function logoutUser(): Promise<void> {
  const res = await fetch("/api/auth/logout", {
    method: "POST",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Logout failed");
  }
}
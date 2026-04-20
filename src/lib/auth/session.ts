import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME } from "./cookies";
import { signJwt } from "./jwt";

export async function setAuthCookie(payload: { userId: string; email: string }) {
  const cookieStore = await cookies();
  const token = signJwt(payload);

  cookieStore.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE_NAME, "", {
    httpOnly: true,
    expires: new Date(0),
    path: "/",
  });
}
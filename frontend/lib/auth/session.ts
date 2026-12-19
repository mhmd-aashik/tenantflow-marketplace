import "server-only";

import { cookies } from "next/headers";

import { AUTH_COOKIE_NAME } from "./constants";
import type { Session } from "@/types/auth";

export async function setSession(
  accessToken: string,
  expiresIn: number,
): Promise<void> {
  const cookieStore = await cookies();

  // Align cookie lifetime with backend JWT expiration.
  cookieStore.set(AUTH_COOKIE_NAME, accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: expiresIn,
  });
}

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();

  const accessToken = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!accessToken) {
    return null;
  }

  return { accessToken };
}

export async function getAccessToken(): Promise<string | null> {
  const session = await getSession();

  return session?.accessToken ?? null;
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.delete(AUTH_COOKIE_NAME);
}

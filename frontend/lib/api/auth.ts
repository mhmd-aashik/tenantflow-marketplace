import "server-only";

import { api } from "./client";

import type { AuthResponse, LoginInput, RegisterInput } from "@/types/auth";

export function login(input: LoginInput): Promise<AuthResponse> {
  return api<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function register(input: RegisterInput): Promise<AuthResponse> {
  return api<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

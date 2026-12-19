import { NextResponse } from "next/server";

import { login } from "@/lib/api/auth";
import { setSession } from "@/lib/auth/session";
import { validateOrigin } from "@/lib/auth/origin";
import { handleApiError } from "@/lib/api/error-response";

import type { LoginInput } from "@/types/auth";

export async function POST(request: Request): Promise<NextResponse> {
  try {
    validateOrigin(request);

    const input: LoginInput = await request.json();

    const result = await login(input);

    await setSession(result.accessToken, result.expiresIn);

    // Never expose the access token in the response body.
    return NextResponse.json(
      {
        user: result.user,
      },
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}

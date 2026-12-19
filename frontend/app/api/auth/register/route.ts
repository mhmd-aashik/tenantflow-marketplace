import { NextResponse } from "next/server";

import { register } from "@/lib/api/auth";
import { setSession } from "@/lib/auth/session";
import { validateOrigin } from "@/lib/auth/origin";
import { handleApiError } from "@/lib/api/error-response";

import type { RegisterInput } from "@/types/auth";

export async function POST(request: Request): Promise<NextResponse> {
  try {
    validateOrigin(request);

    const input: RegisterInput = await request.json();

    const result = await register(input);

    await setSession(result.accessToken, result.expiresIn);

    return NextResponse.json(
      {
        user: result.user,
      },
      { status: 201 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}

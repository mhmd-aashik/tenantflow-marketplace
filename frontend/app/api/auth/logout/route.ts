import { NextResponse } from "next/server";

import { clearSession } from "@/lib/auth/session";
import { clearActiveTenant } from "@/lib/auth/tenant-session";
import { validateOrigin } from "@/lib/auth/origin";
import { handleApiError } from "@/lib/api/error-response";

export async function POST(request: Request): Promise<NextResponse> {
  try {
    validateOrigin(request);

    await clearSession();
    await clearActiveTenant();

    return new NextResponse(null, {
      status: 204,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

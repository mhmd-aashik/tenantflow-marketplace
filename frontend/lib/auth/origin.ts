import "server-only";

import { env } from "@/lib/config/env";
import { ApiError } from "@/lib/api/api-error";

export function validateOrigin(request: Request): void {
  const origin = request.headers.get("origin");

  // Reject cross-origin authentication mutations.
  if (origin !== env.appOrigin) {
    throw new ApiError(403, ["Invalid request origin"]);
  }
}

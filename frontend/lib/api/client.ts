import "server-only";

import { env } from "@/lib/config/env";
import { ApiError } from "./api-error";
import type { ApiErrorResponse } from "@/types/api";

interface ApiOptions extends RequestInit {
  token?: string;
  tenantId?: string;
}

export async function api<T>(
  endpoint: string,
  options: ApiOptions = {},
): Promise<T> {
  const {
    token,
    tenantId,
    headers: customHeaders,
    ...requestOptions
  } = options;

  const headers = new Headers(customHeaders);

  headers.set("Accept", "application/json");

  if (requestOptions.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  // Forward authentication and tenant context when required.
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  if (tenantId) {
    headers.set("x-tenant-id", tenantId);
  }

  const path = endpoint.replace(/^\/+/, "");

  const response = await fetch(`${env.apiUrl}/${path}`, {
    ...requestOptions,
    headers,
    cache: "no-store",
    signal: requestOptions.signal ?? AbortSignal.timeout(10000),
  });

  // Preserve backend HTTP errors and validation messages.
  if (!response.ok) {
    const error: ApiErrorResponse | null = await response
      .json()
      .catch(() => null);

    const message = error?.message ?? response.statusText;

    throw new ApiError(
      response.status,
      Array.isArray(message) ? message : [message],
    );
  }

  // DELETE endpoints may return an empty response.
  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

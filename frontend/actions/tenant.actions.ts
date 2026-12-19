"use server";

import { revalidatePath } from "next/cache";

import { requireSession } from "@/lib/auth/require-session";
import { createTenant } from "@/lib/api/tenants";
import { ApiError } from "@/lib/api/api-error";

import type { CreateTenantInput } from "@/types/tenant";

export async function createTenantAction(input: CreateTenantInput) {
  const { accessToken } = await requireSession();

  try {
    const tenant = await createTenant(accessToken, input);

    revalidatePath("/dashboard");

    return {
      success: true as const,
      data: tenant,
    };
  } catch (error) {
    return {
      success: false as const,
      message:
        error instanceof ApiError && error.statusCode < 500
          ? error.message
          : "Unable to create shop",
    };
  }
}

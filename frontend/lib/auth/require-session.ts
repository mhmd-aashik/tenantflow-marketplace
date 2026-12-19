import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";

import { getAccessToken } from "./session";
import { getMyTenants } from "@/lib/api/tenants";
import { ApiError } from "@/lib/api/api-error";

export const requireSession = cache(async () => {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    redirect("/login");
  }

  try {
    const tenants = await getMyTenants(accessToken);

    return {
      accessToken,
      tenants,
    };
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 401) {
      redirect("/login");
    }

    throw error;
  }
});

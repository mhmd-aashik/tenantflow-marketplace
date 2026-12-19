import "server-only";

import { cookies } from "next/headers";
import { TENANT_COOKIE_NAME } from "./constants";

export async function getActiveTenantId() {
  return (await cookies()).get(TENANT_COOKIE_NAME)?.value ?? null;
}

export async function setActiveTenantId(tenantId: string) {
  (await cookies()).set(TENANT_COOKIE_NAME, tenantId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
}

export async function clearActiveTenant() {
  (await cookies()).delete(TENANT_COOKIE_NAME);
}

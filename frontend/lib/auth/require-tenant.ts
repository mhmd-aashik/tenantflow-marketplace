import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";

import { requireSession } from "./require-session";
import { getActiveTenantId } from "./tenant-session";
import { getCurrentTenant } from "@/lib/api/tenants";

export const resolveTenant = cache(async () => {
  const { accessToken, tenants } = await requireSession();
  const activeTenantId = await getActiveTenantId();

  const tenant =
    tenants.find((item) => item.id === activeTenantId) ?? tenants[0];

  if (!tenant) return null;

  const context = await getCurrentTenant(accessToken, tenant.id);

  return {
    accessToken,
    tenant,
    context,
  };
});

export async function requireTenant() {
  const result = await resolveTenant();

  if (!result) redirect("/dashboard");

  return result;
}

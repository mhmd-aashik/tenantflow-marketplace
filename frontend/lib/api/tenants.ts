import "server-only";

import { api } from "./client";

import type {
  Tenant,
  TenantMembership,
  TenantContext,
  CreateTenantInput,
} from "@/types/tenant";

export function getTenants(): Promise<Tenant[]> {
  return api<Tenant[]>("/tenants");
}

export function getMyTenants(token: string): Promise<TenantMembership[]> {
  return api<TenantMembership[]>("/tenants/me", {
    token,
  });
}

export function getCurrentTenant(
  token: string,
  tenantId: string,
): Promise<TenantContext> {
  return api<TenantContext>("/tenants/current", {
    token,
    tenantId,
  });
}

export function createTenant(
  token: string,
  input: CreateTenantInput,
): Promise<Tenant> {
  return api<Tenant>("/tenants", {
    method: "POST",
    token,
    body: JSON.stringify(input),
  });
}

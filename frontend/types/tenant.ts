export type TenantRole = "OWNER" | "ADMIN" | "MEMBER";

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
  createdAt: string;
}

export interface TenantMembership {
  id: string;
  name: string;
  slug: string;
  role: TenantRole;
}

export interface TenantContext {
  tenantId: string;
  userId: string;
  role: TenantRole;
}

export interface CreateTenantInput {
  name: string;
  slug: string;
}

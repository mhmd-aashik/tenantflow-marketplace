import { tenantRole } from '../../database/schema/index.js';

export type TenantRole = (typeof tenantRole.enumValues)[number];

export interface TenantContext {
  tenantId: string;
  userId: string;
  role: TenantRole;
}

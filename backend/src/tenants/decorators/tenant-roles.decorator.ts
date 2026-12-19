import { SetMetadata } from '@nestjs/common';

import type { TenantRole } from '../types/tenant-context.type.js';

export const TENANT_ROLES_KEY = 'tenant_roles';

export const TenantRoles = (...roles: TenantRole[]) =>
  SetMetadata(TENANT_ROLES_KEY, roles);

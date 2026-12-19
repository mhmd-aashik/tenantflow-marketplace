import {
  createParamDecorator,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';

import type { TenantContext } from '../types/tenant-context.type.js';

export const CurrentTenant = createParamDecorator(
  (_data: unknown, context: ExecutionContext): TenantContext => {
    const request = context
      .switchToHttp()
      .getRequest<{ tenant?: TenantContext }>();

    if (!request.tenant) {
      throw new ForbiddenException('Tenant context unavailable');
    }

    return request.tenant;
  },
);

import {
  Injectable,
  CanActivate,
  ExecutionContext,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';

import { isUUID } from 'class-validator';
import type { Request } from 'express';

import { TenantsService } from '../tenants.service.js';
import type { TenantContext } from '../types/tenant-context.type.js';
import type { JwtPayload } from '../../auth/types/jwt-payload.type.js';

type TenantRequest = Request & {
  user?: JwtPayload;
  tenant?: TenantContext;
};

@Injectable()
export class TenantGuard implements CanActivate {
  constructor(private readonly tenantsService: TenantsService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<TenantRequest>();

    if (!request.user?.sub) {
      throw new UnauthorizedException();
    }

    const tenantId = request.headers['x-tenant-id'];

    // Reject malformed or ambiguous tenant identifiers.
    if (typeof tenantId !== 'string' || !isUUID(tenantId)) {
      throw new BadRequestException('A valid x-tenant-id header is required');
    }

    // Never trust tenant IDs supplied directly by clients.
    request.tenant = await this.tenantsService.resolveContext(
      request.user.sub,
      tenantId,
    );

    return true;
  }
}

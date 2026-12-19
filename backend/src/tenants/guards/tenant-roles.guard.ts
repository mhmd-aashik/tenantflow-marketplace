import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';

import { Reflector } from '@nestjs/core';

import { TENANT_ROLES_KEY } from '../decorators/tenant-roles.decorator.js';

import type {
  TenantContext,
  TenantRole,
} from '../types/tenant-context.type.js';

@Injectable()
export class TenantRolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<TenantRole[]>(
      TENANT_ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    const request = context
      .switchToHttp()
      .getRequest<{ tenant?: TenantContext }>();

    // Fail closed when verified tenant context is missing.
    if (!request.tenant) {
      throw new ForbiddenException('Tenant context unavailable');
    }

    // Without explicit role restrictions, allow verified members.
    if (!requiredRoles?.length) {
      return true;
    }

    if (!requiredRoles.includes(request.tenant.role)) {
      throw new ForbiddenException('Insufficient tenant permissions');
    }

    return true;
  }
}

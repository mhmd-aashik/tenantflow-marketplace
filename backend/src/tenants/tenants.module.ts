import { Module } from '@nestjs/common';

import { AuthModule } from '../auth/auth.module.js';
import { TenantsService } from './tenants.service.js';
import { TenantsController } from './tenants.controller.js';
import { TenantGuard } from './guards/tenant.guard.js';
import { TenantRolesGuard } from './guards/tenant-roles.guard.js';

@Module({
  imports: [AuthModule],

  controllers: [TenantsController],

  providers: [TenantsService, TenantGuard, TenantRolesGuard],

  exports: [TenantsService, TenantGuard, TenantRolesGuard],
})
export class TenantsModule {}

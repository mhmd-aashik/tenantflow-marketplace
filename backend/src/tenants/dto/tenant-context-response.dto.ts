import { ApiProperty } from '@nestjs/swagger';

import { tenantRole } from '../../database/schema/index.js';
import type { TenantRole } from '../types/tenant-context.type.js';

export class TenantContextResponseDto {
  @ApiProperty({ format: 'uuid' })
  tenantId!: string;

  @ApiProperty({ format: 'uuid' })
  userId!: string;

  @ApiProperty({ enum: tenantRole.enumValues })
  role!: TenantRole;
}

export class MyTenantResponseDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ example: 'Tech Store' })
  name!: string;

  @ApiProperty({ example: 'tech-store' })
  slug!: string;

  @ApiProperty({ enum: tenantRole.enumValues })
  role!: TenantRole;
}

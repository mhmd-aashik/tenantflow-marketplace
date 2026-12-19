import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiInternalServerErrorResponse,
  ApiParam,
  ApiBearerAuth,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
  ApiHeader,
} from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { JwtPayload } from '../auth/types/jwt-payload.type.js';

import { TenantsService } from './tenants.service.js';
import { CreateTenantDto } from './dto/create-tenant.dto.js';
import { TenantResponseDto } from './dto/tenant-response.dto.js';
import {
  MyTenantResponseDto,
  TenantContextResponseDto,
} from './dto/tenant-context-response.dto.js';
import { CurrentTenant } from './decorators/current-tenant.decorator.js';
import { TenantGuard } from './guards/tenant.guard.js';
import type { TenantContext } from './types/tenant-context.type.js';
import { TenantRoles } from './decorators/tenant-roles.decorator.js';
import { TenantRolesGuard } from './guards/tenant-roles.guard.js';

@ApiTags('Tenants')
@ApiInternalServerErrorResponse({
  description: 'Unexpected server error',
})
@Controller('tenants')
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.CREATED)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new shop' })
  @ApiCreatedResponse({ type: TenantResponseDto })
  @ApiBadRequestResponse({
    description: 'Invalid request payload',
  })
  @ApiUnauthorizedResponse({
    description: 'Authentication required',
  })
  @ApiConflictResponse({
    description: 'Tenant slug already exists',
  })
  create(
    @CurrentUser() user: JwtPayload,
    @Body() dto: CreateTenantDto,
  ): Promise<TenantResponseDto> {
    return this.tenantsService.create(user.sub, dto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'List active shops' })
  @ApiOkResponse({
    description: 'Active tenants retrieved successfully',
    type: TenantResponseDto,
    isArray: true,
  })
  findAll(): Promise<TenantResponseDto[]> {
    return this.tenantsService.findAll();
  }

  @Get(':slug')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Retrieve a shop by slug' })
  @ApiParam({
    name: 'slug',
    example: 'apple-store',
  })
  @ApiOkResponse({
    description: 'Tenant retrieved successfully',
    type: TenantResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Tenant not found',
  })
  findOne(@Param('slug') slug: string): Promise<TenantResponseDto> {
    return this.tenantsService.findBySlug(slug);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Retrieve my tenant memberships',
  })
  @ApiOkResponse({
    type: MyTenantResponseDto,
    isArray: true,
  })
  @ApiUnauthorizedResponse({
    description: 'Authentication required',
  })
  findMyTenants(
    @CurrentUser() user: JwtPayload,
  ): Promise<MyTenantResponseDto[]> {
    return this.tenantsService.findMyTenants(user.sub);
  }

  @Get('current')
  @UseGuards(JwtAuthGuard, TenantGuard)
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiHeader({
    name: 'x-tenant-id',
    required: true,
  })
  @ApiOperation({
    summary: 'Retrieve verified tenant context',
  })
  @ApiOkResponse({
    type: TenantContextResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid tenant identifier',
  })
  @ApiUnauthorizedResponse({
    description: 'Authentication required',
  })
  @ApiForbiddenResponse({
    description: 'Tenant access denied',
  })
  getCurrentTenant(
    @CurrentTenant() tenant: TenantContext,
  ): TenantContextResponseDto {
    return tenant;
  }

  // Diagnostic endpoint to verify tenant-specific RBAC.
  @Get('owner-check')
  @UseGuards(JwtAuthGuard, TenantGuard, TenantRolesGuard)
  @TenantRoles('OWNER')
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiHeader({
    name: 'x-tenant-id',
    required: true,
  })
  @ApiOperation({
    summary: 'Verify tenant owner permissions',
  })
  @ApiOkResponse({
    type: TenantContextResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid tenant identifier',
  })
  @ApiUnauthorizedResponse({
    description: 'Authentication required',
  })
  @ApiForbiddenResponse({
    description: 'Owner permissions required',
  })
  checkOwner(@CurrentTenant() tenant: TenantContext): TenantContextResponseDto {
    return tenant;
  }
}

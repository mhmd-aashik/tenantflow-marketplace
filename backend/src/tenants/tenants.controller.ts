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
} from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { JwtPayload } from '../auth/types/jwt-payload.type.js';

import { TenantsService } from './tenants.service.js';
import { CreateTenantDto } from './dto/create-tenant.dto.js';
import { TenantResponseDto } from './dto/tenant-response.dto.js';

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
}

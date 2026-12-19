import {
  Body,
  Controller,
  Get,
  Param,
  Post,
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
} from '@nestjs/swagger';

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
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new shop' })
  @ApiCreatedResponse({
    description: 'Tenant created successfully',
    type: TenantResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid request payload',
  })
  @ApiConflictResponse({
    description: 'Tenant slug already exists',
  })
  create(@Body() dto: CreateTenantDto): Promise<TenantResponseDto> {
    return this.tenantsService.create(dto);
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

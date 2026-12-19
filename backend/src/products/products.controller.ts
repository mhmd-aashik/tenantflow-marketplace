import {
 Body,
 Controller,
 Get,
 Post,
 Patch,
 Delete,
 Param,
 Query,
 UseGuards,
 HttpCode,
 HttpStatus,
 ParseUUIDPipe,
} from '@nestjs/common';

import {
 ApiTags,
 ApiBearerAuth,
 ApiHeader,
 ApiOperation,
 ApiCreatedResponse,
 ApiOkResponse,
 ApiNoContentResponse,
 ApiBadRequestResponse,
 ApiUnauthorizedResponse,
 ApiForbiddenResponse,
 ApiNotFoundResponse,
 ApiInternalServerErrorResponse,
} from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { TenantGuard } from '../tenants/guards/tenant.guard.js';
import { TenantRolesGuard } from '../tenants/guards/tenant-roles.guard.js';

import { CurrentTenant } from '../tenants/decorators/current-tenant.decorator.js';
import { TenantRoles } from '../tenants/decorators/tenant-roles.decorator.js';
import type { TenantContext } from '../tenants/types/tenant-context.type.js';

import { ProductsService } from './products.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { ProductQueryDto } from './dto/product-query.dto.js';

import {
 ProductResponseDto,
 PaginatedProductsResponseDto,
} from './dto/product-response.dto.js';

@ApiTags('Products')
@ApiBearerAuth()
@ApiHeader({
 name: 'x-tenant-id',
 required: true,
 description: 'Tenant UUID',
})
@ApiBadRequestResponse({ description: 'Invalid request' })
@ApiUnauthorizedResponse({ description: 'Authentication required' })
@ApiForbiddenResponse({ description: 'Tenant access denied' })
@ApiInternalServerErrorResponse({ description: 'Unexpected server error' })

// Guard execution order establishes identity, tenant context and permissions.
@UseGuards(JwtAuthGuard, TenantGuard, TenantRolesGuard)
@Controller('products')
export class ProductsController {
 constructor(
   private readonly productsService: ProductsService,
 ) {}

 @Post()
 @TenantRoles('OWNER', 'ADMIN')
 @HttpCode(HttpStatus.CREATED)
 @ApiOperation({ summary: 'Create a tenant product' })
 @ApiCreatedResponse({ type: ProductResponseDto })
 create(
   @CurrentTenant() tenant: TenantContext,
   @Body() dto: CreateProductDto,
 ): Promise<ProductResponseDto> {
   return this.productsService.create(
     tenant.tenantId,
     dto,
   );
 }

 @Get()
 @HttpCode(HttpStatus.OK)
 @ApiOperation({ summary: 'List tenant products' })
 @ApiOkResponse({
   type: PaginatedProductsResponseDto,
 })
 findAll(
   @CurrentTenant() tenant: TenantContext,
   @Query() query: ProductQueryDto,
 ): Promise<PaginatedProductsResponseDto> {
   return this.productsService.findAll(
     tenant.tenantId,
     query,
   );
 }

 @Get(':id')
 @HttpCode(HttpStatus.OK)
 @ApiOperation({ summary: 'Retrieve a tenant product' })
 @ApiOkResponse({ type: ProductResponseDto })
 @ApiNotFoundResponse({ description: 'Product not found' })
 findOne(
   @CurrentTenant() tenant: TenantContext,
   @Param('id', ParseUUIDPipe) id: string,
 ): Promise<ProductResponseDto> {
   return this.productsService.findOne(
     tenant.tenantId,
     id,
   );
 }

 @Patch(':id')
 @TenantRoles('OWNER', 'ADMIN')
 @HttpCode(HttpStatus.OK)
 @ApiOperation({ summary: 'Update a tenant product' })
 @ApiOkResponse({ type: ProductResponseDto })
 @ApiNotFoundResponse({ description: 'Product not found' })
 update(
   @CurrentTenant() tenant: TenantContext,
   @Param('id', ParseUUIDPipe) id: string,
   @Body() dto: UpdateProductDto,
 ): Promise<ProductResponseDto> {
   return this.productsService.update(
     tenant.tenantId,
     id,
     dto,
   );
 }

 @Delete(':id')
 @TenantRoles('OWNER', 'ADMIN')
 @HttpCode(HttpStatus.NO_CONTENT)
 @ApiOperation({ summary: 'Delete a tenant product' })
 @ApiNoContentResponse({
   description: 'Product deleted successfully',
 })
 @ApiNotFoundResponse({ description: 'Product not found' })
 remove(
   @CurrentTenant() tenant: TenantContext,
   @Param('id', ParseUUIDPipe) id: string,
 ): Promise<void> {
   return this.productsService.remove(
     tenant.tenantId,
     id,
   );
 }
}
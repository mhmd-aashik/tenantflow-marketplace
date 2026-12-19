import {
  Controller,
  Get,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  ParseUUIDPipe,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiInternalServerErrorResponse,
  ApiParam,
} from '@nestjs/swagger';

import { MarketplaceService } from './marketplace.service.js';
import { MarketplaceQueryDto } from './dto/marketplace-query.dto.js';

import {
  MarketplaceProductDto,
  MarketplaceResponseDto,
} from './dto/marketplace-response.dto.js';

@ApiTags('Marketplace')
@ApiBadRequestResponse({
  description: 'Invalid request parameters',
})
@ApiInternalServerErrorResponse({
  description: 'Unexpected server error',
})
// Public read-only API with service-level visibility enforcement.
@Controller('marketplace')
export class MarketplaceController {
  constructor(private readonly marketplaceService: MarketplaceService) {}

  @Get('products')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Browse products across all active shops',
  })
  @ApiOkResponse({ type: MarketplaceResponseDto })
  findAll(
    @Query() query: MarketplaceQueryDto,
  ): Promise<MarketplaceResponseDto> {
    return this.marketplaceService.findAll(query);
  }

  @Get('products/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Retrieve a published product',
  })
  @ApiOkResponse({ type: MarketplaceProductDto })
  @ApiNotFoundResponse({
    description: 'Product not found',
  })
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<MarketplaceProductDto> {
    return this.marketplaceService.findOne(id);
  }

  @Get('shops/:slug/products')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Browse products from a specific shop',
  })
  @ApiParam({
    name: 'slug',
    example: 'tech-store',
  })
  @ApiOkResponse({ type: MarketplaceResponseDto })
  @ApiNotFoundResponse({
    description: 'Shop not found',
  })
  findByShop(
    @Param('slug') slug: string,
    @Query() query: MarketplaceQueryDto,
  ): Promise<MarketplaceResponseDto> {
    return this.marketplaceService.findByShop(slug, query);
  }
}

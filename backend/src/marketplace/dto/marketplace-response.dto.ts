import { ApiProperty } from '@nestjs/swagger';

import { PaginationMetaDto } from '../../products/dto/product-response.dto.js';

export class MarketplaceShopDto {
  @ApiProperty({ example: 'Tech Store' })
  name!: string;

  @ApiProperty({ example: 'tech-store' })
  slug!: string;
}

export class MarketplaceProductDto {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ example: 'MacBook Pro' })
  name!: string;

  @ApiProperty({ type: String, nullable: true })
  description!: string | null;

  @ApiProperty({ example: 749900 })
  priceMinor!: number;

  @ApiProperty({ example: 'AED' })
  currency!: string;

  @ApiProperty({ example: true })
  inStock!: boolean;

  @ApiProperty({ type: MarketplaceShopDto })
  shop!: MarketplaceShopDto;
}

export class MarketplaceResponseDto {
  @ApiProperty({ type: [MarketplaceProductDto] })
  data!: MarketplaceProductDto[];

  @ApiProperty({ type: PaginationMetaDto })
  meta!: PaginationMetaDto;
}

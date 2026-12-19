import {
  Injectable,
  Inject,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import {
  and,
  eq,
  ilike,
  gte,
  lte,
  gt,
  asc,
  desc,
  count,
  sql,
} from 'drizzle-orm';

import type { SQL } from 'drizzle-orm';

import { DATABASE } from '../database/database.constants.js';
import type { Database } from '../database/database.types.js';
import { products, tenants } from '../database/schema/index.js';

import {
  MarketplaceQueryDto,
  MarketplaceSort,
} from './dto/marketplace-query.dto.js';

import type {
  MarketplaceProductDto,
  MarketplaceResponseDto,
} from './dto/marketplace-response.dto.js';

// Explicit projection defines the public data boundary.
const publicProductFields = {
  id: products.id,
  name: products.name,
  description: products.description,
  priceMinor: products.priceMinor,
  currency: products.currency,
  inStock: sql<boolean>`${products.stock} > 0`,
  shop: {
    name: tenants.name,
    slug: tenants.slug,
  },
};

@Injectable()
export class MarketplaceService {
  constructor(
    @Inject(DATABASE)
    private readonly db: Database,
  ) {}

  async findAll(
    query: MarketplaceQueryDto,
    shopSlug?: string,
  ): Promise<MarketplaceResponseDto> {
    const { page, limit } = query;
    const offset = (page - 1) * limit;

    const condition = this.buildFilters(query, shopSlug);
    const orderBy = this.buildSort(query.sort);

    // Apply identical visibility rules to data and count queries.
    const [data, totals] = await Promise.all([
      this.db
        .select(publicProductFields)
        .from(products)
        .innerJoin(tenants, eq(products.tenantId, tenants.id))
        .where(condition)
        .orderBy(...orderBy)
        .limit(limit)
        .offset(offset),

      this.db
        .select({ total: count() })
        .from(products)
        .innerJoin(tenants, eq(products.tenantId, tenants.id))
        .where(condition),
    ]);

    const total = totals[0]?.total ?? 0;

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(productId: string): Promise<MarketplaceProductDto> {
    const [product] = await this.db
      .select(publicProductFields)
      .from(products)
      .innerJoin(tenants, eq(products.tenantId, tenants.id))
      .where(
        and(
          eq(products.id, productId),
          eq(products.isPublished, true),
          eq(tenants.isActive, true),
        ),
      )
      .limit(1);

    // Unpublished products must remain inaccessible by direct ID.
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async findByShop(
    slug: string,
    query: MarketplaceQueryDto,
  ): Promise<MarketplaceResponseDto> {
    const [shop] = await this.db
      .select({ id: tenants.id })
      .from(tenants)
      .where(and(eq(tenants.slug, slug), eq(tenants.isActive, true)))
      .limit(1);

    if (!shop) {
      throw new NotFoundException('Shop not found');
    }

    return this.findAll(query, slug);
  }

  private buildFilters(query: MarketplaceQueryDto, shopSlug?: string): SQL {
    // Mandatory visibility rules cannot be overridden by clients.
    const filters: SQL[] = [
      eq(products.isPublished, true),
      eq(tenants.isActive, true),
    ];

    if (
      query.minPrice !== undefined &&
      query.maxPrice !== undefined &&
      query.minPrice > query.maxPrice
    ) {
      throw new BadRequestException('minPrice cannot exceed maxPrice');
    }

    if (shopSlug) {
      filters.push(eq(tenants.slug, shopSlug));
    }

    if (query.search) {
      // Escape LIKE wildcards for literal substring matching.
      const search = query.search.replace(/[\\%_]/g, '\\$&');

      filters.push(ilike(products.name, `%${search}%`));
    }

    if (query.minPrice !== undefined) {
      filters.push(gte(products.priceMinor, query.minPrice));
    }

    if (query.maxPrice !== undefined) {
      filters.push(lte(products.priceMinor, query.maxPrice));
    }

    if (query.inStock === true) {
      filters.push(gt(products.stock, 0));
    }

    if (query.inStock === false) {
      filters.push(eq(products.stock, 0));
    }

    return and(...filters)!;
  }

  private buildSort(sort: MarketplaceSort): SQL[] {
    // Use predefined columns rather than client-supplied SQL.
    switch (sort) {
      case MarketplaceSort.PRICE_ASC:
        return [asc(products.priceMinor), asc(products.id)];

      case MarketplaceSort.PRICE_DESC:
        return [desc(products.priceMinor), desc(products.id)];

      case MarketplaceSort.NAME_ASC:
        return [asc(products.name), asc(products.id)];

      default:
        return [desc(products.createdAt), desc(products.id)];
    }
  }
}

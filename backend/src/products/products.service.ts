import {
  Injectable,
  Inject,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { and, eq, desc, count } from 'drizzle-orm';

import { DATABASE } from '../database/database.constants.js';
import type { Database } from '../database/database.types.js';
import { products } from '../database/schema/index.js';

import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { ProductQueryDto } from './dto/product-query.dto.js';

import type {
  ProductResponseDto,
  PaginatedProductsResponseDto,
} from './dto/product-response.dto.js';

@Injectable()
export class ProductsService {
  constructor(
    @Inject(DATABASE)
    private readonly db: Database,
  ) {}

  async create(
    tenantId: string,
    dto: CreateProductDto,
  ): Promise<ProductResponseDto> {
    // Assign ownership using the verified tenant context.
    const [product] = await this.db
      .insert(products)
      .values({
        tenantId,
        name: dto.name,
        description: dto.description ?? null,
        priceMinor: dto.priceMinor,
        stock: dto.stock,
        isPublished: dto.isPublished ?? false,
      })
      .returning();

    return product;
  }

  async findAll(
    tenantId: string,
    query: ProductQueryDto,
  ): Promise<PaginatedProductsResponseDto> {
    const { page, limit } = query;
    const offset = (page - 1) * limit;

    // Apply the same tenant boundary to data and count queries.
    const condition = eq(products.tenantId, tenantId);

    const [data, totals] = await Promise.all([
      this.db
        .select()
        .from(products)
        .where(condition)
        .orderBy(desc(products.createdAt), desc(products.id))
        .limit(limit)
        .offset(offset),

      this.db.select({ total: count() }).from(products).where(condition),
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

  async findOne(
    tenantId: string,
    productId: string,
  ): Promise<ProductResponseDto> {
    const [product] = await this.db
      .select()
      .from(products)
      .where(and(eq(products.id, productId), eq(products.tenantId, tenantId)))
      .limit(1);

    // Return 404 for missing and cross-tenant resources.
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async update(
    tenantId: string,
    productId: string,
    dto: UpdateProductDto,
  ): Promise<ProductResponseDto> {
    const changes = {
      name: dto.name,
      description: dto.description,
      priceMinor: dto.priceMinor,
      stock: dto.stock,
      isPublished: dto.isPublished,
    };

    if (Object.values(changes).every((value) => value === undefined)) {
      throw new BadRequestException('No product changes provided');
    }

    // Scope the mutation itself to prevent cross-tenant writes.
    const [product] = await this.db
      .update(products)
      .set({
        ...changes,
        updatedAt: new Date(),
      })
      .where(and(eq(products.id, productId), eq(products.tenantId, tenantId)))
      .returning();

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async remove(tenantId: string, productId: string): Promise<void> {
    // Delete only when both resource ID and tenant ID match.
    const [deleted] = await this.db
      .delete(products)
      .where(and(eq(products.id, productId), eq(products.tenantId, tenantId)))
      .returning({ id: products.id });

    if (!deleted) {
      throw new NotFoundException('Product not found');
    }
  }
}

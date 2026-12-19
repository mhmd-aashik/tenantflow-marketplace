import {
  Injectable,
  Inject,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { and, eq, asc } from 'drizzle-orm';

import { DATABASE } from '../database/database.constants.js';
import type { Database } from '../database/database.types.js';
import { tenants } from '../database/schema/index.js';
import { CreateTenantDto } from './dto/create-tenant.dto.js';

type Tenant = typeof tenants.$inferSelect;

@Injectable()
export class TenantsService {
  constructor(
    @Inject(DATABASE)
    private readonly db: Database,
  ) {}

  async create(dto: CreateTenantDto): Promise<Tenant> {
    const [tenant] = await this.db
      .insert(tenants)
      .values({
        name: dto.name,
        slug: dto.slug,
      })
      .onConflictDoNothing({
        target: tenants.slug,
      })
      .returning();

    if (!tenant) {
      throw new ConflictException('Tenant slug already exists');
    }

    return tenant;
  }

  async findAll(): Promise<Tenant[]> {
    return this.db
      .select()
      .from(tenants)
      .where(eq(tenants.isActive, true))
      .orderBy(asc(tenants.name));
  }

  async findBySlug(slug: string): Promise<Tenant> {
    const [tenant] = await this.db
      .select()
      .from(tenants)
      .where(and(eq(tenants.slug, slug), eq(tenants.isActive, true)))
      .limit(1);

    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }

    return tenant;
  }
}

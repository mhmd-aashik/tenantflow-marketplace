import {
  Injectable,
  Inject,
  ConflictException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

import { and, eq, asc } from 'drizzle-orm';

import { DATABASE } from '../database/database.constants.js';
import type { Database } from '../database/database.types.js';
import { tenants, memberships } from '../database/schema/index.js';
import { CreateTenantDto } from './dto/create-tenant.dto.js';
import { TenantContext } from './types/tenant-context.type.js';

type Tenant = typeof tenants.$inferSelect;

@Injectable()
export class TenantsService {
  constructor(
    @Inject(DATABASE)
    private readonly db: Database,
  ) {}

  async create(userId: string, dto: CreateTenantDto): Promise<Tenant> {
    // Tenant creation and owner assignment must succeed atomically.
    return this.db.transaction(async (tx) => {
      const [tenant] = await tx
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

      await tx.insert(memberships).values({
        userId,
        tenantId: tenant.id,
        role: 'OWNER',
      });

      return tenant;
    });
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

  async resolveContext(
    userId: string,
    tenantId: string,
  ): Promise<TenantContext> {
    // Resolve membership and tenant status in a single query.
    const [membership] = await this.db
      .select({
        tenantId: memberships.tenantId,
        userId: memberships.userId,
        role: memberships.role,
      })
      .from(memberships)
      .innerJoin(tenants, eq(memberships.tenantId, tenants.id))
      .where(
        and(
          eq(memberships.userId, userId),
          eq(memberships.tenantId, tenantId),
          eq(tenants.isActive, true),
        ),
      )
      .limit(1);

    // Avoid revealing whether an inaccessible tenant exists.
    if (!membership) {
      throw new ForbiddenException('Tenant access denied');
    }

    return membership;
  }

  async findMyTenants(userId: string) {
    // Return only tenants associated with the authenticated user.
    return this.db
      .select({
        id: tenants.id,
        name: tenants.name,
        slug: tenants.slug,
        role: memberships.role,
      })
      .from(memberships)
      .innerJoin(tenants, eq(memberships.tenantId, tenants.id))
      .where(and(eq(memberships.userId, userId), eq(tenants.isActive, true)))
      .orderBy(asc(tenants.name));
  }
}

import {
  pgTable,
  pgEnum,
  uuid,
  timestamp,
  uniqueIndex,
  index,
} from 'drizzle-orm/pg-core';

import { users } from './users.js';
import { tenants } from './tenants.js';

export const tenantRole = pgEnum('tenant_role', ['OWNER', 'ADMIN', 'MEMBER']);

export const memberships = pgTable(
  'memberships',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, {
        onDelete: 'cascade',
      }),

    tenantId: uuid('tenant_id')
      .notNull()
      .references(() => tenants.id, {
        onDelete: 'cascade',
      }),

    role: tenantRole('role').default('MEMBER').notNull(),

    createdAt: timestamp('created_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex('memberships_user_tenant_idx').on(table.userId, table.tenantId),

    index('memberships_tenant_idx').on(table.tenantId),
  ],
);

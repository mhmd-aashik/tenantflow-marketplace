import {
  pgTable,
  uuid,
  varchar,
  text,
  integer,
  boolean,
  timestamp,
  index,
  check,
} from 'drizzle-orm/pg-core';

import { sql } from 'drizzle-orm';
import { tenants } from './tenants.js';

export const products = pgTable(
  'products',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    tenantId: uuid('tenant_id')
      .notNull()
      .references(() => tenants.id, {
        onDelete: 'restrict',
      }),

    name: varchar('name', { length: 200 }).notNull(),

    description: text('description'),

    priceMinor: integer('price_minor').notNull(),

    currency: varchar('currency', { length: 3 }).default('AED').notNull(),

    stock: integer('stock').default(0).notNull(),

    isPublished: boolean('is_published').default(false).notNull(),

    createdAt: timestamp('created_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),

    updatedAt: timestamp('updated_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index('products_tenant_idx').on(table.tenantId),

    index('products_marketplace_idx')
      .on(table.createdAt)
      .where(sql`${table.isPublished} = true`),

    check('products_price_check', sql`${table.priceMinor} >= 0`),

    check('products_stock_check', sql`${table.stock} >= 0`),
  ],
);
